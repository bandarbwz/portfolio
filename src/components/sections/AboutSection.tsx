"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TextEffect } from "@/components/ui/text-effect";
import { aboutContent } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { lang } = useLanguage();
  const aboutRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(aboutRef, { once: true, amount: 0.2 });

  return (
    <section id="about" className="-mt-16 space-y-8 md:-mt-28">
      <div ref={aboutRef} className="space-y-5">
        <div className="space-y-3">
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

        <div className="min-h-[11rem] space-y-5">
          <TextEffect
            key={`about-p1-${lang}`}
            per="word"
            preset="blur"
            delay={0.25}
            trigger={isInView}
            className="max-w-3xl text-lg leading-relaxed text-foreground"
          >
            {aboutContent.paragraphs[0][lang]}
          </TextEffect>

          <TextEffect
            key={`about-p2-${lang}`}
            per="word"
            preset="blur"
            delay={2.7}
            trigger={isInView}
            className="max-w-3xl text-lg leading-relaxed text-foreground"
          >
            {aboutContent.paragraphs[1][lang]}
          </TextEffect>
        </div>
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
