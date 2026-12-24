import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";

const display = Anybody({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"] });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const mono = Martian_Mono({ variable: "--font-mono", subsets: ["latin"], axes: ["wdth"] });

const title = "Aaditya Mohan, full-stack engineer";
const description =
  "I build the software behind the counter: point of sale, self-serve kiosks and device financing. React, TypeScript, Node.js and Claude.";

export const metadata: Metadata = {
  // Netlify sets URL at build time
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#15143a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
