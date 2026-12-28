"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { AppleHelloEnglishEffect } from "@/components/ui/apple-hello-effect";
import { ShaderAnimation } from "@/components/ui/shader-animation";

type IntroStage = "hello" | "logo" | "done";

export function IntroOverlay() {
  const [stage, setStage] = useState<IntroStage>("hello");

  useEffect(() => {
    // ~7.5s total intro:
    // 0.0s - 3.3s: Fast, smooth AppleHelloEnglishEffect (speed=0.65)
    // 3.3s - 6.5s: BK logo with site colors & flowing shimmer glow
    // 6.5s - 7.5s: Blur + fade reveal into the portfolio
    const logoTimer = window.setTimeout(() => setStage("logo"), 3300);
    const doneTimer = window.setTimeout(() => setStage("done"), 6500);

    return () => {
      window.clearTimeout(logoTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    if (stage === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [stage]);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="portfolio-intro"
          initial={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{
            opacity: 0,
            filter: "blur(18px)",
            scale: 1.03,
            transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-black text-[#ebe6dc]"
        >
          {/* Exact ShaderAnimation from 21st.dev/@designali-in */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <ShaderAnimation variant="intro" />
          </div>

          {/* Centered compact Hello -> BK Logo sequence */}
          <div className="relative z-10 flex items-center justify-center px-6">
            <AnimatePresence mode="wait">
              {stage === "hello" && (
                <motion.div
                  key="intro-hello"
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(10px)", scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <AppleHelloEnglishEffect
                    speed={0.65}
                    className="h-12 w-auto text-[#ebe6dc] drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] sm:h-14 md:h-16"
                  />
                </motion.div>
              )}

              {stage === "logo" && (
                <motion.div
                  key="intro-logo"
                  initial={{ opacity: 0, filter: "blur(12px)", scale: 0.92 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <span
                    aria-label="BK"
                    className="bk-logo-difference inline-block h-12 w-24 drop-shadow-[0_0_20px_rgba(235,230,220,0.35)] sm:h-14 sm:w-28 md:h-16 md:w-32"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
