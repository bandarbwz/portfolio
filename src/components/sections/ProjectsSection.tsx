"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function ProjectsSection() {
  const { lang } = useLanguage();

  return (
    <section id="projects">
      <SectionHeading
        title={lang === "ar" ? "المشاريع" : "Projects"}
        subtitle={
          lang === "ar"
            ? "مختارات من التطبيقات والأنظمة التي عملت على بنائها."
            : "Selected web applications, AI tools, and software systems I’ve built."
        }
      />

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="space-y-5 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  {project.highlight && (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {project.highlight[lang]}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-accent">
                  {project.subtitle[lang]}
                </p>
              </div>
              <span className="text-xs font-medium text-muted">
                {project.period[lang]}
              </span>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-muted">
              {project.description[lang]}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-accent"
                  >
                    {lang === "ar" ? "معاينة المشروع" : "Live Demo"}
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
