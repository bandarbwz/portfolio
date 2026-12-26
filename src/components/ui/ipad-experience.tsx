"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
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

  // Scroll-driven Apple iPadOS unlock choreography:
  // Top (0..180px): Lock Screen with clock & date
  // Mid (180..480px): Passcode screen (Auth30) with auto-filling dots
  // Unlocked (480px+): Clean wallpaper + iPadOS home dock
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
    <div className="relative h-full w-full select-none overflow-hidden bg-[#0e0e0e] text-[#ebe6dc]">
      {/* Authentic iPad Wallpaper */}
      <motion.div
        animate={{
          scale: stage === "pin" ? 1.07 : stage === "unlocked" ? 1.02 : 1,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/ipad-wallpaper.jpg"
          alt="iPad Wallpaper"
          fill
          className="object-cover object-center"
          priority
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
      </motion.div>

      {/* Top iPadOS Status Bar */}
      <div
        dir="ltr"
        className="relative z-20 flex items-center justify-between px-5 pt-3 text-[11px] font-medium tracking-wide text-[#ebe6dc]/90"
      >
        <div className="flex items-center gap-2">
          <span>{timeString}</span>
          <span className="hidden text-[#ebe6dc]/60 sm:inline">{dateString}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Wifi className="size-3.5" />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">100%</span>
            <div className="flex h-2.5 w-5 items-center rounded-[3px] border border-[#ebe6dc]/70 p-[1px]">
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
            className="relative z-10 flex h-[calc(100%-2.25rem)] cursor-pointer flex-col items-center justify-between pt-8 pb-5 text-center"
          >
            <div className="space-y-1">
              <div className="mb-2 flex justify-center">
                <Lock className="size-4 text-[#ebe6dc]/80" />
              </div>
              <p className="text-sm font-medium tracking-wide text-[#ebe6dc]/85 sm:text-base">
                {dateString}
              </p>
              <p
                dir="ltr"
                className="font-sans text-6xl font-semibold tracking-tight text-[#ebe6dc] sm:text-7xl md:text-8xl"
              >
                {timeString}
              </p>
            </div>

            <div className="space-y-3">
              <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#ebe6dc]/90 backdrop-blur-md">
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
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[calc(100%-2.25rem)] flex-col items-center justify-between bg-black/55 backdrop-blur-xl pb-4"
          >
            <div className="flex flex-1 items-center justify-center w-full">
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
              className="cursor-pointer text-[11px] font-medium text-[#ebe6dc]/60 transition-colors hover:text-[#ebe6dc]"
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
            className="relative z-10 flex h-[calc(100%-2.25rem)] flex-col justify-between px-5 pt-6 pb-4 sm:px-8"
          >
            {/* Top Widget Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="rounded-2xl border border-white/15 bg-black/45 px-4 py-3 backdrop-blur-md">
                <p className="text-[11px] text-[#ebe6dc]/65">
                  {lang === "ar" ? "أهلاً بك" : "Welcome"}
                </p>
                <p className="font-display mt-0.5 text-base font-bold text-[#ebe6dc] sm:text-lg">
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
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium text-[#ebe6dc]/85 backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <Lock className="size-3" />
                <span>{lang === "ar" ? "قفل" : "Lock"}</span>
              </button>
            </div>

            {/* Authentic Apple iPadOS Floating Glass Dock */}
            <div className="mx-auto flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5 rounded-3xl border border-white/15 bg-black/50 p-2.5 backdrop-blur-xl sm:gap-3.5 sm:px-4">
                {dockApps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <a
                      key={app.href}
                      href={app.href}
                      className="group flex flex-col items-center gap-1"
                    >
                      <span className="flex size-10 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#ebe6dc] transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-white/20 sm:size-11">
                        <Icon className="size-5" />
                      </span>
                      <span className="hidden text-[10px] font-medium text-[#ebe6dc]/80 sm:block">
                        {app.label}
                      </span>
                    </a>
                  );
                })}
              </div>
              <div className="h-1 w-28 rounded-full bg-[#ebe6dc]/60" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
