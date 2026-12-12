import { Box, Brain, Crown, GraduationCap, Music, PenTool } from "lucide-react";

import { interests } from "../../data/site";

const icons = [Crown, Brain, Box, PenTool, Music, GraduationCap];

export function Interests() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
      {interests.map((item, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={item.title} className="flex flex-col gap-2 bg-bg px-3.5 py-3.5">
            <Icon size={15} strokeWidth={1.75} aria-hidden="true" className="text-fg-faint" />
            <span className="text-[13px] font-medium leading-tight text-fg">{item.title}</span>
            <span className="text-[12px] leading-snug text-fg-faint">{item.note}</span>
          </li>
        );
      })}
    </ul>
  );
}
