"use client";

import React, { useRef } from "react";
import {
  MotionValue,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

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
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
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

  const rotate = useTransform(smoothProgress, [0, 1], [20, 0]);
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    isMobile ? [0.85, 0.95] : [1, 0.96]
  );
  // Starts tucked behind the z-10 iPad (+90px), then rises cleanly above it (-16px)
  const translate = useTransform(smoothProgress, [0, 1], [90, -16]);

  return (
    <div
      className="relative h-[58rem] px-2 md:h-[72rem] md:px-6"
      ref={containerRef}
    >
      <div
        className="sticky top-20 flex flex-col items-center justify-center py-4 md:top-24 md:py-8"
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
      className="relative z-0 mx-auto w-full max-w-4xl text-center"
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
      }}
      className="relative z-10 mx-auto -mt-4 h-[25rem] w-full max-w-4xl rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 md:-mt-6 md:h-[34rem] md:p-5"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-surface md:rounded-2xl md:p-4">
        {children}
      </div>
    </motion.div>
  );
};
