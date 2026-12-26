"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import React, { useRef, useState } from "react";

export interface Milestone {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string;
}

export interface TimelineProps {
  milestones: Milestone[];
}

export function ScrollTimeline({ milestones }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const count = milestones.length;
    if (count <= 1) {
      setActiveIndex(latest > 0.05 ? 0 : -1);
      return;
    }
    let nextActive = -1;
    for (let i = 0; i < count; i++) {
      const threshold = i / (count - 1);
      if (latest >= threshold - 0.05) {
        nextActive = i;
      }
    }
    setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
  });

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="mx-auto w-full max-w-4xl px-4 py-8"
    >
      <div className="relative">
        {/* Background line (faded) */}
        <div className="absolute top-0 bottom-0 left-4 w-[2px] -translate-x-1/2 bg-border md:left-1/2" />

        {/* GPU-accelerated foreground line (draws fluidly on scroll with spring physics) */}
        <motion.div
          className="absolute inset-y-0 left-4 z-0 w-[2px] -translate-x-1/2 origin-top bg-foreground will-change-transform md:left-1/2"
          style={{ scaleY: smoothProgress }}
        />

        <div className="relative z-10 flex flex-col gap-10 md:gap-12">
          {milestones.map((milestone, index) => {
            const isActive = index <= activeIndex;
            const isEven = index % 2 === 0;

            const dotClasses = isActive
              ? "border-foreground bg-background scale-125"
              : "border-border bg-border scale-100";

            return (
              <div
                key={milestone.id}
                className={`group relative flex w-full flex-col items-start md:flex-row ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* The Dot */}
                <div
                  className={`absolute top-0 left-4 z-20 mt-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-500 md:left-1/2 ${dotClasses}`}
                />

                {/* Desktop Empty Space (pushes content to left/right) */}
                <div className="hidden w-1/2 md:block" />

                {/* Content Card */}
                <div
                  dir="auto"
                  className={`w-full pl-12 transition-all duration-500 ease-out md:w-1/2 md:pl-0 ${
                    isEven
                      ? "md:pr-12 md:text-right"
                      : "md:pl-12 md:text-left"
                  } ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-30"
                  }`}
                >
                  <div className="mb-2 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs tracking-widest text-muted">
                    {milestone.date}
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {milestone.title}
                  </h3>
                  {milestone.subtitle && (
                    <p className="mt-0.5 text-sm font-medium text-foreground/80">
                      {milestone.subtitle}
                    </p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ScrollTimeline;
