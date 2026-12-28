"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { CloudDrizzle, Lock, Tablet, Wifi } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  MonochromeMailIcon,
  MonochromePhotosIcon,
  MonochromeSafariIcon,
  MonochromeSettingsIcon,
  MonochromeTerminalIcon,
} from "@/components/ui/apple-dock-icons";
import { Auth30 } from "@/components/ui/auth30";
import { useLanguage } from "@/lib/i18n";
import { playDeviceLockSound } from "@/lib/sounds";
import { useTheme } from "@/lib/theme";

type IpadStage = "lock" | "pin" | "unlocked";

const APPLE_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif';

export function IpadExperience() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const { scrollY } = useScroll();
  const screenRef = useRef<HTMLDivElement>(null);

  const [stage, setStage] = useState<IpadStage>("lock");
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [autoFillCount, setAutoFillCount] = useState(0);
  const [now, setNow] = useState<Date | null>(null);
  const [visitorCity, setVisitorCity] = useState("Cyberjaya");

  useEffect(() => {
    const update = () => setNow(new Date());
    queueMicrotask(update);
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && tz.includes("/")) {
        const rawCity = tz.split("/").pop()?.replace(/_/g, " ") ?? "";
        if (rawCity) {
          queueMicrotask(() => setVisitorCity(rawCity));
        }
      }
    } catch {
      // Keep default fallback
    }
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (hasUnlocked) return;
    if (latest < 40) {
      setStage("lock");
      setAutoFillCount(0);
    } else if (latest < 190) {
      setStage("pin");
      const progress = Math.min(4, Math.floor(((latest - 40) / 150) * 4) + 1);
      setAutoFillCount(progress);
    } else {
      setHasUnlocked(true);
      setStage("unlocked");
      setAutoFillCount(4);
    }
  });

  const hours = now ? String(now.getHours()).padStart(2, "0") : "--";
  const minutes = now ? String(now.getMinutes()).padStart(2, "0") : "--";
  const seconds = now ? String(now.getSeconds()).padStart(2, "0") : "--";
  const timeString = `${hours}:${minutes}`;

  const dateShort = now
    ? now.toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "";

  const weekdayShort = now
    ? now.toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
        weekday: "short",
      })
    : "Sat";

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
    playDeviceLockSound();
    setHasUnlocked(false);
    setAutoFillCount(0);
    setStage("lock");
  };

  const dockApps = [
    {
      href: "#about",
      label: lang === "ar" ? "عنّي" : "About",
      active: true,
      renderIcon: () => <MonochromeTerminalIcon isLight={isLight} />,
    },
    {
      href: "#experience",
      label: lang === "ar" ? "الخبرات" : "Experience",
      active: false,
      renderIcon: () => <MonochromeSettingsIcon isLight={isLight} />,
    },
    {
      href: "#projects",
      label: lang === "ar" ? "المشاريع" : "Projects",
      active: true,
      renderIcon: () => <MonochromeSafariIcon isLight={isLight} />,
    },
    {
      href: "#achievements",
      label: lang === "ar" ? "الإنجازات" : "Awards",
      active: false,
      renderIcon: () => <MonochromePhotosIcon isLight={isLight} />,
    },
    {
      href: "#contact",
      label: lang === "ar" ? "تواصل" : "Contact",
      active: false,
      renderIcon: () => <MonochromeMailIcon isLight={isLight} />,
    },
  ];

  return (
    <div
      ref={screenRef}
      style={{ fontFamily: APPLE_FONT }}
      className={`relative h-full w-full select-none overflow-hidden transition-colors duration-700 ${
        isLight
          ? "bg-[#e4e0d8] text-[#171615]"
          : "bg-[#08080a] text-[#ebe6dc]"
      }`}
    >
      {/* Wallpaper with solid edge fade into #08080a bezel (zero bright edge bleed) */}
      <motion.div
        animate={{
          scale: stage === "pin" ? 1.08 : stage === "unlocked" ? 1.02 : 1,
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/ipad-wallpaper-m4.jpg"
          alt="iPad Wallpaper"
          fill
          unoptimized
          className={`object-cover object-center transition-all duration-700 ${
            isLight ? "opacity-85 invert" : "opacity-90"
          }`}
          priority
          draggable={false}
        />
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: isLight
              ? "linear-gradient(to bottom, #e4e0d8 0%, transparent 10%, transparent 90%, #e4e0d8 100%), radial-gradient(ellipse at center, transparent 42%, rgba(228,224,216,0.75) 82%, #e4e0d8 100%)"
              : "linear-gradient(to bottom, #08080a 0%, transparent 10%, transparent 90%, #08080a 100%), radial-gradient(ellipse at center, transparent 42%, rgba(8,8,10,0.78) 82%, #08080a 100%)",
          }}
        />
      </motion.div>

      {/* Top iPadOS Status Bar */}
      <div
        dir="ltr"
        className={`relative z-30 flex items-center justify-between px-6 pt-3 text-[11px] font-medium tracking-wide ${
          isLight ? "text-[#171615]/90" : "text-white/90"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>{timeString}</span>
          <span
            className={`hidden sm:inline ${
              isLight ? "text-[#171615]/65" : "text-white/70"
            }`}
          >
            {dateShort}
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
            className="relative z-10 flex h-[calc(100%-2.25rem)] cursor-pointer flex-col justify-between px-6 pt-4 pb-5"
          >
            <div className="relative flex w-full items-start justify-center">
              {/* Left Draggable Lock Screen Circular + Battery Widgets */}
              <motion.div
                dir="ltr"
                drag
                dragConstraints={screenRef}
                dragMomentum={false}
                dragElastic={0.05}
                whileHover={{ scale: 1.02 }}
                whileDrag={{ scale: 1.05 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute top-1 left-0 hidden cursor-grab flex-col gap-3 active:cursor-grabbing sm:flex"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex size-12 items-center justify-center rounded-full border backdrop-blur-xl ${
                      isLight
                        ? "border-black/20 bg-white/40"
                        : "border-white/25 bg-white/[0.08]"
                    }`}
                  >
                    <Tablet className="size-5 opacity-90" strokeWidth={1.75} />
                  </div>
                  <div
                    className={`flex size-12 flex-col items-center justify-center rounded-full border backdrop-blur-xl ${
                      isLight
                        ? "border-black/20 bg-white/40"
                        : "border-white/25 bg-white/[0.08]"
                    }`}
                  >
                    <span className="text-sm leading-none font-semibold">
                      27
                    </span>
                    <span className="mt-0.5 text-[8px] opacity-65">25 30</span>
                  </div>
                </div>
                <div className="space-y-1 text-left">
                  <p className="text-[11px] font-medium opacity-90">
                    100% BANDAR&apos;s iPad
                  </p>
                  <div
                    className={`h-1 w-24 overflow-hidden rounded-full ${
                      isLight ? "bg-black/15" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`h-full w-full rounded-full ${
                        isLight ? "bg-[#171615]" : "bg-white"
                      }`}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Center iPadOS 26 Translucent Liquid Glass Lock Clock (NO outline stroke) */}
              <div className="flex flex-col items-center text-center">
                <Lock className="mb-1.5 size-4 opacity-80" strokeWidth={2} />
                <p
                  className={`text-sm font-medium tracking-wide sm:text-base ${
                    isLight ? "text-[#171615]/80" : "text-white/80"
                  }`}
                >
                  {dateShort}
                </p>
                <p
                  dir="ltr"
                  style={{
                    backgroundImage: isLight
                      ? "linear-gradient(180deg, rgba(23,22,21,0.85) 0%, rgba(23,22,21,0.35) 100%)"
                      : "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.28) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: isLight
                      ? "drop-shadow(0 6px 20px rgba(255,255,255,0.35))"
                      : "drop-shadow(0 6px 24px rgba(0,0,0,0.4))",
                  }}
                  className="mt-1 text-[5.5rem] leading-[0.9] font-extralight tracking-[-0.04em] sm:text-[7.5rem] md:text-[9.5rem]"
                >
                  {timeString}
                </p>
              </div>
            </div>

            <div className="mx-auto flex flex-col items-center gap-3">
              <span
                className={`inline-block rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-2xl backdrop-saturate-150 ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)]"
                    : "border-white/25 bg-white/[0.1] text-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]"
                }`}
              >
                {lang === "ar"
                  ? "مرّر للأسفل أو اضغط لإدخال الرمز"
                  : "Scroll or tap to enter PIN"}
              </span>
              <div
                className={`h-1 w-32 rounded-full ${
                  isLight ? "bg-[#171615]/50" : "bg-white/75"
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
            className="relative z-10 flex h-[calc(100%-2.25rem)] flex-col justify-between px-5 pt-4 pb-3 sm:px-7"
          >
            {/* Interactive Draggable Apple iPadOS Widgets */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:gap-3.5">
              {/* Left Draggable Profile / Calendar Mini Card */}
              <motion.div
                drag
                dragConstraints={screenRef}
                dragMomentum={false}
                dragElastic={0.05}
                whileHover={{ scale: 1.02 }}
                whileDrag={{ scale: 1.05, zIndex: 40 }}
                className="col-span-2 flex cursor-grab items-stretch gap-3 active:cursor-grabbing sm:col-span-5"
              >
                <div
                  className={`flex flex-1 flex-col justify-between rounded-[22px] border p-4 backdrop-blur-2xl backdrop-saturate-150 ${
                    isLight
                      ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]"
                      : "border-white/20 bg-white/[0.09] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-wider uppercase opacity-70">
                      {weekdayShort} {dayNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleRelock}
                      onPointerDown={(e) => e.stopPropagation()}
                      className={`flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                        isLight
                          ? "border-black/15 bg-white/50 hover:bg-white/80"
                          : "border-white/20 bg-white/10 hover:bg-white/20"
                      }`}
                    >
                      <Lock className="size-2.5" strokeWidth={2} />
                      <span>{lang === "ar" ? "قفل" : "Lock"}</span>
                    </button>
                  </div>
                  <div className="mt-3">
                    <p className="text-base font-semibold sm:text-lg">
                      {lang === "ar" ? "بندر خالد" : "BANDAR KHALED"}
                    </p>
                    <p className="mt-0.5 text-[11px] opacity-75">
                      {lang === "ar"
                        ? "هندسة البرمجيات • المركز الأول NMKKN"
                        : "Software Eng. • 1st Place NMKKN"}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Center Draggable Visitor Location Weather Widget */}
              <motion.div
                dir="ltr"
                drag
                dragConstraints={screenRef}
                dragMomentum={false}
                dragElastic={0.05}
                whileHover={{ scale: 1.02 }}
                whileDrag={{ scale: 1.05, zIndex: 40 }}
                className={`col-span-1 flex cursor-grab flex-col justify-between rounded-[20px] border p-3 backdrop-blur-2xl backdrop-saturate-150 active:cursor-grabbing sm:col-span-4 sm:rounded-[22px] sm:p-3.5 ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]"
                    : "border-white/20 bg-white/[0.09] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold sm:text-[11px]">
                      {visitorCity}
                    </p>
                    <p className="text-xl leading-none font-light tracking-tight sm:text-2xl">
                      27°
                    </p>
                  </div>
                  <div className="shrink-0 text-right text-[9px] opacity-75 sm:text-[10px]">
                    <CloudDrizzle className="ml-auto size-3.5 sm:size-4" strokeWidth={1.75} />
                    <p className="mt-0.5">Clear</p>
                  </div>
                </div>
                <div className="mt-2 hidden justify-between border-t border-current/10 pt-2 text-[10px] opacity-75 sm:flex">
                  <span>8PM 26°</span>
                  <span>9PM 26°</span>
                  <span>10PM 25°</span>
                  <span>11PM 25°</span>
                </div>
              </motion.div>

              {/* Top-Right Draggable Apple Flip-Clock Liquid Glass Widget */}
              <motion.div
                dir="ltr"
                drag
                dragConstraints={screenRef}
                dragMomentum={false}
                dragElastic={0.05}
                whileHover={{ scale: 1.02 }}
                whileDrag={{ scale: 1.05, zIndex: 40 }}
                className={`col-span-1 flex cursor-grab flex-col items-center justify-center rounded-[20px] border p-2.5 backdrop-blur-2xl backdrop-saturate-150 active:cursor-grabbing sm:col-span-3 sm:rounded-[22px] sm:p-3 ${
                  isLight
                    ? "border-black/15 bg-white/55 text-[#171615] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]"
                    : "border-white/20 bg-white/[0.09] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"
                }`}
              >
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {[hours, minutes, seconds].map((unit, i) => (
                    <span
                      key={i}
                      className={`flex h-8 w-7 items-center justify-center rounded-md border text-sm font-semibold tracking-tight sm:h-11 sm:w-9 sm:rounded-lg sm:text-xl ${
                        isLight
                          ? "border-black/10 bg-black/[0.06]"
                          : "border-white/15 bg-black/35"
                      }`}
                    >
                      {unit}
                    </span>
                  ))}
                </div>
                <p className="mt-1.5 text-[9px] font-medium opacity-80 sm:mt-2 sm:text-[10px]">
                  {dateShort}
                </p>
              </motion.div>
            </div>

            {/* Tilted Monochrome Liquid Glass Dock */}
            <div
              className="mx-auto flex flex-col items-center gap-2.5"
              style={{ perspective: "700px" }}
            >
              <motion.div
                initial={{ rotateX: 12, y: 10 }}
                animate={{ rotateX: 8, y: 0 }}
                whileHover={{ rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-center gap-1.5 rounded-[22px] border px-2.5 py-1.5 backdrop-blur-2xl backdrop-saturate-150 sm:gap-3.5 sm:rounded-[26px] sm:px-5 sm:py-2.5 ${
                  isLight
                    ? "border-black/15 bg-white/55 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.85),0_18px_36px_rgba(0,0,0,0.14)]"
                    : "border-white/25 bg-white/[0.11] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.35),0_20px_40px_rgba(0,0,0,0.4)]"
                }`}
              >
                {dockApps.map((app) => (
                  <motion.a
                    key={app.href}
                    href={app.href}
                    title={app.label}
                    aria-label={app.label}
                    whileHover={{ y: -8, scale: 1.14 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                    }}
                    className="group flex flex-col items-center gap-1"
                  >
                    <span
                      className={`flex size-9 items-center justify-center rounded-[12px] border backdrop-blur-xl sm:size-12 sm:rounded-[14px] ${
                        isLight
                          ? "border-black/15 bg-white/65 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_6px_14px_rgba(0,0,0,0.1)]"
                          : "border-white/25 bg-white/[0.1] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_6px_14px_rgba(0,0,0,0.35)]"
                      }`}
                    >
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
                  isLight ? "bg-[#171615]/45" : "bg-white/75"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
