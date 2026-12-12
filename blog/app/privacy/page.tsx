import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "../blog.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Boburov Blog",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="container policy">
      <Link href="/" className={styles.back} style={{ textDecoration: "none" }}><ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" /> Back to the blog</Link>
      <h1>Privacy Policy</h1>
      <p>You can read Boburov Blog without signing in. Google sign-in lets you comment and react to posts.</p>
      <h2>What sign-in shares</h2>
      <p>When you choose Google sign-in, Supabase Auth receives your Google account identifier, email address and basic profile information, such as your name and profile picture. It stores that information in your authentication account and uses it to establish your session. The blog uses your account identifier to associate your comments and reactions with you, and checks the verified email to determine who can publish posts.</p>
      <h2>What other readers can see</h2>
      <p>Your comments, display name and reaction totals are public. Public blog data includes an internal account identifier associated with comments and reactions. Your Google email address is used for authentication and publishing permissions and is absent from public comment and reaction records.</p>
      <h2>Where data is processed</h2>
      <p>Google provides sign-in, Supabase stores authentication and blog data, and Vercel hosts the blog. Your browser stores a Supabase session so you can stay signed in until you sign out.</p>
      <h2>Your choices</h2>
      <p>You can edit or delete your own comments and remove your reactions from the blog. Signing out ends the session in your browser. For account deletion or questions about your information, email <a href="mailto:info@boburov.uz">info@boburov.uz</a>.</p>
    </article>
  );
}
