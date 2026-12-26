"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  type LanyardMember,
  TeamLanyardRail,
} from "@/components/ui/team-lanyard-rail";
import { TextEffect } from "@/components/ui/text-effect";
import { aboutContent, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { lang } = useLanguage();
  const aboutRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(aboutRef, { once: true, amount: 0.15 });

  const sharedLinks = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ];

  const bandarBadge: LanyardMember = {
    id: "bandar-khaled",
    variant: "id",
    name: lang === "ar" ? "بندر خالد" : "Bandar Khaled",
    role: lang === "ar" ? "هندسة البرمجيات" : "Software Engineering",
    team:
      lang === "ar"
        ? "جامعة سيتي • ماليزيا"
        : "City University · Malaysia",
    tone: 1,
    drop: 8,
    links: sharedLinks,
  };

  const bioBadge: LanyardMember = {
    id: "about-bio",
    variant: "bio",
    name: lang === "ar" ? "بندر خالد" : "Bandar Khaled",
    role: lang === "ar" ? "نبذة عني" : "About Me",
    team: lang === "ar" ? "الهندسة والذكاء الاصطناعي" : "Web & AI Tools",
    tone: 2,
    drop: 18,
    bio:
      lang === "ar"
        ? "أنا بندر خالد، طالب هندسة برمجيات في جامعة سيتي ماليزيا ولدي خبرة في تحليل البيانات لدى مؤسسة سند المواسم. أركز على بناء تطبيقات ويب نظيفة ومرتكزة على المستخدم وأدوات ذكاء اصطناعي باستخدام React وTypeScript وPython وSupabase. أستمتع بتحويل الأفكار إلى منتجات عملية عبر الهاكاثونات والعمل الجماعي والتعلم المستمر."
        : "I’m Bandar Khaled, a Software Engineering student at City University Malaysia with a background in data analysis at Sanad Seasons. I focus on building clean, user-centered web applications and AI tools using React, TypeScript, Python, and Supabase. I enjoy turning ideas into working products through hackathons, teamwork, and continuous learning.",
    tags: ["React", "TypeScript", "Python", "Supabase"],
    links: sharedLinks,
  };

  const educationBadge: LanyardMember = {
    id: "education",
    variant: "education",
    name: lang === "ar" ? "التعليم" : "Education",
    role: lang === "ar" ? "التعليم الأكاديمي" : "Education",
    team:
      lang === "ar"
        ? "جامعة سيتي • ماليزيا"
        : "City University · Malaysia",
    tone: 3,
    drop: 4,
    education: aboutContent.education.map((edu) => ({
      degree: edu.degree[lang],
      school: edu.school[lang],
      period: edu.period[lang],
    })),
    links: sharedLinks,
  };

  return (
    <section
      id="about"
      className="-mt-16 flex min-h-[85vh] flex-col justify-center space-y-6 md:-mt-28"
    >
      <div ref={aboutRef} className="space-y-3">
        <TextEffect
          key={`about-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {lang === "ar" ? "عنّي" : "About"}
        </TextEffect>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-border rtl:origin-right"
        />
      </div>

      {/* Full-bleed metallic rail spanning edge-to-edge with 3 hanging cards */}
      <div
        dir="ltr"
        className="relative w-screen"
        style={{ marginInline: "calc(50% - 50vw)" }}
      >
        <TeamLanyardRail
          items={[bandarBadge, bioBadge, educationBadge]}
          caption={
            lang === "ar"
              ? "اسحب أي بطاقة أو اضغط لقلبها"
              : "Pull any badge or click to flip it"
          }
          labels={{
            flip:
              lang === "ar"
                ? "اضغط لقلب البطاقة ورؤية الشعار"
                : "Click or press Enter to flip the badge",
            back:
              lang === "ar"
                ? "اضغط مرة أخرى للعودة"
                : "Click again or press Esc to turn it back",
            show: lang === "ar" ? "عرض" : "Show",
          }}
        />
      </div>

      {/* Technical Skills & Languages */}
      <div className="grid gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:grid-cols-3">
        <div className="space-y-3 md:col-span-2">
          <h3 className="font-display text-sm font-bold text-foreground">
            {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
          </h3>
          <div className="flex flex-wrap gap-2">
            {aboutContent.skills.technical.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-sm font-bold text-foreground">
            {lang === "ar" ? "اللغات" : "Languages"}
          </h3>
          <ul className="space-y-1.5 text-xs font-medium text-muted">
            {aboutContent.skills.languages[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
