"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { experiences } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function ExperienceSection() {
  const { lang } = useLanguage();

  return (
    <section id="experience">
      <SectionHeading
        title={lang === "ar" ? "الخبرات والقيادة" : "Experience & Leadership"}
        subtitle={
          lang === "ar"
            ? "الخبرة العملية في تحليل البيانات والأدوار القيادية والتطوعية."
            : "Practical work in data analysis alongside student leadership and volunteering."
        }
      />

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <article
            key={idx}
            className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {exp.role[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {exp.org[lang]}
                </p>
              </div>
              <div className="text-xs text-muted sm:text-end">
                <p className="font-medium text-foreground">{exp.period[lang]}</p>
                <p className="mt-0.5">{exp.location[lang]}</p>
              </div>
            </div>

            <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted">
              {exp.points[lang].map((point, pIdx) => (
                <li key={pIdx}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
