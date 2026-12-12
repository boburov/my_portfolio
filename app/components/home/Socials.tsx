import { Linkedin } from "lucide-react";

import { socialProfiles } from "../../data/site";
import { TechGlyph } from "../ui/TechGlyph";

/** Social profiles as a compact grid: two columns on phones, three on desktop. */
export function Socials() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
      {socialProfiles.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-center gap-2.5 bg-bg px-3 py-2 transition-colors hover:bg-bg-subtle"
          >
            <span className="text-fg-faint transition-colors group-hover:text-fg">
              {s.icon === "linkedin" ? (
                <Linkedin size={15} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <TechGlyph icon={s.icon} size={15} />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-medium leading-tight text-fg">{s.label}</span>
              <span className="t-mono block truncate text-[11px] leading-tight text-fg-faint">{s.handle}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
