export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export const SITE_META = {
  name: "Adesina Oluwatimileyin",
  shortTitle: "Adesina Oluwatimileyin | AI-Forward Software Engineer",
  description:
    "AI-forward software engineer designing and building production full-stack products, agentic systems, Remote MCP tools, and embedded hardware firmware.",
  ogImage: "/og-image.jpg",
  ogImageAlt:
    "Adesina Oluwatimileyin — AI-Forward Software Engineer (Agentic Systems & Full-Stack Architecture)",
} as const;
