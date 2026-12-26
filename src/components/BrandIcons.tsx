"use client";

import React from "react";
import { Icon } from "@iconify/react";
import type { AgentToolName } from "@/data/projects";

export function BrandGlyph({ name, size = 18 }: { name: string; size?: number }) {
  switch (name) {
    case "Antigravity IDE":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L21 20H16.6L12 11.2L7.4 20H3L12 3Z" fill="#ffffff" />
          <circle cx="12" cy="17.6" r="2.2" fill="#818cf8" />
        </svg>
      );
    case "Antigravity CLI":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 7L11 12L5 17" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 17H19" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "T3 Code":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" stroke="#ffffff" strokeWidth="1.8" />
          <text
            x="12"
            y="15.5"
            fill="#ffffff"
            fontFamily="var(--font-body), sans-serif"
            fontSize="9.5"
            fontWeight="800"
            textAnchor="middle"
          >
            T3
          </text>
        </svg>
      );
    case "Kiro":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 4V20M18 4L10 12L18 20" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "OpenCode":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#f4f4f6" strokeWidth="2.1" />
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" fill="#94a3b8" />
        </svg>
      );
    case "Qoder":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11.5" cy="11.5" r="7" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M16 16L20.5 20.5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "Claude Code":
      return <Icon icon="simple-icons:anthropic" width={size - 1} style={{ color: "#f59e0b" }} />;
    case "Codex":
    case "OpenAI Codex":
      return <Icon icon="simple-icons:openai" width={size} style={{ color: "#ffffff" }} />;
    case "Arduino IDE":
      return <Icon icon="simple-icons:arduino" width={size + 1} style={{ color: "#2dd4bf" }} />;
    case "Next.js":
      return <Icon icon="simple-icons:nextdotjs" width={size} style={{ color: "#ffffff" }} />;
    case "TypeScript":
      return <Icon icon="simple-icons:typescript" width={size - 1} style={{ color: "#38bdf8" }} />;
    case "JavaScript":
      return <Icon icon="simple-icons:javascript" width={size - 1} style={{ color: "#facc15" }} />;
    case "Python":
      return <Icon icon="simple-icons:python" width={size} style={{ color: "#facc15" }} />;
    case "Go":
      return <Icon icon="simple-icons:go" width={size + 3} style={{ color: "#22d3ee" }} />;
    case "C++":
      return <Icon icon="simple-icons:cplusplus" width={size} style={{ color: "#60a5fa" }} />;
    case "SQL":
      return <Icon icon="simple-icons:postgresql" width={size} style={{ color: "#93c5fd" }} />;
    case "React 19":
      return <Icon icon="simple-icons:react" width={size} style={{ color: "#38bdf8" }} />;
    case "Tailwind CSS":
      return <Icon icon="simple-icons:tailwindcss" width={size} style={{ color: "#38bdf8" }} />;
    case "FastAPI":
      return <Icon icon="simple-icons:fastapi" width={size} style={{ color: "#34d399" }} />;
    case "Flask":
      return <Icon icon="simple-icons:flask" width={size} style={{ color: "#ffffff" }} />;
    case "Hono":
      return <Icon icon="simple-icons:hono" width={size} style={{ color: "#fb923c" }} />;
    case "LangGraph":
      return <Icon icon="simple-icons:langchain" width={size} style={{ color: "#34d399" }} />;
    case "Google GenAI SDK":
      return <Icon icon="simple-icons:googlegemini" width={size} style={{ color: "#60a5fa" }} />;
    case "Vercel AI SDK":
    case "Vercel":
      return <Icon icon="simple-icons:vercel" width={size - 2} style={{ color: "#ffffff" }} />;
    case "GSAP + Lenis":
      return <Icon icon="simple-icons:greensock" width={size} style={{ color: "#4ade80" }} />;
    case "AWS":
      return <Icon icon="simple-icons:amazonwebservices" width={size + 2} style={{ color: "#fb923c" }} />;
    case "Google Cloud":
      return <Icon icon="simple-icons:googlecloud" width={size} style={{ color: "#60a5fa" }} />;
    case "Microsoft Azure":
      return <Icon icon="devicon:azure" width={size} />;
    case "Supabase":
      return <Icon icon="simple-icons:supabase" width={size - 1} style={{ color: "#34d399" }} />;
    case "Redis":
      return <Icon icon="simple-icons:redis" width={size} style={{ color: "#f87171" }} />;
    case "Cloudflare Workers / D1":
      return <Icon icon="simple-icons:cloudflare" width={size} style={{ color: "#fb923c" }} />;
    case "Railway":
      return <Icon icon="simple-icons:railway" width={size - 1} style={{ color: "#ffffff" }} />;
    case "Render":
      return <Icon icon="simple-icons:render" width={size - 1} style={{ color: "#ffffff" }} />;
    case "Docker":
      return <Icon icon="simple-icons:docker" width={size} style={{ color: "#38bdf8" }} />;
    case "Qdrant Vector DB":
      return <Icon icon="lucide:database" width={size} style={{ color: "#a5b4fc" }} />;
    case "Remote MCP":
      return <Icon icon="lucide:network" width={size} style={{ color: "#c4b5fd" }} />;
    case "Git & GitHub":
      return <Icon icon="simple-icons:git" width={size} style={{ color: "#f97316" }} />;
    default:
      return <span className="text-xs font-bold">{name[0]}</span>;
  }
}

export function TiltedAgentTiles({
  agents,
  compact = false,
}: {
  agents: AgentToolName[];
  compact?: boolean;
}) {
  return (
    <span className={compact ? "mini-tiles" : "inline-icons"} data-no-split>
      {agents.map((agent) => (
        <span key={agent} className="app-tile" data-tip={agent}>
          <BrandGlyph name={agent} size={compact ? 15 : 18} />
        </span>
      ))}
    </span>
  );
}
