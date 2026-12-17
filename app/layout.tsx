import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { person } from "@/content/portfolio";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import "./globals.css";

/**
 * One display family at one weight, as the type scale does the work. The mono
 * is kept for labels and numerals only.
 */
const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-grotesk",
  display: "swap",
});

const azeretMono = localFont({
  src: [{ path: "../public/fonts/azeret-mono.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-azeret-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

const fullName = `${person.firstName} ${person.lastName}`;

export const metadata: Metadata = {
  /** Set NEXT_PUBLIC_SITE_URL in Vercel so social images resolve absolutely. */
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: `${fullName} — ${person.role}`,
  description: person.summary,
  openGraph: {
    title: `${fullName} — ${person.role}`,
    description: person.summary,
    type: "website",
    images: [{ url: person.portrait }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0806",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${azeretMono.variable}`}
    >
      <head>
        {/* Without JS nothing observes [data-reveal], so release them all. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-(--radius-pill) focus:bg-bone focus:px-4 focus:py-2 focus:text-soot"
        >
          Skip to content
        </a>
        <MotionRoot />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
