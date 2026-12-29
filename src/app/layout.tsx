import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MavroNex Solutions — Software, AI & Digital Product Engineering",
  description:
    "MavroNex Solutions is a modern software engineering startup led by Meherin Jahan (CEO) and Rakib Hasan Shuvo (CTO). We build scalable web apps, SaaS platforms, AI/ML tools, and mobile products.",
  keywords: [
    "MavroNex Solutions",
    "Meherin Jahan",
    "Rakib Hasan Shuvo",
    "Software Startup Bangladesh",
    "Next.js Agency",
    "Full-Stack Development",
    "AI Solutions",
    "SaaS Engineering",
  ],
  openGraph: {
    title: "MavroNex Solutions — Engineering Tomorrow's Digital Products",
    description:
      "Full-stack web applications, AI-powered platforms, SaaS systems, and mobile software crafted by MavroNex Solutions.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-canvas text-ink selection:bg-cobalt/15">
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
