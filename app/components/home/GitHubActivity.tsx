import { contact } from "../../data/site";
import { getContributions, type ContributionDay } from "../../lib/github";

const LOGIN = "boburov";
const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
const TOP = 16; // room for month labels
const LEFT = 26; // room for weekday labels

/* Five steps of gray, from "nothing" to "a lot". */
const SHADES = ["var(--gh-0)", "var(--gh-1)", "var(--gh-2)", "var(--gh-3)", "var(--gh-4)"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Groups days into Sunday-first columns, the way GitHub draws them. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];

  days.forEach((day, i) => {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (i === 0) week = Array(weekday).fill(null);
    week.push(day);
    if (weekday === 6) {
      weeks.push(week);
      week = [];
    }
  });
  if (week.length) weeks.push(week);
  return weeks;
}

/** An empty year, so the layout holds even when GitHub can't be reached. */
function emptyYear(): ContributionDay[] {
  const today = new Date();
  return Array.from({ length: 365 }, (_, i) => {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - (364 - i));
    return { date: d.toISOString().slice(0, 10), count: 0, level: 0 as const };
  });
}

export async function GitHubActivity() {
  const data = await getContributions(LOGIN);
  const days = data?.days.length ? data.days.slice(-371) : emptyYear();
  const weeks = toWeeks(days);

  const width = LEFT + weeks.length * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;

  // A month label sits over the first week that starts in that month.
  const monthLabels: { x: number; label: string }[] = [];
  weeks.forEach((week, i) => {
    const first = week.find(Boolean);
    if (!first) return;
    const m = Number(first.date.slice(5, 7)) - 1;
    const prev = monthLabels[monthLabels.length - 1];
    if (!prev || prev.label !== MONTHS[m]) {
      if (!prev || LEFT + i * STEP - prev.x > STEP * 2.5) {
        monthLabels.push({ x: LEFT + i * STEP, label: MONTHS[m] });
      }
    }
  });

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[12.5px] text-fg-muted">
          {data ? (
            <>
              <span className="font-medium text-fg">{data.total.toLocaleString("en-US")}</span>{" "}
              contributions in the last year
            </>
          ) : (
            "Contribution activity"
          )}
        </p>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline t-mono shrink-0 text-fg-faint transition-colors hover:text-fg"
        >
          @{LOGIN}
        </a>
      </div>

      <div className="mt-2.5 overflow-x-auto rounded-lg border border-line bg-bg-subtle p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full min-w-[640px]"
          role="img"
          aria-label={
            data
              ? `${data.total} GitHub contributions in the last year`
              : "GitHub contribution chart"
          }
        >
          {monthLabels.map((m) => (
            <text key={`${m.label}-${m.x}`} x={m.x} y={10} fontSize={9} style={{ fill: "var(--fg-faint)", fontFamily: "var(--font-mono)" }}>
              {m.label}
            </text>
          ))}
          {[
            ["Mon", 1],
            ["Wed", 3],
            ["Fri", 5],
          ].map(([label, row]) => (
            <text
              key={label}
              x={0}
              y={TOP + (row as number) * STEP + CELL - 1.5}
              fontSize={9}
              style={{ fill: "var(--fg-faint)", fontFamily: "var(--font-mono)" }}
            >
              {label}
            </text>
          ))}

          {weeks.map((week, wi) =>
            week.map((day, di) =>
              day ? (
                <rect
                  key={day.date}
                  x={LEFT + wi * STEP}
                  y={TOP + di * STEP}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  style={{ fill: SHADES[day.level] }}
                >
                  <title>
                    {`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                  </title>
                </rect>
              ) : null,
            ),
          )}
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-end gap-1.5 t-mono text-[11px] text-fg-faint">
        <span className="mr-1">Less</span>
        {SHADES.map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />
        ))}
        <span className="ml-1">More</span>
      </div>
    </div>
  );
}
