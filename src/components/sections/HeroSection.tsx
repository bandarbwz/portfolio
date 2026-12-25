"use client";

import { profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useLanguage();

  const highlights = [
    {
      value: "1st",
      label: {
        ar: "المركز الأول — هاكاثون NMKKN 2026",
        en: "NMKKN AI Hackathon 2026 (10,000+)",
      },
    },
    {
      value: "2×",
      label: {
        ar: "قائمة العميد للتميز الأكاديمي",
        en: "Dean’s List Award Recipient",
      },
    },
    {
      value: "3+",
      label: {
        ar: "مشاريع ويب وذكاء اصطناعي منشورة",
        en: "Shipped Web & AI Projects",
      },
    },
  ];

  return (
    <section id="hero" className="space-y-12 pt-4 sm:pt-10">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span>{profile.role[lang]}</span>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-medium text-muted">
            {profile.name[lang]} — {profile.location[lang]}
          </p>
          <h1 className="font-display max-w-4xl text-4xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {profile.heroHook[lang]}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {profile.heroSub[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="rounded-xl bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            {lang === "ar" ? "استعرض المشاريع" : "View Projects"}
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {lang === "ar" ? "تواصل معي" : "Get in Touch"}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="grid gap-4 border-y border-border py-6 sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.value} className="space-y-1">
            <p className="font-display text-3xl font-bold text-accent">
              {item.value}
            </p>
            <p className="text-sm text-muted">{item.label[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
