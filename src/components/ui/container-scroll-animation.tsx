"use client";

import React, { useRef } from "react";
import { MotionValue, motion, useScroll, useTransform } from "framer-motion";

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
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      className="relative flex h-[44rem] items-center justify-center px-2 pt-2 pb-0 md:h-[54rem] md:px-20 md:pt-8 md:pb-0"
      ref={containerRef}
    >
      <div
        className="relative w-full py-6 md:py-12"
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
      className="mx-auto max-w-5xl text-center will-change-transform"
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
      className="relative mx-auto -mt-12 h-[30rem] w-full max-w-5xl transform-gpu rounded-[34px] p-[2.5px] will-change-transform [backface-visibility:hidden] md:h-[40rem] md:p-[3px]"
    >
      {/* Physical iPad Pro Hardware Buttons */}
      <span
        aria-hidden="true"
        className="absolute -top-[3px] left-12 h-[3px] w-10 rounded-t-sm bg-gradient-to-r from-[#8e9096] via-[#d2d4d9] to-[#8e9096]"
      />
      <span
        aria-hidden="true"
        className="absolute top-14 -left-[3px] h-7 w-[3px] rounded-l-sm bg-gradient-to-b from-[#8e9096] via-[#d2d4d9] to-[#8e9096]"
      />
      <span
        aria-hidden="true"
        className="absolute top-24 -left-[3px] h-7 w-[3px] rounded-l-sm bg-gradient-to-b from-[#8e9096] via-[#d2d4d9] to-[#8e9096]"
      />

      {/* Uniform Glossy Black Glass Bezel (no 1px seam gap on 3D rotation) */}
      <div className="relative h-full w-full rounded-[31px] bg-[#08080a] p-3 md:p-4">
        <div
          aria-hidden="true"
          className="absolute top-1.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 md:top-2"
        >
          <span className="size-1.5 rounded-full bg-[#1a1f2e] ring-1 ring-[#2b3145]" />
          <span className="size-1 rounded-full bg-[#151518]" />
        </div>

        {/* Display Screen with 1px inner #08080a seal to prevent subpixel seam bleed */}
        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#08080a] ring-1 ring-[#08080a]">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
