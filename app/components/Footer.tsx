import Link from "next/link";

import { profile } from "../data/site";

const links = [
  { label: "Start a project", href: "/start-project" },
  { label: "Contact", href: "/contact" },
  { label: "Writing", href: "/blog" },
];

export function Footer() {
  return (
    <footer className="container mt-4">
      <div className="border-t border-line py-5">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="t-mono inline-flex min-h-6 items-center text-[12px] text-fg-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-mono text-[12px] text-fg-faint">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="t-mono text-[12px] text-fg-faint">{profile.location} · Open to remote</p>
        </div>
      </div>
    </footer>
  );
}
