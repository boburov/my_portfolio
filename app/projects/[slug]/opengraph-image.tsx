import { notFound } from "next/navigation";

import { ogCard, ogSize } from "../../lib/og";
import { getProjectBySlug, projects, techLabel } from "../../data/projects";
import { profile } from "../../data/site";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  return ogCard({
    topLeft: `boburov.uz/projects/${project.slug}`,
    topRight: "Case study",
    title: project.projectName,
    subtitle: project.tagline,
    footer: `${profile.name} · ${project.usingLanguage.slice(0, 4).map(techLabel).join(" · ")}`,
  });
}
