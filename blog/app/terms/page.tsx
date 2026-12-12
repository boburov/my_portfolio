import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "../blog.module.css";

export const metadata: Metadata = {
  title: "Terms of Use | Boburov Blog",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="container policy">
      <Link href="/" className={styles.back} style={{ textDecoration: "none" }}><ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" /> Back to the blog</Link>
      <h1>Terms of Use</h1>
      <p>Boburov Blog publishes personal notes about software and related topics. Posts are freely available to read.</p>
      <h2>Comments and reactions</h2>
      <p>Sign in with your own Google account to comment or react. Comments appear publicly with your display name. Keep comments relevant to the post and avoid spam, harassment, impersonation and sharing someone else’s private information.</p>
      <h2>Your contributions</h2>
      <p>Share only material you have permission to post. You can edit or delete your own comments and remove your reactions.</p>
      <p>See the <Link href="/privacy">Privacy Policy</Link> for information about Google sign-in and public data. For questions, email <a href="mailto:info@boburov.uz">info@boburov.uz</a>.</p>
    </article>
  );
}
