"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { type Milestone, ScrollTimeline } from "@/components/ui/scroll-timeline";
import { TextEffect } from "@/components/ui/text-effect";
import { useLanguage } from "@/lib/i18n";

const EXPERIENCE_MILESTONES: Record<"en" | "ar", Milestone[]> = {
  en: [
    {
      id: "sanad-seasons",
      date: "Jan 2024 – Dec 2024",
      title: "Business Data Analyst",
      subtitle: "Sanad Seasons · Saudi Arabia",
      description:
        "Cleaned and analyzed business data with Python, Excel, and Power BI to build clear dashboards.",
    },
    {
      id: "it-club",
      date: "May 2024 – Sep 2025",
      title: "Treasurer & Publicity Manager",
      subtitle: "IT Club, City University",
      description:
        "Managed club budget, financial tracking, and event publicity.",
    },
    {
      id: "be-kind-club",
      date: "Sep 2025 – May 2026",
      title: "Designer & Organizing Committee",
      subtitle: "Be Kind Club · City University",
      description:
        "Designed visual identity and helped organize community events including Orphan Iftar 2026.",
    },
  ],
  ar: [
    {
      id: "sanad-seasons",
      date: "يناير 2024 – ديسمبر 2024",
      title: "محلل بيانات أعمال",
      subtitle: "مؤسسة سند المواسم • السعودية",
      description:
        "تحليل بيانات الأعمال بـ Python وExcel وPower BI وبناء لوحات تقارير واضحة.",
    },
    {
      id: "it-club",
      date: "مايو 2024 – سبتمبر 2025",
      title: "أمين الصندوق ومسؤول النشر",
      subtitle: "نادي تقنية المعلومات • جامعة سيتي",
      description:
        "إدارة ميزانية النادي، المتابعة المالية، والترويج للفعاليات.",
    },
    {
      id: "be-kind-club",
      date: "سبتمبر 2025 – مايو 2026",
      title: "مصمم وعضو اللجنة التنظيمية",
      subtitle: "نادي Be Kind • جامعة سيتي",
      description:
        "تصميم الهوية البصرية والمشاركة في تنظيم فعاليات مجتمعية مثل إفطار الأيتام 2026.",
    },
  ],
};

export function ExperienceSection() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="experience" className="space-y-4">
      <div ref={ref} className="space-y-3">
        <TextEffect
          key={`exp-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {lang === "ar" ? "الخبرات والقيادة" : "Experience & Leadership"}
        </TextEffect>

        <motion.div
          dir="ltr"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-px w-screen origin-center bg-border"
          style={{ marginInline: "calc(50% - 50vw)" }}
        />
      </div>

      <ScrollTimeline milestones={EXPERIENCE_MILESTONES[lang]} />
    </section>
  );
}
