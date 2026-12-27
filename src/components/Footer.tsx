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
    <footer className="mt-auto w-full px-4 pb-8 pt-6 sm:px-6 sm:pb-10">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-foreground/15 bg-background/45 backdrop-blur-xl backdrop-saturate-150">
        {/* Subtle transparent ShaderAnimation inside the glassy footer rectangle */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight ? "opacity-25 invert" : "opacity-40"
          }`}
        >
          <ShaderAnimation />
        </div>

        {/* Contrast scrim so BK logo and links stay crisp over the shader */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isLight ? "bg-background/55" : "bg-background/50"
          }`}
        />

        {/* BK logo + ordered menu links side-by-side on all screen sizes */}
        <div className="relative z-10 flex flex-row items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
          <a
            href="#hero"
            aria-label="BK"
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
          >
            <span
              className="inline-block h-6 w-10 bg-foreground sm:h-7 sm:w-12"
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
            className="flex flex-wrap items-center justify-end gap-x-3.5 gap-y-1.5 text-[11px] font-medium text-foreground/85 sm:gap-x-6 sm:text-sm"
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
      </div>
    </footer>
  );
}
