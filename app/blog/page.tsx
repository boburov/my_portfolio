import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import posts from "./posts.json";
import { ThemeToggle } from "../components/theme/ThemeToggle";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on building and shipping software — Next.js, NestJS, TypeScript and the day-to-day of full-stack work.",
  alternates: { canonical: "/blog" },
};

const BLOG_URL = "https://blog.boburov.uz";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="container pt-6 pb-8 sm:pt-12">
      <header className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="t-mono inline-flex items-center gap-1.5 text-[12px] text-fg-faint transition-colors hover:text-fg"
        >
          <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
          boburov.uz
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={BLOG_URL}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[12.5px] font-medium transition-colors hover:border-fg-faint hover:bg-bg-subtle"
          >
            Full blog
            <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </header>

      <div className="mt-8 sm:mt-10">
        <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.02em]">Writing</h1>
        <p className="mt-1 text-[14px] leading-relaxed text-fg-muted">
          Short pieces on building, debugging and shipping. Less noise, more signal.
        </p>
      </div>

      <section aria-labelledby="posts-title" className="mt-9 sm:mt-12">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 id="posts-title" className="t-meta">
            Posts
          </h2>
          <span className="t-mono text-[11px] text-fg-faint">{sorted.length} notes</span>
        </div>

        <ul className="grid gap-3">
          {sorted.map((post) => (
            <li key={post.id}>
              <article className="grid gap-2 rounded-lg border border-line px-4 py-4 transition-colors hover:border-line-strong sm:px-5">
                <p className="t-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true"> · </span>
                  {post.readTime} min read
                </p>
                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em]">
                  {post.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-fg-muted">{post.excerpt}</p>
                <p className="t-mono text-[11px] text-fg-faint">{post.tags.join(" · ")}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
