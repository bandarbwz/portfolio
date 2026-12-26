"use client";

import {
  TiltStackScroll,
  type TiltStackCard,
} from "@/components/ui/tilt-stack-scroll";
import { useLanguage } from "@/lib/i18n";

export function ProjectsSection() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const cards: TiltStackCard[] = [
    {
      title: "FinTwin",
      kicker: isAr
        ? "المركز الأول — هاكاثون نمكّن للذكاء الاصطناعي 2026"
        : "1st Place — NMKKN AI Hackathon 2026",
      description: isAr
        ? "منصة ذكية لمحاكاة التدفقات النقدية للمنشآت الصغيرة والمتوسطة، تساعد على اختبار القرارات المالية والتنبؤ بالسيولة قبل الصرف."
        : "An AI cash flow simulation platform for SMEs that models financial scenarios and forecasts liquidity before you spend.",
      image: "/images/fintwin.png",
      alt: "FinTwin landing page",
      websiteHref: "https://fintwin-lab.vercel.app",
      ctaLabel: isAr ? "زيارة الموقع" : "Visit Website",
      githubHref: "https://github.com/zeko-1/FinTwin",
      githubLabel: "GitHub",
      linkedinHref:
        "https://www.linkedin.com/feed/update/urn:li:activity:7541192922776600576/",
      linkedinLabel: isAr ? "منشور LinkedIn" : "LinkedIn Post",
    },
    {
      title: "UniFlyleaf",
      kicker: isAr
        ? "منصة معرفية جامعية بالذكاء الاصطناعي"
        : "AI University Knowledge Platform",
      description: isAr
        ? "منصة تحوّل الأدلة واللوائح الجامعية إلى إجابات فورية للطلاب موثقة برقم الصفحة والمصدر، مع لوحة تحكم للموظفين."
        : "An AI platform that turns official university handbooks and policies into source-cited student answers with an admin dashboard.",
      image: "/images/uniflyleaf.png",
      alt: "UniFlyleaf landing page",
      websiteHref: "https://uniflyleaf.vercel.app",
      ctaLabel: isAr ? "زيارة الموقع" : "Visit Website",
      githubHref: "https://github.com/bandarbwz/uniflyleaf",
      githubLabel: "GitHub",
      linkedinHref: "https://www.linkedin.com/in/bandarbawazir/details/projects/",
      linkedinLabel: "LinkedIn",
    },
  ];

  return (
    <section id="projects">
      <TiltStackScroll
        cards={cards}
        eyebrow={isAr ? "أبرز الأعمال" : "Selected Work"}
        heading={isAr ? "المشاريع" : "Projects"}
        dir={isAr ? "rtl" : "ltr"}
        snap
      />
    </section>
  );
}
