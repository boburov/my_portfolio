"use client";

import { useEffect, useState, type FormEvent } from "react";
import { blog, type Comment } from "./data";
import { Icon } from "./Icon";
import styles from "./blog.module.css";

const commentPageSize = 20;

export function Comments({ postId, userId, authenticate, changed }: {
  postId: string;
  userId?: string;
  authenticate: () => Promise<void>;
  changed: () => Promise<void>;
}) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [limit, setLimit] = useState(commentPageSize);
  const [more, setMore] = useState(false);
  const [version, setVersion] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [edit, setEdit] = useState<Comment>();
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (window.location.hash === "#comments") document.getElementById("comments")?.scrollIntoView();
  }, []);

  useEffect(() => {
    let active = true;
    void blog?.from("blog_comments").select("id, user_id, author, body")
      .eq("post_id", postId).order("created_at", { ascending: false })
      .order("id").range(0, limit).then(({ data, error: readError }) => {
        if (!active) return;
        setLoadError(!!readError);
        if (!data) return;
        setComments(data.slice(0, limit));
        setMore(data.length > limit);
        setLoaded(true);
      });
    return () => { active = false; };
  }, [postId, limit, version]);

  async function mutate(event: FormEvent<HTMLFormElement> | null, remove?: string) {
    event?.preventDefault();
    if (!blog || !userId || pending) return;
    const body = draft.trim();
    if (!remove && !body) return;
    if (remove && !window.confirm("Delete this comment?")) return;

    setPending(true);
    setError("");
    try {
      const query = remove
        ? blog.from("blog_comments").delete().eq("id", remove)
        : edit
          ? blog.from("blog_comments").update({ body }).eq("id", edit.id)
          : blog.from("blog_comments").insert({ post_id: postId, body });
      const { error: writeError } = await query.select("id").single();
      if (writeError) throw writeError;
      if (!remove || remove === edit?.id) {
        setEdit(undefined);
        setDraft("");
      }
      setVersion((current) => current + 1);
      await changed();
    } catch {
      setError("Could not save the comment change. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className={styles.comments} id="comments" aria-labelledby="comment-heading">
      <h2 id="comment-heading">Comments</h2>
      {userId ? (
        <form className={styles.editor} onSubmit={(event) => void mutate(event)}>
          <label>
            {edit ? "Edit your comment" : "Leave a comment"}
            <textarea rows={2} required maxLength={2000} value={draft} onChange={(event) => setDraft(event.target.value)} disabled={pending} />
          </label>
          <div className={styles.controls}>
            {edit && <button type="button" className="btn btn-outline" disabled={pending} onClick={() => { setEdit(undefined); setDraft(""); }}>Cancel</button>}
            <button className="btn btn-accent" disabled={pending || !draft.trim()}>{edit ? "Save comment" : "Post comment"}</button>
          </div>
        </form>
      ) : <p><button className="link-underline" onClick={() => void authenticate()}>Sign in with Google</button> to leave a comment.</p>}
      {error && <p className={styles.status} role="alert">{error}</p>}
      {loadError ? (
        <p role="alert">Could not load comments. <button className="link-underline" onClick={() => setVersion((current) => current + 1)}>Retry</button></p>
      ) : !loaded ? <p role="status">Loading comments…</p> : !comments.length && <p>No comments yet.</p>}
      {comments.length > 0 && <div className={styles.commentList}>{comments.map((comment) => (
        <div key={comment.id} className={styles.comment}>
          <strong>{comment.author}</strong>
          <p className={styles.body}>{comment.body}</p>
          {comment.user_id === userId && (
            <div className={styles.controls}>
              <button disabled={pending} onClick={() => { setEdit(comment); setDraft(comment.body); }}><Icon name="edit" size={13} /> Edit</button>
              <button disabled={pending} onClick={() => void mutate(null, comment.id)}><Icon name="delete" size={13} /> Delete</button>
            </div>
          )}
        </div>
      ))}</div>}
      {more && <button className="btn btn-outline" style={{ justifySelf: "start" }} onClick={() => setLimit((current) => current + commentPageSize)}>More comments</button>}
    </section>
  );
}
