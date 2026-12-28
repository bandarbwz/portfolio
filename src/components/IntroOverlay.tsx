"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { AppleHelloEnglishEffect } from "@/components/ui/apple-hello-effect";
import { ShaderAnimation } from "@/components/ui/shader-animation";

type IntroStage = "hello" | "logo" | "done";

/**
 * Full-screen intro overlay displaying the animated "hello" greeting followed by
 * the BK monogram over the WebGL shader backdrop before revealing the portfolio.
 */
export function IntroOverlay() {
  const [stage, setStage] = useState<IntroStage>("hello");

  useEffect(() => {
    // 0.0s - 3.2s: Cursive "hello" SVG reveal
    // 3.2s - 6.2s: BK logo shimmer reveal
    // 6.2s - 7.0s: Smooth fade-out into the portfolio
    const logoTimer = window.setTimeout(() => setStage("logo"), 3200);
    const doneTimer = window.setTimeout(() => setStage("done"), 6200);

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
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-black text-[#ebe6dc] will-change-[opacity,transform]"
        >
          {/* ShaderAnimation backdrop */}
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
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center will-change-[opacity,transform]"
                >
                  <AppleHelloEnglishEffect
                    speed={0.68}
                    className="h-12 w-auto text-[#ebe6dc] sm:h-14 md:h-16"
                  />
                </motion.div>
              )}

              {stage === "logo" && (
                <motion.div
                  key="intro-logo"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center will-change-[opacity,transform]"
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
