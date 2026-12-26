"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { IpadExperience } from "@/components/ui/ipad-experience";

export function HeroSection() {
  return (
    <section id="hero">
      <ContainerScroll
        titleComponent={
          <h1
            dir="ltr"
            style={{ fontFamily: "var(--font-en-sans), system-ui, sans-serif" }}
            className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Software Engineering
            <br />
            <span className="mt-1 block whitespace-nowrap text-3xl leading-none font-bold tracking-tight sm:text-5xl md:text-7xl lg:text-[5rem]">
              Bandar K. Bawazir
            </span>
          </h1>
        }
      >
        <IpadExperience />
      </ContainerScroll>
    </section>
  );
}
