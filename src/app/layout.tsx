import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Martian_Mono, Inter } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Semi_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hacktoberfest 2026 | AI belongs to everyone",
  description:
    "300+ in-person Fests plus a global online event, all about building with open source AI. Join a Fest near you this October.",
  keywords: [
    "Hacktoberfest",
    "Hacktoberfest 2026",
    "Open Source",
    "GitHub",
    "DigitalOcean",
    "MLH",
    "DEV",
    "Open Source AI",
  ],
  authors: [{ name: "Hacktoberfest Team" }],
  openGraph: {
    title: "Hacktoberfest 2026 | AI belongs to everyone",
    description:
      "300+ in-person Fests plus a global online event, all about building with open source AI. Join a Fest near you this October.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/pccoe-acm-logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/pccoe-acm-logo.png" },
    ],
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
      className={`${barlow.variable} ${martian.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#2e4742] text-[#10201d]">
        {children}
      </body>
    </html>
  );
}