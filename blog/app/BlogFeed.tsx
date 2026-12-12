"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { blog, pageSize, type Post } from "./data";
import { PostCard } from "./PostCard";
import { PostEditor } from "./PostEditor";
import archive from "./posts.json";
import styles from "./blog.module.css";
import { ThemeToggle } from "./theme/ThemeToggle";

const archivePosts: Post[] = [...archive].reverse().map((post) => ({
  id: String(post.id),
  body: `${post.title}\n\n${post.excerpt}`,
  created_at: post.date,
  image_path: null,
  comment_count: 0,
  reaction_counts: {},
  my_reaction: null,
}));

const returnToPost = "blog:return-to-post";

export function BlogFeed({ postId }: { postId?: string }) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [ownerId, setOwnerId] = useState<string>();
  const [authPending, setAuthPending] = useState(false);
  const [authError, setAuthError] = useState("");
  const [posts, setPosts] = useState<Post[]>(blog ? [] : archivePosts.filter((post) => !postId || post.id === postId));
  const [loading, setLoading] = useState(!!blog);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const latestRead = useRef(0);
  const userId = session?.user.id;
  const invalidateRead = useCallback(() => { latestRead.current++; }, []);

  useEffect(() => {
    if (!blog) return;
    const url = new URL(window.location.href);
    const fragment = new URLSearchParams(url.hash.slice(1));
    const failedSignIn = url.searchParams.has("error") || fragment.has("error");
    const { data } = blog.auth.onAuthStateChange((event, next) => {
      if (event === "INITIAL_SESSION" && failedSignIn) {
        setAuthError("Google sign-in failed. Try again.");
        window.history.replaceState(null, "", url.pathname);
      }
      if (event === "INITIAL_SESSION") {
        const destination = sessionStorage.getItem(returnToPost);
        sessionStorage.removeItem(returnToPost);
        if (next && !postId && destination?.startsWith("/posts/")) router.replace(destination);
      }
      setSession(next);
      setAuthReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, [postId, router]);

  useEffect(() => {
    if (!blog || !userId) return;
    let active = true;
    void blog.rpc("blog_can_publish").then(({ data }) => {
      if (active) setOwnerId(data === true ? userId : undefined);
    });
    return () => { active = false; };
  }, [userId]);

  const read = useCallback(async (targetPage: number) => {
    if (!blog) return;
    const request = ++latestRead.current;
    const start = targetPage * pageSize;
    const query = blog.from("blog_feed").select("*");
    const { data, error } = await (postId
      ? query.eq("id", postId).limit(1)
      : query.order("created_at", { ascending: false }).order("id", { ascending: false })
        .range(start, start + pageSize));
    if (request !== latestRead.current) return;
    setFailed(!!error);
    setLoading(false);
    if (!data) return;
    if (!data.length && targetPage > 0) {
      setPage(targetPage - 1);
      return;
    }
    setPosts(data.slice(0, pageSize));
    setHasNext(data.length > pageSize);
  }, [postId]);

  useEffect(() => {
    let active = true;
    if (authReady) void Promise.resolve().then(() => {
      if (active) return read(page);
    });
    return () => {
      active = false;
      invalidateRead();
    };
  }, [authReady, userId, page, read, invalidateRead]);

  async function authenticate() {
    if (!blog || authPending) return;
    setAuthPending(true);
    setAuthError("");
    try {
      if (session) {
        const { error } = await blog.auth.signOut({ scope: "local" });
        if (error) throw error;
        setOwnerId(undefined);
      } else {
        if (postId) sessionStorage.setItem(returnToPost, `/posts/${postId}`);
        else sessionStorage.removeItem(returnToPost);
        const { error } = await blog.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: `${window.location.origin}/` },
        });
        if (error) throw error;
        return;
      }
    } catch {
      setAuthError(session ? "Could not sign out. Try again." : "Google sign-in failed. Try again.");
    }
    setAuthPending(false);
  }

  function changePage(next: number) {
    setLoading(true);
    setPage(next);
  }

  const canPublish = !!userId && userId === ownerId;

  const header = (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <Image src="https://avatars.githubusercontent.com/u/137058543?v=4" width={56} height={56} alt="" priority />
        <div>
          {postId ? <div className={styles.name}>Boburov Blog</div> : <h1>Boburov Blog</h1>}
          <p>Notes on building for the web</p>
        </div>
      </Link>
      <div className={styles.actions}>
        <a className="pill" href="https://www.boburov.uz/">Portfolio <Icon name="external" size={13} /></a>
        {blog && (
          <button className="pill" disabled={!authReady || authPending} onClick={() => void authenticate()}
            title={session ? "Sign out" : "Sign in with Google"}>
            <Icon name={session ? "signOut" : "signIn"} size={13} />
            {session ? "Sign out" : "Sign in"}
          </button>
        )}
        <ThemeToggle />
      </div>
    </header>
  );

  return (
    <div className={`container ${styles.page}`}>
      {header}
      {!postId && (
        <p className={styles.lead}>A personal blog about software, side projects, and what I learn along the way.</p>
      )}
      <section className={styles.block} id={postId ? undefined : "posts"} aria-label={postId ? undefined : "Posts"}>
        <div className={styles.blockHead}>
          {postId
            ? <Link className={styles.back} href="/#posts"><Icon name="left" size={13} /> All posts</Link>
            : <h2 className="t-meta">Posts</h2>}
          {!postId && !loading && posts.length > 0 && <span>{page ? `page ${page + 1}` : "latest"}</span>}
        </div>
        <div className={styles.feed}>
          {authError && <p className={styles.notice} role="alert">{authError}</p>}
          {!postId && canPublish && <PostEditor done={async () => {
            if (page) changePage(0);
            else await read(0);
          }} />}
          {failed && <p className={styles.notice} role="alert">Could not load {postId ? "the post" : "posts"}. <button className="link-underline" onClick={() => void read(page)}>Retry</button></p>}
          {loading ? <p className={styles.status} role="status">Loading {postId ? "post" : "posts"}…</p> : !failed && !posts.length && <p className={styles.status}>{postId ? "This post is unavailable." : "No posts yet."}</p>}
          {!loading && posts.map((post) => (
            <PostCard key={`${post.id}-${userId ?? "guest"}`} post={post} userId={userId} owner={canPublish} live={!!blog} detail={!!postId} authenticate={authenticate} refresh={() => read(page)} />
          ))}
        </div>
        {!loading && !postId && (page > 0 || hasNext) && (
          <nav className={styles.pager} aria-label="Blog pages">
            <button className="btn btn-outline" disabled={!page} onClick={() => changePage(page - 1)}><Icon name="left" size={13} /> Newer</button>
            <button className="btn btn-outline" disabled={!hasNext} onClick={() => changePage(page + 1)}>Older <Icon name="right" size={13} /></button>
          </nav>
        )}
      </section>
    </div>
  );
}
