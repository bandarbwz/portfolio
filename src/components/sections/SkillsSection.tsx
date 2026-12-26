"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TextEffect } from "@/components/ui/text-effect";
import { aboutContent } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function SkillsSection() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="space-y-6">
      <div ref={ref} className="space-y-3">
        <TextEffect
          key={`skills-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
        </TextEffect>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-border rtl:origin-right"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {aboutContent.skills.soft[lang].map((skill) => (
          <span
            key={skill}
            className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
