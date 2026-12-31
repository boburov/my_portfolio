import { Certificates } from "./components/home/Certificates";
import { GitHubActivity } from "./components/home/GitHubActivity";
import { Interests } from "./components/home/Interests";
import { Profile } from "./components/home/Profile";
import { ProjectFolders } from "./components/home/ProjectFolders";
import { Skills } from "./components/home/Skills";
import { Socials } from "./components/home/Socials";
import { JsonLd } from "./components/ui/JsonLd";
import { projects } from "./data/projects";
import { profile } from "./data/site";

// Rebuild the page (and the GitHub chart) at most every six hours.
export const revalidate = 21600;

function Block({
  id,
  label,
  meta,
  children,
}: {
  id: string;
  label: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-9 sm:mt-12">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 id={`${id}-title`} className="t-meta">
          {label}
        </h2>
        {meta && <span className="t-mono text-[11px] text-fg-faint">{meta}</span>}
      </div>
      {children}
    </section>
  );
}

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${profile.siteUrl}/#profilepage`,
  url: `${profile.siteUrl}/`,
  isPartOf: { "@id": `${profile.siteUrl}/#website` },
  mainEntity: { "@id": `${profile.siteUrl}/#person` },
};

export default function Home() {
  return (
    <div className="container pt-6 pb-8 sm:pt-12">
      <JsonLd data={profilePageSchema} />
      <Profile />

      <Block id="activity" label="GitHub activity">
        <GitHubActivity />
      </Block>

      <Block id="skills" label="Skills">
        <Skills />
      </Block>

      <Block id="projects" label="Projects" meta={`~/projects · ${projects.length} folders`}>
        <ProjectFolders />
      </Block>

      <Block id="certificates" label="Certificates">
        <Certificates />
      </Block>

      <Block id="interests" label="Interests">
        <Interests />
      </Block>

      <Block id="social" label="Social">
        <Socials />
      </Block>
    </div>
  );
}
