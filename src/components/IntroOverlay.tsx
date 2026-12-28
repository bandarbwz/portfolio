"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { AppleHelloEnglishEffect } from "@/components/ui/apple-hello-effect";
import { ShaderAnimation } from "@/components/ui/shader-animation";

type IntroStage = "hello" | "logo" | "done";

export function IntroOverlay() {
  const [stage, setStage] = useState<IntroStage>("hello");

  useEffect(() => {
    // Total intro duration ~8.0s (between 7-10s):
    // 0.0s - 4.4s: AppleHelloEnglishEffect cursive draw
    // 4.4s - 7.1s: Smooth fade-in of BK logo
    // 7.1s - 8.1s: Blur + fade reveal into the portfolio
    const logoTimer = window.setTimeout(() => setStage("logo"), 4400);
    const doneTimer = window.setTimeout(() => setStage("done"), 7200);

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
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#0c0b0a] text-[#ebe6dc]"
        >
          {/* Fullscreen ShaderAnimation background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-85"
          >
            <ShaderAnimation />
          </div>

          {/* Subtle dark vignette for crisp foreground contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(12,11,10,0.68)_100%)]"
          />

          {/* Centered Hello -> BK Logo sequence */}
          <div className="relative z-10 flex items-center justify-center px-6">
            <AnimatePresence mode="wait">
              {stage === "hello" && (
                <motion.div
                  key="intro-hello"
                  initial={{ opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(12px)", scale: 0.96 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <AppleHelloEnglishEffect
                    speed={1.08}
                    className="h-16 w-auto text-[#ebe6dc] sm:h-24 md:h-28"
                  />
                </motion.div>
              )}

              {stage === "logo" && (
                <motion.div
                  key="intro-logo"
                  initial={{ opacity: 0, filter: "blur(14px)", scale: 0.92 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <span
                    aria-label="BK"
                    className="inline-block h-20 w-36 bg-[#ebe6dc] sm:h-24 sm:w-44 md:h-28 md:w-52"
                    style={{
                      WebkitMaskImage: 'url("/images/bk-logo.png")',
                      maskImage: 'url("/images/bk-logo.png")',
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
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
