"use client";

import {
  type LanyardMember,
  TeamLanyardRail,
} from "@/components/ui/team-lanyard-rail";
import { aboutContent, profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { lang } = useLanguage();

  const contactLinks = [
    { label: "Gmail", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
  ];

  const bandarBadge: LanyardMember = {
    id: "bandar-khaled",
    variant: "id",
    name: lang === "ar" ? "بندر خالد" : "Bandar Khaled",
    role: lang === "ar" ? "هندسة البرمجيات" : "Software Engineering",
    team:
      lang === "ar"
        ? "جامعة سيتي الماليزية"
        : "City University of Malaysia",
    image: "/images/bandar-avatar.jpg",
    links: contactLinks,
    cvUrl: "/Bandar_Bawazir_CV.pdf",
    tone: 1,
    drop: 8,
  };

  const bioBadge: LanyardMember = {
    id: "about-bio",
    variant: "bio",
    name: lang === "ar" ? "بندر خالد" : "Bandar Khaled",
    role: lang === "ar" ? "نبذة عني" : "About Me",
    bio:
      lang === "ar"
        ? "أنا بندر خالد، طالب هندسة برمجيات في جامعة سيتي ماليزيا ولدي خبرة في تحليل البيانات لدى مؤسسة سند المواسم. أركز على بناء تطبيقات ويب نظيفة ومرتكزة على المستخدم وأدوات ذكاء اصطناعي باستخدام React وTypeScript وPython وSupabase. أستمتع بتحويل الأفكار إلى منتجات عملية عبر الهاكاثونات والعمل الجماعي والتعلم المستمر."
        : "I’m Bandar Khaled, a Software Engineering student at City University Malaysia with a background in data analysis at Sanad Seasons. I focus on building clean, user-centered web applications and AI tools using React, TypeScript, Python, and Supabase. I enjoy turning ideas into working products through hackathons, teamwork, and continuous learning.",
    links: contactLinks,
    cvUrl: "/Bandar_Bawazir_CV.pdf",
    tone: 2,
    drop: 18,
  };

  const educationBadge: LanyardMember = {
    id: "education",
    variant: "education",
    name: lang === "ar" ? "التعليم" : "Education",
    role: lang === "ar" ? "التعليم الأكاديمي" : "Education",
    tone: 3,
    drop: 4,
    education: aboutContent.education.map((edu) => ({
      degree: edu.degree[lang],
      school:
        lang === "ar"
          ? "جامعة سيتي الماليزية"
          : "City University of Malaysia",
      period: edu.period[lang],
    })),
  };

  return (
    <section
      id="about"
      className="-mt-16 flex min-h-[85vh] flex-col justify-center space-y-6 md:-mt-28"
    >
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

      {/* Languages strip */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
        <span className="font-display font-bold text-foreground">
          {lang === "ar" ? "اللغات:" : "Languages:"}
        </span>
        {aboutContent.skills.languages[lang].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
