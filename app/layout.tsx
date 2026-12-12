import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { person } from "@/content/portfolio";
import "./globals.css";

const barlowCondensed = localFont({
  src: [
    { path: "../public/fonts/barlow-condensed--500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/barlow-condensed--600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/barlow-condensed--700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
  fallback: ["Arial Narrow", "sans-serif"],
});

const azeretMono = localFont({
  src: [{ path: "../public/fonts/azeret-mono.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-azeret-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

const fullName = `${person.firstName} ${person.lastName}`;

export const metadata: Metadata = {
  title: `${fullName} — ${person.role}`,
  description: person.summary,
  openGraph: {
    title: `${fullName} — ${person.role}`,
    description: person.summary,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1512",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${azeretMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
