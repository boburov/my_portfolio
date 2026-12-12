import Image from "next/image";
import Link from "next/link";

import { projects } from "../../data/projects";

/** Each project lives in a folder; hovering lifts the screenshot out of it. */
export function ProjectFolders() {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-5">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={`/projects/${project.slug}`}
            className="folder"
            aria-label={`Open ${project.projectName}`}
          >
            <span className="folder-back" aria-hidden="true" />
            <span className="folder-paper" aria-hidden="true">
              <Image
                src={project.img}
                alt=""
                fill
                sizes="(max-width: 640px) 45vw, 240px"
                className="object-cover object-top"
              />
            </span>
            <span className="folder-front">
              <span className="truncate text-[13px] font-semibold sm:text-[14px] tracking-[-0.01em] text-fg">
                {project.projectName}
              </span>
              <span className="t-mono mt-0.5 flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap text-[11px] text-fg-faint">
                <span className="shrink-0">{project.year.split(" ")[0]}</span>
                <span aria-hidden="true">·</span>
                <span className={`truncate ${project.badge ? "text-fg-muted" : ""}`}>
                  {project.badge ?? project.status}
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
