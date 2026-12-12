import { Box, Brain, Crown, GraduationCap, Music, PenTool } from "lucide-react";

import { interests } from "../../data/site";

const icons = [Crown, Brain, Box, PenTool, Music, GraduationCap];

export function Interests() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
      {interests.map((item, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={item.title} className="flex items-start gap-2.5 bg-bg px-3 py-2.5">
            <Icon size={14} strokeWidth={1.75} aria-hidden="true" className="mt-px shrink-0 text-fg-faint" />
            <span className="min-w-0">
              <span className="block text-[12.5px] font-medium leading-tight text-fg">{item.title}</span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-fg-faint">{item.note}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
