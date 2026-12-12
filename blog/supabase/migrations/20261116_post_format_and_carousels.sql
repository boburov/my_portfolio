begin;

alter table public.blog_posts
  add column title text check (char_length(title) between 1 and 120),
  add column image_paths text[] check (
    cardinality(image_paths) <= 10
    and array_position(image_paths, null) is null
    and array_to_string(image_paths, ',') ~ '^([a-f0-9-]{36}\.(jpg|png|webp)(,[a-f0-9-]{36}\.(jpg|png|webp))*)?$'
    and image_path is not distinct from image_paths[1]
    or image_paths is null
  );

grant insert (title, image_paths), update (title, image_paths) on public.blog_posts to authenticated;

create or replace view public.blog_feed with (security_invoker = true) as
select p.id, p.body, p.image_path, p.created_at,
  (select count(*) from public.blog_comments c where c.post_id = p.id) as comment_count,
  coalesce((
    select jsonb_object_agg(kind, total)
    from (
      select kind, count(*) as total from public.blog_reactions
      where post_id = p.id group by kind
    ) counts
  ), '{}'::jsonb) as reaction_counts,
  (select kind from public.blog_reactions
    where post_id = p.id and user_id = (select auth.uid())) as my_reaction,
  p.title,
  p.image_paths
from public.blog_posts p;

alter policy "Owner removes unused blog images" on storage.objects to authenticated
  using (bucket_id = 'blog-images' and (select blog_private.is_owner())
    and not exists (
      select 1 from public.blog_posts
      where image_path = name or image_paths @> array[name]
    ));

commit;
