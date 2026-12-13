import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";

import "./style/globals.css";
import { Footer } from "./components/Footer";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import { ThemeScript } from "./components/theme/ThemeScript";
import { JsonLd } from "./components/ui/JsonLd";
import { contact, profile } from "./data/site";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-src",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono-src",
});

const GOOGLE_TAG_ID = "AW-18504146074";

// Under 60 / 160 characters so search results show them whole.
const title = `${profile.name} — Full-Stack Developer in ${profile.location}`;
const description =
  "Full-stack developer in Uzbekistan building web apps, mobile apps and Telegram bots with Next.js, NestJS and Flutter. Open to remote and freelance work.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: profile.brand,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Boburov Shukurillo",
    "Full-stack developer",
    "Software engineer Uzbekistan",
    "Next.js developer",
    "NestJS developer",
    "React developer",
    "Flutter developer",
    "PostgreSQL Prisma",
    "Remote full-stack developer",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  other: {
    "google-site-verification": "MaugEz5g-WDQQUU6ft4Q4Lf5dFcTSjwdDyJA1UKPo64",
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  // og:image comes from ./opengraph-image.tsx
  openGraph: {
    type: "profile",
    title,
    description,
    url: profile.siteUrl,
    siteName: profile.brand,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@boburov_sh",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/**
 * Site-wide graph: one Person and one WebSite with stable @ids that the
 * homepage ProfilePage and the project pages point back to.
 */
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: `${profile.siteUrl}/`,
      name: profile.brand,
      inLanguage: "en",
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      alternateName: "Shukurillo Boburov",
      url: `${profile.siteUrl}/`,
      image: profile.avatar,
      jobTitle: profile.role,
      description,
      email: contact.email,
      telephone: contact.phone,
      address: { "@type": "PostalAddress", addressCountry: "UZ" },
      sameAs: [
        contact.github,
        contact.linkedin,
        contact.telegramUrl,
        contact.instagram,
        contact.youtube,
        contact.x,
        contact.chess,
      ],
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "Prisma",
        "Flutter",
        "Dart",
        "Docker",
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        <JsonLd data={siteSchema} />
        {/* Google tag (gtag.js). Loads after hydration so it doesn't block the first paint;
            LeadForm's generate_lead event only fires later, on submit. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`}
        </Script>
      </body>
    </html>
  );
}
