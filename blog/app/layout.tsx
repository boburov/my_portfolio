import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeProvider } from "./theme/ThemeProvider";
import { ThemeScript } from "./theme/ThemeScript";
import styles from "./blog.module.css";
import "./globals.css";

// Same type pairing as boburov.uz.
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans-src" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono-src",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blog.boburov.uz"),
  title: "Blog — Boburov Shukurillo",
  description: "Notes and updates from Boburov Shukurillo.",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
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
          <a href="#main" className="skip-link">Skip to content</a>
          <main id="main">{children}</main>
          <footer className="container">
            <div className={styles.footer}>
              <p>© {new Date().getFullYear()} Boburov Shukurillo</p>
              <nav aria-label="Legal">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <a href="https://www.boburov.uz/">boburov.uz</a>
              </nav>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
