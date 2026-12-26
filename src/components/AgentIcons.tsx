import React from "react";
import type { AgentToolName } from "@/data/projects";

interface StaticIconDef {
  w: number;
  h: number;
  body: string;
}

const AGENT_ICON_DATA: Record<string, StaticIconDef> = {
  "simple-icons:anthropic": { w: 24, h: 24, body: "<path fill=\"currentColor\" d=\"M17.304 3.541h-3.672l6.696 16.918H24Zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541Zm-.371 10.223L8.616 7.82l2.291 5.945Z\"/>" },
  "simple-icons:openai": { w: 24, h: 24, body: "<path fill=\"currentColor\" d=\"M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z\"/>" },
  "simple-icons:arduino": { w: 24, h: 24, body: "<path fill=\"currentColor\" d=\"M18.087 6.146c-.3 0-.607.017-.907.069c-2.532.367-4.23 2.239-5.18 3.674c-.95-1.435-2.648-3.307-5.18-3.674a6.5 6.5 0 0 0-.907-.069C2.648 6.146 0 8.77 0 12s2.656 5.854 5.913 5.854c.3 0 .607-.017.916-.069c2.531-.376 4.23-2.247 5.18-3.683c.949 1.436 2.647 3.307 5.18 3.683c.299.043.607.069.915.069C21.344 17.854 24 15.23 24 12s-2.656-5.854-5.913-5.854M6.53 15.734a4 4 0 0 1-.625.043c-2.148 0-3.889-1.7-3.889-3.777c0-2.085 1.749-3.777 3.898-3.777q.312.002.624.043c2.39.35 3.847 2.768 4.347 3.734c-.508.974-1.974 3.384-4.355 3.734m11.558.043q-.312-.002-.624-.043c-2.39-.35-3.856-2.768-4.347-3.734c.491-.966 1.957-3.384 4.347-3.734q.312-.041.624-.043c2.149 0 3.89 1.7 3.89 3.777c0 2.085-1.75 3.777-3.89 3.777m1.65-4.404v1.134h-1.205v1.182h-1.156v-1.182H16.17v-1.134h1.206V10.19h1.156v1.183zM4.246 12.498H7.82v-1.125H4.245v1.125z\"/>" },
};

export function InlineSvgIcon({
  def,
  size,
  color,
}: {
  def: StaticIconDef;
  size: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${def.w} ${def.h}`}
      fill="none"
      style={color ? { color, flexShrink: 0 } : { flexShrink: 0 }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: def.body }}
    />
  );
}

export function AgentGlyph({ name, size = 18 }: { name: string; size?: number }) {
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
      return <InlineSvgIcon def={AGENT_ICON_DATA["simple-icons:anthropic"]} size={size - 1} color="#f59e0b" />;
    case "Codex":
    case "OpenAI Codex":
      return <InlineSvgIcon def={AGENT_ICON_DATA["simple-icons:openai"]} size={size} color="#ffffff" />;
    case "Arduino IDE":
      return <InlineSvgIcon def={AGENT_ICON_DATA["simple-icons:arduino"]} size={size + 1} color="#2dd4bf" />;
    default:
      return null;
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
          <AgentGlyph name={agent} size={compact ? 15 : 18} />
        </span>
      ))}
    </span>
  );
}
