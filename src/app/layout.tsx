import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  Big_Shoulders,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SOCIALS } from "@/data/projects";
import { getSiteUrl, SITE_META } from "@/lib/site";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  weight: ["900"],
  subsets: ["latin"],
  variable: "--font-tall",
  display: "swap",
  adjustFontFallback: false,
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_META.shortTitle,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  applicationName: SITE_META.name,
  authors: [{ name: SITE_META.name, url: SOCIALS.github }],
  creator: SITE_META.name,
  publisher: SITE_META.name,
  category: "technology",
  keywords: [
    "Adesina Oluwatimileyin",
    "Adesina Isaiah",
    "AI-Forward Software Engineer",
    "Agentic Systems",
    "Full-Stack Engineer",
    "Full-Stack Architecture",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "LangGraph",
    "Remote MCP",
    "Embedded Systems",
    "ESP32 Firmware",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_META.name,
    title: SITE_META.shortTitle,
    description:
      "Production full-stack products, agentic systems, Remote MCP infrastructure, and ESP32 sensor-fusion firmware.",
    images: [
      {
        url: SITE_META.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_META.ogImageAlt,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.shortTitle,
    description:
      "Production full-stack products, agentic systems, Remote MCP infrastructure, and ESP32 sensor-fusion firmware.",
    images: [
      {
        url: SITE_META.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_META.ogImageAlt,
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: SITE_META.name,
      alternateName: "Adesina Isaiah",
      jobTitle: "AI-Forward Software Engineer",
      description: SITE_META.description,
      url: siteUrl,
      image: `${siteUrl}${SITE_META.ogImage}`,
      email: `mailto:${SOCIALS.email}`,
      sameAs: [SOCIALS.github, SOCIALS.linkedin],
      knowsAbout: [
        "Full-Stack Software Engineering",
        "Agentic AI Systems",
        "Model Context Protocol (MCP)",
        "Next.js",
        "TypeScript",
        "Python",
        "FastAPI",
        "ESP32 Embedded Firmware",
      ],
    },
    {
      "@type": "WebSite",
      name: SITE_META.shortTitle,
      url: siteUrl,
      description: SITE_META.description,
      author: {
        "@type": "Person",
        name: SITE_META.name,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${bigShoulders.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
