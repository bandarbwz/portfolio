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
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress based on the middle of the screen
      const triggerPoint = windowHeight / 2;
      const totalHeight = Math.max(1, rect.height);
      const scrolledPast = triggerPoint - rect.top;

      let progress = scrolledPast / totalHeight;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="mx-auto w-full max-w-4xl px-4 py-12"
    >
      <div className="relative">
        {/* Background line (faded) */}
        <div className="absolute top-0 bottom-0 left-4 w-[2px] -translate-x-1/2 bg-border md:left-1/2" />

        {/* Animated foreground line (draws on scroll) */}
        <div
          className="absolute top-0 left-4 z-0 w-[2px] -translate-x-1/2 bg-foreground transition-all duration-100 ease-out md:left-1/2"
          style={{ height: `${scrollProgress * 100}%` }}
        />

        <div className="relative z-10 flex flex-col gap-16 md:gap-24">
          {milestones.map((milestone, index) => {
            const itemThreshold = index / (milestones.length - 1 || 1);
            const isActive = scrollProgress >= itemThreshold - 0.05;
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
                  className={`w-full pl-12 transition-all duration-700 ease-out md:w-1/2 md:pl-0 ${
                    isEven
                      ? "md:pr-12 md:text-right"
                      : "md:pl-12 md:text-left"
                  } ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-30"
                  }`}
                >
                  <div className="mb-3 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs tracking-widest text-muted">
                    {milestone.date}
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                    {milestone.title}
                  </h3>
                  {milestone.subtitle && (
                    <p className="mt-1 text-sm font-medium text-foreground/80">
                      {milestone.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-base leading-relaxed text-muted">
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
