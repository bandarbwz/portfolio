"use client";

import Link from "next/link";
import { achievements, navLinks, profile, projects } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export default function HomePage() {
  const { lang } = useLanguage();
  const sectionLinks = navLinks.filter((item) => item.href !== "/");

  return (
    <div className="space-y-16">
      <section className="space-y-8 pt-4 sm:pt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span>{profile.role[lang]}</span>
        </div>

        <div className="space-y-5">
          <p className="text-sm font-medium text-muted">
            {profile.name[lang]} — {profile.location[lang]}
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {profile.heroHook[lang]}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {profile.heroSub[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="rounded-xl bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            {lang === "ar" ? "استعرض المشاريع" : "View Projects"}
          </Link>
          <Link
            href="/about"
            className="rounded-xl border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {lang === "ar" ? "تعرّف عليّ" : "About Me"}
          </Link>
          <Link
            href="/contact"
            className="px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            {lang === "ar" ? "تواصل معي" : "Get in Touch"}
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-foreground p-8 text-background sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p className="text-xs font-medium text-background/70">
              {achievements[0].date[lang]}
            </p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {achievements[0].title[lang]}
            </h2>
            <p className="text-sm text-background/80">
              {achievements[0].detail[lang]}
            </p>
          </div>
          <Link
            href="/achievements"
            className="shrink-0 self-start rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-background sm:self-center"
          >
            {lang === "ar" ? "كل الإنجازات" : "All Achievements"}
          </Link>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-foreground">
            {lang === "ar" ? "أبرز المشاريع" : "Featured Work"}
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:underline"
          >
            {lang === "ar" ? "عرض الكل" : "View all"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <span className="text-xs text-muted">
                    {project.period[lang]}
                  </span>
                </div>
                <p className="text-sm font-medium text-accent">
                  {project.subtitle[lang]}
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  {project.description[lang]}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-background px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-foreground">
          {lang === "ar" ? "أقسام البورتفوليو" : "Explore Pages"}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {sectionLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-center text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {item.label[lang]}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
