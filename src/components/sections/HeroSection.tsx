"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { IpadExperience } from "@/components/ui/ipad-experience";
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
            <span className="font-display mt-1 block whitespace-nowrap text-3xl leading-none font-bold sm:text-5xl md:text-7xl lg:text-[5rem]">
              {lang === "ar" ? "بندر خالد" : "Bandar K. Bawazir"}
            </span>
          </h1>
        }
      >
        <IpadExperience />
      </ContainerScroll>
    </section>
  );
}
