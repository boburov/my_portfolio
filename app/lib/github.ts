/**
 * GitHub contribution calendar for the activity chart.
 *
 * With GITHUB_TOKEN set (a classic or fine-grained token, no scopes needed)
 * this reads the official GraphQL API. Without it, it falls back to a public
 * mirror of the profile calendar. Either way the result is cached for six
 * hours, so the page stays static and fast.
 */

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionCalendar = { total: number; days: ContributionDay[] };

const REVALIDATE = 60 * 60 * 6;

const LEVELS: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fromGraphQL(login: string, token: string): Promise<ContributionCalendar | null> {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;

  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const days: ContributionDay[] = cal.weeks.flatMap(
    (w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
      })),
  );
  return { total: cal.totalContributions, days };
}

async function fromPublicMirror(login: string): Promise<ContributionCalendar | null> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${login}?y=last`, {
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;

  const json = await res.json();
  if (!Array.isArray(json?.contributions)) return null;

  return {
    total: json.total?.lastYear ?? 0,
    days: json.contributions.map((d: ContributionDay) => ({
      date: d.date,
      count: d.count,
      level: d.level,
    })),
  };
}

export async function getContributions(login: string): Promise<ContributionCalendar | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    return (token && (await fromGraphQL(login, token))) || (await fromPublicMirror(login));
  } catch {
    return null;
  }
}
