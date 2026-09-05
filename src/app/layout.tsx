import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hacktoberfest 2026 — Step Into The Forest Sanctuary",
  description: "Experience the 13th annual global celebration of open source through an immersive first-person forest journey. Discover rules, milestones, contributor rankings, and claim your 2026 passport.",
  keywords: ["Hacktoberfest", "Hacktoberfest 2026", "Open Source", "GitHub", "DigitalOcean", "Tree-Nation", "First-Person Forest"],
  authors: [{ name: "Hacktoberfest Team" }],
  openGraph: {
    title: "Hacktoberfest 2026 — Step Into The Forest Sanctuary",
    description: "An interactive first-person spatial journey celebrating open-source code and global tree planting.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#10201D] text-[#F7F7F2] select-none">
        {children}
      </body>
    </html>
  );
}
