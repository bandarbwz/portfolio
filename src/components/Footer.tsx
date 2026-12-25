"use client";

import Link from "next/link";
import { profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-bold text-foreground">
            {profile.name[lang]}
          </p>
          <p className="mt-1 text-xs text-muted">{profile.location[lang]}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <Link href="/contact" className="transition-colors hover:text-accent">
            {lang === "ar" ? "تواصل معي" : "Contact"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
