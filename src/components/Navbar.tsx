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
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "border-[#2e2b28] bg-[#171615]/95"
            : "border-border/80 bg-background/90"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Compact BK Logo only with smooth monochrome flow */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            aria-label={profile.shortName[lang]}
            className="block py-0.5"
          >
            <span
              className={`block h-7 w-11 transition-all duration-[900ms] ${
                menuOpen ? "bk-logo-shimmer-light" : "bk-logo-shimmer"
              }`}
              role="img"
              aria-label="BK Logo"
            />
          </a>

          {/* Stationary right controls */}
          <div className="flex items-center gap-5">
            {/* Clean EN | AR pill toggle (zero page flash/blur) */}
            <div
              role="group"
              aria-label="Language switcher"
              className={`relative grid grid-cols-2 items-center rounded-full border p-0.5 transition-colors duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "border-[#3a3632] bg-[#242220]"
                  : "border-border bg-surface"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "bg-[#e4e0d8]" : "bg-foreground"
                } ${lang === "ar" ? "translate-x-full" : "translate-x-0"}`}
              />
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-500 ${
                  lang === "en"
                    ? menuOpen
                      ? "text-[#171615]"
                      : "text-background"
                    : menuOpen
                      ? "text-[#a8a29a] hover:text-[#e4e0d8]"
                      : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-500 ${
                  lang === "ar"
                    ? menuOpen
                      ? "text-[#171615]"
                      : "text-background"
                    : menuOpen
                      ? "text-[#a8a29a] hover:text-[#e4e0d8]"
                      : "text-muted hover:text-foreground"
                }`}
              >
                AR
              </button>
            </div>

            {/* Hodos-style MENU / القائمة trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`group flex cursor-pointer items-center gap-3 py-1 text-[11px] font-medium uppercase transition-colors duration-[700ms] ${
                lang === "ar" ? "text-xs tracking-normal" : "tracking-[0.22em]"
              } ${menuOpen ? "text-[#e4e0d8]" : "text-foreground"}`}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span className="relative inline-block h-4 w-14 overflow-hidden text-right">
                <span
                  className={`absolute inset-0 flex items-center justify-end transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "-translate-y-full opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  {lang === "ar" ? "القائمة" : "MENU"}
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-end transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`}
                >
                  {lang === "ar" ? "إغلاق" : "CLOSE"}
                </span>
              </span>

              {/* Hodos Lab 3-line asymmetric icon */}
              <span
                className="flex w-7 flex-col items-start gap-[5px]"
                aria-hidden="true"
              >
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "w-5 translate-y-[6.5px] rotate-45 bg-[#e4e0d8]"
                      : "w-5 bg-foreground"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "w-0 opacity-0 bg-[#e4e0d8]"
                      : "w-7 bg-foreground"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "w-5 -translate-y-[6.5px] -rotate-45 bg-[#e4e0d8]"
                      : "w-3.5 bg-foreground"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Smooth, Unhurried Dark Editorial Curtain Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#171615] px-6 pt-28 pb-10 text-[#e4e0d8] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center"
          aria-label="Main menu"
        >
          <ul className="divide-y divide-[#2e2b28] border-y border-[#2e2b28]">
            {navLinks.map((item, idx) => {
              const active = activeId === item.href;
              return (
                <li
                  key={item.href}
                  style={{
                    transitionProperty: "opacity, transform",
                    transitionDuration: "750ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: menuOpen ? `${120 + idx * 70}ms` : "0ms",
                  }}
                  className={
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }
                >
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-center justify-between px-4 py-4 transition-colors duration-300 hover:bg-[#22201e] sm:py-5 ${
                      active ? "bg-[#22201e]/80" : ""
                    }`}
                  >
                    <span className="font-display text-2xl font-bold tracking-tight text-[#e4e0d8] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-3xl">
                      {item.label[lang]}
                    </span>
                    <span className="text-sm text-[#9c958d] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-[#e4e0d8]">
                      {lang === "ar" ? "←" : "→"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 pt-6 text-xs font-medium text-[#9c958d]">
          <span>{profile.email}</span>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-[#e4e0d8]"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-[#e4e0d8]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
