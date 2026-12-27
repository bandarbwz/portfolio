"use client";

import { navLinks } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Footer() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";

  // Diagonal glossy light beams matching site Dark (#ebe6dc) & Light (#171615) palette
  const beamColor = isLight
    ? "rgba(23, 22, 21, 0.22)"
    : "rgba(235, 230, 220, 0.22)";
  const beamHighlight = isLight
    ? "rgba(23, 22, 21, 0.42)"
    : "rgba(235, 230, 220, 0.42)";

  return (
    <footer className="relative mt-auto w-full overflow-hidden bg-background pt-28 pb-12">
      {/* Diagonal glossy beams above & softly reflecting below the hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 overflow-hidden"
      >
        <div
          className="mx-auto flex h-full max-w-4xl items-start justify-center gap-6 sm:gap-10"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 85% at 50% 45%, black 35%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 85% at 50% 45%, black 35%, transparent 90%)",
          }}
        >
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="h-56 w-12 shrink-0 -rotate-[38deg] transform-gpu backdrop-blur-md sm:w-16"
              style={{
                background: `linear-gradient(105deg, transparent 0%, ${beamColor} 45%, ${beamHighlight} 70%, transparent 100%)`,
                opacity: 1 - idx * 0.14,
              }}
            />
          ))}
        </div>
      </div>

      {/* Full-width hairline divider */}
      <div className="relative z-10 h-px w-full bg-border" />

      {/* Menu links in order + BK logo (no name, no website) */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 pt-8">
        <a
          href="#hero"
          aria-label="BK"
          className="inline-flex items-center transition-opacity hover:opacity-80"
        >
          <span
            className="inline-block h-6 w-11 bg-foreground"
            style={{
              WebkitMaskImage: 'url("/images/bk-logo.png")',
              maskImage: 'url("/images/bk-logo.png")',
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "left center",
              maskPosition: "left center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        </a>

        <nav
          aria-label={lang === "ar" ? "روابط التذييل" : "Footer navigation"}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:gap-x-8 sm:text-sm"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label[lang]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
