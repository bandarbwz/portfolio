"use client";

import { PageHeader } from "@/components/PageHeader";
import { aboutContent, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export default function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="space-y-12">
      <PageHeader
        title={lang === "ar" ? "عنّي" : "About"}
        subtitle={
          lang === "ar"
            ? "نبذة عن رحلتي الدراسية والعملية في هندسة البرمجيات والبيانات."
            : "A brief look at my academic and practical background in software and data."
        }
      />

      <section className="space-y-5">
        {aboutContent.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="max-w-3xl text-lg leading-relaxed text-foreground"
          >
            {p[lang]}
          </p>
        ))}

        <blockquote className="font-serif border-s-2 border-accent ps-4 pt-1 text-base italic text-muted">
          {profile.quote[lang]}
        </blockquote>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-foreground">
          {lang === "ar" ? "التعليم" : "Education"}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {aboutContent.education.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border bg-surface p-6 space-y-2"
            >
              <p className="text-xs font-medium text-accent">
                {edu.period[lang]}
              </p>
              <h3 className="font-display text-lg font-bold text-foreground">
                {edu.degree[lang]}
              </h3>
              <p className="text-sm text-muted">{edu.school[lang]}</p>
              <p className="pt-2 text-xs font-medium text-foreground">
                {edu.note[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-foreground">
            {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {aboutContent.skills.technical.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-foreground">
              {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {aboutContent.skills.soft[lang].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-foreground">
              {lang === "ar" ? "اللغات" : "Languages"}
            </h2>
            <ul className="space-y-1.5 text-sm text-muted">
              {aboutContent.skills.languages[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
