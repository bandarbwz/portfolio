"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { useLanguage } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section id="hero" className="overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="space-y-3 pb-10 md:pb-14">
            <p className="font-sans text-xl font-medium tracking-wide text-muted md:text-2xl">
              {lang === "ar" ? "هندسة البرمجيات" : "Software Engineering"}
            </p>
            <h1 className="font-display text-4xl leading-none font-bold tracking-tight text-foreground sm:text-6xl md:text-[5.25rem]">
              {lang === "ar" ? "بندر خالد" : "Bandar K. Bawazir"}
            </h1>
          </div>
        }
      >
        <div className="h-full w-full" />
      </ContainerScroll>
    </section>
  );
}
