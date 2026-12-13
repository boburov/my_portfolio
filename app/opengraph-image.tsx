import { ogCard, ogSize } from "./lib/og";
import { profile } from "./data/site";

export const alt = `${profile.name} — Full-Stack Developer in ${profile.location}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    topLeft: "boburov.uz",
    topRight: profile.availability,
    live: true,
    title: profile.name,
    subtitle: `Full-Stack Developer in ${profile.location}. ${profile.headline}`,
    footer: "Next.js · NestJS · PostgreSQL · Flutter · Telegram bots",
  });
}
