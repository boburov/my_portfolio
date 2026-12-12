import { profile } from "../data/site";

export function Footer() {
  return (
    <footer className="container mt-4">
      <div className="flex flex-col gap-1 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-mono text-[12px] text-fg-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="t-mono text-[12px] text-fg-faint">{profile.location} · Open to remote</p>
      </div>
    </footer>
  );
}
