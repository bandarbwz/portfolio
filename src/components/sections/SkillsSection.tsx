"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  Layers,
  Sparkles,
  Webhook,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { TextEffect } from "@/components/ui/text-effect";
import { useLanguage } from "@/lib/i18n";

type SkillCategory = "technical" | "soft";

interface SkillItem {
  id: string;
  category: SkillCategory;
  name: { en: string; ar: string };
  info: { en: string; ar: string };
}

function TechLogo({ id }: { id: string }) {
  const cls = "size-7 shrink-0 text-foreground";
  switch (id) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M11.914 2C7.446 2 7.727 3.938 7.727 3.938l.005 2.008h4.262v.603H6.04S2 6.09 2 11.946c0 5.855 3.526 5.65 3.526 5.65h2.104v-2.718s-.113-3.526 3.47-3.526h4.242s3.356.054 3.356-3.245V4.41S19.208 2 11.914 2zm-2.32 1.387a.77.77 0 1 1 0 1.54.77.77 0 0 1 0-1.54z" />
          <path d="M12.086 22c4.468 0 4.187-1.938 4.187-1.938l-.005-2.008h-4.262v-.603h5.954S22 17.91 22 12.054c0-5.855-3.526-5.65-3.526-5.65H16.37v2.718s.113 3.526-3.47 3.526H8.658s-3.356-.054-3.356 3.245v3.697S4.792 22 12.086 22zm2.32-1.387a.77.77 0 1 1 0-1.54.77.77 0 0 1 0 1.54z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M3 3h18v18H3V3zm10.71 14.86c.5.98 1.51 1.73 3.09 1.73 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.8zm-3.27-5.61H12.5v-1.4H6.15v1.4h2.06v7.15h1.58v-7.15h.65z" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M3 3h18v18H3V3zm10.74 14.48c.46.84 1.28 1.47 2.66 1.47 1.45 0 2.47-.73 2.47-2.06 0-1.26-.73-1.84-2-2.38l-.41-.17c-.66-.28-.95-.47-.95-.93 0-.37.28-.66.73-.66.44 0 .74.19.99.66l1.2-.77c-.5-.88-1.21-1.21-2.19-1.21-1.36 0-2.25.87-2.25 2.02 0 1.24.73 1.83 1.84 2.3l.41.18c.71.3 1.12.49 1.12 1.02 0 .44-.4.75-1.04.75-.75 0-1.2-.39-1.52-.93l-1.26.71zm-3.95-5.63v4.49c0 .75-.32 1.04-.88 1.04-.49 0-.82-.31-1.05-.75l-1.25.76c.42.84 1.19 1.38 2.36 1.38 1.49 0 2.42-.78 2.42-2.4v-4.52H9.79z" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8l8.5 11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8v5.5" strokeLinecap="round" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M13.5 21.3c-.5.6-1.5.2-1.5-.6v-7.2h7.6c.9 0 1.4 1.1.8 1.8l-6.9 6zM10.5 2.7c.5-.6 1.5-.2 1.5.6v7.2H4.4c-.9 0-1.4-1.1-.8-1.8l6.9-6z" />
        </svg>
      );
    case "Google Gemini API":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 3 22 20H2L12 3z" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls} aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3V3zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z" />
          <circle cx="15" cy="12" r="3" />
        </svg>
      );
    case "SQL":
      return <Database className={cls} aria-hidden="true" />;
    case "REST API":
      return <Webhook className={cls} aria-hidden="true" />;
    case "RAG":
      return <Layers className={cls} aria-hidden="true" />;
    case "AI Prompting":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "Excel":
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case "Power BI":
      return <BarChart3 className={cls} aria-hidden="true" />;
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
}

const SKILLS_DATA: SkillItem[] = [
  // Technical Skills
  {
    id: "Python",
    category: "technical",
    name: { en: "Python", ar: "Python" },
    info: {
      en: "Used for data cleaning and analysis with Pandas at Sanad Seasons, as well as building AI & RAG backends for UniFlyleaf.",
      ar: "استخدمتها في تنظيف وتحليل البيانات بمكتبة Pandas في مؤسسة سند المواسم، وبناء أنظمة الذكاء الاصطناعي وRAG في مشروع UniFlyleaf.",
    },
  },
  {
    id: "TypeScript",
    category: "technical",
    name: { en: "TypeScript", ar: "TypeScript" },
    info: {
      en: "Primary language for type-safe React and Next.js web applications including FinTwin, UniFlyleaf, and this portfolio.",
      ar: "اللغة الأساسية لبناء تطبيقات الويب الآمنة بالأنواع في React وNext.js مثل FinTwin وUniFlyleaf وهذا البورتفوليو.",
    },
  },
  {
    id: "JavaScript",
    category: "technical",
    name: { en: "JavaScript", ar: "JavaScript" },
    info: {
      en: "Core web scripting for interactive UI components, DOM manipulation, and asynchronous API integrations.",
      ar: "لغة أساسية لبناء الواجهات التفاعلية والتعامل مع المتصفح وربط واجهات برمجة التطبيقات.",
    },
  },
  {
    id: "SQL",
    category: "technical",
    name: { en: "SQL", ar: "SQL" },
    info: {
      en: "Designing relational schemas, writing analytical queries, and managing Postgres databases in Supabase.",
      ar: "تصميم قواعد البيانات العلائقية وكتابة الاستعلامات التحليلية وإدارة قواعد بيانات Postgres عبر Supabase.",
    },
  },
  {
    id: "React",
    category: "technical",
    name: { en: "React", ar: "React" },
    info: {
      en: "Building modular, responsive interfaces with hooks, state management, and Framer Motion animations.",
      ar: "تطوير واجهات مستخدم مرنة ومقسمة إلى مكونات مع إدارة الحالة وحركات Framer Motion.",
    },
  },
  {
    id: "Next.js",
    category: "technical",
    name: { en: "Next.js", ar: "Next.js" },
    info: {
      en: "Architecting full-stack App Router applications deployed on Vercel with bilingual and theme support.",
      ar: "بناء تطبيقات متكاملة عبر App Router ونشرها على Vercel مع دعم اللغتين وتعدد السمات.",
    },
  },
  {
    id: "Supabase",
    category: "technical",
    name: { en: "Supabase", ar: "Supabase" },
    info: {
      en: "Implementing authentication, Postgres storage, and vector retrieval for UniFlyleaf's university knowledge platform.",
      ar: "إدارة المصادقة وقواعد بيانات Postgres وتخزين المتجهات في منصة UniFlyleaf التعليمية.",
    },
  },
  {
    id: "REST API",
    category: "technical",
    name: { en: "REST API", ar: "REST API" },
    info: {
      en: "Designing and consuming structured JSON endpoints connecting frontend apps with Python and AI services.",
      ar: "تصميم وربط نقاط النهاية البرمجية لربط واجهات الويب بخدمات Python والذكاء الاصطناعي.",
    },
  },
  {
    id: "RAG",
    category: "technical",
    name: { en: "RAG", ar: "RAG" },
    info: {
      en: "Built Retrieval-Augmented Generation with OCR and exact PDF page citations in UniFlyleaf.",
      ar: "بناء أنظمة التوليد المعزز بالاسترجاع مع التعرف الضوئي على النصوص وتوثيق أرقام صفحات PDF في UniFlyleaf.",
    },
  },
  {
    id: "Google Gemini API",
    category: "technical",
    name: { en: "Google Gemini API", ar: "Google Gemini API" },
    info: {
      en: "Powered the AI cash-flow simulation assistant in FinTwin (1st Place out of 10,000+ participants at NMKKN AI Hackathon).",
      ar: "تشغيل المساعد الذكي لمحاكاة التدفقات النقدية في FinTwin (المركز الأول من بين أكثر من 10,000 مشارك في هاكاثون NMKKN).",
    },
  },
  {
    id: "AI Prompting",
    category: "technical",
    name: { en: "AI Prompting", ar: "AI Prompting" },
    info: {
      en: "Designing structured system prompts, guardrails, and grounded evaluation workflows for reliable AI outputs.",
      ar: "هندسة الأوامر والضوابط النصية لضمان دقة مخرجات نماذج الذكاء الاصطناعي وموثوقيتها.",
    },
  },
  {
    id: "Excel",
    category: "technical",
    name: { en: "Excel", ar: "Excel" },
    info: {
      en: "Data cleaning, pivot tables, and financial/club budget tracking during work at Sanad Seasons and IT Club.",
      ar: "تنظيف البيانات والجداول المحورية وإدارة الميزانيات والتقارير في مؤسسة سند المواسم ونادي تقنية المعلومات.",
    },
  },
  {
    id: "Power BI",
    category: "technical",
    name: { en: "Power BI", ar: "Power BI" },
    info: {
      en: "Created interactive executive dashboards and visual KPI reports from raw business datasets at Sanad Seasons.",
      ar: "إنشاء لوحات بيانات تفاعلية وتقارير مؤشرات الأداء من بيانات الأعمال في مؤسسة سند المواسم.",
    },
  },
  {
    id: "GitHub",
    category: "technical",
    name: { en: "GitHub", ar: "GitHub" },
    info: {
      en: "Version control, branching, pull requests, and collaborative shipping across hackathon and university teams.",
      ar: "إدارة الإصدارات والتعاون البرمجي عبر الفروع والدمج في مشاريع الهاكاثونات والجامعة.",
    },
  },
  {
    id: "Vercel",
    category: "technical",
    name: { en: "Vercel", ar: "Vercel" },
    info: {
      en: "Production deployment, preview environments, and edge performance optimization for FinTwin, UniFlyleaf, and this site.",
      ar: "نشر التطبيقات للإنتاج وبيئات المعاينة وتحسين الأداء لمشاريع FinTwin وUniFlyleaf وهذا الموقع.",
    },
  },
  {
    id: "Figma",
    category: "technical",
    name: { en: "Figma", ar: "Figma" },
    info: {
      en: "UI/UX wireframing, visual identity design, and interactive prototyping for Darb 26 Hackathon and Be Kind Club.",
      ar: "تصميم واجهات وتجربة المستخدم والهوية البصرية في هاكاثون درب 26 ونادي Be Kind.",
    },
  },
  // Soft Skills
  {
    id: "Problem Solving",
    category: "soft",
    name: { en: "Problem Solving", ar: "حل المشكلات" },
    info: {
      en: "Breaking down ambiguous business and technical challenges into working prototypes under tight hackathon deadlines.",
      ar: "تحليل المشكلات التقنية والتجارية المعقدة وتحويلها إلى حلول عملية تحت ضغط وقت الهاكاثونات.",
    },
  },
  {
    id: "Teamwork",
    category: "soft",
    name: { en: "Teamwork", ar: "العمل الجماعي" },
    info: {
      en: "Collaborated across cross-functional teams to win 1st Place at NMKKN AI Hackathon 2026 and Best Team Award at FIKRA.",
      ar: "التعاون ضمن فرق متعددة التخصصات لتحقيق المركز الأول في هاكاثون NMKKN وجائزة أفضل فريق في هاكاثون فكرة.",
    },
  },
  {
    id: "Communication",
    category: "soft",
    name: { en: "Communication", ar: "التواصل" },
    info: {
      en: "Translating complex data insights for stakeholders at Sanad Seasons and pitching AI products clearly in Arabic and English.",
      ar: "تبسيط رؤى البيانات لأصحاب المصلحة في سند المواسم وتقديم العروض التقنية بوضوح بالعربية والإنجليزية.",
    },
  },
  {
    id: "Leadership",
    category: "soft",
    name: { en: "Leadership", ar: "القيادة" },
    info: {
      en: "Served as Treasurer & Publicity Manager at City University IT Club and organizing committee member at Be Kind Club.",
      ar: "تولّي مهام أمين الصندوق ومدير النشر في نادي تقنية المعلومات وعضوية اللجنة المنظمة في نادي Be Kind.",
    },
  },
  {
    id: "Project Management",
    category: "soft",
    name: { en: "Project Management", ar: "إدارة المشاريع" },
    info: {
      en: "Coordinating scope, timelines, and deliverables from concept to live deployment (currently pursuing CAPM certification).",
      ar: "تخطيط النطاق والجدول الزمني وتسليم المنتجات من الفكرة إلى الإطلاق (مع متابعة شهادة CAPM).",
    },
  },
];

export function SkillsSection() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeTab, setActiveTab] = useState<SkillCategory>("technical");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const visibleSkills = SKILLS_DATA.filter((s) => s.category === activeTab);

  const handleTabChange = (tab: SkillCategory) => {
    setActiveTab(tab);
    setSelectedSkill(null);
  };

  return (
    <section id="skills" className="space-y-6">
      {/* Centered Heading + Divider */}
      <div ref={ref} className="space-y-4">
        <TextEffect
          key={`skills-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {lang === "ar" ? "المهارات" : "Skills"}
        </TextEffect>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-center bg-border"
        />
      </div>

      {/* Unified Bar Switcher: Technical Skills - Soft Skills */}
      <div className="flex items-center justify-center gap-4 text-sm sm:gap-6 sm:text-base">
        <button
          type="button"
          onClick={() => handleTabChange("technical")}
          className={`relative cursor-pointer pb-1.5 font-display font-semibold transition-colors ${
            activeTab === "technical"
              ? "text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
          <span
            className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity ${
              activeTab === "technical"
                ? "bg-foreground opacity-100"
                : "bg-border opacity-60"
            }`}
          />
        </button>

        <span aria-hidden="true" className="pb-1.5 text-muted">
          —
        </span>

        <button
          type="button"
          onClick={() => handleTabChange("soft")}
          className={`relative cursor-pointer pb-1.5 font-display font-semibold transition-colors ${
            activeTab === "soft"
              ? "text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
          <span
            className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity ${
              activeTab === "soft"
                ? "bg-foreground opacity-100"
                : "bg-border opacity-60"
            }`}
          />
        </button>
      </div>

      {/* Skills Grid */}
      {activeTab === "technical" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() =>
                  setSelectedSkill(isSelected ? null : skill)
                }
                className={`group flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-xl border bg-surface px-3 py-4 text-center transition-colors ${
                  isSelected
                    ? "border-foreground"
                    : "border-border hover:border-foreground/40"
                }`}
              >
                <TechLogo id={skill.id} />
                <span className="border-b border-border pb-0.5 text-xs font-medium text-foreground group-hover:border-foreground">
                  {skill.name[lang]}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() =>
                  setSelectedSkill(isSelected ? null : skill)
                }
                className={`group cursor-pointer rounded-xl border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors ${
                  isSelected
                    ? "border-foreground"
                    : "border-border hover:border-foreground/40"
                }`}
              >
                <span className="border-b border-border pb-0.5 group-hover:border-foreground">
                  {skill.name[lang]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Skill Info Panel with View CV */}
      <AnimatePresence mode="wait">
        {selectedSkill && (
          <motion.div
            key={selectedSkill.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl rounded-2xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {selectedSkill.category === "technical" && (
                  <TechLogo id={selectedSkill.id} />
                )}
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-muted uppercase">
                    {selectedSkill.category === "technical"
                      ? lang === "ar"
                        ? "مهارة تقنية"
                        : "Technical Skill"
                      : lang === "ar"
                        ? "مهارة شخصية"
                        : "Soft Skill"}
                  </p>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {selectedSkill.name[lang]}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label={lang === "ar" ? "إغلاق" : "Close"}
                onClick={() => setSelectedSkill(null)}
                className="cursor-pointer rounded-lg p-1.5 text-muted transition-colors hover:bg-background hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {selectedSkill.info[lang]}
            </p>

            <div className="mt-4 flex justify-end">
              <a
                href="/Bandar_Bawazir_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 text-xs font-semibold text-foreground transition-opacity hover:opacity-75"
              >
                {lang === "ar" ? "عرض السيرة الذاتية" : "View CV"}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
