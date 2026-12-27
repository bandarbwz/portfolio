"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  Layers,
  LayoutGrid,
  Sparkles,
  Webhook,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { openCvModal } from "@/components/ui/cv-modal";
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
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#3776AB" d="M11.914 2C7.446 2 7.727 3.938 7.727 3.938l.005 2.008h4.262v.603H6.04S2 6.09 2 11.946c0 5.855 3.526 5.65 3.526 5.65h2.104v-2.718s-.113-3.526 3.47-3.526h4.242s3.356.054 3.356-3.245V4.41S19.208 2 11.914 2zm-2.32 1.387a.77.77 0 1 1 0 1.54.77.77 0 0 1 0-1.54z" />
          <path fill="#FFD43B" d="M12.086 22c4.468 0 4.187-1.938 4.187-1.938l-.005-2.008h-4.262v-.603h5.954S22 17.91 22 12.054c0-5.855-3.526-5.65-3.526-5.65H16.37v2.718s.113 3.526-3.47 3.526H8.658s-3.356-.054-3.356 3.245v3.697S4.792 22 12.086 22zm2.32-1.387a.77.77 0 1 1 0-1.54.77.77 0 0 1 0 1.54z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#3178C6" />
          <path fill="#FFFFFF" d="M13.71 17.86c.5.98 1.51 1.73 3.09 1.73 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.8zm-3.27-5.61H12.5v-1.4H6.15v1.4h2.06v7.15h1.58v-7.15h.65z" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" fill="#F7DF1E" />
          <path fill="#171615" d="M13.74 17.48c.46.84 1.28 1.47 2.66 1.47 1.45 0 2.47-.73 2.47-2.06 0-1.26-.73-1.84-2-2.38l-.41-.17c-.66-.28-.95-.47-.95-.93 0-.37.28-.66.73-.66.44 0 .74.19.99.66l1.2-.77c-.5-.88-1.21-1.21-2.19-1.21-1.36 0-2.25.87-2.25 2.02 0 1.24.73 1.83 1.84 2.3l.41.18c.71.3 1.12.49 1.12 1.02 0 .44-.4.75-1.04.75-.75 0-1.2-.39-1.52-.93l-1.26.71zm-3.95-5.63v4.49c0 .75-.32 1.04-.88 1.04-.49 0-.82-.31-1.05-.75l-1.25.76c.42.84 1.19 1.38 2.36 1.38 1.49 0 2.42-.78 2.42-2.4v-4.52H9.79z" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none" />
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
        <svg viewBox="0 0 24 24" fill="#3ECF8E" className={cls} aria-hidden="true">
          <path d="M13.5 21.3c-.5.6-1.5.2-1.5-.6v-7.2h7.6c.9 0 1.4 1.1.8 1.8l-6.9 6zM10.5 2.7c.5-.6 1.5-.2 1.5.6v7.2H4.4c-.9 0-1.4-1.1-.8-1.8l6.9-6z" />
        </svg>
      );
    case "Google Gemini API":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <defs>
            <linearGradient id="gemini-brand" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-brand)"
            d="M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10z"
          />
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
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#F24E1E" d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
          <path fill="#FF7262" d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <path fill="#A259FF" d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <path fill="#0ACF83" d="M9 15h3v3a3 3 0 1 1-3-3z" />
          <circle fill="#1ABCFE" cx="15" cy="12" r="3" />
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
      return <FileSpreadsheet className="size-7 shrink-0 text-[#217346]" aria-hidden="true" />;
    case "Power BI":
      return <BarChart3 className="size-7 shrink-0 text-[#F2C811]" aria-hidden="true" />;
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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selected, setSelected] = useState<{
    skill: SkillItem;
    anchorX: number;
  } | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const marqueeItems = [...SKILLS_DATA, ...SKILLS_DATA];

  const handleOpen = (skill: SkillItem, el: HTMLButtonElement) => {
    if (selected?.skill.id === skill.id) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const wRect = wrapper.getBoundingClientRect();
    const bRect = el.getBoundingClientRect();
    const rawCenter = bRect.left - wRect.left + bRect.width / 2;
    const halfCard = Math.min(160, (wRect.width - 32) / 2);
    const clampedX = Math.max(
      halfCard + 16,
      Math.min(wRect.width - halfCard - 16, rawCenter)
    );
    setSelected({ skill, anchorX: clampedX });
  };

  return (
    <section id="skills" className="relative">
      {/* Centered Heading + Top Full-Width (100vw) Divider */}
      <div ref={ref} className="space-y-3">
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
          dir="ltr"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-px w-screen origin-center bg-border"
          style={{ marginInline: "calc(50% - 50vw)" }}
        />
      </div>

      {/* Full-Bleed Continuous Moving Bar (100vw edge-to-edge) with Equal Top/Bottom Spacing */}
      <div
        ref={wrapperRef}
        dir="ltr"
        onMouseLeave={() => setSelected(null)}
        className="relative w-screen py-4"
        style={{ marginInline: "calc(50% - 50vw)" }}
      >
        {/* Compact Glassmorphic Info Overlay directly above the hovered/touched skill */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.skill.id}
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: selected.anchorX }}
              className="absolute bottom-full z-30 mb-1.5 w-[calc(100vw-2rem)] max-w-xs -translate-x-1/2 rounded-xl border border-border bg-background/90 p-3.5 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  {selected.skill.category === "technical" && (
                    <TechLogo id={selected.skill.id} />
                  )}
                  <div>
                    <p className="text-[10px] font-normal tracking-wider text-muted uppercase">
                      {selected.skill.category === "technical"
                        ? lang === "ar"
                          ? "مهارة تقنية"
                          : "Technical Skill"
                        : lang === "ar"
                          ? "مهارة شخصية"
                          : "Soft Skill"}
                    </p>
                    <h3 className="font-display text-sm font-semibold text-foreground">
                      {selected.skill.name[lang]}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={lang === "ar" ? "إغلاق" : "Close"}
                  onClick={() => setSelected(null)}
                  className="cursor-pointer rounded-md p-1 text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <p
                dir="auto"
                className="mt-2 text-xs font-normal leading-relaxed text-muted"
              >
                {selected.skill.info[lang]}
              </p>

              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => openCvModal()}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-foreground/50"
                >
                  {lang === "ar" ? "عرض السيرة الذاتية" : "View CV"}
                  <ArrowUpRight className="size-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className="marquee-wrapper relative w-full overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div
            className="animate-marquee gap-4 pr-4"
            style={selected ? { animationPlayState: "paused" } : undefined}
          >
            {marqueeItems.map((skill, idx) => {
              const isSelected = selected?.skill.id === skill.id;
              const isTech = skill.category === "technical";
              return (
                <button
                  key={`${skill.id}-${idx}`}
                  type="button"
                  onMouseEnter={(e) => handleOpen(skill, e.currentTarget)}
                  onFocus={(e) => handleOpen(skill, e.currentTarget)}
                  onClick={(e) => handleOpen(skill, e.currentTarget)}
                  className={`group flex shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border bg-surface/40 px-5 py-3.5 text-center backdrop-blur-sm transition-colors ${
                    isTech ? "min-w-[116px] gap-2" : "min-w-[140px] gap-1"
                  } ${
                    isSelected
                      ? "border-foreground/70"
                      : "border-border/60 hover:border-foreground/40"
                  }`}
                >
                  {isTech && <TechLogo id={skill.id} />}
                  <span className="text-xs font-medium text-foreground sm:text-sm">
                    {skill.name[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tiny Transparent Glass Button to Open All Skills on Same Page */}
      <div className="mt-1 mb-4 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAllModal(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1 text-[11px] font-medium text-muted backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-foreground/30 hover:bg-foreground/10 hover:text-foreground active:scale-95"
        >
          <LayoutGrid className="size-3" aria-hidden="true" />
          <span>{lang === "ar" ? "عرض كل المهارات" : "All Skills"}</span>
        </button>
      </div>

      {/* Matching Bottom Full-Width (100vw) Divider */}
      <motion.div
        dir="ltr"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-px w-screen origin-center bg-border"
        style={{ marginInline: "calc(50% - 50vw)" }}
      />

      {/* Very Transparent Glassmorphic All-Skills Overlay */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setShowAllModal(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[82vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-foreground/20 bg-background/55 p-6 text-foreground backdrop-blur-2xl backdrop-saturate-150 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
                <h3 className="font-display text-xl font-bold sm:text-2xl">
                  {lang === "ar" ? "جميع المهارات" : "All Skills"}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label={lang === "ar" ? "إغلاق" : "Close"}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-foreground/20 bg-foreground/10 text-foreground transition-all hover:scale-110 hover:bg-foreground/20"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {SKILLS_DATA.filter((s) => s.category === "technical").map(
                      (skill) => (
                        <div
                          key={skill.id}
                          className="flex items-center gap-2.5 rounded-2xl border border-foreground/12 bg-foreground/[0.04] p-3 backdrop-blur-md"
                        >
                          <TechLogo id={skill.id} />
                          <span className="text-xs font-medium sm:text-sm">
                            {skill.name[lang]}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold tracking-wider text-muted uppercase">
                    {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SKILLS_DATA.filter((s) => s.category === "soft").map(
                      (skill) => (
                        <div
                          key={skill.id}
                          className="rounded-2xl border border-foreground/12 bg-foreground/[0.04] p-3.5 backdrop-blur-md"
                        >
                          <p className="text-sm font-semibold">
                            {skill.name[lang]}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {skill.info[lang]}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
