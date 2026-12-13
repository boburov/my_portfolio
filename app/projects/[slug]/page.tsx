import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";

import { getProjectBySlug, projects, techLabel } from "../../data/projects";
import { contact, profile } from "../../data/site";
import { JsonLd } from "../../components/ui/JsonLd";
import { Reveal } from "../../components/ui/Reveal";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Gallery } from "./Gallery";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const description = `${project.tagline}. Case study: the problem, what was built, results and stack.`;

  return {
    title: { absolute: project.seoTitle },
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    // og:image comes from ./opengraph-image.tsx
    openGraph: {
      type: "article",
      title: `${project.projectName} — ${project.role}`,
      description,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();


  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const links = [
    project.netlify && { label: "Live site", href: project.netlify },
    project.playStoreUrl && { label: "Google Play", href: project.playStoreUrl },
    project.appStoreUrl && { label: "App Store", href: project.appStoreUrl },
    project.gitHb && { label: "GitHub", href: project.gitHb },
  ].filter(Boolean) as { label: string; href: string }[];

  const facts = [
    { label: "Year", value: project.year },
    ...(project.duration ? [{ label: "Duration", value: project.duration }] : []),
    ...project.results.map((r) => ({ label: r.label, value: r.value })),
  ];

  const url = `${profile.siteUrl}/projects/${project.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.projectName,
        description: project.tagline,
        url,
        creator: { "@id": `${profile.siteUrl}/#person` },
        keywords: project.usingLanguage.map(techLabel).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${profile.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: project.projectName, item: url },
        ],
      },
    ],
  };

  return (
    <article className="container pt-10 pb-16 sm:pt-14">
      <JsonLd data={schema} />
      {/* Path bar: reads like the folder you just opened */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4">
        <ol className="t-mono flex min-w-0 items-center gap-1.5 text-[12px] text-fg-faint">
          <li>
            <Link href="/#projects" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
              <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
              ~/projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-fg" aria-current="page">
            {project.slug}
          </li>
        </ol>
        <StatusBadge status={project.status} />
      </nav>

      <header className="mt-10">
        <p className="t-meta">{project.role}</p>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
          {project.projectName}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">{project.tagline}</p>

        {links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-2">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn h-9 px-3.5 text-[13px] ${i === 0 ? "btn-accent" : "btn-outline"}`}
              >
                {link.label === "GitHub" && <Github size={14} strokeWidth={1.75} aria-hidden="true" />}
                {link.label}
                {link.label !== "GitHub" && (
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mt-10">
        <Gallery images={project.images} name={project.projectName} />
      </div>

      {/* Facts and results as one grid */}
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end bg-bg px-4 py-3.5">
            <dt className="t-mono mt-1 text-[11px] leading-snug text-fg-faint">{fact.label}</dt>
            <dd className="text-[17px] font-semibold tracking-[-0.01em]">{fact.value}</dd>
          </div>
        ))}
        {/* Pad the last row so no empty gray cell shows through. */}
        {Array.from({ length: (4 - (facts.length % 4)) % 4 }).map((_, i) => (
          <div
            key={`pad-${i}`}
            aria-hidden="true"
            className={`bg-bg ${i < facts.length % 2 ? "" : "hidden sm:block"}`}
          />
        ))}
      </dl>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.usingLanguage.map((tech) => (
          <span
            key={tech}
            className="t-mono rounded border border-line bg-bg-subtle px-2 py-0.5 text-[11.5px] text-fg-muted"
          >
            {techLabel(tech)}
          </span>
        ))}
      </div>

      <div className="mt-14 space-y-12">
        <Reveal>
          <h2 className="t-meta">The problem</h2>
          <p className="mt-4 text-[16px] leading-relaxed">{project.problem}</p>
        </Reveal>

        <Reveal>
          <h2 className="t-meta">Overview</h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-fg-muted">{project.longDescription}</p>
        </Reveal>

        {project.features.length > 0 && (
          <Reveal>
            <h2 className="t-meta">What it does</h2>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {project.features.map((feature, i) => (
                <li key={i} className="flex gap-3 bg-bg px-4 py-3 text-[14px] leading-relaxed text-fg-muted">
                  <span className="t-mono text-[11px] leading-[2] text-fg-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {feature}
                </li>
              ))}
              {project.features.length % 2 === 1 && (
                <li aria-hidden="true" className="hidden bg-bg sm:block" />
              )}
            </ul>
          </Reveal>
        )}

        {project.challenges.length > 0 && (
          <Reveal>
            <h2 className="t-meta">Challenges and solutions</h2>
            <ul className="mt-5 space-y-4">
              {project.challenges.map((challenge, i) => (
                <li
                  key={i}
                  className="border-l-2 border-line-strong pl-4 text-[15px] leading-relaxed text-fg-muted"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>

      <div className="mt-16 flex flex-col gap-4 rounded-lg border border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0">
          <span className="block text-[16px] font-semibold">Need something similar built?</span>
          <span className="mt-1 block text-[14px] text-fg-muted">
            Tell me about it on Telegram: {contact.telegram}
          </span>
        </p>
        <a
          href={contact.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-accent h-9 shrink-0 self-start px-3.5 text-[13px] sm:self-auto"
        >
          Message me
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      {/* Next folder */}
      <Link
        href={`/projects/${next.slug}`}
        className="group mt-3 flex items-center justify-between gap-4 rounded-lg border border-line bg-bg-subtle px-5 py-4 transition-colors hover:border-line-strong"
      >
        <span className="min-w-0">
          <span className="t-meta">Next project</span>
          <span className="mt-1 block truncate text-[16px] font-semibold">{next.projectName}</span>
        </span>
        <ArrowRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 text-fg-faint transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
        />
      </Link>
    </article>
  );
}
