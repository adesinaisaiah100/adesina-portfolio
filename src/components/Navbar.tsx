"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  mode?: "home" | "subpage";
  backHref?: string;
  backLabel?: string;
}

export function Navbar({
  mode = "home",
  backHref = "/#projects",
  backLabel = "← Back to All Projects",
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="portfolio-container header-inner">
          <Link href="/#top" className="brand-mark" aria-label="Adesina Oluwatimileyin Home">
            <span>AO.</span>
          </Link>

          {mode === "home" ? (
            <nav className="nav-links" aria-label="Primary">
              <a href="#about">About</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#projects">Projects</a>
              <a href="#systems">Local AI</a>
              <Link href="/hardware">Hardware</Link>
              <a href="#contact">Contact</a>
            </nav>
          ) : (
            <Link href={backHref} className="back-link">
              {backLabel}
            </Link>
          )}

          <div className="flex items-center gap-3">
            <Link
              href={mode === "home" ? "#contact" : "/#contact"}
              className="btn btn-primary header-desktop-cta"
              style={mode === "subpage" ? { padding: "8px 16px", fontSize: "12.5px" } : undefined}
            >
              Start a Conversation
            </Link>

            {mode === "home" && (
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </div>

        {mode === "home" && open && (
          <nav className="mobile-drawer" aria-label="Mobile Navigation">
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#capabilities" onClick={() => setOpen(false)}>
              Capabilities
            </a>
            <a href="#projects" onClick={() => setOpen(false)}>
              Projects
            </a>
            <a href="#systems" onClick={() => setOpen(false)}>
              Local AI
            </a>
            <Link href="/hardware" onClick={() => setOpen(false)}>
              Hardware
            </Link>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "6px" }}
              onClick={() => setOpen(false)}
            >
              Start a Conversation
            </a>
          </nav>
        )}
      </header>

      {mode === "home" && open && (
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
