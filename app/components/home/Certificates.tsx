import { ArrowUpRight, Award } from "lucide-react";

import { certificates } from "../../data/site";

/** Certificates as rows; each opens the original PDF. */
export function Certificates() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
      {certificates.map((c) => (
        <li key={c.href}>
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 bg-bg px-3 py-2.5 transition-colors hover:bg-bg-subtle"
          >
            <Award size={15} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-fg-faint transition-colors group-hover:text-fg" />
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-medium leading-tight text-fg">{c.title}</span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-fg-faint">{c.note}</span>
            </span>
            <span className="t-mono flex shrink-0 items-center gap-1 text-[11px] text-fg-faint transition-colors group-hover:text-fg">
              PDF
              <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
