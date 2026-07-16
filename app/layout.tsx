import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Ahmet Mert Şengöl — Software Engineer";
  const description =
    "Software engineer building backend systems, AI evaluation platforms, production automation, and open-source developer tools.";

  return {
    title,
    description,
    keywords: [
      "Ahmet Mert Şengöl",
      "software engineer",
      "backend engineer",
      "AI engineer",
      "GenAI-Bench",
      "Go",
      "Python",
      "TypeScript",
    ],
    authors: [{ name: "Ahmet Mert Şengöl" }],
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1734, height: 907, alt: "Ahmet Mert Şengöl — Backend systems, AI engineering, and production automation." }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
