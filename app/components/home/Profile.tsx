import Image from "next/image";
import { Download, Mail, Phone } from "lucide-react";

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
    <header className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={72}
            height={72}
            priority
            className="h-14 w-14 rounded-full sm:h-[72px] sm:w-[72px] border border-line-strong object-cover grayscale"
          />
          <div className="min-w-0">
            <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] sm:text-[30px]">
              {profile.name}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-fg-muted">
              {profile.role}
              <span aria-hidden="true" className="hidden text-fg-faint sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-positive" />
                {profile.availability}
              </span>
            </p>
          </div>
        </div>
        <ThemeToggle className="shrink-0 self-end sm:self-auto" />
      </div>

      <p className="text-[15px] leading-relaxed text-fg-muted">{profile.headline}</p>

      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-3 bg-bg px-4 py-2.5 transition-colors sm:py-3 hover:bg-bg-subtle"
            >
              <span className="text-fg-faint transition-colors group-hover:text-fg">{link.icon}</span>
              <span className="t-meta hidden w-16 shrink-0 sm:block">{link.label}</span>
              <span className="truncate text-[13.5px] text-fg">{link.value}</span>
            </a>
          </li>
        ))}
      </ul>

      <a href={profile.cv} download className="btn btn-outline h-10 w-full px-3.5 text-[13px] sm:h-9 sm:w-auto sm:self-start">
        <Download size={14} strokeWidth={1.75} aria-hidden="true" />
        Download CV
      </a>
    </header>
  );
}
