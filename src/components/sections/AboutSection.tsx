"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { aboutContent, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { lang } = useLanguage();

  return (
    <section id="about" className="space-y-10">
      <SectionHeading
        title={lang === "ar" ? "عنّي" : "About"}
        subtitle={
          lang === "ar"
            ? "نبذة عن رحلتي الدراسية والعملية في هندسة البرمجيات والبيانات."
            : "A brief look at my academic and practical background in software and data."
        }
      />

      <div className="space-y-5">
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
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-xl font-bold text-foreground">
          {lang === "ar" ? "التعليم" : "Education"}
        </h3>
        <div className="grid gap-5 md:grid-cols-2">
          {aboutContent.education.map((edu, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-2xl border border-border bg-surface p-6"
            >
              <p className="text-xs font-medium text-accent">
                {edu.period[lang]}
              </p>
              <h4 className="font-display text-lg font-bold text-foreground">
                {edu.degree[lang]}
              </h4>
              <p className="text-sm text-muted">{edu.school[lang]}</p>
              <p className="pt-2 text-xs font-medium text-foreground">
                {edu.note[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
          <h3 className="font-display text-xl font-bold text-foreground">
            {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
          </h3>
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
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-xl font-bold text-foreground">
              {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
            </h3>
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

          <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-xl font-bold text-foreground">
              {lang === "ar" ? "اللغات" : "Languages"}
            </h3>
            <ul className="space-y-1.5 text-sm text-muted">
              {aboutContent.skills.languages[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
