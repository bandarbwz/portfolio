"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export type TiltStackCard = {
  title: string;
  kicker?: string;
  description: string;
  image: string;
  alt?: string;
  websiteHref: string;
  ctaLabel: string;
  githubHref?: string;
  githubLabel?: string;
  linkedinHref?: string;
  linkedinLabel?: string;
};

export type TiltStackScrollProps = {
  cards: TiltStackCard[];
  eyebrow?: string;
  heading?: string;
  /** Height of the sticky stage; the section scrolls one stage per card. */
  height?: string;
  /** Settle on the nearest card when scrolling stops. */
  snap?: boolean;
  dir?: "ltr" | "rtl";
  className?: string;
};

export const clamp = (v: number, a: number, b: number) =>
  v < a ? a : v > b ? b : v;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export type Pose = {
  y: number;
  scale: number;
  rx: number;
  rz: number;
  shade: number;
  opacity: number;
};

/**
 * Computes card i's 3D pose at scroll progress p (0 = first card, n-1 = last).
 * Incoming cards tilt up and turn into place, while earlier cards recede smoothly.
 */
export function pose(p: number, i: number, reduced: boolean): Pose {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
  const depth = clamp(p - i, 0, 3);
  if (reduced) {
    return {
      y: 0,
      scale: 1,
      rx: 0,
      rz: 0,
      shade: Math.min(depth, 1) * 0.45,
      opacity: enter >= 1 ? 1 : enter,
    };
  }
  const e = easeOut(enter);
  return {
    y: (1 - e) * 125 - depth * 3.4,
    scale: (1 - depth * 0.065) * (0.91 + 0.09 * e),
    rx: (1 - e) * 20 - depth * 8,
    rz: (1 - e) * (i % 2 ? 4.5 : -4.5),
    shade: Math.min(depth, 2) * 0.28,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  };
}

export const toTransform = (q: Pose) =>
  `translate3d(0,${q.y.toFixed(3)}%,0) perspective(1400px) rotateX(${q.rx.toFixed(
    3
  )}deg) rotateZ(${q.rz.toFixed(3)}deg) scale(${q.scale.toFixed(4)})`;

export const pad2 = (n: number) => (n < 10 ? "0" : "") + n;

const CSS = `
.tss-track {
  position: relative;
  width: 100%;
}
.tss-stage {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: var(--background);
  color: var(--foreground);
  box-sizing: border-box;
  padding: clamp(72px, 10vh, 96px) 0 clamp(28px, 4vh, 48px);
}
.tss-head {
  position: relative;
  z-index: 5;
  width: 100%;
  margin: 0 auto 20px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 16px;
}
.tss-eyebrow {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 8px;
}
.tss-h {
  font-family: var(--font-display);
  font-size: clamp(28px, 4.4vw, 44px);
  font-weight: 700;
  line-height: 1.05;
  margin: 0;
}
.tss-count {
  flex: none;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
  letter-spacing: 0.08em;
}
.tss-count strong {
  color: var(--foreground);
  font-weight: 700;
}
.tss-stack {
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  max-height: 540px;
  margin: 0 auto;
}
.tss-card {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  overflow: hidden;
  background: var(--surface);
  color: var(--foreground);
  border: 1px solid var(--border);
  box-shadow: 0 24px 54px -22px rgba(0, 0, 0, 0.45);
  transform-origin: 50% 42%;
  will-change: transform, opacity;
  backface-visibility: hidden;
}
.tss-card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--background);
  opacity: var(--tss-shade, 0);
  pointer-events: none;
  z-index: 4;
}
.tss-media {
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  overflow: hidden;
  background: var(--background);
  border-bottom: 1px solid var(--border);
}
.tss-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.tss-body {
  flex: none;
  padding: 20px 24px 22px;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}
.tss-info {
  min-width: 0;
  flex: 1;
}
.tss-kicker {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 6px;
}
.tss-title {
  font-family: var(--font-display);
  font-size: clamp(22px, 2.8vw, 32px);
  font-weight: 700;
  line-height: 1.1;
  margin: 0;
  color: var(--foreground);
}
.tss-desc {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--muted);
  max-width: 56ch;
}
.tss-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
}
.tss-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
}
.tss-link-btn:hover {
  border-color: var(--foreground);
  transform: translateY(-1px);
}
.tss-cta-col {
  flex: none;
  display: flex;
  align-items: flex-end;
}
.tss-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 999px;
  background: var(--foreground);
  color: var(--background);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.tss-cta:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}
.tss-progress {
  position: relative;
  z-index: 5;
  width: 100%;
  height: 2px;
  margin: 16px auto 0;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
}
.tss-progress > i {
  display: block;
  height: 100%;
  width: 100%;
  background: var(--foreground);
  transform-origin: 0 50%;
  transform: scaleX(0);
}
[dir="rtl"] .tss-progress > i {
  transform-origin: 100% 50%;
}
@media (max-width: 720px) {
  .tss-stage {
    padding: 76px 0 24px;
  }
  .tss-stack {
    max-height: 520px;
  }
  .tss-body {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px 18px 18px;
    gap: 14px;
  }
  .tss-cta-col {
    width: 100%;
  }
  .tss-cta {
    width: 100%;
    justify-content: center;
  }
}
`;

export function TiltStackScroll({
  cards,
  eyebrow,
  heading,
  height = "94vh",
  snap = false,
  dir = "ltr",
  className,
}: TiltStackScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const barRef = useRef<HTMLElement>(null);
  const numRef = useRef<HTMLElement>(null);
  const n = cards.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || n === 0) return;

    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let current = -1;
    const render = (p: number) => {
      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const q = pose(p, i, reduced);
        el.style.transform = toTransform(q);
        el.style.opacity = String(q.opacity);
        el.style.zIndex = String(i + 1);
        el.style.pointerEvents = Math.round(p) === i ? "auto" : "none";
        el.style.setProperty("--tss-shade", q.shade.toFixed(3));
      }
      if (barRef.current) {
        const frac = n > 1 ? p / (n - 1) : 1;
        barRef.current.style.transform = `scaleX(${frac.toFixed(4)})`;
      }
      const nearest = Math.round(clamp(p, 0, n - 1));
      if (nearest !== current && numRef.current) {
        current = nearest;
        numRef.current.textContent = pad2(nearest + 1);
      }
    };

    render(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        snap:
          snap && n > 1
            ? {
                snapTo: 1 / (n - 1),
                duration: { min: 0.2, max: 0.45 },
                delay: 0.05,
                ease: "power2.out",
              }
            : undefined,
        onUpdate: (self) => render(self.progress * (n - 1)),
      });
    }, trackRef);

    return () => ctx.revert();
  }, [n, snap, cards]);

  if (n === 0) return null;

  return (
    <div
      ref={trackRef}
      dir={dir}
      className={className ? `tss-track ${className}` : "tss-track"}
      style={{ height: `calc(${n} * ${height})` }}
    >
      <style>{CSS}</style>
      <div className="tss-stage" style={{ height }}>
        {(heading || eyebrow) && (
          <header className="tss-head">
            <div>
              {eyebrow && <p className="tss-eyebrow">{eyebrow}</p>}
              {heading && <h2 className="tss-h">{heading}</h2>}
            </div>
            <div className="tss-count" aria-live="polite">
              <strong ref={numRef}>01</strong> / {pad2(n)}
            </div>
          </header>
        )}

        <div className="tss-stack">
          {cards.map((c, i) => (
            <article
              key={c.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="tss-card"
            >
              <div className="tss-media">
                <img
                  src={c.image}
                  alt={c.alt || c.title}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>

              <div className="tss-body">
                <div className="tss-info">
                  {c.kicker && <div className="tss-kicker">{c.kicker}</div>}
                  <h3 className="tss-title">{c.title}</h3>
                  <p className="tss-desc">{c.description}</p>

                  {(c.githubHref || c.linkedinHref) && (
                    <div className="tss-links">
                      {c.githubHref && (
                        <a
                          href={c.githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tss-link-btn"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>{c.githubLabel || "GitHub"}</span>
                        </a>
                      )}
                      {c.linkedinHref && (
                        <a
                          href={c.linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tss-link-btn"
                        >
                          <LinkedInIcon className="h-3.5 w-3.5" />
                          <span>{c.linkedinLabel || "LinkedIn"}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="tss-cta-col">
                  <a
                    href={c.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tss-cta"
                  >
                    <span>{c.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="tss-progress" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </div>
    </div>
  );
}
