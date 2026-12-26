export type AgentToolName =
  | "Antigravity IDE"
  | "Antigravity CLI"
  | "T3 Code"
  | "Kiro"
  | "OpenCode"
  | "Qoder"
  | "Arduino IDE"
  | "Claude Code"
  | "Codex";

export interface ProjectShot {
  src: string;
  caption: string;
  width: number;
  height: number;
  blurDataURL: string;
}

export interface ProjectHighlight {
  title: string;
  desc: string;
}

export interface QuickstartStep {
  step: string;
  title: string;
  desc: string;
}

export interface PortfolioProject {
  id: string;
  tier: "flagship" | "secondary";
  num: string;
  name: string;
  role: string;
  visibility: "Public Repo" | "Private Repo";
  liveUrl: string | null;
  repoUrl: string | null;
  shots: ProjectShot[];
  summary: string;
  problem: string;
  solution: string;
  diagramTitle: string;
  highlights: ProjectHighlight[];
  quickstart: QuickstartStep[];
  codeSnippet: string;
  tech: string[];
  agents: AgentToolName[];
  agentWorkflow: string;
}

export const SOCIALS = {
  github: "https://github.com/adesinaisaiah100",
  linkedin: "https://www.linkedin.com/in/oluwatimileyinadesina",
  email: "adesinaisaiah100@gmail.com",
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "corecv",
    tier: "flagship",
    num: "01",
    name: "CoreCV",
    role: "Evidence-Backed Professional Record & Discovery Platform",
    visibility: "Private Repo",
    liveUrl: "https://corecv.vercel.app",
    repoUrl: null,
    shots: [
      {
        src: "/shots/corecv_1.webp",
        width: 1280,
        height: 604,
        blurDataURL: "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoMAAYAA8BgJZQCdADczH3AAP710vizfx88Jwmrxky1987D6XvAeIAA",
        caption: 'Landing page: "Your professional record, built on what you have actually done."',
      },
      {
        src: "/shots/corecv_2.webp",
        width: 1280,
        height: 614,
        blurDataURL: "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoMAAYAA8BgJaQAA3AA/vLCAAA=",
        caption: "Command Center: profile strength, activity overview, and role-alignment workspace.",
      },
      {
        src: "/shots/corecv_3.webp",
        width: 1280,
        height: 1280,
        blurDataURL: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAQAgCdASoMAAwAA8BgJYwCdAD0DhVsYcsAAPa968Ga4FFLRYI+YN/a0h1GR3y8rFiq97qoKBPr9sxEuCqfxkEui7GOskDHRI6K+8AA",
        caption: "Master Vault: persistent evidence-backed professional record.",
      },
    ],
    summary:
      "Turns lived professional experience across any industry into structured, evidence-backed Master Vault records so recruiters discover candidates by verifiable proof rather than opaque scores.",
    problem:
      "Traditional resumes flatten years of real work into unverifiable bullet points, while generic AI resume tools invent fluff instead of capturing genuine proof of ownership.",
    solution:
      "CoreCV separates what you actually built from any single job application. Kira, the AI evidence interviewer, extracts structured Evidence Cards (context, ownership, trade-offs, outcomes, proof links) into a persistent Master Vault that recruiters search against concrete hiring requirements.",
    diagramTitle: "Two-Sided Evidence & Discovery Architecture",
    highlights: [
      {
        title: "Master Vault Data Model",
        desc: "Persistent Professional Record -> Work Item -> Evidence Card -> Objective Proof Assets (URLs, deployments, PDFs, repos).",
      },
      {
        title: "Kira Evidence Interviewer",
        desc: "Probing AI interviewer built with Vercel AI SDK v7 that structures real experience while strictly refusing to fabricate metrics.",
      },
      {
        title: "Universal Industry Scope",
        desc: "Engineered from the schema up to work identically across healthcare, finance, engineering, legal, operations, and education.",
      },
      {
        title: "Archive & Document Ingestion",
        desc: "Handles LinkedIn ZIP archives (JSZip + PapaParse), PDF parsing, TipTap rich editing, and PDF/DOCX exports.",
      },
    ],
    quickstart: [
      {
        step: "01 / Open Live App",
        title: "Visit corecv.vercel.app",
        desc: "Create an account and land straight in your Master Vault with zero forced career-goal questionnaires.",
      },
      {
        step: "02 / Build Your Record",
        title: "Capture Work & Evidence",
        desc: "Import a LinkedIn ZIP archive or run a guided Kira interview to generate verifiable Evidence Cards.",
      },
      {
        step: "03 / Share Proof",
        title: "Attach Proof & Export",
        desc: "Link live deployments, repositories, or briefs to each card and export clean tailored records anytime.",
      },
    ],
    codeSnippet: `# CoreCV Stack Highlights (package.json)
next: 16.1.0 | react: 19.2.3 | ai: 7.0.37 (@ai-sdk/google)
@supabase/ssr + @supabase/supabase-js | @tiptap/react
gsap + lenis + framer-motion + shadcn/ui + dodopayments`,
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Vercel AI SDK v7",
      "Supabase Postgres",
      "TipTap",
      "Tailwind CSS v4",
      "DodoPayments",
    ],
    agents: ["Antigravity IDE", "Antigravity CLI", "Claude Code", "Kiro"],
    agentWorkflow:
      "Architected the canonical Master Vault data model and migration specs first, prototyped interactive flows, then used Antigravity IDE + Claude Code to ship App Router routes, Supabase RLS policies, and the Kira AI interviewer.",
  },
  {
    id: "settlement-agent",
    tier: "flagship",
    num: "02",
    name: "LedgerSentinel (Settlement Agent)",
    role: "Multi-Stream Payout Settlement & Double-Entry Audit Engine",
    visibility: "Public Repo",
    liveUrl: null,
    repoUrl: "https://github.com/adesinaisaiah100/settlement-agent",
    shots: [
      {
        src: "/shots/settlement_1.webp",
        width: 1280,
        height: 609,
        blurDataURL: "data:image/webp;base64,UklGRigAAABXRUJQVlA4IBwAAAAwAQCdASoMAAYAA8BgJaQAA3AA/vLUvm/BRAAA",
        caption:
          "Payout Settlements & Double-Entry Audit dashboard with Stripe fee reclamation, tax isolation, and zero-variance verification.",
      },
    ],
    summary:
      "Eliminates the Net Payout Trap for e-commerce accounting practices by deconstructing Stripe/Shopify payouts and enforcing a deterministic double-entry balancing gate (Debits - Credits = 0.00).",
    problem:
      "Payment processors deposit lump-sum net payouts after silently deducting fees, refunds, and state sales tax. Manually breaking those deposits into clean double-entry journals for Xero and QuickBooks is slow and error-prone.",
    solution:
      "Built a durable Cloudflare Workflows agent pipeline on Hono + Cloudflare Workers that verifies webhook HMAC signatures, deconstructs payouts with strict Zod schemas via Vercel AI SDK, enforces a mathematical balancing invariant gate with a 3-retry self-repair loop, and stages verified manual journals.",
    diagramTitle: "Blueprint A: Edge Durable Settlement & Balancing Pipeline",
    highlights: [
      {
        title: "Deterministic Balancing Gate",
        desc: "Hard mathematical invariant check (sum of Debits minus sum of Credits equals 0.00) blocks hallucinated journal entries before staging.",
      },
      {
        title: "Durable 3-Retry Self-Repair",
        desc: "Cloudflare Workflows state machine automatically retries and repairs imbalanced AI extractions up to 3 times before flagging for human review.",
      },
      {
        title: "Edge API + Monorepo Contracts",
        desc: "Hono gateway on Cloudflare Workers (0ms cold start) sharing strict Zod schemas and 5-digit Chart of Accounts constants in packages/shared.",
      },
      {
        title: "Edge D1 + Langfuse Tracing",
        desc: "Persists audit logs in Cloudflare D1 via Drizzle ORM with full OpenTelemetry observability via Langfuse and Cloudflare AI Gateway.",
      },
    ],
    quickstart: [
      {
        step: "01 / Clone Monorepo",
        title: "Install Workspaces",
        desc: "Clone adesinaisaiah100/settlement-agent and install apps/web, apps/api, and packages/shared.",
      },
      {
        step: "02 / Configure Keys",
        title: "Set API & Webhook Secrets",
        desc: "Copy .env.example and add Cloudflare D1, Anthropic/Gateway, and webhook signing secrets.",
      },
      {
        step: "03 / Simulate Payout",
        title: "Run Reconciliation Flow",
        desc: "Launch apps/api via Wrangler and apps/web via Vite, then click Simulate Payout Webhook.",
      },
    ],
    codeSnippet: `git clone https://github.com/adesinaisaiah100/settlement-agent.git
cd settlement-agent && npm install
cp .env.example .env
# Monorepo layout: apps/web (React+Vite) | apps/api (Hono+CF Workflows) | packages/shared (Zod+COA)`,
    tech: [
      "Hono",
      "Cloudflare Workers & Workflows",
      "Cloudflare D1",
      "Drizzle ORM",
      "Vercel AI SDK",
      "Zod",
      "React + TanStack Table",
      "Langfuse",
    ],
    agents: ["Antigravity IDE", "Kiro", "Codex"],
    agentWorkflow:
      "Scoped the Blueprint A architecture and strict Chart of Accounts Zod contracts with Kiro specs, then orchestrated parallel frontend/worker implementation across Antigravity IDE and Codex.",
  },
  {
    id: "lexguard",
    tier: "flagship",
    num: "03",
    name: "LexGuard",
    role: "Deterministic Policy & Legal Decision Layer (Web, Slack & MCP)",
    visibility: "Private Repo",
    liveUrl: null,
    repoUrl: null,
    shots: [
      {
        src: "/shots/lexguard_1.webp",
        width: 1280,
        height: 605,
        blurDataURL: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoMAAYAA8BgJaQAApz/H1/AAP6KdnT0GkAEduk3a0D/JAJzafp+6/oAAAA=",
        caption: "Ask & Check workspace with grounded streaming answers and synchronized Original PDF clause viewer.",
      },
      {
        src: "/shots/lexguard_2.webp",
        width: 1280,
        height: 605,
        blurDataURL: "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAACwAQCdASoMAAYAA8BgJaQAAudQI1wAAPw/hvizxq+WwAAA",
        caption: "Policy Conflicts governance view detecting internal handbook rules that violate statutory labour law.",
      },
      {
        src: "/shots/lexguard_3.webp",
        width: 1280,
        height: 605,
        blurDataURL: "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAABwAQCdASoMAAYAA8BgJZQCdAFAAAD+8MphvWGL1vAjcGkwHAAAAA==",
        caption: "Live Slack @LexGuard check returning NEEDS_APPROVAL verdict, conditions, approver, and clause citations.",
      },
    ],
    summary:
      "A 9-layer policy and legal decision system letting employees and AI agents ask legal questions and pre-check actions across Web, Slack, and FastMCP with fail-closed ABAC, PDF citations, and immutable audits.",
    problem:
      "Generic RAG chatbots leak restricted HR/legal documents across roles, hallucinate policy citations, ignore statutory law hierarchy, and can be tricked via prompt injection into approving prohibited actions.",
    solution:
      "Engineered a strict 9-layer (L1 to L9) architecture combining pre-search ABAC permission filtering, 4 isolated Qdrant legal authority tiers, deterministic PostgreSQL verdict floors, LangGraph orchestration, citation proofing with a 1-retry circuit breaker, and an 85-scenario Golden + Red-Team eval harness.",
    diagramTitle: "LexGuard 9-Layer Deterministic Decision Pipeline (L1 to L9)",
    highlights: [
      {
        title: "Zero-Leak ABAC Retrieval (L2/L6)",
        desc: "Compiles fail-closed role, department, and jurisdiction filters before Qdrant dense + BM25 hybrid search ever executes.",
      },
      {
        title: "4-Tier Legal Authority & Conflicts",
        desc: "Separates External Law > Board Governance > Contracts > Internal Policy and logs Legal/HR alerts when handbooks contradict statutes.",
      },
      {
        title: "Deterministic Verdict Floors (L4)",
        desc: "PostgreSQL business rules lock minimum verdicts (blocked > needs_approval > allowed_with_conditions > allowed) immune to LLM drift.",
      },
      {
        title: "Multi-Channel + 85-Scenario Evals",
        desc: "Native React Web UI, Slack Socket/Events bot with Block Kit approvals, FastMCP /mcp server, SHA-256 audit log, and CircleCI eval gates.",
      },
    ],
    quickstart: [
      {
        step: "01 / Private Walkthrough",
        title: "Request Live Demo",
        desc: "LexGuard is a private repository. Contact me for a live walkthrough of the Web UI, Slack bot, and MCP server.",
      },
      {
        step: "02 / Local or Cloud Stack",
        title: "FastAPI + Qdrant + Postgres",
        desc: "Supports Neon + Qdrant Cloud MVP or fully on-prem Docker Compose (Postgres, Qdrant, Redis, MinIO).",
      },
      {
        step: "03 / Automated Quality Gates",
        title: "85-Scenario Eval Suite",
        desc: "Every release passes pytest, Ruff, Golden accuracy scenarios, and prompt-injection Red-Team checks.",
      },
    ],
    codeSnippet: `# LexGuard Local Stack (from README.md)
docker compose up -d
uv sync && uv run alembic upgrade head
uv run uvicorn lexguard.api.main:app --port 8000     # REST + FastMCP at /mcp
uv run python -m lexguard.channels.slack_socket      # Live Slack Socket Mode`,
    tech: [
      "Python 3.11 (uv)",
      "FastAPI",
      "LangGraph",
      "FastMCP",
      "PostgreSQL + Alembic",
      "Qdrant (Dense+BM25)",
      "React 19 + Tailwind v4",
      "Langfuse + CircleCI",
    ],
    agents: ["Antigravity IDE", "Antigravity CLI", "Claude Code"],
    agentWorkflow:
      "Authored 9 modular architecture specs (L1 to L9) before implementation, then drove backend, Qdrant ingestion, Slack Socket Mode, React PDF viewer, and the 85-scenario eval suite using Antigravity IDE, CLI, and Claude Code.",
  },
  {
    id: "atendee",
    tier: "flagship",
    num: "04",
    name: "Atendee",
    role: "Offline-First Attendance, Kiosk & Multi-Device Sync PWA",
    visibility: "Public Repo",
    liveUrl: "https://atendee.vercel.app",
    repoUrl: "https://github.com/adesinaisaiah100/atendee",
    shots: [
      {
        src: "/shots/atendee_1.webp",
        width: 1280,
        height: 760,
        blurDataURL: "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAACwAQCdASoMAAcAA8BgJZwAAudlAPQAAP73gb+V0kslTatYM1aAAA==",
        caption: "Atendee dark-mode workspace entry with organization management, offline kiosk check-in, and cloud sync.",
      },
    ],
    summary:
      "Offline-first attendance PWA combining local IndexedDB (Dexie v5) with tombstone-safe Supabase cloud sync, pass-phone kiosk mode, QR self-check-in links, absentee tracking, and serverless follow-up syncing.",
    problem:
      "Live organizations and large gatherings often deal with spotty mobile connectivity during check-in, duplicate manual spreadsheets, and zero structured follow-up when members miss consecutive services.",
    solution:
      "Built a React 19 PWA backed by Dexie.js IndexedDB v5 for instant offline check-ins and a resilient sync queue to Supabase Postgres, plus public QR self-check-in links, newcomer flags, 1-tap WhatsApp/Call absentee outreach, and a tenant-gated Vercel serverless API proxy.",
    diagramTitle: "Offline-First PWA & Multi-Device Sync Architecture",
    highlights: [
      {
        title: "Offline-First Dexie -> Supabase Sync",
        desc: "All check-ins, session opens/closes, and member edits persist locally first, then sync atomically with tombstone safety across devices.",
      },
      {
        title: "Kiosk & Public QR Self Check-In",
        desc: "Dedicated pass-phone kiosk screen plus shareable public QR session links (#/checkin/:sessionId) that automatically expire on session close.",
      },
      {
        title: "Dual-Mode Absentee Follow-Up",
        desc: "Filter absentees by specific session or consecutive missed gatherings, export All/Present/Absent CSVs, and launch 1-tap WhatsApp follow-ups.",
      },
      {
        title: "Serverless Tenant-Gated Webhook Sync",
        desc: "Vercel Serverless API (/api/wcf-sync) verifies JWT + tenant boundaries before pushing closed-session absentee rosters downstream.",
      },
    ],
    quickstart: [
      {
        step: "01 / Try Live App",
        title: "Open atendee.vercel.app",
        desc: "Create an organization account and install Atendee as a PWA directly on mobile or desktop.",
      },
      {
        step: "02 / Run Locally",
        title: "Clone & Configure Supabase",
        desc: "Clone adesinaisaiah100/atendee, add Supabase credentials to .env, and start Vite dev server.",
      },
      {
        step: "03 / Launch Session",
        title: "Kiosk or QR Check-In",
        desc: "Start an event session, pass the phone in Kiosk mode or share the QR link, and export rosters.",
      },
    ],
    codeSnippet: `git clone https://github.com/adesinaisaiah100/atendee.git
cd atendee && npm install
cp .env.example .env
npm run dev   # Live production: https://atendee.vercel.app`,
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Dexie.js (IndexedDB)",
      "Supabase Postgres & Auth",
      "Vercel Serverless",
      "SheetJS (xlsx)",
    ],
    agents: ["Antigravity IDE", "OpenCode", "Kiro"],
    agentWorkflow:
      "Iterated through 24 structured production phases using Antigravity IDE and OpenCode to harden multi-device tombstone sync, PWA install flows, mobile kiosk ergonomics, and serverless API sync.",
  },
  {
    id: "clipdrop",
    tier: "flagship",
    num: "05",
    name: "ClipDrop",
    role: "Passkey Clipboard Vault & Remote MCP Server on Cloudflare",
    visibility: "Private Repo",
    liveUrl: "https://clipdrop-vault.pages.dev",
    repoUrl: null,
    shots: [
      {
        src: "/shots/clipdrop_1.webp",
        width: 1280,
        height: 760,
        blurDataURL: "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAABQAQCdASoMAAcAA8BgJZwABAAAAP7yMY3CZC/9KagSGAAA",
        caption: "ClipDrop live WebAuthn Passkey unlock screen on Cloudflare Pages with zero query-param token leaks.",
      },
    ],
    summary:
      "Private cross-device clipboard and file-sharing vault between phone, laptop, and authorized AI agents via WebAuthn Passkeys, scoped Bearer API keys, and a Streamable HTTP Remote MCP server.",
    problem:
      "Moving snippets, logs, and files between a phone, laptop, and coding agents usually involves insecure paste tools, messaging yourself, or exposing overly broad credentials to AI tools.",
    solution:
      "Built a full Cloudflare-native vault (Pages + Workers + D1 + KV) unlocked by hardware Passkeys (Windows Hello / Touch ID), exposing a stateless Streamable HTTP Remote MCP server (/mcp) with SHA-256 hashed scoped Agent API keys plus a local stdio file-push bridge for desktop agents.",
    diagramTitle: "Passkey Vault + Remote MCP & Local File-Push Bridge",
    highlights: [
      {
        title: "WebAuthn Passkeys & Zero-Leak Auth",
        desc: "Uses @simplewebauthn v14, PBKDF2-SHA256 100k-iteration recovery passphrase, HttpOnly cookies, and 5-minute HMAC-SHA256 signed download URLs.",
      },
      {
        title: "Streamable HTTP Remote MCP (/mcp)",
        desc: "Built with @modelcontextprotocol/sdk so authorized agents read, write, or pull files within strict read/write/delete scopes and bucket locks.",
      },
      {
        title: "Local Stdio File-Push Bridge",
        desc: "Companion local-mcp/index.mjs lets desktop agents (Antigravity, Claude Code, Cursor) upload or download files up to 25MB directly from disk.",
      },
      {
        title: "100% Cloudflare Edge Infrastructure",
        desc: "7-table Cloudflare D1 schema (buckets, items, passkeys, sessions, agent_keys, rate limits) + KV storage + same-origin Pages Function proxy.",
      },
    ],
    quickstart: [
      {
        step: "01 / Live Vault",
        title: "Visit clipdrop-vault.pages.dev",
        desc: "Private single-user deployment protected by hardware Passkey auth. Contact me for an architecture walkthrough.",
      },
      {
        step: "02 / Mint Scoped Key",
        title: "Per-Bucket Agent Keys",
        desc: "Create SHA-256 hashed Bearer keys (cd_live_...) scoped to read, write, or delete with 1-click revocation.",
      },
      {
        step: "03 / Connect Agent",
        title: "Attach Remote /mcp",
        desc: "Configure any MCP-capable coding agent to push and pull snippets or local files up to 25MB.",
      },
    ],
    codeSnippet: `# ClipDrop Production Topology
Pages App:  https://clipdrop-vault.pages.dev (same-origin /api/* proxy)
Worker MCP: https://clipdrop-worker.afara.workers.dev/mcp (Streamable HTTP)
Local MCP:  node local-mcp/index.mjs (clipdrop_push_local_file / download)`,
    tech: [
      "Cloudflare Workers",
      "Cloudflare Pages",
      "Cloudflare D1 & KV",
      "WebAuthn (@simplewebauthn v14)",
      "Remote MCP SDK",
      "HMAC-SHA256",
      "Node Stdio Bridge",
    ],
    agents: ["Antigravity IDE", "Antigravity CLI", "OpenCode"],
    agentWorkflow:
      "Designed the Passkey + Scoped Agent Key threat model first, then built the Worker, D1 migrations, Pages Function proxy, and local MCP bridge end-to-end with Antigravity IDE and CLI.",
  },
  {
    id: "wattwise",
    tier: "secondary",
    num: "06",
    name: "WattWise",
    role: "Local-First & Local-AI Electricity Planner (Python + Qwen3)",
    visibility: "Public Repo",
    liveUrl: null,
    repoUrl: "https://github.com/adesinaisaiah100/wattwise",
    shots: [
      {
        src: "/shots/wattwise_1.webp",
        width: 1280,
        height: 613,
        blurDataURL: "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoMAAYAA8BgJZwAAtz5Sq0AAP71FiZHmam+7i1a7/fVPC23ueucQAAA",
        caption: "WattWise home: choose Prepaid meter planning or Postpaid bill analysis.",
      },
      {
        src: "/shots/wattwise_2.webp",
        width: 1050,
        height: 888,
        blurDataURL: "data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAADQAQCdASoMAAoAA8BgJaQAAudmm49QAAD+9NgpJNkUqyc2dayagAAA",
        caption: "AI-assisted routine plan showing daily kWh reduction, Naira savings, and appliance-by-appliance bars.",
      },
      {
        src: "/shots/wattwise_3.webp",
        width: 1047,
        height: 728,
        blurDataURL: "data:image/webp;base64,UklGRioAAABXRUJQVlA4IB4AAAAwAQCdASoMAAgAA8BgJaQAA3AA/vMfk6DWB0wAAAA=",
        caption: "Postpaid bill analysis comparing estimated household appliance load against billed units.",
      },
    ],
    summary:
      "Local-first electricity planning web app for Nigerian prepaid and postpaid households, pairing deterministic Python energy calculations with a locally served Qwen3-0.6B GGUF model over llama.cpp.",
    problem:
      "Households on prepaid meters or postpaid bills struggle to predict how long remaining units will last or which appliance adjustments actually cut electricity costs, without trusting cloud apps or hallucinated LLM math.",
    solution:
      "Built a single-machine Python + Flask + SQLite app where local Qwen3-0.6B proposes structured JSON appliance routines via llama.cpp, while deterministic Python code validates essential-appliance locks and computes every authoritative kWh and Naira figure.",
    diagramTitle: "Local-First Flask + llama.cpp Qwen3-0.6B Architecture",
    highlights: [
      {
        title: "Local Qwen3-0.6B via llama.cpp",
        desc: "Runs an open-weight 639MB Q8_0 GGUF model locally over an OpenAI-compatible localhost adapter with zero cloud API fees.",
      },
      {
        title: "Deterministic Math Guardrails",
        desc: "Python calculates all kWh, duration, and bill comparisons independently. Core planning keeps working even if the LLM server is offline.",
      },
      {
        title: "Essential Appliance Protection",
        desc: "Locks user-marked essential loads and reports the closest feasible safe plan instead of inventing impossible savings.",
      },
      {
        title: "Local SQLite + Scrypt Auth",
        desc: "Stores accounts, saved household appliance profiles, and analysis history locally with scrypt password hashing and JWT cookies.",
      },
    ],
    quickstart: [
      {
        step: "01 / Install Python Env",
        title: "Clone & Install Requirements",
        desc: "Create a Python 3.10+ virtualenv and install dependencies from requirements.txt.",
      },
      {
        step: "02 / Start Local Model",
        title: "Run llama.cpp + Qwen3-0.6B",
        desc: "Install llama.cpp and run scripts/start_model.ps1 to serve the cached 639MB GGUF locally.",
      },
      {
        step: "03 / Launch App",
        title: "Run Flask on localhost",
        desc: "Start app.py and plan prepaid meter units or analyze postpaid bills completely on-device.",
      },
    ],
    codeSnippet: `git clone https://github.com/adesinaisaiah100/wattwise.git
cd wattwise && py -3 -m venv .venv && .\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
.\\scripts\\start_model.ps1   # Starts Qwen3-0.6B GGUF locally via llama.cpp
python app.py`,
    tech: [
      "Python 3.10+",
      "Flask",
      "SQLite",
      "llama.cpp",
      "Qwen3-0.6B GGUF",
      "Scrypt + JWT",
      "Deterministic Validators",
    ],
    agents: ["Antigravity CLI", "OpenCode", "Kiro"],
    agentWorkflow:
      "Built with a strict SYSTEM_DESIGN.md separation between deterministic Python calculations and local Qwen JSON generation, verified with automated unit tests.",
  },
  {
    id: "agent-brain",
    tier: "secondary",
    num: "07",
    name: "Agent Brain",
    role: "Portable Rules, Session Memory & Curated Skills Vault",
    visibility: "Private Repo",
    liveUrl: null,
    repoUrl: null,
    shots: [
      {
        src: "/shots/agentbrain_1.webp",
        width: 1280,
        height: 760,
        blurDataURL: "data:image/webp;base64,UklGRioAAABXRUJQVlA4IB4AAABQAQCdASoMAAcAA8BgJZwABAAAAP7ydYiqDLIkMAA=",
        caption: "Real Agent Brain directory topology: 44 project contexts, 18 curated SKILL.md modules, and global rules.",
      },
    ],
    summary:
      "Portable Git-synced single source of truth for Antigravity Desktop, IDE, and CLI, packing operational rules, identity files, 44 project contexts, and 18 curated SKILL.md modules into a 2-command laptop bootstrap.",
    problem:
      "AI coding agents start every fresh session with amnesia, forgetting your design laws, git PR habits, and per-project architectural decisions, and switching machines breaks your entire workflow.",
    solution:
      "Engineered a lightweight Git-synced memory repository (~0.4 MB of curated skills + structured identity, rules, and per-project context files) with PowerShell/Bash bootstrap and daily sync scripts so any laptop boots with full engineering context on day one.",
    diagramTitle: "Portable Multi-Laptop Agent Memory & Skills Architecture",
    highlights: [
      {
        title: "Surgical Context Loading",
        desc: "Separates global identity/rules from 44 per-project context files so sessions load only what is relevant without bloating context windows.",
      },
      {
        title: "18 Curated SKILL.md Modules",
        desc: "Packages repeatable review, design, and engineering workflows into portable ~0.4 MB skill directories synced cleanly across devices.",
      },
      {
        title: "2-Command Machine Bootstrap",
        desc: "bootstrap.ps1 (Windows) and bootstrap.sh (macOS/Linux) wire global rules, skills.json, and ~/session_memory/ automatically.",
      },
      {
        title: "Privacy-Safe Git Sync",
        desc: "sync.ps1 keeps rules, skills, and context docs synced daily while strictly ignoring local ContextFlow screenshot bundles and secrets.",
      },
    ],
    quickstart: [
      {
        step: "01 / Clone Vault",
        title: "Pull Private Agent Brain",
        desc: "Clone agent-brain to your home directory on Windows, macOS, or Linux.",
      },
      {
        step: "02 / Run Bootstrap",
        title: "2-Command Machine Setup",
        desc: "Execute bootstrap.ps1 (or bootstrap.sh) to symlink rules, skills.json, and session_memory.",
      },
      {
        step: "03 / Daily Sync",
        title: "Keep Laptops in Lockstep",
        desc: "Run sync.ps1 to commit and push updated contexts and skills while keeping local bundles ignored.",
      },
    ],
    codeSnippet: `# New Laptop Setup (Windows PowerShell)
git clone https://github.com/adesinaisaiah100/agent-brain.git "$env:USERPROFILE\\agent-brain"
& "$env:USERPROFILE\\agent-brain\\scripts\\bootstrap.ps1"
# Daily sync across machines
& "$env:USERPROFILE\\agent-brain\\scripts\\sync.ps1"`,
    tech: ["Markdown Schemas", "SKILL.md Architecture", "PowerShell / Bash Bootstrap", "Git Sync", "Antigravity Config"],
    agents: ["Antigravity IDE", "Antigravity CLI", "Claude Code", "Kiro"],
    agentWorkflow:
      "Continuously evolved through real engineering sessions, separating static identity/principles from per-project context files and packaging proven workflows into reusable skills.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "The work you do is really impressive.",
    author: "CEO, Doorcas Africa",
    context: "Engineering & AI Delivery",
  },
  {
    quote: "You do really good jobs.",
    author: "King Praise",
    context: "Code Dynasty",
  },
  {
    quote: "This is a really great product, and I can't stop using it.",
    author: "CoreCV User",
    context: "Early Product Feedback",
  },
  {
    quote: "God bless whoever built this.",
    author: "Product User",
    context: "Live Deployed App",
  },
] as const;

export const HARDWARE_TESTS = [
  {
    num: "TEST 01",
    name: "testCalibration",
    desc: "Verifies 200-sample startup gyro Z and accel X bias estimation within tight tolerances.",
  },
  {
    num: "TEST 02",
    name: "testYawDeadbandAndIntegration",
    desc: "Confirms sub-threshold gyro noise integrates to 0.00 deg while true 90 deg/s rotation hits 90.0 deg.",
  },
  {
    num: "TEST 03",
    name: "testPredictAndZupt",
    desc: "Verifies 3-zone cos(45 deg) distance prediction at 20cm/s and instant ZUPT speed reset on stop.",
  },
  {
    num: "TEST 04",
    name: "testKalmanUpdateAndSafetySnap",
    desc: "Validates Kalman gain convergence and immediate safety snap on sudden 20cm obstacle.",
  },
  {
    num: "TEST 05",
    name: "testGlitchRejectionAndSonarLogging",
    desc: "Confirms 3us noise rejection, 3529us -> 60cm valid ping parsing, and 250cm clear timeout.",
  },
  {
    num: "TEST 06",
    name: "testDriveStraightCorrection",
    desc: "Verifies differential PWM output (Left 210 / Right 150) under a +10 deg yaw deviation.",
  },
] as const;

export const HARDWARE_LAB_ARCHIVE = [
  {
    num: "01",
    name: "Potentiometer LED Dimmer",
    board: "Arduino Uno (C++)",
    detail: "Analog ADC read (A5) driving PWM LED brightness (Pin 5)",
  },
  {
    num: "02",
    name: "Potentiometer Servo Controller",
    board: "Arduino Uno (C++ / Servo.h)",
    detail: "Real-time potentiometer angle mapping to servo position",
  },
  {
    num: "03",
    name: "Traffic Light Breadboard",
    board: "Arduino Uno (C++)",
    detail: "Timed multi-LED state sequencing across 3 output channels",
  },
  {
    num: "04",
    name: "Voltage Reader & Button LED",
    board: "Raspberry Pi Pico (MicroPython)",
    detail: "16-bit ADC voltage reading (ADC 28) with pushbutton interrupt",
  },
  {
    num: "05",
    name: "Obstacle-Avoiding Robot v1",
    board: "ESP32 (C++ / ESP32Servo)",
    detail: "Baseline ultrasonic + servo scanner (0 deg / 45 deg / 90 deg) with L298N drive",
  },
  {
    num: "06",
    name: "MPU6050 I2C Sensor Test",
    board: "ESP32 (C++ / Adafruit_MPU6050)",
    detail: "I2C bus bring-up reading live accelerometer, gyro, and temperature",
  },
] as const;
