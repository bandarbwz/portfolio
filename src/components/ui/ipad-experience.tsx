"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Lock, Wifi } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AppleFilesIcon,
  AppleMailIcon,
  ApplePhotosAwardIcon,
  AppleSettingsIcon,
  AppleTerminalIcon,
} from "@/components/ui/apple-dock-icons";
import { Auth30 } from "@/components/ui/auth30";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

type IpadStage = "lock" | "pin" | "unlocked";

const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif';

export function IpadExperience() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const { scrollY } = useScroll();

  const [stage, setStage] = useState<IpadStage>("lock");
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [autoFillCount, setAutoFillCount] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    queueMicrotask(update);
    const interval = window.setInterval(update, 10000);
    return () => window.clearInterval(interval);
  }, []);

  // Once unlocked, stay unlocked even when scrolling back up (only Lock button re-locks)
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (hasUnlocked) return;
    if (latest < 160) {
      setStage("lock");
      setAutoFillCount(0);
    } else if (latest < 460) {
      setStage("pin");
      const progress = Math.min(4, Math.floor(((latest - 160) / 260) * 4) + 1);
      setAutoFillCount(progress);
    } else {
      setHasUnlocked(true);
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

  const weekdayShort = now
    ? now
        .toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
          weekday: "short",
        })
        .toUpperCase()
    : "";

  const dayNumber = now ? now.getDate() : "";

  const handleOpenPin = () => {
    setAutoFillCount(0);
    setStage("pin");
  };

  const handleUnlock = () => {
    setHasUnlocked(true);
    setStage("unlocked");
  };

  const handleRelock = () => {
    setHasUnlocked(false);
    setAutoFillCount(0);
    setStage("lock");
  };

  const dockApps = [
    {
      href: "#about",
      icon: AppleTerminalIcon,
      label: lang === "ar" ? "عنّي" : "About",
      active: true,
    },
    {
      href: "#experience",
      icon: AppleSettingsIcon,
      label: lang === "ar" ? "الخبرات" : "Experience",
      active: false,
    },
    {
      href: "#projects",
      icon: AppleFilesIcon,
      label: lang === "ar" ? "المشاريع" : "Projects",
      active: true,
    },
    {
      href: "#achievements",
      icon: ApplePhotosAwardIcon,
      label: lang === "ar" ? "الإنجازات" : "Awards",
      active: false,
    },
    {
      href: "#contact",
      icon: AppleMailIcon,
      label: lang === "ar" ? "تواصل" : "Contact",
      active: false,
    },
  ];

  return (
    <div
      style={{ fontFamily: APPLE_FONT }}
      className={`relative h-full w-full select-none overflow-hidden transition-colors duration-700 ${
        isLight
          ? "bg-[#e4e0d8] text-[#171615]"
          : "bg-[#121110] text-[#ebe6dc]"
      }`}
    >
      {/* Wallpaper (auto-inverts in Light Mode) */}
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
          className={`object-cover object-center transition-all duration-700 ${
            isLight ? "opacity-75 invert" : "opacity-85"
          }`}
          priority
          draggable={false}
        />
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: isLight
              ? "radial-gradient(ellipse at center, transparent 42%, rgba(228,224,216,0.72) 82%, rgba(228,224,216,0.95) 100%)"
              : "radial-gradient(ellipse at center, transparent 42%, rgba(16,15,14,0.72) 82%, rgba(16,15,14,0.96) 100%)",
          }}
        />
      </motion.div>

      {/* Top iPadOS Status Bar (always on top z-30) */}
      <div
        dir="ltr"
        className={`relative z-30 flex items-center justify-between px-6 pt-3.5 text-[11px] font-medium tracking-wide ${
          isLight ? "text-[#171615]/90" : "text-[#ebe6dc]/90"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>{timeString}</span>
          <span
            className={`hidden sm:inline ${
              isLight ? "text-[#171615]/60" : "text-[#ebe6dc]/60"
            }`}
          >
            {dateString}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <Wifi className="size-3.5" strokeWidth={2} />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">100%</span>
            <div
              className={`flex h-2.5 w-5 items-center rounded-[3px] border p-[1px] ${
                isLight ? "border-[#171615]/75" : "border-[#ebe6dc]/75"
              }`}
            >
              <div
                className={`h-full w-full rounded-[1px] ${
                  isLight ? "bg-[#171615]" : "bg-[#ebe6dc]"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stage Transitions: Lock -> PIN (full inset-0) -> Unlocked Home */}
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
                <Lock className="size-4 opacity-80" strokeWidth={2} />
              </div>
              <p className="text-sm font-medium tracking-wide opacity-85 sm:text-base">
                {dateString}
              </p>
              <p
                dir="ltr"
                className="text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl"
              >
                {timeString}
              </p>
            </div>

            <div className="space-y-3">
              <span
                className={`inline-block rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-2xl ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615]"
                    : "border-white/20 bg-white/[0.08] text-[#ebe6dc]/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)]"
                }`}
              >
                {lang === "ar"
                  ? "مرّر للأسفل أو اضغط لإدخال الرمز"
                  : "Scroll or tap to enter PIN"}
              </span>
              <div
                className={`mx-auto h-1 w-28 rounded-full ${
                  isLight ? "bg-[#171615]/50" : "bg-[#ebe6dc]/60"
                }`}
              />
            </div>
          </motion.div>
        )}

        {stage === "pin" && (
          <motion.div
            key="pin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 z-20 flex flex-col items-center justify-between pt-10 pb-4 backdrop-blur-2xl ${
              isLight ? "bg-[#e4e0d8]/75" : "bg-black/60"
            }`}
          >
            <div className="flex w-full flex-1 items-center justify-center">
              <Auth30
                isLight={isLight}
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
              className={`cursor-pointer text-[11px] font-medium transition-opacity hover:opacity-100 ${
                isLight ? "text-[#171615]/65" : "text-[#ebe6dc]/65"
              }`}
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
            className="relative z-10 flex h-[calc(100%-2.5rem)] flex-col justify-between px-5 pt-5 pb-4 sm:px-8"
          >
            {/* Authentic Apple iPadOS Widgets Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-stretch gap-3">
                {/* Apple Calendar-Style Profile Widget */}
                <div
                  className={`flex w-36 flex-col justify-between rounded-[22px] border p-3.5 shadow-lg backdrop-blur-2xl sm:w-40 ${
                    isLight
                      ? "border-black/10 bg-white/70 text-[#171615]"
                      : "border-white/15 bg-[#1f1e1c]/75 text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-[#ff3b30] uppercase">
                      {weekdayShort}
                    </p>
                    <p className="text-3xl leading-none font-semibold tracking-tight">
                      {dayNumber}
                    </p>
                  </div>
                  <div className="mt-2.5 border-t border-current/10 pt-2">
                    <p className="text-xs font-semibold">
                      {lang === "ar" ? "بندر خالد" : "Bandar K."}
                    </p>
                    <p className="text-[10px] opacity-70">
                      {lang === "ar" ? "المركز الأول NMKKN" : "1st Place NMKKN"}
                    </p>
                  </div>
                </div>

                {/* Apple Notes-Style Bio Widget */}
                <div
                  className={`hidden w-48 overflow-hidden rounded-[22px] border shadow-lg backdrop-blur-2xl sm:block ${
                    isLight
                      ? "border-black/10 bg-white/75 text-[#171615]"
                      : "border-white/15 bg-[#1f1e1c]/75 text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                  }`}
                >
                  <div className="bg-gradient-to-r from-[#ffcc00] to-[#f5b800] px-3.5 py-2 text-[11px] font-semibold text-[#171615]">
                    {lang === "ar" ? "ملاحظات" : "Notes"}
                  </div>
                  <div className="space-y-1.5 px-3.5 py-2.5 text-[11px] opacity-85">
                    <p className="border-b border-current/10 pb-1">
                      {lang === "ar"
                        ? "هندسة البرمجيات"
                        : "Software Engineering"}
                    </p>
                    <p className="border-b border-current/10 pb-1">
                      {lang === "ar"
                        ? "الذكاء الاصطناعي والبيانات"
                        : "AI & Data Science"}
                    </p>
                    <p>
                      {lang === "ar"
                        ? "جامعة سيتي — ماليزيا"
                        : "City Univ. Malaysia"}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRelock}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium backdrop-blur-2xl transition-colors ${
                  isLight
                    ? "border-black/15 bg-white/60 text-[#171615] hover:bg-white/85"
                    : "border-white/20 bg-white/[0.09] text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] hover:bg-white/[0.18]"
                }`}
              >
                <Lock className="size-3" strokeWidth={2} />
                <span>{lang === "ar" ? "قفل" : "Lock"}</span>
              </button>
            </div>

            {/* Tilted Apple Liquid Glass Dock with Authentic Apple Icons */}
            <div
              className="mx-auto flex flex-col items-center gap-3"
              style={{ perspective: "700px" }}
            >
              <motion.div
                initial={{ rotateX: 14, y: 10 }}
                animate={{ rotateX: 10, y: 0 }}
                whileHover={{ rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center gap-3 rounded-[24px] border px-3.5 py-2.5 backdrop-blur-2xl sm:gap-4 sm:px-5 sm:py-3 ${
                  isLight
                    ? "border-black/15 bg-white/65 shadow-[0_14px_32px_rgba(0,0,0,0.16),inset_0_1px_1px_rgba(255,255,255,0.7)]"
                    : "border-white/15 bg-[#222120]/75 shadow-[0_16px_34px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.22)]"
                }`}
              >
                {dockApps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <motion.a
                      key={app.href}
                      href={app.href}
                      whileHover={{ y: -7, scale: 1.14 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 20,
                      }}
                      className="group flex flex-col items-center gap-1"
                    >
                      <span className="block size-11 overflow-hidden rounded-[12px] shadow-[0_6px_14px_rgba(0,0,0,0.3)] sm:size-12">
                        <Icon />
                      </span>
                      <span
                        className={`size-1 rounded-full transition-opacity ${
                          app.active
                            ? isLight
                              ? "bg-[#171615]/75 opacity-100"
                              : "bg-[#ebe6dc]/85 opacity-100"
                            : "opacity-0"
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </motion.div>
              <div
                className={`h-1 w-28 rounded-full ${
                  isLight ? "bg-[#171615]/50" : "bg-[#ebe6dc]/60"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
