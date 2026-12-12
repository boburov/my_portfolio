import { stackGroups } from "../../data/site";
import { TechGlyph } from "../ui/TechGlyph";

/** Every technology as one small cell in a bordered grid, grouped by row. */
export function Skills() {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      {stackGroups.map((group) => (
        <div
          key={group.title}
          className="grid border-b border-line last:border-b-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
        >
          <div className="t-meta flex items-center border-b border-line bg-bg-subtle px-3.5 py-2 sm:border-r sm:border-b-0 sm:px-4 sm:py-2.5">
            {group.title}
          </div>
          <ul className="grid grid-cols-2 gap-px bg-line md:grid-cols-3">
            {group.items.map((tech) => (
              <li
                key={tech.name}
                className="flex items-center gap-2 bg-bg px-3 py-[7px] text-[12.5px] text-fg-muted sm:py-2 sm:text-[13px]"
                title={tech.note}
              >
                <span className="text-fg-faint">
                  <TechGlyph icon={tech.icon} size={13} />
                </span>
                <span className="truncate">{tech.name}</span>
              </li>
            ))}
            {/* Fill the last row so the grid lines stay unbroken. */}
            {Array.from({ length: (3 - (group.items.length % 3)) % 3 }).map((_, i) => (
              <li key={`pad-${i}`} aria-hidden="true" className="hidden bg-bg md:block" />
            ))}
            {group.items.length % 2 === 1 && (
              <li aria-hidden="true" className="bg-bg md:hidden" />
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
