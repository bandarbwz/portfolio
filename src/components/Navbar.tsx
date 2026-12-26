"use client";

import Image from "next/image";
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
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="logo-sheen-wrap group flex items-center gap-3.5 rounded-xl px-1 py-0.5 text-foreground transition-transform duration-300 hover:scale-[1.02]"
          >
            <Image
              src="/images/bk-logo.png"
              alt="BK Logo"
              width={56}
              height={38}
              className="h-10 w-auto object-contain drop-shadow-[0_2px_6px_rgba(23,22,21,0.16)] transition-transform duration-300 group-hover:drop-shadow-[0_4px_12px_rgba(23,22,21,0.24)] sm:h-11"
              priority
            />
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              {profile.shortName[lang]}
            </span>
          </a>

          <div className="flex items-center gap-4 sm:gap-5">
            {/* Animated EN | AR Segmented Toggle */}
            <div
              dir="ltr"
              role="group"
              aria-label="Language switcher"
              className="relative grid grid-cols-2 items-center rounded-full border border-border bg-surface p-1"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-foreground shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lang === "ar" ? "translate-x-full" : "translate-x-0"
                }`}
              />
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`relative z-10 cursor-pointer px-3.5 py-1 text-xs font-semibold tracking-wider transition-colors duration-200 ${
                  lang === "en" ? "text-background" : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`relative z-10 cursor-pointer px-3.5 py-1 text-xs font-semibold tracking-wider transition-colors duration-200 ${
                  lang === "ar" ? "text-background" : "text-muted hover:text-foreground"
                }`}
              >
                AR
              </button>
            </div>

            {/* Hodos-style MENU trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group flex cursor-pointer items-center gap-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-foreground uppercase transition-opacity hover:opacity-75"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span>
                {menuOpen
                  ? lang === "ar"
                    ? "إغلاق"
                    : "CLOSE"
                  : lang === "ar"
                    ? "القائمة"
                    : "MENU"}
              </span>
              <span
                className="flex w-7 flex-col items-end gap-[5px]"
                aria-hidden="true"
              >
                <span
                  className={`block h-[2px] rounded-full bg-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "w-6 translate-y-[7px] rotate-45"
                      : "w-7 group-hover:w-5"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "w-0 opacity-0" : "w-5 group-hover:w-7"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "w-6 -translate-y-[7px] -rotate-45"
                      : "w-3.5 group-hover:w-5"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Full-Screen Curtain Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-background/98 px-6 pt-28 pb-10 backdrop-blur-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav
          className="mx-auto w-full max-w-4xl flex-1 overflow-y-auto"
          aria-label="Main menu"
        >
          <ul className="divide-y divide-border border-y border-border">
            {navLinks.map((item, idx) => {
              const active = activeId === item.href;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li
                  key={item.href}
                  style={{
                    transitionDelay: menuOpen ? `${idx * 45}ms` : "0ms",
                  }}
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-center justify-between px-3 py-4 transition-colors duration-200 hover:bg-surface sm:px-5 sm:py-5 ${
                      active ? "bg-surface/80" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-muted">
                        {num}
                      </span>
                      <span className="font-display text-2xl font-bold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-4xl">
                        {item.label[lang]}
                      </span>
                    </div>
                    <span className="text-sm text-muted transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-foreground">
                      {lang === "ar" ? "←" : "→"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 pt-6 text-xs font-medium text-muted">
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
