"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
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

  const isDark = theme === "dark";

  return (
    <>
      {/* Floating borderless header with automatic mix-blend-difference inversion */}
      <header
        dir="ltr"
        className="fixed inset-x-0 top-0 z-50 mix-blend-difference"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          {/* Compact BK Logo only */}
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
          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Dynamic Sun / Moon Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="group relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#ebe6dc]/50 text-[#ebe6dc] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-[#ebe6dc]"
            >
              {/* Sun icon (visible in dark mode -> switch to light) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`absolute h-3.5 w-3.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDark
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-50 rotate-90 opacity-0"
                }`}
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>

              {/* Moon icon (visible in light mode -> switch to dark) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`absolute h-3.5 w-3.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  !isDark
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-50 -rotate-90 opacity-0"
                }`}
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>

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
              className={`group flex cursor-pointer items-center gap-3 py-1 leading-none font-medium text-[#ebe6dc] uppercase ${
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

      {/* Contrasting Editorial Curtain Menu Overlay (Light when page is Dark, Dark when page is Light) */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between px-6 pt-28 pb-10 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? "bg-[#e4e0d8] text-[#171615]"
            : "bg-[#171615] text-[#e4e0d8]"
        } ${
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
          <ul
            className={`divide-y border-y ${
              isDark
                ? "divide-[#c5bfb4] border-[#c5bfb4]"
                : "divide-[#2e2b28] border-[#2e2b28]"
            }`}
          >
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
                    className={`group flex items-center justify-between px-4 py-4 transition-colors duration-300 sm:py-5 ${
                      isDark
                        ? active
                          ? "bg-[#d8d3c9]/80 hover:bg-[#d8d3c9]"
                          : "hover:bg-[#d8d3c9]"
                        : active
                          ? "bg-[#22201e]/80 hover:bg-[#22201e]"
                          : "hover:bg-[#22201e]"
                    }`}
                  >
                    <span className="font-display text-2xl font-bold tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-3xl">
                      {item.label[lang]}
                    </span>
                    <span
                      className={`text-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                        isDark
                          ? "text-[#5e5953] group-hover:text-[#171615]"
                          : "text-[#9c958d] group-hover:text-[#e4e0d8]"
                      }`}
                    >
                      {lang === "ar" ? "←" : "→"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className={`mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 pt-6 text-xs font-medium ${
            isDark ? "text-[#5e5953]" : "text-[#9c958d]"
          }`}
        >
          <span>{profile.email}</span>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-[#171615]" : "hover:text-[#e4e0d8]"
              }`}
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-[#171615]" : "hover:text-[#e4e0d8]"
              }`}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
