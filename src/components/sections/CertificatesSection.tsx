"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { certificates } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function CertificatesSection() {
  const { lang } = useLanguage();

  return (
    <section id="certificates">
      <SectionHeading
        title={lang === "ar" ? "الشهادات والدورات" : "Certificates & Courses"}
        subtitle={
          lang === "ar"
            ? "الشهادات المهنية وورش العمل في الذكاء الاصطناعي والبيانات والبرمجة."
            : "Professional certifications, courses, and workshops in AI, data, and software."
        }
      />

      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((cert, idx) => (
          <article
            key={idx}
            className="flex flex-col justify-between space-y-4 rounded-2xl border border-border bg-surface p-6"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {cert.title[lang]}
                </h3>
                <span className="shrink-0 text-xs font-medium text-accent">
                  {cert.date[lang]}
                </span>
              </div>
              <p className="text-sm text-muted">{cert.issuer[lang]}</p>
              {cert.id && (
                <p className="text-xs text-muted">
                  ID: <span className="font-mono text-foreground">{cert.id}</span>
                </p>
              )}
            </div>

            {cert.url && (
              <div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {lang === "ar" ? "عرض الشهادة" : "View Credential"}
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
