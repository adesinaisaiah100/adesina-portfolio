import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { BrandGlyph, SocialGlyph, TiltedAgentTiles } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { RequestDemoButton } from "@/components/RequestDemoButton";
import { HomeAnimations } from "@/components/HomeAnimations";
import { PORTFOLIO_PROJECTS, SOCIALS, TESTIMONIALS } from "@/data/projects";

function ScrubWords({ text }: { text: string }) {
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return <React.Fragment key={idx}>{part}</React.Fragment>;
        return (
          <span key={idx} className="w-tok">
            {part}
          </span>
        );
      })}
    </>
  );
}

const TOOLKIT_ROWS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go", "C++", "SQL"],
  },
  {
    category: "Frameworks & AI",
    items: [
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "FastAPI",
      "Flask",
      "Hono",
      "LangGraph",
      "Google GenAI SDK",
      "Vercel AI SDK",
      "GSAP + Lenis",
    ],
  },
  {
    category: "Cloud, Data & Infra",
    items: [
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
      "Supabase",
      "Redis",
      "Cloudflare Workers / D1",
      "Railway",
      "Render",
      "Vercel",
      "Docker",
      "Qdrant Vector DB",
      "Remote MCP",
      "Git & GitHub",
    ],
  },
  {
    category: "Coding Agents & IDEs",
    items: [
      "Antigravity IDE",
      "Antigravity CLI",
      "T3 Code",
      "Kiro",
      "OpenCode",
      "Qoder",
      "Arduino IDE",
      "Claude Code",
      "OpenAI Codex",
    ],
  },
] as const;

export default function HomePage() {
  const flagship = PORTFOLIO_PROJECTS.filter((p) => p.tier === "flagship");
  const secondary = PORTFOLIO_PROJECTS.filter((p) => p.tier === "secondary");

  return (
    <div>
      <HomeAnimations />
      <Navbar mode="home" />

      <main id="top">
        {/* CONTINUOUS HERO + SEAMLESS ABOUT ME STAGE (ZERO BORDER SEAM) */}
        <div className="hero-about-stage" id="hero-about-stage">
          <div className="sticky-portrait-layer" aria-hidden="true">
            <div className="sticky-portrait-frame">
              <div className="cover-portrait" id="hero-portrait">
                <Image
                  src="/images/portrait-cutout.webp"
                  alt="Adesina Oluwatimileyin, AI-Forward Software Engineer"
                  width={898}
                  height={891}
                  priority
                  fetchPriority="high"
                  quality={85}
                  sizes="(max-width: 640px) 250px, (max-width: 980px) 300px, 610px"
                />
              </div>
            </div>
          </div>

          {/* MAGAZINE COVER HERO */}
          <section className="hero">
            <div className="ghost-layer" aria-hidden="true">
              <div className="ghost-card ghost-1" data-parallax="12">
                <div className="gc-head">
                  <span>orchestrator.ts</span>
                  <span>AGENT LOOP</span>
                </div>
                <div>
                  <span className="kw">const</span> run = <span className="kw">await</span>{" "}
                  <span className="fn">agent.spawn</span>({"{ "}
                </div>
                <div>
                  &nbsp;&nbsp;spec: <span className="str">&quot;specs/corecv.md&quot;</span>,
                </div>
                <div>
                  &nbsp;&nbsp;verify: <span className="str">&quot;browser-qa&quot;</span>
                </div>
                <div>{"});"}</div>
              </div>

              <div className="ghost-card ghost-2" data-parallax="-12">
                <div className="gc-head">
                  <span>lexguard/audit.py</span>
                  <span>MCP TOOL</span>
                </div>
                <div>
                  <span className="kw">@mcp.tool</span>(<span className="str">&quot;clause_risk&quot;</span>)
                </div>
                <div>
                  <span className="kw">async def</span> <span className="fn">audit</span>(doc):
                </div>
                <div>
                  &nbsp;&nbsp;<span className="kw">return</span> <span className="fn">verify_citations</span>(doc)
                </div>
              </div>

              <div className="ghost-card ghost-3" data-parallax="7">
                <div className="gc-head">
                  <span>pipeline.log</span>
                  <span>SHIPPED</span>
                </div>
                <div>
                  <span className="str">✓</span> schema migrated &nbsp;<span className="str">✓</span> 18 tests pass
                </div>
                <div>
                  <span className="cm">→ live: corecv.vercel.app</span>
                </div>
              </div>
            </div>

            <div className="cover-stage">
              <div className="cover-top-name">
                <h1>
                  ADESINA<span className="sr-only"> OLUWATIMILEYIN</span>
                </h1>
              </div>

              <div className="surname-split-row" aria-hidden="true">
                <span className="surname-half">OLUWATI</span>
                <span className="surname-half">MILEYIN</span>
              </div>

              <div className="cover-flank-left">
                <div className="hero-prequel">
                  <p>
                    <strong>I design and build full-stack products and agentic systems.</strong> I orchestrate
                    modern engineering workflows to take real projects from their first spec to live deployment.
                  </p>
                  <div className="cover-socials" aria-label="Social Links">
                    <a
                      className="social-icon-btn"
                      href={SOCIALS.github}
                      target="_blank"
                      rel="noreferrer"
                      title="GitHub"
                      aria-label="GitHub"
                    >
                      <SocialGlyph name="github" size={22} />
                    </a>
                    <a
                      className="social-icon-btn"
                      href={SOCIALS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <SocialGlyph name="linkedin" size={20} />
                    </a>
                    <a
                      className="social-icon-btn"
                      href={`mailto:${SOCIALS.email}`}
                      title="Email"
                      aria-label="Email"
                    >
                      <SocialGlyph name="mail" size={22} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="cover-flank-right">
                <div className="title-emblem">
                  <div className="title-lockup">
                    <span className="title-overline">AI-Forward</span>
                    <div className="title-main">Software Engineer</div>
                    <div className="title-subline">Agentic Systems / Full-Stack Architecture</div>
                  </div>
                  <a href="#projects" className="btn btn-primary">
                    Explore Work ↓
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SEAMLESS ABOUT ME SECTION (T3 CODE EDITORIAL STYLE, ZERO BORDERS) */}
          <section id="about" className="about-section">
            <div className="about-layout">
              <div className="about-copy">
                <h2 className="about-bg-title">ABOUT ME</h2>

                <p className="t3-manifesto" id="about-manifesto">
                  <ScrubWords text="I am an " />
                  <strong>
                    <ScrubWords text="AI-forward software engineer" />
                  </strong>
                  <ScrubWords text=" who designs and builds " />
                  <strong>
                    <ScrubWords text="production full-stack products and agentic systems" />
                  </strong>
                  <ScrubWords text=". I work across modern " />
                  <strong>
                    <ScrubWords text="agentic IDEs and coding harnesses" />
                  </strong>{" "}
                  <span
                    className="inline-icons"
                    data-no-split
                    aria-label="Antigravity IDE, Antigravity CLI, OpenCode, Kiro, Claude Code, OpenAI Codex"
                  >
                    {(
                      [
                        "Antigravity IDE",
                        "Antigravity CLI",
                        "OpenCode",
                        "Kiro",
                        "Claude Code",
                        "OpenAI Codex",
                      ] as const
                    ).map((tool) => (
                      <span key={tool} className="app-tile" data-tip={tool}>
                        <BrandGlyph name={tool} size={18} />
                      </span>
                    ))}
                  </span>
                  <ScrubWords text=" to orchestrate agents and take projects " />
                  <strong>
                    <ScrubWords text="from initial spec to live deployment" />
                  </strong>
                  <ScrubWords text=". Combining " />
                  <strong>
                    <ScrubWords text="sound system architecture" />
                  </strong>
                  <ScrubWords text=" with a " />
                  <strong>
                    <ScrubWords text="modern full-stack and MCP stack" />
                  </strong>{" "}
                  <span className="inline-icons" data-no-split aria-label="Next.js, TypeScript, Python, Supabase, Remote MCP">
                    {(["Next.js", "TypeScript", "Python", "Supabase", "Remote MCP"] as const).map((tool) => (
                      <span key={tool} className="app-tile" data-tip={tool}>
                        <BrandGlyph name={tool} size={18} />
                      </span>
                    ))}
                  </span>
                  <ScrubWords text=" lets me turn complex ideas into " />
                  <strong>
                    <ScrubWords text="reliable production software" />
                  </strong>
                  <ScrubWords text="." />
                </p>
              </div>

              <div aria-hidden="true" />
            </div>
          </section>
        </div>

        {/* LIGHT-MODE EDITORIAL CHAPTER (01-04) */}
        <section id="capabilities" className="capabilities-light">
          <div className="portfolio-container">
            <div className="section-head" data-reveal>
              <div>
                <span className="cap-kicker-tall">Core Engineering Pillars</span>
                <h2 className="display">WHAT I BUILD</h2>
              </div>
              <p className="section-sub">
                Focused on shipped software, clean architecture, and practical AI systems that hold up in real use.
              </p>
            </div>

            <div className="cap-list">
              <div className="cap-row" data-reveal>
                <div className="cap-num">01</div>
                <div className="cap-content">
                  <h3>Agentic Systems &amp; AI Workflows</h3>
                  <p>
                    Tool-calling agents, Remote MCP servers, structured context memory, and multi-step orchestration
                    designed for real domain workflows like legal audits, settlement verification, and personal
                    knowledge vaults.
                  </p>
                </div>
                <div className="cap-meta">
                  <div className="cap-meta-stack">
                    Tool Calling / Remote MCP
                    <br />
                    Context &amp; Memory Flows
                  </div>
                  <a href="#projects" className="cap-proof-link">
                    LexGuard / LedgerSentinel / ClipDrop →
                  </a>
                </div>
              </div>

              <div className="cap-row" data-reveal>
                <div className="cap-num">02</div>
                <div className="cap-content">
                  <h3>Production Full-Stack Software</h3>
                  <p>
                    End-to-end web platforms built with Next.js, TypeScript, Python, and PostgreSQL/Supabase
                    featuring passkey authentication, solid relational schemas, and responsive interfaces.
                  </p>
                </div>
                <div className="cap-meta">
                  <div className="cap-meta-stack">
                    Next.js / TypeScript / Python
                    <br />
                    Supabase / Vercel / Edge
                  </div>
                  <a href="#projects" className="cap-proof-link">
                    CoreCV / Atendee →
                  </a>
                </div>
              </div>

              <div className="cap-row" data-reveal>
                <div className="cap-num">03</div>
                <div className="cap-content">
                  <h3>AI-Native Product Delivery</h3>
                  <p>
                    Spec-first engineering using modern agentic IDEs and coding harnesses to move from architecture
                    and interactive prototypes to verified, deployed software rapidly.
                  </p>
                </div>
                <div className="cap-meta">
                  <div className="cap-meta-stack">
                    Specs / Prototypes / QA
                    <br />
                    End-to-End Execution
                  </div>
                  <a href="#about" className="cap-proof-link">
                    Antigravity / OpenCode / Kiro →
                  </a>
                </div>
              </div>

              <div className="cap-row" data-reveal>
                <div className="cap-num">04</div>
                <div className="cap-content">
                  <h3>Embedded &amp; Hardware Projects</h3>
                  <p>
                    Automotive engineering foundation applied to real-time ESP32 C++ robotics firmware, MPU6050 and
                    ultrasonic Kalman sensor fusion, and host-side hardware-mock unit testing.
                  </p>
                </div>
                <div className="cap-meta">
                  <div className="cap-meta-stack">
                    ESP32 / C++ / MPU6050
                    <br />
                    Kalman Fusion &amp; Mocks
                  </div>
                  <Link href="/hardware" className="cap-proof-link">
                    View Hardware Showcase →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STICKY STACKING FLAGSHIP PROJECTS (01-05) */}
        <section id="projects" className="projects-section">
          <div className="portfolio-container">
            <div className="projects-banner-title" data-reveal>
              <span className="projects-kicker-tall">Selected Production Work (01 to 05)</span>
              <h2 className="display">PROJECTS</h2>
              <p>
                Real shipped products. Click any project to inspect its screens, architecture diagram, quickstart
                guide, tech stack, and the coding agents used to build it.
              </p>
            </div>

            <div className="stack-cards">
              {flagship.map((p, i) => (
                <article
                  key={p.id}
                  className="project-folder"
                  style={{ ["--i" as string]: String(i) }}
                >
                  <div className="folder-head">
                    <div className="folder-title-group">
                      <span className="folder-num">{p.num}</span>
                      <div>
                        <div className="folder-name">{p.name}</div>
                        <div className="folder-sub">
                          {p.role} &nbsp;|&nbsp; {p.visibility}
                        </div>
                      </div>
                    </div>
                    <div className="folder-actions">
                      {p.liveUrl && (
                        <a className="btn btn-outline" href={p.liveUrl} target="_blank" rel="noreferrer">
                          Live Site ↗
                        </a>
                      )}
                      {p.repoUrl && (
                        <a className="btn btn-outline" href={p.repoUrl} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                      {!p.liveUrl && !p.repoUrl && <RequestDemoButton projectName={p.name} />}
                      <Link className="btn btn-primary" href={`/projects/${p.id}`}>
                        Project Details →
                      </Link>
                    </div>
                  </div>

                  <div className="project-bento">
                    <Link className="shot-frame shot-frame-main" href={`/projects/${p.id}`}>
                      <Image
                        src={p.shots[0].src}
                        alt={`${p.name} screenshot`}
                        width={p.shots[0].width}
                        height={p.shots[0].height}
                        placeholder="blur"
                        blurDataURL={p.shots[0].blurDataURL}
                        quality={82}
                        sizes="(max-width: 980px) 92vw, (max-width: 1280px) 58vw, 720px"
                      />
                    </Link>

                    <div className="bento-side">
                      {p.shots[1] && (
                        <Link className="shot-frame shot-frame-sub" href={`/projects/${p.id}`}>
                          <Image
                            src={p.shots[1].src}
                            alt={`${p.name} secondary view`}
                            width={p.shots[1].width}
                            height={p.shots[1].height}
                            placeholder="blur"
                            blurDataURL={p.shots[1].blurDataURL}
                            quality={80}
                            sizes="(max-width: 980px) 0px, (max-width: 1280px) 38vw, 480px"
                          />
                        </Link>
                      )}
                      <div className="project-summary-box">
                        <p>{p.summary}</p>
                        <div className="built-with-row">
                          <span className="meta-label">Built With</span>
                          <TiltedAgentTiles agents={p.agents} compact />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECONDARY SYSTEMS & LOCAL-AI SHELF (06-07) */}
        <section id="systems" className="systems-shelf">
          <div className="portfolio-container">
            <div className="section-head" data-reveal>
              <div>
                <span className="projects-kicker-tall" style={{ textAlign: "left" }}>
                  Local AI &amp; Agent Memory (06 to 07)
                </span>
                <h2 className="display">LOCAL AI &amp; INFRASTRUCTURE</h2>
              </div>
              <p className="section-sub">
                Local-first AI apps and portable agent memory systems built to run cleanly on-device and across
                machines.
              </p>
            </div>

            <div className="shelf-grid">
              {secondary.map((p) => (
                <article key={p.id} className="shelf-card">
                  <div>
                    <Link className="shelf-shot" href={`/projects/${p.id}`}>
                      <Image
                        src={p.shots[0].src}
                        alt={`${p.name} screenshot`}
                        width={p.shots[0].width}
                        height={p.shots[0].height}
                        placeholder="blur"
                        blurDataURL={p.shots[0].blurDataURL}
                        quality={80}
                        sizes="(max-width: 980px) 92vw, 580px"
                      />
                    </Link>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: "10px",
                        marginTop: "14px",
                      }}
                    >
                      <h3>{p.name}</h3>
                      <span className="meta-label">{p.num}</span>
                    </div>
                    <p
                      style={{
                        fontSize: "12.5px",
                        color: "#c7d2fe",
                        marginBottom: "8px",
                        fontWeight: 600,
                      }}
                    >
                      {p.role}
                    </p>
                    <p>{p.summary}</p>
                  </div>
                  <div className="shelf-footer">
                    <TiltedAgentTiles agents={p.agents.slice(0, 3)} compact />
                    <Link style={{ fontWeight: 600, color: "var(--text)" }} href={`/projects/${p.id}`}>
                      Project Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LANGUAGES, FRAMEWORKS & CODING TOOLS */}
        <section id="toolkit" className="toolkit-section">
          <div className="portfolio-container">
            <div className="section-head" data-reveal>
              <div>
                <span className="projects-kicker-tall" style={{ textAlign: "left" }}>
                  Daily Engineering Stack
                </span>
                <h2 className="display">LANGUAGES &amp; CODING TOOLS</h2>
              </div>
              <p className="section-sub">
                The programming languages, production frameworks, cloud infrastructure, and agentic coding tools I
                use to ship systems end to end.
              </p>
            </div>

            <div className="toolkit-matrix">
              {TOOLKIT_ROWS.map((row) => (
                <div key={row.category} className="toolkit-row" data-reveal>
                  <div className="toolkit-cat">{row.category}</div>
                  <div className="toolkit-items">
                    {row.items.map((item) => (
                      <div key={item} className="tk-item">
                        <BrandGlyph name={item} size={18} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAMS WORKED WITH (SLEEK LOGO STRIP) & COMPACT TESTIMONIALS CAROUSEL */}
        <section id="proof" className="proof-section">
          <div className="portfolio-container">
            <div className="companies-strip" data-reveal>
              <span className="companies-strip-label">Teams I&apos;ve Worked With</span>
              <div className="companies-logos">
                <div className="company-logo-item">
                  <Image
                    src="/logos/gloxad_logo.webp"
                    alt="Gloxad Academy"
                    width={420}
                    height={241}
                    quality={88}
                    sizes="180px"
                  />
                  <span className="company-role-tag">
                    Gloxad Academy
                    <br />
                    Platform Engineering
                  </span>
                </div>
                <div className="company-logo-item doorcas">
                  <Image
                    src="/logos/doorcas_logo.webp"
                    alt="Doorcas Africa"
                    width={192}
                    height={45}
                    quality={90}
                    sizes="180px"
                  />
                  <span className="company-role-tag">
                    Doorcas Africa
                    <br />
                    AI &amp; Software
                  </span>
                </div>
              </div>
            </div>

            <div className="section-head" data-reveal style={{ marginBottom: "28px" }}>
              <div>
                <span className="projects-kicker-tall" style={{ textAlign: "left" }}>
                  Social Proof
                </span>
                <h2 className="display">WHAT PEOPLE SAY</h2>
              </div>
            </div>

            <div className="testimonials-marquee" data-reveal>
              <div className="testimonials-track">
                {TESTIMONIALS.map((t, idx) => (
                  <article key={`q1-${idx}`} className="quote-card">
                    <div>
                      <span className="quote-mark">&ldquo;</span>
                      <p className="quote-text">{t.quote}</p>
                    </div>
                    <div className="quote-author">
                      <div>
                        <strong>{t.author}</strong>
                        <span>{t.context}</span>
                      </div>
                    </div>
                  </article>
                ))}
                {TESTIMONIALS.map((t, idx) => (
                  <article key={`q2-${idx}`} className="quote-card" aria-hidden="true">
                    <div>
                      <span className="quote-mark">&ldquo;</span>
                      <p className="quote-text">{t.quote}</p>
                    </div>
                    <div className="quote-author">
                      <div>
                        <strong>{t.author}</strong>
                        <span>{t.context}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section">
          <div className="portfolio-container contact-grid">
            <div>
              <span className="mono" style={{ color: "var(--light-muted)" }}>
                Available for Global Roles &amp; Architecture Consulting
              </span>
              <h2 className="display" style={{ marginTop: "10px" }}>
                GET IN
                <br />
                TOUCH
              </h2>
              <p
                style={{
                  marginTop: "16px",
                  color: "var(--light-muted)",
                  maxWidth: "420px",
                  fontSize: "15px",
                }}
              >
                Hiring a Software / Agentic AI Engineer, or want a private walkthrough of CoreCV, LexGuard,
                ClipDrop, or Agent Brain? Send a direct note below.
              </p>
              <a href={`mailto:${SOCIALS.email}`} className="contact-email">
                {SOCIALS.email}
              </a>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* CLEAN DARK FOOTER */}
      <footer className="site-footer">
        <div className="portfolio-container footer-shell">
          <div className="footer-top">
            <div>
              <div className="footer-name">
                ADESINA
                <br />
                OLUWATIMILEYIN
              </div>
              <div className="cover-socials" style={{ marginTop: "18px" }} aria-label="Footer Social Links">
                <a
                  className="social-icon-btn"
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <SocialGlyph name="github" size={22} />
                </a>
                <a
                  className="social-icon-btn"
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <SocialGlyph name="linkedin" size={20} />
                </a>
                <a
                  className="social-icon-btn"
                  href={`mailto:${SOCIALS.email}`}
                  title="Email"
                  aria-label="Email"
                >
                  <SocialGlyph name="mail" size={22} />
                </a>
              </div>
            </div>
            <div className="footer-cols">
              <div className="footer-col">
                <h4>Navigation</h4>
                <a href="#about">About</a>
                <a href="#capabilities">Capabilities</a>
                <a href="#projects">Flagship Projects</a>
                <a href="#systems">Local AI &amp; Infra</a>
                <Link href="/hardware">Hardware</Link>
              </div>
              <div className="footer-col">
                <h4>Connect</h4>
                <a href={SOCIALS.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${SOCIALS.email}`}>{SOCIALS.email}</a>
                <a href="#contact">Request Private Demo</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Adesina Oluwatimileyin</span>
            <span>AI-Forward Software Engineer</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
