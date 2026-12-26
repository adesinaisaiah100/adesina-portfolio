import React from "react";

export function ArchitectureDiagram({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "corecv":
      return (
        <svg viewBox="0 0 920 270" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#818cf8" />
            </marker>
          </defs>
          <rect x="20" y="28" width="185" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="112" y="55" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">PROFESSIONAL</text>
          <text x="112" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Master Vault &amp; ZIP</text>

          <rect x="255" y="28" width="200" height="68" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="355" y="55" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">VERCEL AI SDK V7</text>
          <text x="355" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Kira Evidence Interview</text>

          <rect x="505" y="28" width="185" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="597" y="55" fill="#34d399" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">SUPABASE POSTGRES</text>
          <text x="597" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Evidence Cards + Proof</text>

          <rect x="20" y="168" width="185" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="112" y="195" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">RECRUITER</text>
          <text x="112" y="216" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Hiring Requirements</text>

          <rect x="255" y="168" width="200" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="355" y="195" fill="#a5b4fc" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">EXPLAINABLE MATCH</text>
          <text x="355" y="216" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Capability Alignment</text>

          <rect x="720" y="98" width="180" height="72" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="810" y="126" fill="#34d399" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">OUTCOME</text>
          <text x="810" y="148" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Verified Shortlist</text>

          <line x1="205" y1="62" x2="251" y2="62" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-c)" />
          <line x1="455" y1="62" x2="501" y2="62" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-c)" />
          <line x1="205" y1="202" x2="251" y2="202" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-c)" />
          <path d="M 455 202 L 597 202 L 597 101" stroke="#818cf8" strokeWidth="1.8" fill="none" markerEnd="url(#arr-c)" />
          <path d="M 690 62 L 810 62 L 810 94" stroke="#34d399" strokeWidth="1.8" fill="none" markerEnd="url(#arr-c)" />
        </svg>
      );

    case "settlement-agent":
      return (
        <svg viewBox="0 0 920 250" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#818cf8" />
            </marker>
          </defs>
          <rect x="16" y="42" width="150" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="91" y="70" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">WEBHOOKS</text>
          <text x="91" y="92" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Stripe / Shopify</text>

          <rect x="202" y="42" width="160" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="282" y="70" fill="#a5b4fc" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">HONO WORKER</text>
          <text x="282" y="92" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">HMAC + Workflow</text>

          <rect x="398" y="42" width="168" height="72" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="482" y="70" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">AI DECONSTRUCTION</text>
          <text x="482" y="92" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Zod + Claude 3.5</text>

          <rect x="602" y="42" width="152" height="72" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="678" y="70" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">INVARIANT GATE</text>
          <text x="678" y="92" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">DR - CR = 0.00</text>

          <rect x="786" y="42" width="120" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="846" y="70" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">LEDGER</text>
          <text x="846" y="92" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Xero / QBO</text>

          <rect x="240" y="164" width="440" height="54" rx="12" fill="#10121a" stroke="#2c3044" />
          <text x="460" y="196" fill="#9898a6" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">
            Cloudflare D1 (Drizzle ORM)  |  Langfuse OpenTelemetry  |  3-Retry Self-Repair
          </text>

          <line x1="166" y1="78" x2="198" y2="78" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-s)" />
          <line x1="362" y1="78" x2="394" y2="78" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-s)" />
          <line x1="566" y1="78" x2="598" y2="78" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-s)" />
          <line x1="754" y1="78" x2="782" y2="78" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-s)" />
          <path d="M 678 114 L 678 140 L 482 140 L 482 118" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd="url(#arr-s)" />
        </svg>
      );

    case "lexguard":
      return (
        <svg viewBox="0 0 920 295" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#818cf8" />
            </marker>
          </defs>
          <rect x="20" y="18" width="265" height="60" rx="11" fill="#131520" stroke="#31354a" />
          <text x="36" y="42" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5">L1 / CHANNELS &amp; GATEWAY</text>
          <text x="36" y="62" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">Web UI  |  Slack  |  FastMCP /mcp</text>

          <rect x="325" y="18" width="270" height="60" rx="11" fill="#131520" stroke="#31354a" />
          <text x="341" y="42" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5">L2 / FAIL-CLOSED IDENTITY</text>
          <text x="341" y="62" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">JWT / MCP Keys -&gt; ABAC Filters</text>

          <rect x="635" y="18" width="265" height="60" rx="11" fill="#131520" stroke="#31354a" />
          <text x="651" y="42" fill="#f59e0b" fontFamily="var(--font-mono)" fontSize="10.5">L3 / GATEKEEPER</text>
          <text x="651" y="62" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">Injection Guard + 0-Token Router</text>

          <rect x="20" y="114" width="265" height="64" rx="11" fill="#171928" stroke="#6366f1" />
          <text x="36" y="138" fill="#a5b4fc" fontFamily="var(--font-mono)" fontSize="10.5">L4 / CORE AGENT &amp; RULES</text>
          <text x="36" y="159" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700">LangGraph + Postgres Verdict Floors</text>

          <rect x="325" y="114" width="270" height="64" rx="11" fill="#131520" stroke="#31354a" />
          <text x="341" y="138" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5">L5-L6 / 4-TIER HYBRID SEARCH</text>
          <text x="341" y="159" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">S3/R2 + Qdrant Dense/BM25 + Conflicts</text>

          <rect x="635" y="114" width="265" height="64" rx="11" fill="#131b1a" stroke="#10b981" />
          <text x="651" y="138" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5">L7 / PROOFING CIRCUIT BREAKER</text>
          <text x="651" y="159" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">100% Citation Check (1-Retry Cap)</text>

          <rect x="20" y="214" width="420" height="60" rx="11" fill="#131520" stroke="#31354a" />
          <text x="36" y="238" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5">L8 / HUMAN-IN-THE-LOOP ESCALATION</text>
          <text x="36" y="258" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">Approval Tickets + Self-Approval Block + Conflict Alerts</text>

          <rect x="480" y="214" width="420" height="60" rx="11" fill="#131520" stroke="#31354a" />
          <text x="496" y="238" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5">L9 / IMMUTABLE AUDIT &amp; EVALS</text>
          <text x="496" y="258" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="600">SHA-256 Audit Log + S3 Cold Archive + Langfuse + 85 Evals</text>

          <line x1="285" y1="48" x2="321" y2="48" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-l)" />
          <line x1="595" y1="48" x2="631" y2="48" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-l)" />
          <path d="M 767 78 L 767 96 L 152 96 L 152 110" stroke="#818cf8" strokeWidth="1.6" fill="none" markerEnd="url(#arr-l)" />
          <line x1="285" y1="146" x2="321" y2="146" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-l)" />
          <line x1="595" y1="146" x2="631" y2="146" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-l)" />
          <path d="M 767 178 L 767 196 L 230 196 L 230 210" stroke="#818cf8" strokeWidth="1.6" fill="none" markerEnd="url(#arr-l)" />
          <line x1="440" y1="244" x2="476" y2="244" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-l)" />
        </svg>
      );

    case "atendee":
      return (
        <svg viewBox="0 0 920 230" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#facc15" />
            </marker>
          </defs>
          <rect x="20" y="34" width="190" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="115" y="62" fill="#facc15" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">CHECK-IN SURFACES</text>
          <text x="115" y="84" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Admin | Kiosk | QR Link</text>

          <rect x="255" y="34" width="195" height="72" rx="12" fill="#1a1912" stroke="#eab308" />
          <text x="352" y="62" fill="#facc15" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">LOCAL-FIRST DB</text>
          <text x="352" y="84" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Dexie.js IndexedDB v5</text>

          <rect x="495" y="34" width="190" height="72" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="590" y="62" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">CLOUD ENGINE</text>
          <text x="590" y="84" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Supabase Auth &amp; Postgres</text>

          <rect x="730" y="34" width="170" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="815" y="62" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">VERCEL API PROXY</text>
          <text x="815" y="84" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">/api/wcf-sync + CSV</text>

          <rect x="200" y="150" width="520" height="52" rx="12" fill="#10121a" stroke="#2c3044" />
          <text x="460" y="181" fill="#9898a6" fontFamily="var(--font-mono)" fontSize="11" textAnchor="middle">
            Tombstone-Safe Sync Queue  |  PWA Installable  |  WhatsApp / Call Follow-Up
          </text>

          <line x1="210" y1="70" x2="251" y2="70" stroke="#facc15" strokeWidth="1.8" markerEnd="url(#arr-a)" />
          <line x1="450" y1="70" x2="491" y2="70" stroke="#facc15" strokeWidth="1.8" markerEnd="url(#arr-a)" />
          <line x1="685" y1="70" x2="726" y2="70" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-a)" />
        </svg>
      );

    case "clipdrop":
      return (
        <svg viewBox="0 0 920 250" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-cd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#818cf8" />
            </marker>
          </defs>
          <rect x="20" y="28" width="210" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="125" y="54" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">HUMAN DEVICES</text>
          <text x="125" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Pages UI + WebAuthn Passkey</text>

          <rect x="20" y="148" width="210" height="68" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="125" y="174" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">AI AGENTS</text>
          <text x="125" y="196" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Remote /mcp + Local Bridge</text>

          <rect x="300" y="84" width="250" height="76" rx="12" fill="#131520" stroke="#6366f1" />
          <text x="425" y="112" fill="#a5b4fc" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">CLOUDFLARE WORKER</text>
          <text x="425" y="135" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">REST API + Streamable MCP</text>

          <rect x="620" y="28" width="275" height="68" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="757" y="54" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">CLOUDFLARE D1 (7 TABLES)</text>
          <text x="757" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Passkeys, Scoped Keys, Items</text>

          <rect x="620" y="148" width="275" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="757" y="174" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">CLOUDFLARE KV</text>
          <text x="757" y="196" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">HMAC-Signed Files (Up to 25MB)</text>

          <path d="M 230 62 L 266 62 L 266 108 L 296 108" stroke="#818cf8" strokeWidth="1.8" fill="none" markerEnd="url(#arr-cd)" />
          <path d="M 230 182 L 266 182 L 266 136 L 296 136" stroke="#818cf8" strokeWidth="1.8" fill="none" markerEnd="url(#arr-cd)" />
          <path d="M 550 108 L 586 108 L 586 62 L 616 62" stroke="#34d399" strokeWidth="1.8" fill="none" markerEnd="url(#arr-cd)" />
          <path d="M 550 136 L 586 136 L 586 182 L 616 182" stroke="#818cf8" strokeWidth="1.8" fill="none" markerEnd="url(#arr-cd)" />
        </svg>
      );

    case "wattwise":
      return (
        <svg viewBox="0 0 920 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#34d399" />
            </marker>
          </defs>
          <rect x="20" y="34" width="175" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="107" y="60" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">BROWSER UI</text>
          <text x="107" y="82" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Prepaid / Postpaid</text>

          <rect x="235" y="34" width="190" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="330" y="60" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">FLASK ROUTES</text>
          <text x="330" y="82" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Validation + Services</text>

          <rect x="465" y="34" width="205" height="68" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="567" y="60" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">DETERMINISTIC ENGINE</text>
          <text x="567" y="82" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">kWh &amp; Goal Verification</text>

          <rect x="710" y="34" width="190" height="68" rx="12" fill="#131520" stroke="#31354a" />
          <text x="805" y="60" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">LOCAL STORAGE</text>
          <text x="805" y="82" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Local SQLite + Scrypt</text>

          <rect x="275" y="148" width="370" height="64" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="460" y="174" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">LOCAL AI ADAPTER (127.0.0.1)</text>
          <text x="460" y="196" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">llama.cpp -&gt; Qwen3-0.6B GGUF (JSON Routine)</text>

          <line x1="195" y1="68" x2="231" y2="68" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-w)" />
          <line x1="425" y1="68" x2="461" y2="68" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-w)" />
          <line x1="670" y1="68" x2="706" y2="68" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-w)" />
          <path d="M 330 102 L 330 144" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-w)" />
          <path d="M 567 148 L 567 106" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-w)" />
        </svg>
      );

    case "hardware":
      return (
        <svg viewBox="0 0 920 265" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-hw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#34d399" />
            </marker>
          </defs>
          <rect x="20" y="26" width="210" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="125" y="54" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">MPU6050 IMU (I2C)</text>
          <text x="125" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Gyro Z + Accel X (200-Cal)</text>

          <rect x="20" y="156" width="210" height="72" rx="12" fill="#131520" stroke="#31354a" />
          <text x="125" y="184" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">HC-SR04 + SERVO (GPIO 32)</text>
          <text x="125" y="206" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Ping-Pong Sweep (0° / 45° / 90°)</text>

          <rect x="290" y="26" width="260" height="72" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="420" y="54" fill="#a5b4fc" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">KALMAN PREDICT + ZUPT</text>
          <text x="420" y="76" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Yaw Integration + Covariance P</text>

          <rect x="290" y="156" width="260" height="72" rx="12" fill="#131b1a" stroke="#10b981" />
          <text x="420" y="184" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">GLITCH FILTER + UPDATE</text>
          <text x="420" y="206" fill="#ffffff" fontFamily="var(--font-body)" fontSize="12.5" fontWeight="700" textAnchor="middle">Reject 3us Spikes + Safety Snap</text>

          <rect x="615" y="88" width="285" height="86" rx="14" fill="#131520" stroke="#34d399" />
          <text x="757" y="118" fill="#34d399" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">L298N DUAL PWM DRIVE</text>
          <text x="757" y="142" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Closed-Loop Yaw Steering</text>
          <text x="757" y="162" fill="#9898a6" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">ENA=22 / ENB=23 | Stop &lt; 35cm</text>

          <line x1="230" y1="62" x2="286" y2="62" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-hw)" />
          <line x1="230" y1="192" x2="286" y2="192" stroke="#34d399" strokeWidth="1.8" markerEnd="url(#arr-hw)" />
          <line x1="420" y1="98" x2="420" y2="152" stroke="#818cf8" strokeWidth="1.8" markerEnd="url(#arr-hw)" />
          <path d="M 550 62 L 582 62 L 582 118 L 611 118" stroke="#818cf8" strokeWidth="1.8" fill="none" markerEnd="url(#arr-hw)" />
          <path d="M 550 192 L 582 192 L 582 144 L 611 144" stroke="#34d399" strokeWidth="1.8" fill="none" markerEnd="url(#arr-hw)" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 920 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="arch-svg">
          <defs>
            <marker id="arr-ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1L10 5L0 9z" fill="#818cf8" />
            </marker>
          </defs>
          <rect x="20" y="34" width="210" height="72" rx="12" fill="#171928" stroke="#6366f1" />
          <text x="125" y="62" fill="#818cf8" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">SINGLE SOURCE</text>
          <text x="125" y="84" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13" fontWeight="700" textAnchor="middle">Private Git Vault</text>

          <rect x="275" y="18" width="270" height="52" rx="10" fill="#131520" stroke="#31354a" />
          <text x="410" y="49" fill="#ffffff" fontFamily="var(--font-mono)" fontSize="11.5" textAnchor="middle">rules/GEMINI.md (Global Laws)</text>

          <rect x="275" y="84" width="270" height="52" rx="10" fill="#131b1a" stroke="#10b981" />
          <text x="410" y="115" fill="#34d399" fontFamily="var(--font-mono)" fontSize="11.5" textAnchor="middle">session_memory/ (44 Contexts)</text>

          <rect x="275" y="150" width="270" height="52" rx="10" fill="#1a1912" stroke="#eab308" />
          <text x="410" y="181" fill="#facc15" fontFamily="var(--font-mono)" fontSize="11.5" textAnchor="middle">skills/ (18 Curated SKILL.md)</text>

          <rect x="615" y="54" width="285" height="112" rx="14" fill="#131520" stroke="#6366f1" />
          <text x="757" y="86" fill="#c7d2fe" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">BOOTSTRAP &amp; SYNC SCRIPTS</text>
          <text x="757" y="112" fill="#ffffff" fontFamily="var(--font-body)" fontSize="13.5" fontWeight="700" textAnchor="middle">Antigravity IDE / CLI / Desktop</text>
          <text x="757" y="136" fill="#9898a6" fontFamily="var(--font-mono)" fontSize="10.5" textAnchor="middle">bootstrap.ps1  |  sync.ps1</text>

          <line x1="230" y1="62" x2="271" y2="44" stroke="#818cf8" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
          <line x1="230" y1="74" x2="271" y2="110" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
          <line x1="230" y1="86" x2="271" y2="174" stroke="#facc15" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
          <line x1="545" y1="44" x2="611" y2="96" stroke="#818cf8" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
          <line x1="545" y1="110" x2="611" y2="110" stroke="#34d399" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
          <line x1="545" y1="174" x2="611" y2="124" stroke="#facc15" strokeWidth="1.6" markerEnd="url(#arr-ab)" />
        </svg>
      );
  }
}
