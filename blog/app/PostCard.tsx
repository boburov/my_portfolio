"use client";

import Link from "next/link";
import { Icon } from "./Icon";
import { useState } from "react";
import { Comments } from "./Comments";
import { blog, postImages, postText, reactions, type Post, type ReactionKind } from "./data";
import { PostEditor } from "./PostEditor";
import { PostBody } from "./PostBody";
import { PostGallery, removeUnusedPhotos } from "./PostGallery";
import styles from "./blog.module.css";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

const reactionIcons = {
  love: "heart", fire: "fire", clap: "clap", wow: "wow", laugh: "laugh",
} as const satisfies Record<ReactionKind, string>;

export function PostCard({ post, userId, owner, live, detail, authenticate, refresh }: {
  post: Post;
  userId?: string;
  owner: boolean;
  live: boolean;
  detail: boolean;
  authenticate: () => Promise<void>;
  refresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const paths = postImages(post);
  const href = `/posts/${post.id}`;
  const { title, body } = postText(post);
  const formatted = Array.isArray(post.image_paths);
  const plainBody = formatted
    ? body.replace(/!?\[([^\]]+)\]\((?:<[^>]+>|[^)]+)\)/g, "$1").replace(/^[#]+\s+/gm, "").replace(/[*_`]/g, "")
    : body;
  const flatBody = plainBody.replace(/\s+/g, " ").trim();
  const preview = flatBody.length > 260 ? `${flatBody.slice(0, 257).trimEnd()}…` : flatBody;

  async function react(kind: ReactionKind) {
    if (!blog || pending) return;
    if (!userId) {
      await authenticate();
      return;
    }
    setPending(true);
    setError("");
    const table = blog.from("blog_reactions");
    try {
      const { error: reactionError } = await (post.my_reaction === kind
        ? table.delete().eq("post_id", post.id).eq("user_id", userId)
        : post.my_reaction
          ? table.update({ kind }).eq("post_id", post.id).eq("user_id", userId)
          : table.insert({ post_id: post.id, kind }));
      if (reactionError) throw reactionError;
      await refresh();
    } catch {
      setError("Could not save your reaction. Try again.");
      await refresh();
    } finally {
      setPending(false);
    }
  }

  async function remove() {
    if (!blog || !owner || pending || !window.confirm("Delete this post and its comments?")) return;
    setPending(true);
    setError("");
    try {
      const { error: deleteError } = await blog.from("blog_posts").delete()
        .eq("id", post.id).select("id").single();
      if (deleteError) throw deleteError;
      await refresh();
      await removeUnusedPhotos(paths);
    } catch {
      setError("Could not delete the post. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <article className={`${styles.card} ${detail ? styles.detailCard : ""}`}>
      <header className={styles.metaRow}>
        <p className={styles.meta}>
          <time dateTime={post.created_at}>{dateFormat.format(new Date(post.created_at))}</time>
          {paths.length > 0 && <><span aria-hidden="true">·</span><span>{paths.length} {paths.length === 1 ? "photo" : "photos"}</span></>}
        </p>
        {owner && (
          <div className={styles.controls}>
            <button disabled={pending || editing} onClick={() => setEditing(true)}><Icon name="edit" size={13} /> Edit</button>
            <button disabled={pending || editing} onClick={() => void remove()}><Icon name="delete" size={13} /> Delete</button>
          </div>
        )}
      </header>

      {editing && owner ? (
        <PostEditor post={post} cancel={() => setEditing(false)} done={async () => {
          setEditing(false);
          await refresh();
        }} />
      ) : (
        <>
          {detail ? (
            <>
              {title && <h1 className={styles.postTitle}>{title}</h1>}
              <PostBody body={body} formatted={formatted} />
            </>
          ) : (
            <>
              {title && <h2 className={styles.postTitle}><Link href={href}>{title}</Link></h2>}
              <p className={styles.body}>{preview}</p>
            </>
          )}
          {paths.length > 0 && <PostGallery key={paths.join(",")} paths={paths} />}
        </>
      )}

      <footer className={styles.engagement}>
        {live && <div className={styles.reactions} aria-label="Reactions" role="group">
          {(Object.keys(reactions) as ReactionKind[]).map((kind) => {
            const [, label] = reactions[kind];
            const count = post.reaction_counts[kind] ?? 0;
            return (
              <button key={kind} title={label} aria-label={`${label} (${count})`}
                aria-pressed={post.my_reaction === kind} data-empty={count === 0 || undefined} disabled={pending} onClick={() => void react(kind)}>
                <Icon name={reactionIcons[kind]} size={13} /><span>{count}</span>
              </button>
            );
          })}
        </div>}
        <div className={styles.postLinks}>
          {live && <Link className={styles.commentToggle} href={`${detail ? "" : href}#comments`}>
            <Icon name="chat" size={13} /> {post.comment_count}<span className={styles.wordy}>{post.comment_count === 1 ? " comment" : " comments"}</span>
          </Link>}
          {!detail && <Link className={styles.readPost} href={href}>Read <Icon name="right" size={13} /></Link>}
        </div>
      </footer>
      {error && <p className={styles.status} role="alert">{error}</p>}
      {detail && live && <Comments key={userId ?? "guest"} postId={post.id} userId={userId} authenticate={authenticate} changed={refresh} />}
    </article>
  );
}
