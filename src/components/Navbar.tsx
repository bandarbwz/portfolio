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
      {/* Floating borderless header with automatic mix-blend-difference inversion */}
      <header
        dir="ltr"
        className="fixed inset-x-0 top-0 z-50 mix-blend-difference"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          {/* Compact BK Logo only — auto-inverts over dark/light surfaces */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            aria-label={profile.shortName[lang]}
            className="block py-0.5"
          >
            <span
              className="bk-logo-difference block h-7 w-11"
              role="img"
              aria-label="BK Logo"
            />
          </a>

          {/* Stationary right controls */}
          <div className="flex items-center gap-5">
            {/* EN | AR pill toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="relative grid grid-cols-2 items-center rounded-full border border-[#ebe6dc]/50 p-0.5"
            >
              <span
                aria-hidden="true"
                className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-[#ebe6dc] transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  lang === "ar" ? "translate-x-full" : "translate-x-0"
                }`}
              />
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-500 ${
                  lang === "en"
                    ? "text-[#171615]"
                    : "text-[#ebe6dc]/75 hover:text-[#ebe6dc]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`relative z-10 cursor-pointer px-3 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-500 ${
                  lang === "ar"
                    ? "text-[#171615]"
                    : "text-[#ebe6dc]/75 hover:text-[#ebe6dc]"
                }`}
              >
                AR
              </button>
            </div>

            {/* Hodos-style MENU / القائمة trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`group flex cursor-pointer items-center gap-3 py-1 font-medium text-[#ebe6dc] uppercase leading-none ${
                lang === "ar"
                  ? "text-[11px] tracking-normal"
                  : "text-[10px] tracking-[0.24em]"
              }`}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span className="relative inline-block h-4 w-14 overflow-hidden text-right">
                <span
                  className={`absolute inset-0 flex items-center justify-end leading-none transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "-translate-y-full opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  {lang === "ar" ? "القائمة" : "MENU"}
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-end leading-none transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`}
                >
                  {lang === "ar" ? "إغلاق" : "CLOSE"}
                </span>
              </span>

              {/* Rounded-cap 3-line icon that morphs in-place into a centered × */}
              <span
                className={`relative block h-4 w-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "group-hover:rotate-90" : ""
                }`}
                aria-hidden="true"
              >
                <span
                  className={`absolute left-0 block h-[2px] rounded-full bg-[#ebe6dc] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "top-1/2 left-1/2 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45"
                      : "top-[1px] w-5 group-hover:w-7"
                  }`}
                />
                <span
                  className={`absolute top-1/2 left-0 block h-[2px] -translate-y-1/2 rounded-full bg-[#ebe6dc] transition-all delay-[60ms] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "w-0 opacity-0" : "w-7 group-hover:w-4"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] rounded-full bg-[#ebe6dc] transition-all delay-[120ms] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "top-1/2 left-1/2 w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45"
                      : "bottom-[1px] w-3.5 group-hover:w-6"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Light Editorial Curtain Menu Overlay (contrasts with Dark Mode page) */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#e4e0d8] px-6 pt-28 pb-10 text-[#171615] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
          <ul className="divide-y divide-[#c5bfb4] border-y border-[#c5bfb4]">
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
                    className={`group flex items-center justify-between px-4 py-4 transition-colors duration-300 hover:bg-[#d8d3c9] sm:py-5 ${
                      active ? "bg-[#d8d3c9]/80" : ""
                    }`}
                  >
                    <span className="font-display text-2xl font-bold tracking-tight text-[#171615] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-3xl">
                      {item.label[lang]}
                    </span>
                    <span className="text-sm text-[#5e5953] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-[#171615]">
                      {lang === "ar" ? "←" : "→"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 pt-6 text-xs font-medium text-[#5e5953]">
          <span>{profile.email}</span>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-[#171615]"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-[#171615]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
