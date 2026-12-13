import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";

import { contact, profile } from "../../data/site";
import { ThemeToggle } from "../theme/ThemeToggle";
import { TechGlyph } from "../ui/TechGlyph";

const links = [
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: <Phone size={14} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "Telegram",
    value: contact.telegram,
    href: contact.telegramUrl,
    icon: <TechGlyph icon="telegram" size={14} />,
  },
  {
    label: "GitHub",
    value: "github.com/boburov",
    href: contact.github,
    icon: <TechGlyph icon="github" size={14} />,
  },
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: <Mail size={14} strokeWidth={1.75} aria-hidden="true" />,
  },
];

export function Profile() {
  return (
    <header className="flex flex-col gap-4 sm:gap-5">
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={56}
            height={56}
            priority
            className="h-12 w-12 rounded-full border border-line-strong object-cover grayscale sm:h-14 sm:w-14"
          />
          <div className="min-w-0">
            <h1 className="text-[20px] font-semibold leading-tight tracking-[-0.02em] sm:text-[24px]">
              {profile.name}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[13px] text-fg-muted">
              {profile.role}
              <span aria-hidden="true" className="hidden text-fg-faint sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-positive" />
                {profile.availability}
              </span>
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
          <Link
            href="/start-project"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-accent px-3 text-[12.5px] font-medium text-accent-contrast transition-colors hover:bg-[color-mix(in_oklab,var(--accent)_88%,black)]"
          >
            Start a project
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <a
            href={profile.cv}
            download
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[12.5px] font-medium transition-colors hover:border-fg-faint hover:bg-bg-subtle"
          >
            <Download size={13} strokeWidth={1.75} aria-hidden="true" />
            CV
          </a>
          <ThemeToggle />
        </div>
      </div>

      <p className="text-[14px] leading-relaxed text-fg-muted">{profile.headline}</p>

      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-3 bg-bg px-3.5 py-2 transition-colors hover:bg-bg-subtle"
            >
              <span className="text-fg-faint transition-colors group-hover:text-fg">{link.icon}</span>
              <span className="t-meta hidden w-16 shrink-0 sm:block">{link.label}</span>
              <span className="truncate text-[13px] text-fg">{link.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
