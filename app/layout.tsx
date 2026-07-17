import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const title = "Ahmet Mert Şengöl — Software Engineer";
const description =
  "Software engineer building backend systems, AI evaluation platforms, production automation, and open-source developer tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmertsengol.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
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
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1734,
        height: 907,
        alt: "Ahmet Mert Şengöl — Backend systems, AI engineering, and production automation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
