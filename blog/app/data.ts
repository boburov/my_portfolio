import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const blog = url && key ? createClient(url, key, {
  auth: { flowType: "pkce" },
}) : null;

export const imageTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export const reactions = {
  love: ["❤️", "Love"],
  fire: ["🔥", "Fire"],
  clap: ["👏", "Applause"],
  wow: ["😮", "Wow"],
  laugh: ["😂", "Laugh"],
} as const;

export type ReactionKind = keyof typeof reactions;
export type Comment = { id: string; user_id: string; author: string; body: string };
export type Post = {
  id: string;
  body: string;
  image_path: string | null;
  image_paths?: string[] | null;
  title?: string | null;
  created_at: string;
  reaction_counts: Partial<Record<ReactionKind, number>>;
  my_reaction: ReactionKind | null;
  comment_count: number;
};

export const pageSize = 10;

export function postImages(post?: Post): string[] {
  return post?.image_paths ?? (post?.image_path ? [post.image_path] : []);
}

export function postText(post?: Post): { title: string; body: string } {
  if (!post) return { title: "", body: "" };
  if (Array.isArray(post.image_paths)) return { title: post.title ?? "", body: post.body };
  const [first, ...rest] = post.body.split(/\n\s*\n/);
  if (rest.length && first.length <= 100 && !first.includes("\n")) {
    return { title: first, body: rest.join("\n\n") };
  }
  return { title: "", body: post.body };
}
