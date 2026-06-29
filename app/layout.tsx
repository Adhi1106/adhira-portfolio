import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://adhirapraveen.dev"),
  title: "Adhira Praveen — AI & ML Student · Web Developer",
  description:
    "Portfolio of Adhira Praveen, a B.Tech AI & Machine Learning student and web developer based in Bengaluru. AI-powered apps, interactive websites, and creative experiments.",
  keywords: [
    "Adhira Praveen",
    "AI ML student",
    "web developer",
    "portfolio",
    "Bengaluru",
    "machine learning",
    "Next.js",
  ],
  authors: [{ name: "Adhira Praveen" }],
  openGraph: {
    title: "Adhira Praveen — AI & ML Student · Web Developer",
    description:
      "AI-powered apps, interactive websites, and creative experiments by Adhira Praveen.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adhira Praveen — AI & ML Student · Web Developer",
    description:
      "AI-powered apps, interactive websites, and creative experiments.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1a1418",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-display: "Fraunces", serif;
            --font-sans: "Inter", system-ui, sans-serif;
            --font-mono: "JetBrains Mono", monospace;
          }
        `}</style>
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
