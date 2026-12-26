"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  Award,
  Briefcase,
  FolderKanban,
  Lock,
  Mail,
  User,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Auth30 } from "@/components/ui/auth30";
import { useLanguage } from "@/lib/i18n";

type IpadStage = "lock" | "pin" | "unlocked";

const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif';

export function IpadExperience() {
  const { lang } = useLanguage();
  const { scrollY } = useScroll();
  const [stage, setStage] = useState<IpadStage>("lock");
  const [manualOverride, setManualOverride] = useState(false);
  const [autoFillCount, setAutoFillCount] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    queueMicrotask(update);
    const interval = window.setInterval(update, 10000);
    return () => window.clearInterval(interval);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (manualOverride) return;
    if (latest < 160) {
      setStage("lock");
      setAutoFillCount(0);
    } else if (latest < 460) {
      setStage("pin");
      const progress = Math.min(4, Math.floor(((latest - 160) / 260) * 4) + 1);
      setAutoFillCount(progress);
    } else {
      setStage("unlocked");
      setAutoFillCount(4);
    }
  });

  const timeString = now
    ? now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    : "--:--";

  const dateString = now
    ? now.toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";

  const handleOpenPin = () => {
    setManualOverride(true);
    setAutoFillCount(0);
    setStage("pin");
  };

  const handleUnlock = () => {
    setManualOverride(true);
    setStage("unlocked");
  };

  const handleRelock = () => {
    setManualOverride(true);
    setAutoFillCount(0);
    setStage("lock");
  };

  const dockApps = [
    { href: "#about", icon: User, label: lang === "ar" ? "عنّي" : "About" },
    {
      href: "#experience",
      icon: Briefcase,
      label: lang === "ar" ? "الخبرات" : "Experience",
    },
    {
      href: "#projects",
      icon: FolderKanban,
      label: lang === "ar" ? "المشاريع" : "Projects",
    },
    {
      href: "#achievements",
      icon: Award,
      label: lang === "ar" ? "الإنجازات" : "Awards",
    },
    { href: "#contact", icon: Mail, label: lang === "ar" ? "تواصل" : "Contact" },
  ];

  return (
    <div
      style={{ fontFamily: APPLE_FONT }}
      className="relative h-full w-full select-none overflow-hidden bg-[#121110] text-[#ebe6dc]"
    >
      {/* Wallpaper with soft edge vignette so edges melt smoothly into the glass frame */}
      <motion.div
        animate={{
          scale: stage === "pin" ? 1.08 : stage === "unlocked" ? 1.02 : 1,
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/ipad-wallpaper.jpg"
          alt="iPad Wallpaper"
          fill
          className="object-cover object-center opacity-85"
          priority
          draggable={false}
        />
        {/* Soft vignette + Apple Liquid Glass ambient sheen */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 42%, rgba(16,15,14,0.72) 82%, rgba(16,15,14,0.96) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_0_28px_rgba(255,255,255,0.04)]" />
      </motion.div>

      {/* Top iPadOS Status Bar */}
      <div
        dir="ltr"
        className="relative z-20 flex items-center justify-between px-6 pt-3.5 text-[11px] font-medium tracking-wide text-[#ebe6dc]/90"
      >
        <div className="flex items-center gap-2">
          <span>{timeString}</span>
          <span className="hidden text-[#ebe6dc]/60 sm:inline">{dateString}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Wifi className="size-3.5" strokeWidth={2} />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">100%</span>
            <div className="flex h-2.5 w-5 items-center rounded-[3px] border border-[#ebe6dc]/75 p-[1px]">
              <div className="h-full w-full rounded-[1px] bg-[#ebe6dc]" />
            </div>
          </div>
        </div>
      </div>

      {/* Stage Transitions: Lock -> PIN -> Unlocked Home */}
      <AnimatePresence mode="wait">
        {stage === "lock" && (
          <motion.div
            key="lock"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleOpenPin}
            className="relative z-10 flex h-[calc(100%-2.5rem)] cursor-pointer flex-col items-center justify-between pt-8 pb-5 text-center"
          >
            <div className="space-y-1">
              <div className="mb-2 flex justify-center">
                <Lock className="size-4 text-[#ebe6dc]/85" strokeWidth={2} />
              </div>
              <p className="text-sm font-medium tracking-wide text-[#ebe6dc]/85 sm:text-base">
                {dateString}
              </p>
              <p
                dir="ltr"
                className="text-6xl font-semibold tracking-tight text-[#ebe6dc] drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-7xl md:text-8xl"
              >
                {timeString}
              </p>
            </div>

            <div className="space-y-3">
              <span className="inline-block rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 text-xs font-medium text-[#ebe6dc]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-2xl">
                {lang === "ar"
                  ? "مرّر للأسفل أو اضغط لإدخال الرمز"
                  : "Scroll or tap to enter PIN"}
              </span>
              <div className="mx-auto h-1 w-28 rounded-full bg-[#ebe6dc]/60" />
            </div>
          </motion.div>
        )}

        {stage === "pin" && (
          <motion.div
            key="pin"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2.5rem)] flex-col items-center justify-between bg-black/45 pb-4 backdrop-blur-2xl"
          >
            <div className="flex w-full flex-1 items-center justify-center">
              <Auth30
                heading={lang === "ar" ? "أدخل رمز الدخول" : "Enter your PIN"}
                description={
                  lang === "ar"
                    ? "أدخل أي 4 أرقام أو استخدم البصمة للفتح"
                    : "Enter any 4 digits or use biometrics to unlock."
                }
                pinLength={4}
                autoFillCount={autoFillCount}
                labels={{
                  biometric: lang === "ar" ? "البصمة" : "Use biometrics",
                  backspace: lang === "ar" ? "حذف" : "Delete",
                }}
                onUnlock={handleUnlock}
              />
            </div>

            <button
              type="button"
              onClick={handleRelock}
              className="cursor-pointer text-[11px] font-medium text-[#ebe6dc]/65 transition-colors hover:text-[#ebe6dc]"
            >
              {lang === "ar" ? "رجوع لشاشة القفل" : "Back to Lock Screen"}
            </button>
          </motion.div>
        )}

        {stage === "unlocked" && (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2.5rem)] flex-col justify-between px-5 pt-6 pb-4 sm:px-8"
          >
            {/* Top Apple Liquid Glass Widget Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.24)] backdrop-blur-2xl">
                <p className="text-[11px] font-medium text-[#ebe6dc]/70">
                  {lang === "ar" ? "أهلاً بك" : "Welcome"}
                </p>
                <p className="mt-0.5 text-base font-semibold tracking-tight text-[#ebe6dc] sm:text-lg">
                  {lang === "ar" ? "بندر خالد" : "Bandar K. Bawazir"}
                </p>
                <p className="text-xs text-[#ebe6dc]/75">
                  {lang === "ar"
                    ? "هندسة البرمجيات • الذكاء الاصطناعي"
                    : "Software Engineering • AI & Data"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRelock}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-[11px] font-medium text-[#ebe6dc]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-2xl transition-colors hover:bg-white/[0.16]"
              >
                <Lock className="size-3" strokeWidth={2} />
                <span>{lang === "ar" ? "قفل" : "Lock"}</span>
              </button>
            </div>

            {/* Tilted Apple Liquid Glass Squircle Dock */}
            <div
              className="mx-auto flex flex-col items-center gap-3"
              style={{ perspective: "700px" }}
            >
              <motion.div
                initial={{ rotateX: 12, y: 10 }}
                animate={{ rotateX: 8, y: 0 }}
                whileHover={{ rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 rounded-[26px] border border-white/20 bg-white/[0.09] px-3.5 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)] backdrop-blur-2xl sm:gap-4 sm:px-5 sm:py-3"
              >
                {dockApps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <motion.a
                      key={app.href}
                      href={app.href}
                      whileHover={{ y: -6, scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 20,
                      }}
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span className="flex size-11 items-center justify-center rounded-[14px] border border-white/25 bg-gradient-to-b from-white/20 to-white/[0.06] text-[#ebe6dc] shadow-[0_6px_14px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-xl sm:size-12">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="hidden text-[10px] font-medium tracking-tight text-[#ebe6dc]/85 sm:block">
                        {app.label}
                      </span>
                    </motion.a>
                  );
                })}
              </motion.div>
              <div className="h-1 w-28 rounded-full bg-[#ebe6dc]/60" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
