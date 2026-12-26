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

  const bandarBadge: LanyardMember = {
    id: "bandar-khaled",
    name: lang === "ar" ? "بندر خالد" : "Bandar Khaled",
    role: lang === "ar" ? "هندسة البرمجيات" : "Software Engineering",
    team:
      lang === "ar"
        ? "جامعة سيتي • ماليزيا"
        : "City University · Malaysia",
    tone: 1,
    drop: 10,
    bio:
      lang === "ar"
        ? "أبني تطبيقات ويب متكاملة ومنتجات ذكاء اصطناعي."
        : "Building full-stack web apps & AI-powered products.",
    tags: ["Next.js", "TypeScript", "Python & AI"],
    links: [
      { label: "Email", href: `mailto:${profile.email}` },
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
    ],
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

      {/* Full-bleed metallic rail spanning edge-to-edge across the viewport */}
      <div
        dir="ltr"
        className="relative w-screen"
        style={{ marginInline: "calc(50% - 50vw)" }}
      >
        <TeamLanyardRail
          items={[bandarBadge]}
          caption={
            lang === "ar"
              ? "اسحب البطاقة أو اضغط لقلبها"
              : "Pull the badge or click to flip it"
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

      {/* Single Unified About Card */}
      <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        {/* Bio */}
        <div className="space-y-3">
          <TextEffect
            key={`about-p1-${lang}`}
            per="word"
            preset="blur"
            delay={0.2}
            trigger={isInView}
            className="text-base leading-relaxed text-foreground sm:text-lg"
          >
            {aboutContent.paragraphs[0][lang]}
          </TextEffect>
          <TextEffect
            key={`about-p2-${lang}`}
            per="word"
            preset="blur"
            delay={2.4}
            trigger={isInView}
            className="text-sm leading-relaxed text-muted sm:text-base"
          >
            {aboutContent.paragraphs[1][lang]}
          </TextEffect>
        </div>

        <div className="h-px w-full bg-border" />

        {/* Education */}
        <div className="grid gap-6 sm:grid-cols-2">
          {aboutContent.education.map((edu, idx) => (
            <div key={idx} className="space-y-1.5">
              <p className="text-xs font-medium text-muted">
                {edu.period[lang]}
              </p>
              <h3 className="font-display text-base font-bold text-foreground">
                {edu.degree[lang]}
              </h3>
              <p className="text-xs text-muted">{edu.school[lang]}</p>
              <p className="pt-1 text-xs font-medium text-foreground">
                {edu.note[lang]}
              </p>
            </div>
          ))}
        </div>

        <div className="h-px w-full bg-border" />

        {/* Technical Skills & Languages */}
        <div className="grid gap-6 md:grid-cols-3">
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
      </div>
    </section>
  );
}
