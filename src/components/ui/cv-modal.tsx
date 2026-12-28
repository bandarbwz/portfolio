"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, Share2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

const CV_PATH = "/Bandar_Bawazir_CV.pdf";

export function openCvModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-cv-modal"));
  }
}

export function CvModalHost() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("open-cv-modal", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-cv-modal", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleShare = async () => {
    const url = `${window.location.origin}${CV_PATH}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Bandar Khaled Bawazir — CV",
          url,
        });
        return;
      }
    } catch {
      // Fallback to clipboard
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-foreground/20 bg-background/65 text-foreground backdrop-blur-2xl backdrop-saturate-150 shadow-2xl sm:h-[84vh] sm:rounded-3xl"
          >
            {/* Top-right icon-only controls: Download, Share, Close */}
            <div
              dir="ltr"
              className="flex items-center justify-end gap-2 border-b border-foreground/15 px-3 py-2.5 sm:px-4 sm:py-3"
            >
              <a
                href={CV_PATH}
                download="Bandar_Bawazir_CV.pdf"
                aria-label={isAr ? "تحميل السيرة الذاتية" : "Download CV"}
                title={isAr ? "تحميل" : "Download"}
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/20 bg-foreground/10 text-foreground backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-foreground/20 active:scale-95"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleShare}
                aria-label={isAr ? "مشاركة السيرة الذاتية" : "Share CV"}
                title={isAr ? "مشاركة" : "Share"}
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/20 bg-foreground/10 text-foreground backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-foreground/20 active:scale-95"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isAr ? "إغلاق" : "Close"}
                title={isAr ? "إغلاق" : "Close"}
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/20 bg-foreground/10 text-foreground backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-foreground/20 active:scale-95"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto bg-transparent p-2 sm:p-4">
              {/* Mobile: full-width crisp WebP render so iOS/Android PDF iframe doesn't shrink */}
              <img
                src="/images/cv-page-1.webp"
                alt="Bandar Bawazir CV"
                className="block h-auto w-full rounded-xl border border-foreground/10 bg-white md:hidden"
              />
              {/* Desktop: interactive PDF viewer */}
              <iframe
                src={`${CV_PATH}#view=FitH`}
                title="Bandar Bawazir CV"
                className="hidden h-full w-full rounded-2xl border border-foreground/10 bg-white/90 md:block"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
