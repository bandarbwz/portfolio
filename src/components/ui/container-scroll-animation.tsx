"use client";

import React, { useRef } from "react";
import { MotionValue, motion, useScroll, useSpring, useTransform } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children?: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.35,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.82, 0.96] : [1.05, 1];
  };

  const rotate = useTransform(
    smoothProgress,
    [0, 0.2],
    isMobile ? [24, 0] : [20, 0]
  );
  const scale = useTransform(smoothProgress, [0, 0.2], scaleDimensions());
  const translate = useTransform(
    smoothProgress,
    [0, 0.2],
    isMobile ? [16, -40] : [0, -70]
  );

  return (
    <div
      className="relative flex h-[48rem] items-center justify-center p-2 md:h-[64rem] md:p-16"
      ref={containerRef}
    >
      <div
        className="relative w-full py-8 md:py-28"
        style={{
          perspective: "1000px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>;
  titleComponent: string | React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="relative z-0 mx-auto max-w-5xl text-center will-change-transform"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children?: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        outline: "1px solid transparent",
        background:
          "linear-gradient(145deg, #d4d6db 0%, #7c7e84 22%, #b5b7bd 48%, #63656b 76%, #c8cacf 100%)",
      }}
      className="relative z-10 mx-auto -mt-16 h-[38rem] w-[min(330px,calc(100vw-2.5rem))] transform-gpu rounded-[46px] p-[2.5px] will-change-transform [backface-visibility:hidden] md:-mt-12 md:h-[40rem] md:w-full md:max-w-5xl md:rounded-[34px] md:p-[3px]"
    >
      {/* Physical Hardware Buttons */}
      <span
        aria-hidden="true"
        className="absolute -top-[3px] left-12 hidden h-[3px] w-10 rounded-t-sm bg-gradient-to-r from-[#8e9096] via-[#d2d4d9] to-[#8e9096] md:block"
      />
      <span
        aria-hidden="true"
        className="absolute top-20 -left-[3px] h-7 w-[3px] rounded-l-sm bg-gradient-to-b from-[#8e9096] via-[#d2d4d9] to-[#8e9096]"
      />
      <span
        aria-hidden="true"
        className="absolute top-32 -left-[3px] h-7 w-[3px] rounded-l-sm bg-gradient-to-b from-[#8e9096] via-[#d2d4d9] to-[#8e9096]"
      />

      {/* Uniform Glossy Black Glass Bezel */}
      <div className="relative h-full w-full overflow-hidden rounded-[44px] bg-[#08080a] p-2.5 md:rounded-[31px] md:p-4">
        {/* iPhone Dynamic Island on Mobile */}
        <div
          aria-hidden="true"
          className="absolute top-4 left-1/2 z-40 flex h-5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10 md:hidden"
        >
          <span className="size-1.5 rounded-full bg-[#1a1f2e]" />
        </div>

        {/* iPad Camera on Desktop */}
        <div
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 md:flex"
        >
          <span className="size-1.5 rounded-full bg-[#1a1f2e] ring-1 ring-[#2b3145]" />
          <span className="size-1 rounded-full bg-[#151518]" />
        </div>

        {/* Display Screen */}
        <div className="relative h-full w-full transform-gpu overflow-hidden rounded-[34px] bg-[#08080a] md:rounded-[18px]">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
