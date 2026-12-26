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
  AppleCalendarIcon,
  AppleMailIcon,
  ApplePhotosIcon,
  AppleSafariIcon,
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
        .toLocaleDateString("en-US", { weekday: "short" })
        .toUpperCase()
    : "SAT";

  const dayNumber = now ? now.getDate() : "26";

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
      label: lang === "ar" ? "عنّي" : "About",
      active: true,
      renderIcon: () => <AppleTerminalIcon />,
    },
    {
      href: "#experience",
      label: lang === "ar" ? "الخبرات" : "Experience",
      active: false,
      renderIcon: () => (
        <AppleCalendarIcon weekday={weekdayShort} day={dayNumber} />
      ),
    },
    {
      href: "#projects",
      label: lang === "ar" ? "المشاريع" : "Projects",
      active: true,
      renderIcon: () => <AppleSafariIcon />,
    },
    {
      href: "#achievements",
      label: lang === "ar" ? "الإنجازات" : "Awards",
      active: false,
      renderIcon: () => <ApplePhotosIcon />,
    },
    {
      href: "#contact",
      label: lang === "ar" ? "تواصل" : "Contact",
      active: false,
      renderIcon: () => <AppleMailIcon />,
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
        className="absolute inset-0 will-change-transform"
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

      {/* Top iPadOS Status Bar */}
      <div
        dir="ltr"
        className={`relative z-30 flex items-center justify-between px-6 pt-3.5 text-[11px] font-medium tracking-wide ${
          isLight ? "text-[#171615]/90" : "text-white/90"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>{timeString}</span>
          <span
            className={`hidden sm:inline ${
              isLight ? "text-[#171615]/60" : "text-white/60"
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
                isLight ? "border-[#171615]/75" : "border-white/75"
              }`}
            >
              <div
                className={`h-full w-full rounded-[1px] ${
                  isLight ? "bg-[#171615]" : "bg-white"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stage Transitions */}
      <AnimatePresence mode="wait">
        {stage === "lock" && (
          <motion.div
            key="lock"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleOpenPin}
            className="relative z-10 flex h-[calc(100%-2.5rem)] cursor-pointer flex-col items-center justify-between pt-7 pb-5 text-center"
          >
            {/* Apple iPadOS 26 Liquid Glass Lock Clock */}
            <div className="flex flex-col items-center">
              <div className="mb-2 flex justify-center">
                <Lock className="size-4 opacity-80" strokeWidth={2} />
              </div>
              <p
                className={`text-sm font-medium tracking-wide sm:text-base ${
                  isLight ? "text-[#171615]/85" : "text-white/85"
                }`}
              >
                {dateString}
              </p>
              <p
                dir="ltr"
                style={{
                  textShadow: isLight
                    ? "0 2px 18px rgba(255,255,255,0.45)"
                    : "0 2px 22px rgba(0,0,0,0.25), 0 0 2px rgba(255,255,255,0.55)",
                }}
                className={`mt-1 text-7xl leading-none font-bold tracking-[-0.04em] sm:text-8xl md:text-[6.25rem] ${
                  isLight ? "text-[#171615]/90" : "text-white/90"
                }`}
              >
                {timeString}
              </p>
            </div>

            <div className="space-y-3">
              <span
                className={`inline-block rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-2xl backdrop-saturate-150 ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]"
                    : "border-white/25 bg-white/[0.12] text-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_12px_28px_rgba(0,0,0,0.25)]"
                }`}
              >
                {lang === "ar"
                  ? "مرّر للأسفل أو اضغط لإدخال الرمز"
                  : "Scroll or tap to enter PIN"}
              </span>
              <div
                className={`mx-auto h-1 w-28 rounded-full ${
                  isLight ? "bg-[#171615]/45" : "bg-white/60"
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
            className={`absolute inset-0 z-20 flex flex-col items-center justify-between pt-10 pb-4 backdrop-blur-2xl backdrop-saturate-150 ${
              isLight ? "bg-[#e4e0d8]/75" : "bg-black/55"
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
                isLight ? "text-[#171615]/65" : "text-white/65"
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
            {/* Apple iPadOS 26 Liquid Glass Widgets Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Rectangular Liquid Glass Widget */}
                <div
                  className={`flex h-24 w-52 flex-col justify-between rounded-[24px] border p-4 backdrop-blur-2xl backdrop-saturate-150 ${
                    isLight
                      ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_14px_32px_rgba(0,0,0,0.12)]"
                      : "border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_16px_40px_rgba(0,0,0,0.28)]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-medium opacity-75">
                    <span>
                      {lang === "ar" ? "بندر خالد" : "Bandar K. Bawazir"}
                    </span>
                    <span>1st NMKKN</span>
                  </div>
                  <p className="text-sm font-semibold tracking-tight">
                    {lang === "ar"
                      ? "هندسة البرمجيات والذكاء الاصطناعي"
                      : "Software Eng. • Data & AI"}
                  </p>
                </div>

                {/* Circular Liquid Glass Widget */}
                <div
                  className={`hidden size-24 flex-col items-center justify-center rounded-full border text-center backdrop-blur-2xl backdrop-saturate-150 sm:flex ${
                    isLight
                      ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_14px_32px_rgba(0,0,0,0.12)]"
                      : "border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_16px_40px_rgba(0,0,0,0.28)]"
                  }`}
                >
                  <span className="text-xl font-bold tracking-tight">
                    {dayNumber}
                  </span>
                  <span className="text-[10px] font-medium tracking-wider opacity-80">
                    {weekdayShort}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRelock}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium backdrop-blur-2xl backdrop-saturate-150 transition-colors ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/75"
                    : "border-white/25 bg-white/[0.12] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:bg-white/[0.2]"
                }`}
              >
                <Lock className="size-3" strokeWidth={2} />
                <span>{lang === "ar" ? "قفل" : "Lock"}</span>
              </button>
            </div>

            {/* Tilted Apple iPadOS 26 Liquid Glass Dock with Retina-Sharp Vector Icons */}
            <div
              className="mx-auto flex flex-col items-center gap-3"
              style={{ perspective: "700px" }}
            >
              <motion.div
                initial={{ rotateX: 14, y: 10 }}
                animate={{ rotateX: 10, y: 0 }}
                whileHover={{ rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center gap-3 rounded-[28px] border px-4 py-2.5 backdrop-blur-2xl backdrop-saturate-150 sm:gap-4 sm:px-5 sm:py-3 ${
                  isLight
                    ? "border-black/15 bg-white/55 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.85),0_18px_36px_rgba(0,0,0,0.16)]"
                    : "border-white/30 bg-white/[0.14] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.48),0_20px_40px_rgba(0,0,0,0.35)]"
                }`}
              >
                {dockApps.map((app) => (
                  <motion.a
                    key={app.href}
                    href={app.href}
                    title={app.label}
                    aria-label={app.label}
                    whileHover={{ y: -9, scale: 1.15 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                    }}
                    className="group flex flex-col items-center gap-1"
                  >
                    <span className="block size-11 overflow-hidden rounded-[12px] shadow-[0_8px_18px_rgba(0,0,0,0.32)] sm:size-12">
                      {app.renderIcon()}
                    </span>
                    <span
                      className={`size-1 rounded-full transition-opacity ${
                        app.active
                          ? isLight
                            ? "bg-[#171615]/75 opacity-100"
                            : "bg-white/85 opacity-100"
                          : "opacity-0"
                      }`}
                    />
                  </motion.a>
                ))}
              </motion.div>
              <div
                className={`h-1 w-28 rounded-full ${
                  isLight ? "bg-[#171615]/45" : "bg-white/60"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
