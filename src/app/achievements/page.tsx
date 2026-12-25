"use client";

import { PageHeader } from "@/components/PageHeader";
import { achievements } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export default function AchievementsPage() {
  const { lang } = useLanguage();

  return (
    <div>
      <PageHeader
        title={lang === "ar" ? "الإنجازات والهاكاثونات" : "Achievements"}
        subtitle={
          lang === "ar"
            ? "الجوائز الأكاديمية والمراكز المتقدمة في الهاكاثونات والمسابقات البرمجية."
            : "Academic honors, hackathon awards, and competitive programming milestones."
        }
      />

      <div className="space-y-4">
        {achievements.map((item, idx) => (
          <article
            key={idx}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center"
          >
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-bold text-foreground sm:text-xl">
                {item.title[lang]}
              </h2>
              <p className="text-sm text-muted">{item.detail[lang]}</p>
            </div>
            <span className="shrink-0 self-start rounded-full border border-border bg-background px-3.5 py-1 text-xs font-medium text-accent sm:self-center">
              {item.date[lang]}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
