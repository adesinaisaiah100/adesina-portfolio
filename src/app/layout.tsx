import type { Metadata } from "next";
import {
  Archivo_Black,
  Big_Shoulders,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  weight: ["800", "900"],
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
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adesina Oluwatimileyin | AI-Forward Software Engineer",
  description:
    "AI-forward software engineer designing and building production full-stack products, agentic systems, Remote MCP tools, and embedded hardware firmware.",
  keywords: [
    "Adesina Oluwatimileyin",
    "AI-Forward Software Engineer",
    "Agentic Systems",
    "Full-Stack Engineer",
    "Next.js",
    "Python",
    "FastAPI",
    "LangGraph",
    "Remote MCP",
    "ESP32 Firmware",
  ],
  openGraph: {
    title: "Adesina Oluwatimileyin | AI-Forward Software Engineer",
    description:
      "Production full-stack products, agentic systems, Remote MCP infrastructure, and ESP32 sensor-fusion firmware.",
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
      className={`${archivoBlack.variable} ${bigShoulders.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
