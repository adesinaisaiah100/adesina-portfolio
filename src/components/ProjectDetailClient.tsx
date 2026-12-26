"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { TiltedAgentTiles } from "@/components/AgentIcons";
import type { PortfolioProject } from "@/data/projects";

interface ProjectDetailClientProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
}

export function ProjectDetailClient({ project, nextProject }: ProjectDetailClientProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeShot = project.shots[activeShotIndex] ?? project.shots[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="detail-container">
      <section className="proj-hero">
        <div className="hero-top-row">
          <div>
            <div className="hero-index-wrap">
              <span className="hero-num">{project.num}</span>
              <h1 className="hero-title">{project.name}</h1>
            </div>
            <p className="hero-role">
              {project.role} &nbsp;|&nbsp; {project.visibility}
            </p>
          </div>

          <div className="hero-actions">
            {project.liveUrl && (
              <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Open Live Site ↗
              </a>
            )}
            {project.repoUrl && (
              <a className="btn btn-outline" href={project.repoUrl} target="_blank" rel="noreferrer">
                View GitHub Repo ↗
              </a>
            )}
            {project.visibility === "Private Repo" && (
              <Link
                className="btn btn-accent"
                href={`/?demo=${encodeURIComponent(project.name)}#contact`}
              >
                Private Project: Request Demo →
              </Link>
            )}
          </div>
        </div>

        <div className="gallery-stage">
          <div className="gallery-main">
            <Image
              src={activeShot.src}
              alt={`${project.name} screenshot`}
              width={activeShot.width}
              height={activeShot.height}
              priority
              placeholder="blur"
              blurDataURL={activeShot.blurDataURL}
              quality={85}
              sizes="(max-width: 980px) 94vw, 1200px"
            />
          </div>
          <div className="gallery-bar">
            <span className="gallery-caption">{activeShot.caption}</span>
            {project.shots.length > 1 && (
              <div className="gallery-thumbs">
                {project.shots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    className={`g-thumb ${idx === activeShotIndex ? "active" : ""}`}
                    onClick={() => setActiveShotIndex(idx)}
                    aria-label={`View screen ${idx + 1}`}
                  >
                    <Image
                      src={shot.src}
                      alt={`${project.name} thumbnail ${idx + 1}`}
                      width={shot.width}
                      height={shot.height}
                      quality={70}
                      sizes="96px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="detail-section">
        <span className="sec-kicker">01 / Context</span>
        <h2 className="sec-heading">The Problem &amp; Engineering Approach</h2>
        <div className="ps-grid">
          <div className="ps-card">
            <span className="ps-label">The Problem</span>
            <p>{project.problem}</p>
          </div>
          <div className="ps-card">
            <span className="ps-label">What I Built</span>
            <p>{project.solution}</p>
          </div>
        </div>
      </section>

      <section className="detail-section">
        <span className="sec-kicker">02 / Architecture</span>
        <h2 className="sec-heading">{project.diagramTitle}</h2>
        <div className="arch-card">
          <ArchitectureDiagram projectId={project.id} />
        </div>
        <div className="hl-grid" style={{ marginTop: "20px" }}>
          {project.highlights.map((h) => (
            <div key={h.title} className="hl-card">
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <span className="sec-kicker">03 / Getting Started</span>
        <h2 className="sec-heading">How to Use &amp; Run</h2>
        <div className="qs-grid">
          {project.quickstart.map((q) => (
            <div key={q.step} className="qs-card">
              <span className="qs-step">{q.step}</span>
              <h4>{q.title}</h4>
              <p>{q.desc}</p>
            </div>
          ))}
        </div>
        <div className="code-box">
          <button type="button" className="copy-btn" onClick={handleCopy}>
            {copied ? "Copied" : "Copy"}
          </button>
          {project.codeSnippet}
        </div>
      </section>

      <section className="detail-section">
        <span className="sec-kicker">04 / Stack &amp; Agentic Build</span>
        <h2 className="sec-heading">Technologies &amp; Coding Agents Used</h2>
        <div className="stack-grid">
          <div className="stack-card">
            <span className="ps-label">Core Technologies</span>
            <div className="tech-list">
              {project.tech.map((t) => (
                <span key={t} className="tech-item">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="stack-card">
            <span className="ps-label">Agentic IDEs &amp; Harnesses</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
                margin: "12px 0 14px",
              }}
            >
              <TiltedAgentTiles agents={project.agents} compact />
              <span style={{ fontSize: "13px", color: "var(--muted)" }}>
                {project.agents.join(" / ")}
              </span>
            </div>
            <p style={{ fontSize: "14px", color: "rgba(244,244,246,0.8)", lineHeight: 1.6 }}>
              {project.agentWorkflow}
            </p>
          </div>
        </div>
      </section>

      <section className="next-band">
        <Link href={`/projects/${nextProject.id}`} className="next-card">
          <div>
            <span className="ps-label" style={{ marginBottom: "4px" }}>
              Next Project ({nextProject.num})
            </span>
            <div
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                textTransform: "uppercase",
              }}
            >
              {nextProject.name}
            </div>
            <p style={{ color: "var(--muted)", fontSize: "14px", marginTop: "4px" }}>
              {nextProject.role}
            </p>
          </div>
          <span className="btn btn-primary">Explore {nextProject.name} →</span>
        </Link>
      </section>
    </main>
  );
}
