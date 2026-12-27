"use client";

import { ContactCard } from "@/components/ui/prestige-contact-card";
import { profile } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function ContactSection() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isAr = lang === "ar";

  return (
    <section
      id="contact"
      className="flex w-full items-center justify-center py-6"
    >
      <ContactCard
        name={isAr ? "بندر خالد" : "Bandar Khaled"}
        role={
          isAr
            ? "هندسة البرمجيات · الذكاء الاصطناعي"
            : "Software Engineering"
        }
        website="bandarkhaled.vercel.app"
        email={profile.email}
        phone={profile.phone}
        linkedin={{
          label: "LinkedIn",
          value: "linkedin.com/in/bandarbawazir",
          href: profile.linkedin,
        }}
        github={{
          label: "GitHub",
          value: "github.com/bandarbwz",
          href: profile.github,
        }}
        cvUrl="/Bandar_Bawazir_CV.pdf"
        tone={theme === "light" ? "paper" : "ink"}
        labels={{
          contactButton: isAr ? "تواصل" : "Contact",
          frontButton: isAr ? "الواجهة" : "Front",
          scanCv: isAr ? "امسح أو اضغط للـ CV" : "Scan or click for CV",
          email: isAr ? "البريد" : "Email",
          phone: isAr ? "الهاتف" : "Phone",
        }}
      />
    </section>
  );
}
