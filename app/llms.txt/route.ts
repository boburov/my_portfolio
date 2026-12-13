import { projects } from "../data/projects";
import { about, contact, profile } from "../data/site";

export const dynamic = "force-static";

/** /llms.txt: a plain-text map of the site for AI agents, built from the same data as the pages. */
export function GET() {
  const url = profile.siteUrl;
  const body = [
    `# ${profile.name}`,
    "",
    `> ${about.intro} ${profile.availabilityDetail}.`,
    "",
    profile.summary,
    "",
    "## Pages",
    "",
    `- [Home](${url}/): profile, skills and projects`,
    `- [Start a project](${url}/start-project): project brief form, free quote within 24 hours`,
    `- [Contact](${url}/contact): message form and direct contacts`,
    `- [Writing](${url}/blog): notes on Next.js, NestJS and full-stack work`,
    `- [CV (PDF)](${url}${profile.cv})`,
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.projectName}](${url}/projects/${p.slug}): ${p.tagline}`),
    "",
    "## Profiles",
    "",
    `- [GitHub](${contact.github})`,
    `- [LinkedIn](${contact.linkedin})`,
    `- [Telegram](${contact.telegramUrl})`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
