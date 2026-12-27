"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BookPageCurl,
  type BookSpreadItem,
} from "@/components/ui/book-page-curl";
import { TextEffect } from "@/components/ui/text-effect";
import { useLanguage } from "@/lib/i18n";

export function AchievementsSection() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const items: BookSpreadItem[] = [
    {
      id: "deans-list-sep-2025",
      category: isAr ? "تميز أكاديمي" : "Academic Honor",
      title: isAr
        ? "قائمة العميد للتميز الأكاديمي · سبتمبر 2025"
        : "Dean’s List Award · Sep 2025",
      issuer: isAr ? "جامعة سيتي ماليزيا" : "City University Malaysia",
      date: isAr ? "سبتمبر 2025" : "Sep 2025",
      description: isAr
        ? "تكريم للتميز الأكاديمي المستمر في برنامج بكالوريوس علوم الحاسب (هندسة البرمجيات) للمرة الثانية على التوالي."
        : "Recognized for consistent academic excellence in Bachelor of Computer Science (Hons) Software Engineering.",
      leftImages: ["/images/certs/deans-list-sep-2025.jpg"],
      rightImages: ["/images/certs/deans-list-sep-2025-photo.png"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7442060688623153152/",
    },
    {
      id: "deans-list-may-2025",
      category: isAr ? "تميز أكاديمي" : "Academic Honor",
      title: isAr
        ? "قائمة العميد للتميز الأكاديمي · مايو 2025"
        : "Dean’s List Award · May 2025",
      issuer: isAr ? "جامعة سيتي ماليزيا" : "City University Malaysia",
      date: isAr ? "مايو 2025" : "May 2025",
      description: isAr
        ? "تكريم للأداء الأكاديمي المتميز في فصل مايو 2025 بكلية تقنية المعلومات (هندسة البرمجيات)."
        : "Awarded for outstanding academic performance during the May 2025 semester in Software Engineering.",
      leftImages: ["/images/certs/deans-list-may-2025.jpg"],
      rightImages: ["/images/certs/deans-list-may-2025-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7399735802936864768/",
    },
    {
      id: "nmkkn-2026",
      category: isAr ? "إنجاز" : "Achievement",
      title: isAr
        ? "المركز الأول · هاكاثون نمكّن للذكاء الاصطناعي 2026"
        : "1st Place · NMKKN AI Hackathon 2026",
      issuer: isAr ? "فريق FinTwin · السعودية" : "Team FinTwin · Saudi Arabia",
      date: isAr ? "ديسمبر 2026" : "Dec 2026",
      description: isAr
        ? "الفوز بالمركز الأول من بين أكثر من 10,000 مشارك عبر تطوير منصة FinTwin لمحاكاة التدفقات النقدية بالذكاء الاصطناعي."
        : "Won 1st place out of 10,000+ participants by building FinTwin, an AI cash flow simulation platform for SMEs.",
      leftImages: [
        "/images/certs/nmkkn-cert-1.jpg",
        "/images/certs/nmkkn-win-banner.jpg",
      ],
      rightImages: ["/images/certs/nmkkn-2026.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7541192922776600576/",
    },
    {
      id: "pmp-2026",
      category: isAr ? "إنجاز" : "Achievement",
      title: isAr
        ? "المركز الأول · ورشة أساسيات إدارة المشاريع (PMP)"
        : "1st Place · PMP Fundamentals Workshop",
      issuer: "Creativity House",
      date: isAr ? "ديسمبر 2026" : "Dec 2026",
      description: isAr
        ? "تحقيق المركز الأول في تحدي ورشة أساسيات إدارة المشاريع بتنظيم Creativity House."
        : "Achieved 1st place in the PMP Fundamentals Workshop challenge organized by Creativity House.",
      leftImages: ["/images/certs/pmp-cert-2026.jpg"],
      rightImages: ["/images/certs/pmp-award-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7542861216629637120/",
    },
    {
      id: "fikra-2026",
      category: isAr ? "إنجاز" : "Achievement",
      title: isAr
        ? "جائزة أفضل فريق · هاكاثون فكرة 2026"
        : "Best Team Award · FIKRA Hackathon 2026",
      issuer: isAr
        ? "Creativity House واتحاد الطلبة اليمنيين (YSU)"
        : "Creativity House & YSU Malaysia",
      date: isAr ? "نوفمبر 2026" : "Nov 2026",
      description: isAr
        ? "الحصول على جائزة أفضل فريق في اليوم الأول ومشاركة متميزة في هاكاثون فكرة 2026 في ماليزيا."
        : "Awarded Best Team (Day 1) and recognized for active participation in FIKRA Hackathon 2026 in Malaysia.",
      leftImages: ["/images/certs/fikra-2026.jpg"],
      rightImages: ["/images/certs/fikra-award-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7532699185268199424/",
    },
    {
      id: "top-coders-2026",
      category: isAr ? "مسابقة برمجية" : "Competition",
      title: isAr
        ? "المركز 16 من أصل 70 فريق · Top Coders Malaysia"
        : "16th Place / 70 Teams · Top Coders Malaysia",
      issuer: isAr
        ? "E-Box وجامعة سيتي ماليزيا"
        : "E-Box & City University Malaysia",
      date: isAr ? "يونيو 2026" : "Jun 2026",
      description: isAr
        ? "تحقيق المركز السادس عشر من بين 70 فريقاً في تحدي البرمجة التنافسي بلغة Python."
        : "Ranked 16th out of 70 teams in the competitive Python Coding Challenge.",
      leftImages: ["/images/certs/top-coders-2026.jpg"],
      rightImages: ["/images/certs/top-coders-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7472652825798389760/",
    },
    {
      id: "darb-2026",
      category: isAr ? "هاكاثون" : "Hackathon",
      title: isAr
        ? "مطور واجهات أمامية · هاكاثون درب 26"
        : "Frontend & UI/UX Developer · Darb 26 Hackathon",
      issuer: isAr ? "اتحاد الطلبة اليمنيين (YSU)" : "YSU Malaysia",
      date: isAr ? "مايو 2026" : "May 2026",
      description: isAr
        ? "المشاركة في هاكاثون درب 26 كمطور واجهات أمامية وتجربة مستخدم بالتعاون مع Creativity House."
        : "Participated as Frontend & UI/UX Developer in Darb 26 Hackathon organized by YSU Malaysia & Creativity House.",
      leftImages: ["/images/certs/darb-2026.jpg"],
      rightImages: ["/images/certs/darb-award-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7457712926896984064/",
    },
    {
      id: "python-ebox-2026",
      category: isAr ? "شهادة" : "Certification",
      title: isAr
        ? "أساسيات البرمجة بلغة Python"
        : "Python Programming Fundamentals",
      issuer: "E-Box",
      date: isAr ? "يونيو 2026" : "Jun 2026",
      description: isAr
        ? "شهادة إتمام برنامج أساسيات البرمجة وهياكل البيانات بلغة Python."
        : "Completed Python Programming Fundamentals and problem-solving coursework.",
      credentialId: "CODE/DSA/G8/CITY/063",
      leftImages: ["/images/certs/python-ebox-2026.jpg"],
    },
    {
      id: "tuwaiq-ds-2026",
      category: isAr ? "دورة وشهادة" : "Course",
      title: isAr
        ? "مقدمة في علم البيانات"
        : "Introduction to Data Science",
      issuer: isAr
        ? "أكاديمية طويق (منصة سطر)"
        : "Tuwaiq Academy (Satr)",
      date: isAr ? "سبتمبر 2026" : "Sep 2026",
      description: isAr
        ? "إتمام دورة أساسيات علم البيانات وتحليل البيانات عبر منصة سطر التابعة لأكاديمية طويق."
        : "Completed the Introduction to Data Science course on Satr by Tuwaiq Academy.",
      leftImages: ["/images/certs/tuwaiq-ds-2026.jpg"],
      credentialUrl: "https://satr.tuwaiq.edu.sa",
    },
    {
      id: "branding-2026",
      category: isAr ? "ورشة عمل" : "Workshop",
      title: isAr
        ? "ورشة العلامة التجارية الاستراتيجية"
        : "Strategic Branding Workshop",
      issuer: isAr ? "اتحاد الطلبة اليمنيين (YSU)" : "YSU Malaysia",
      date: isAr ? "مايو 2026" : "May 2026",
      description: isAr
        ? "إتمام ورشة تدريبية مكثفة لمدة 8 ساعات في بناء الهوية البصرية ومهارات العرض والتواصل."
        : "Completed an 8-hour intensive workshop in strategic branding, communication, and presentation skills.",
      leftImages: ["/images/certs/branding-2026.jpg"],
      rightImages: ["/images/certs/branding-award-photo.jpg"],
      credentialUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7463270459401216001/",
    },
    {
      id: "github-2025",
      category: isAr ? "دورة وشهادة" : "Course",
      title: isAr ? "تعلم GitHub" : "Learning GitHub",
      issuer: "LinkedIn Learning",
      date: isAr ? "نوفمبر 2025" : "Nov 2025",
      description: isAr
        ? "إتقان إدارة المستودعات، الفروع، طلبات الدمج، والعمل الجماعي عبر GitHub."
        : "Completed LinkedIn Learning certification covering GitHub workflows, branching, pull requests, and collaboration.",
      leftImages: ["/images/certs/github-2025.jpg"],
      credentialUrl:
        "https://www.linkedin.com/learning/certificates/d0e42f25934b0739be097c4d853b74d3b5f5e9edefdaf52f826dee0d70b0fbeb/",
    },
    {
      id: "hcia-ai-2025",
      category: isAr ? "شهادة" : "Certification",
      title: isAr
        ? "شهادة HCIA-AI V3.5 & V4.0 في الذكاء الاصطناعي"
        : "HCIA-AI V3.5 & V4.0 Certification",
      issuer: isAr
        ? "أكاديمية هواوي (Huawei ICT Academy)"
        : "Huawei ICT Academy",
      date: isAr ? "أبريل 2025" : "Apr 2025",
      description: isAr
        ? "اجتياز اختبارات هواوي المعتمدة في أساسيات الذكاء الاصطناعي وتعلم الآلة والشبكات العصبية."
        : "Earned Huawei ICT Academy certification in AI fundamentals, machine learning, and neural networks.",
      credentialId: "EBG20250919018855",
      leftImages: ["/images/certs/hcia-ai-2025.jpg"],
      credentialUrl: "https://e.huawei.com/en/talent/cert/#/careerCert",
    },
  ];

  return (
    <section id="achievements" className="space-y-8">
      <div id="certificates" className="scroll-mt-24" />

      <div ref={ref} className="space-y-3">
        <TextEffect
          key={`ach-title-${lang}`}
          as="h2"
          per="word"
          preset="blur"
          trigger={isInView}
          className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
        >
          {isAr ? "الإنجازات والشهادات" : "Achievements & Certifications"}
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

      <BookPageCurl
        items={items}
        coverTitle={
          isAr ? "الإنجازات والشهادات" : "Achievements & Certifications"
        }
        isRtl={isAr}
        labels={{
          dragOpen: isAr
            ? "اسحب الزاوية لفتح الكتاب أو اضغط فتح"
            : "Drag the corner or click Open Book",
          dragFlip: isAr
            ? "اسحب الزاوية لتقليب الصفحات أو استخدم الأزرار"
            : "Drag the corner to turn pages, or use the controls",
          prev: isAr ? "السابق" : "Previous",
          next: isAr ? "التالي" : "Next",
          close: isAr ? "إغلاق" : "Close",
          open: isAr ? "فتح الكتاب" : "Open Book",
          viewCredential: isAr ? "عرض المصدر" : "View Source",
          noImageTitle: isAr ? "قيد الإكمال" : "In Progress",
        }}
      />
    </section>
  );
}
