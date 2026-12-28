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
  subtitle?: string;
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
  heading?: string;
  /** Height of the sticky stage. */
  height?: string;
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

/** Maps raw scroll progress (0..1) into card index with dwell plateaus on first and last cards. */
function mapScrollToCardProgress(raw: number, n: number): number {
  if (n <= 1) return 0;
  const startHold = 0.24;
  const endHold = 0.8;
  const normalized = clamp((raw - startHold) / (endHold - startHold), 0, 1);
  return normalized * (n - 1);
}

const CSS = `
.tss-track {
  position: relative;
  width: 100%;
}
.tss-stage {
  position: sticky;
  top: 0;
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: var(--background);
  color: var(--foreground);
  box-sizing: border-box;
  padding: clamp(32px, 5vh, 56px) 0 clamp(24px, 4vh, 40px);
}
.tss-head {
  position: relative;
  z-index: 5;
  width: 100%;
  margin: 0 0 22px;
}
.tss-h {
  font-family: var(--font-display);
  font-size: clamp(28px, 4.4vw, 44px);
  font-weight: 700;
  line-height: 1.05;
  text-align: center;
  width: 100%;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}
.tss-divider {
  width: 100%;
  height: 1px;
  background: var(--border);
  margin-top: 16px;
}
.tss-stack {
  position: relative;
  flex: 1;
  min-height: 0;
  width: calc(100% - 48px);
  max-width: 976px;
  max-height: 560px;
  margin: 0 auto;
}
.tss-card {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border-radius: 22px;
  overflow: hidden;
  background: var(--surface);
  color: var(--foreground);
  border: 1px solid var(--border);
  box-shadow: none;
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
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--background);
  z-index: 1;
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
  position: relative;
  z-index: 2;
  margin-top: auto;
  padding: 20px 24px 22px;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  background: color-mix(in oklab, var(--background) 54%, transparent);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border-top: 1px solid color-mix(in oklab, var(--foreground) 16%, transparent);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
html[data-theme="light"] .tss-body {
  background: rgba(255, 255, 255, 0.66);
  border-top: 1px solid rgba(23, 22, 21, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
html[data-theme="light"] .tss-link-btn {
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba(23, 22, 21, 0.18);
}
.tss-info {
  min-width: 0;
  flex: 1;
}
.tss-title {
  font-family: var(--font-display);
  font-size: clamp(22px, 2.8vw, 32px);
  font-weight: 700;
  line-height: 1.1;
  margin: 0;
  color: var(--foreground);
}
.tss-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--foreground);
  opacity: 0.8;
}
.tss-desc {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--foreground);
  opacity: 0.88;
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
  border: 1px solid color-mix(in oklab, var(--foreground) 22%, transparent);
  background: color-mix(in oklab, var(--background) 56%, transparent);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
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
  heading,
  height = "94vh",
  dir = "ltr",
  className,
}: TiltStackScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const n = cards.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || n === 0) return;

    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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
    };

    render(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) =>
          render(mapScrollToCardProgress(self.progress, n)),
      });
    }, trackRef);

    return () => ctx.revert();
  }, [n, cards]);

  if (n === 0) return null;

  return (
    <div
      ref={trackRef}
      dir={dir}
      className={className ? `tss-track ${className}` : "tss-track"}
      style={{ height: `calc(${n + 0.35} * ${height})` }}
    >
      <style>{CSS}</style>
      <div className="tss-stage" style={{ height }}>
        {heading && (
          <header className="tss-head">
            <h2 className="tss-h">{heading}</h2>
            <div className="tss-divider" aria-hidden="true" />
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
                  <h3 className="tss-title">{c.title}</h3>
                  {c.subtitle && (
                    <p className="tss-subtitle">{c.subtitle}</p>
                  )}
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
      </div>
    </div>
  );
}
