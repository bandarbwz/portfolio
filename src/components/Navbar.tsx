"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const { lang, setLang } = useLanguage();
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        dir="ltr"
        className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo only — compact Hodos Lab proportions with continuous shimmer */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            aria-label={profile.shortName[lang]}
            className="block py-0.5"
          >
            <span
              className="bk-logo-shimmer block h-7 w-11"
              role="img"
              aria-label="BK Logo"
            />
          </a>

          {/* Fixed-position right controls (never flip on AR/EN or shift on MENU toggle) */}
          <div className="flex items-center gap-5">
            <div
              role="group"
              aria-label="Language switcher"
              className="relative grid grid-cols-2 items-center rounded-full border border-border bg-surface p-0.5"
            >
              <span
                aria-hidden="true"
                className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lang === "ar" ? "translate-x-full" : "translate-x-0"
                }`}
              />
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-200 ${
                  lang === "en"
                    ? "text-background"
                    : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-200 ${
                  lang === "ar"
                    ? "text-background"
                    : "text-muted hover:text-foreground"
                }`}
              >
                AR
              </button>
            </div>

            {/* Hodos-style MENU trigger with fixed width so EN|AR stays stationary */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group flex cursor-pointer items-center gap-3 py-1 text-[11px] font-medium tracking-[0.22em] text-foreground uppercase transition-opacity hover:opacity-75"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span className="inline-block w-12 text-right">
                {menuOpen ? "CLOSE" : "MENU"}
              </span>
              <span
                className="flex w-6 flex-col items-end gap-[4px]"
                aria-hidden="true"
              >
                <span
                  className={`block h-[1.5px] rounded-full bg-foreground transition-all duration-300 ease-out ${
                    menuOpen ? "w-5 translate-y-[5.5px] rotate-45" : "w-6"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full bg-foreground transition-all duration-300 ease-out ${
                    menuOpen ? "w-0 opacity-0" : "w-4"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full bg-foreground transition-all duration-300 ease-out ${
                    menuOpen ? "w-5 -translate-y-[5.5px] -rotate-45" : "w-2.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Simple, gentle editorial menu overlay (no numbers) */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-background/97 px-6 pt-28 pb-10 backdrop-blur-md transition-all duration-300 ease-out ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center"
          aria-label="Main menu"
        >
          <ul className="divide-y divide-border border-y border-border">
            {navLinks.map((item) => {
              const active = activeId === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-center justify-between px-4 py-4 transition-colors duration-200 hover:bg-surface sm:py-5 ${
                      active ? "bg-surface/70" : ""
                    }`}
                  >
                    <span className="font-display text-2xl font-bold tracking-tight text-foreground transition-opacity duration-200 group-hover:opacity-75 sm:text-3xl">
                      {item.label[lang]}
                    </span>
                    <span className="text-sm text-muted transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-foreground">
                      {lang === "ar" ? "←" : "→"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 pt-6 text-xs font-medium text-muted">
          <span>{profile.email}</span>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
