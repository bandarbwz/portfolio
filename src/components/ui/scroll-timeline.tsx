"use client";

import React, { useEffect, useRef, useState } from "react";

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
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.55;
      const totalHeight = Math.max(1, rect.height);
      const scrolledPast = triggerPoint - rect.top;
      const progress = Math.max(0, Math.min(1, scrolledPast / totalHeight));
      setScrollProgress(progress);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12"
    >
      <div className="relative">
        {/* Background line (faded) */}
        <div className="absolute top-0 bottom-0 start-4 w-[2px] -translate-x-1/2 rtl:translate-x-1/2 md:left-1/2 md:start-auto md:-translate-x-1/2 bg-border" />

        {/* Animated foreground line (draws smoothly on scroll) */}
        <div
          className="absolute top-0 start-4 z-0 w-[2px] -translate-x-1/2 rtl:translate-x-1/2 md:left-1/2 md:start-auto md:-translate-x-1/2 bg-foreground transition-[height] duration-150 ease-out"
          style={{ height: `${scrollProgress * 100}%` }}
        />

        <div className="relative z-10 flex flex-col gap-14 md:gap-20">
          {milestones.map((milestone, index) => {
            const itemThreshold = index / (milestones.length - 1 || 1);
            const isActive = scrollProgress >= itemThreshold - 0.08;
            const isEven = index % 2 === 0;

            const dotClasses = isActive
              ? "border-foreground bg-background scale-125"
              : "border-border bg-surface scale-100";

            return (
              <div
                key={milestone.id}
                className={`group relative flex w-full flex-col items-start md:flex-row ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* The Dot */}
                <div
                  className={`absolute top-0 start-4 z-20 mt-1.5 size-4 -translate-x-1/2 rtl:translate-x-1/2 rounded-full border-2 transition-all duration-500 md:left-1/2 md:start-auto md:-translate-x-1/2 ${dotClasses}`}
                />

                {/* Desktop Empty Space */}
                <div className="hidden w-1/2 md:block" />

                {/* Content Card */}
                <div
                  className={`w-full ps-12 transition-all duration-700 ease-out md:w-1/2 md:ps-0 ${
                    isEven
                      ? "md:pe-12 md:text-end"
                      : "md:ps-12 md:text-start"
                  } ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-30"
                  }`}
                >
                  <div className="mb-2.5 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium tracking-wide text-muted">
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
