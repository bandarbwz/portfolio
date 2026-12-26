"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { useLanguage } from "@/lib/i18n";

export function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section id="hero">
      <ContainerScroll
        titleComponent={
          <h1 className="font-sans text-3xl font-semibold text-foreground md:text-4xl">
            {lang === "ar" ? "هندسة البرمجيات" : "Software Engineering"}
            <br />
            <span className="font-display mt-1 block text-4xl leading-none font-bold md:text-[6rem]">
              {lang === "ar" ? "بندر خالد" : "Bandar K. Bawazir"}
            </span>
          </h1>
        }
      >
        <div className="h-full w-full" />
      </ContainerScroll>
    </section>
  );
}
