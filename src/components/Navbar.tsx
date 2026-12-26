"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("#hero");

  useEffect(() => {
    const ids = navLinks.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <a
          href="#hero"
          className="flex items-center gap-3 text-foreground transition-opacity hover:opacity-80"
        >
          <Image
            src="/images/bk-logo.jpg"
            alt="BK Logo"
            width={34}
            height={34}
            className="h-8 w-8 object-contain mix-blend-multiply"
            priority
          />
          <span className="font-display text-base font-bold tracking-tight">
            {profile.shortName[lang]}
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
            aria-label="Toggle language"
          >
            {lang === "ar" ? "EN" : "عربي"}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-full border border-border bg-foreground px-4 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span>
              {menuOpen
                ? lang === "ar"
                  ? "إغلاق"
                  : "Close"
                : lang === "ar"
                  ? "القائمة"
                  : "Menu"}
            </span>
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span
                className={`block h-0.5 w-3.5 bg-background transition-transform ${
                  menuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-3.5 bg-background transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-3.5 bg-background transition-transform ${
                  menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-border bg-surface/95 px-6 py-6 backdrop-blur-md"
          aria-label="Main menu"
        >
          <div className="mx-auto grid max-w-5xl gap-2 sm:grid-cols-2 md:grid-cols-4">
            {navLinks.map((item) => {
              const active = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-foreground hover:border-foreground"
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
