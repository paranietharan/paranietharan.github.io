import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PROFILE } from "@/lib/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const linkList = PROFILE.links.map((link) => link.label).join(", ");
const title = `${PROFILE.name} | Profile Hub`;
const description = `Connect with ${PROFILE.name} across ${linkList}.`;

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: PROFILE.name,
    images: [
      {
        url: PROFILE.avatarUrl,
        width: 460,
        height: 460,
        alt: `${PROFILE.name} avatar`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [PROFILE.avatarUrl],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-indigo-500/20">
        {children}
      </body>
    </html>
  );
}
