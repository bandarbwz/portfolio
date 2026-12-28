"use client";

import { ShaderAnimation } from "@/components/ui/shader-animation";
import { navLinks } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Footer() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <footer className="relative mt-auto w-full overflow-hidden border-t border-foreground/15 bg-background/55 backdrop-blur-xl backdrop-saturate-150">
      {/* Full-width ShaderAnimation radiating from center across entire footer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight ? "opacity-25 invert" : "opacity-45"
        }`}
      >
        <ShaderAnimation />
      </div>

      {/* Subtle glass scrim so BK logo and links stay crisp */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight ? "bg-background/60" : "bg-background/50"
        }`}
      />

      {/* Full-width website footer content: BK logo + links centered together */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-row flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-8 sm:gap-x-8 sm:py-10">
        <a
          href="#hero"
          aria-label="BK"
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <span
            className="inline-block h-6 w-11 bg-foreground sm:h-7 sm:w-12"
            style={{
              WebkitMaskImage: 'url("/images/bk-logo.png")',
              maskImage: 'url("/images/bk-logo.png")',
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        </a>

        <nav
          aria-label={lang === "ar" ? "روابط التذييل" : "Footer navigation"}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-foreground/85 sm:gap-x-7 sm:text-sm"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              {link.label[lang]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
