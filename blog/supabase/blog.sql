begin;

create schema if not exists blog_private;

create function blog_private.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.identities
    where user_id = (select auth.uid())
      and provider = 'google'
      and identity_data->>'email' = 'boburovshukurullo@gmail.com'
      and identity_data->>'email_verified' = 'true'
      and (select auth.jwt())->>'email' = 'boburovshukurullo@gmail.com'
  );
$$;

revoke all on function blog_private.is_owner() from public;
grant usage on schema blog_private to authenticated;
grant execute on function blog_private.is_owner() to authenticated;

create function public.blog_can_publish() returns boolean
language sql stable set search_path = ''
as $$ select blog_private.is_owner(); $$;

revoke all on function public.blog_can_publish() from public, anon;
grant execute on function public.blog_can_publish() to authenticated;

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(btrim(body)) between 1 and 12000),
  image_path text check (image_path ~ '^[a-f0-9-]{36}\.(jpg|png|webp)$'),
  created_at timestamptz not null default now()
);

create table public.blog_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.blog_posts on delete cascade,
  user_id uuid not null default auth.uid(),
  author text not null default left(coalesce(
    nullif(auth.jwt()->'user_metadata'->>'full_name', ''), 'Reader'
  ), 100),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index blog_comments_post_created on public.blog_comments (post_id, created_at);

create table public.blog_reactions (
  post_id uuid not null references public.blog_posts on delete cascade,
  user_id uuid not null default auth.uid(),
  kind text not null check (kind in ('love', 'fire', 'clap', 'wow', 'laugh')),
  primary key (post_id, user_id)
);

alter table public.blog_posts enable row level security;
alter table public.blog_comments enable row level security;
alter table public.blog_reactions enable row level security;

revoke all on public.blog_posts, public.blog_comments, public.blog_reactions from anon, authenticated;
grant select on public.blog_posts, public.blog_comments, public.blog_reactions to anon, authenticated;
grant insert (body, image_path), update (body, image_path), delete on public.blog_posts to authenticated;
grant insert (post_id, body), update (body), delete on public.blog_comments to authenticated;
grant insert (post_id, kind), update (kind), delete on public.blog_reactions to authenticated;

create policy "Read posts" on public.blog_posts for select using (true);
create policy "Owner creates posts" on public.blog_posts for insert to authenticated
  with check ((select blog_private.is_owner()));
create policy "Owner edits posts" on public.blog_posts for update to authenticated
  using ((select blog_private.is_owner())) with check ((select blog_private.is_owner()));
create policy "Owner deletes posts" on public.blog_posts for delete to authenticated
  using ((select blog_private.is_owner()));

create policy "Read comments" on public.blog_comments for select using (true);
create policy "Write own comments" on public.blog_comments for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Edit own comments" on public.blog_comments for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own comments" on public.blog_comments for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy "Read reactions" on public.blog_reactions for select using (true);
create policy "Set own reactions" on public.blog_reactions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Change own reactions" on public.blog_reactions for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Remove own reactions" on public.blog_reactions for delete to authenticated
  using ((select auth.uid()) = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-images', 'blog-images', true, 5242880,
  array['image/jpeg', 'image/png', 'image/webp']);

create policy "Owner uploads blog images" on storage.objects for insert to authenticated
  with check (bucket_id = 'blog-images' and (select blog_private.is_owner()));
create policy "Owner reads blog image metadata" on storage.objects for select to authenticated
  using (bucket_id = 'blog-images' and (select blog_private.is_owner()));
create policy "Owner removes unused blog images" on storage.objects for delete to authenticated
  using (bucket_id = 'blog-images' and (select blog_private.is_owner())
    and not exists (select 1 from public.blog_posts where image_path = name));

create view public.blog_feed with (security_invoker = true) as
select p.*,
  (select count(*) from public.blog_comments c where c.post_id = p.id) as comment_count,
  coalesce((
    select jsonb_object_agg(kind, total)
    from (
      select kind, count(*) as total from public.blog_reactions
      where post_id = p.id group by kind
    ) counts
  ), '{}'::jsonb) as reaction_counts,
  (select kind from public.blog_reactions
    where post_id = p.id and user_id = (select auth.uid())) as my_reaction
from public.blog_posts p;

revoke all on public.blog_feed from anon, authenticated;
grant select on public.blog_feed to anon, authenticated;

insert into public.blog_posts (body, created_at) values
  ('Building Scalable Web Apps with NestJS

Discover why NestJS is the go-to framework for enterprise-grade Node.js applications.', '2024-03-15T00:00:00Z'),
  ('Mastering Tailwind CSS for Modern UI

A deep dive into utility-first CSS and how it speeds up development.', '2024-04-02T00:00:00Z'),
  ('Next.js 14: What''s New?

Exploring the latest features in Next.js 14, including Server Actions and Partial Prerendering.', '2024-05-10T00:00:00Z'),
  ('The Power of TypeScript within React

Why you should be using TypeScript in your React projects for better maintainability.', '2024-06-20T00:00:00Z');

commit;
