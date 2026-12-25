"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { achievements } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function AchievementsSection() {
  const { lang } = useLanguage();
  const [featured, ...rest] = achievements;

  return (
    <section id="achievements" className="space-y-6">
      <SectionHeading
        title={lang === "ar" ? "الإنجازات والهاكاثونات" : "Achievements"}
        subtitle={
          lang === "ar"
            ? "الجوائز الأكاديمية والمراكز المتقدمة في الهاكاثونات والمسابقات البرمجية."
            : "Academic honors, hackathon awards, and competitive programming milestones."
        }
      />

      <div className="rounded-2xl border border-border bg-foreground p-7 text-background sm:p-9">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-background/15 px-3 py-1 text-xs font-medium text-background">
              {featured.date[lang]}
            </span>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              {featured.title[lang]}
            </h3>
            <p className="text-sm text-background/80">{featured.detail[lang]}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {rest.map((item, idx) => (
          <article
            key={idx}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-6"
          >
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-medium text-accent">
                {item.date[lang]}
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                {item.title[lang]}
              </h3>
              <p className="text-sm text-muted">{item.detail[lang]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
