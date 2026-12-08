import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { Analytics } from "@vercel/analytics/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://siddharthborekar.dev"),
  title: "Siddharth Borekar - Java Full Stack Developer",
  description:
    "Portfolio of Siddharth Borekar, a passionate Java Full Stack Developer based in Pune, Maharashtra, India. Specializing in Java, Spring Boot, REST APIs, SQL, React.js, and building scalable applications.",
  keywords: [
    "Siddharth Borekar",
    "Siddharth Sharad Borekar",
    "Java Full Stack Developer",
    "Spring Boot",
    "React.js",
    "Next.js",
    "REST APIs",
    "SQL",
    "CDAC Pune",
    "Portfolio",
  ],
  authors: [{ name: "Siddharth Borekar" }],
  openGraph: {
    title: "Siddharth Borekar - Java Full Stack Developer",
    description:
      "Java Full Stack Developer portfolio showcasing projects, technical skills in Java, Spring Boot, REST APIs, SQL, and modern frontend technologies.",
    url: "https://siddharthborekar.dev",
    siteName: "Siddharth Borekar - Portfolio",
    images: [
      {
        url: "/Preview.png",
        width: 1200,
        height: 630,
        alt: "Siddharth Borekar - Java Full Stack Developer Portfolio",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} antialiased`}>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
