"use client";

import { useEffect } from "react";

export function HomeAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      let lenis: import("lenis").default | null = null;
      let rafCallback: ((time: number) => void) | null = null;

      // Enable Lenis smooth wheel scrolling on desktop pointer devices only;
      // keep native hardware-accelerated momentum scrolling on touch/mobile devices.
      if (isFinePointer) {
        const { default: Lenis } = await import("lenis");
        if (cancelled) return;

        lenis = new Lenis({
          lerp: 0.09,
          smoothWheel: true,
          wheelMultiplier: 0.95,
        });
        lenis.on("scroll", ScrollTrigger.update);
        rafCallback = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(rafCallback);
      }

      let heroEl: HTMLElement | null = null;
      let handleMouseMove: ((e: MouseEvent) => void) | null = null;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 981px)", () => {
          gsap.to("#hero-portrait", {
            x: () => Math.min(window.innerWidth * 0.285, 395),
            scale: 0.94,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "top 14%",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
        });

        mm.add("(max-width: 980px)", () => {
          gsap.to("#hero-portrait", {
            y: 14,
            scale: 0.97,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top 92%",
              end: "top 30%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          gsap.to(".ghost-1", {
            y: -6,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.to(".ghost-2", {
            y: 6,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          document.querySelectorAll<HTMLElement>(".cap-row").forEach((row) => {
            ScrollTrigger.create({
              trigger: row,
              start: "top 68%",
              end: "bottom 32%",
              toggleClass: "is-active",
            });
          });
        });

        const aboutTiles = document.querySelectorAll<HTMLElement>("#about .inline-icons .app-tile");
        if (aboutTiles.length > 0) {
          gsap.from(aboutTiles, {
            scale: 0.78,
            y: 12,
            opacity: 0,
            duration: 0.48,
            stagger: 0.04,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: "#about",
              start: "top 78%",
              once: true,
            },
          });
        }

        const manifesto = document.getElementById("about-manifesto");
        if (manifesto) {
          const tokens = Array.from(manifesto.querySelectorAll<HTMLElement>(".w-tok"));
          const prevValues = new Float32Array(tokens.length).fill(-1);
          tokens.forEach((tok) => tok.style.setProperty("--wp", "0"));

          ScrollTrigger.create({
            trigger: "#about",
            start: "top 84%",
            end: "top 14%",
            scrub: 0.5,
            onUpdate: (self) => {
              const p = self.progress;
              const n = tokens.length;
              for (let i = 0; i < n; i++) {
                const raw = Math.min(1, Math.max(0, p * (n + 6) - i));
                const quantized = Math.round(raw * 50) / 50;
                if (quantized !== prevValues[i]) {
                  prevValues[i] = quantized;
                  tokens[i].style.setProperty("--wp", String(quantized));
                }
              }
            },
          });
        }

        if (isFinePointer) {
          heroEl = document.querySelector<HTMLElement>(".hero");
          if (heroEl) {
            const ghostCards = Array.from(document.querySelectorAll<HTMLElement>(".ghost-card"));
            const movers = ghostCards.map((card) => ({
              depth: Number(card.dataset.parallax || 10),
              xTo: gsap.quickTo(card, "x", { duration: 0.75, ease: "power2.out" }),
              yTo: gsap.quickTo(card, "y", { duration: 0.75, ease: "power2.out" }),
            }));

            handleMouseMove = (e: MouseEvent) => {
              const rx = (e.clientX / window.innerWidth - 0.5) * 2;
              const ry = (e.clientY / window.innerHeight - 0.5) * 2;
              for (let i = 0; i < movers.length; i++) {
                const m = movers[i];
                m.xTo(rx * m.depth);
                m.yTo(ry * m.depth * 0.7);
              }
            };
            heroEl.addEventListener("mousemove", handleMouseMove, { passive: true });
          }
        }

        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92) return;
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });

      cleanup = () => {
        if (heroEl && handleMouseMove) {
          heroEl.removeEventListener("mousemove", handleMouseMove);
        }
        ctx.revert();
        if (rafCallback) {
          gsap.ticker.remove(rafCallback);
        }
        if (lenis) {
          lenis.destroy();
        }
      };
    };

    // Defer animation library loading until after initial paint so LCP/FCP are unblocked
    const ric =
      typeof window !== "undefined" && "requestIdleCallback" in window
        ? (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number })
            .requestIdleCallback
        : null;

    let idleId: number | null = null;
    let rafId: number | null = null;

    if (ric) {
      idleId = ric(() => {
        void init();
      }, { timeout: 600 });
    } else {
      rafId = window.requestAnimationFrame(() => {
        void init();
      });
    }

    return () => {
      cancelled = true;
      if (idleId !== null && "cancelIdleCallback" in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      cleanup?.();
    };
  }, []);

  return null;
}
