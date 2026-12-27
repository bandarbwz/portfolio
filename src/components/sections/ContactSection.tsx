"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TextEffect } from "@/components/ui/text-effect";
import { profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="space-y-8">
      <div ref={ref} className="space-y-3">
        <TextEffect
          key={`contact-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {lang === "ar" ? "تواصل معي" : "Contact"}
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
          <p className="text-xs font-medium text-muted">
            {lang === "ar" ? "البريد الإلكتروني" : "Email"}
          </p>
          <p className="font-display text-lg font-bold text-foreground">
            {profile.email}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-accent"
            >
              {lang === "ar" ? "إرسال رسالة" : "Send Email"}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {copied
                ? lang === "ar"
                  ? "تم النسخ"
                  : "Copied"
                : lang === "ar"
                  ? "نسخ البريد"
                  : "Copy Email"}
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
          <p className="text-xs font-medium text-muted">
            {lang === "ar" ? "رقم الجوال" : "Phone"}
          </p>
          <p
            dir="ltr"
            className="font-display text-start text-lg font-bold text-foreground"
          >
            {profile.phone}
          </p>
          <p className="text-xs text-muted">{profile.location[lang]}</p>
        </div>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
        >
          <p className="text-xs font-medium text-muted">LinkedIn</p>
          <p className="mt-2 font-display text-lg font-bold text-foreground">
            /in/bandarbawazir
          </p>
          <p className="mt-1 text-xs text-accent">
            {lang === "ar" ? "فتح الحساب ←" : "Open Profile →"}
          </p>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
        >
          <p className="text-xs font-medium text-muted">GitHub</p>
          <p className="mt-2 font-display text-lg font-bold text-foreground">
            @bandarbwz
          </p>
          <p className="mt-1 text-xs text-accent">
            {lang === "ar" ? "استعراض المستودعات ←" : "View Repositories →"}
          </p>
        </a>
      </div>
    </section>
  );
}
