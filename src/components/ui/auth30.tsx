"use client";

import { Delete, Fingerprint } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { playPinKeySound } from "@/lib/sounds";

interface Auth30Props {
  heading?: string;
  description?: string;
  pinLength?: number;
  autoFillCount?: number;
  isLight?: boolean;
  labels?: {
    biometric?: string;
    backspace?: string;
  };
  onUnlock?: () => void;
  className?: string;
}

export function Auth30({
  heading = "Enter your PIN",
  description = "Use your 4-digit PIN to unlock.",
  pinLength = 4,
  autoFillCount = 0,
  isLight = false,
  labels = { biometric: "Use biometrics", backspace: "Delete" },
  onUnlock,
  className,
}: Auth30Props) {
  const [pin, setPin] = useState("");
  const prevAutoFillRef = useRef(0);
  const effectiveLength = Math.max(pin.length, Math.min(autoFillCount, pinLength));

  useEffect(() => {
    const clamped = Math.min(autoFillCount, pinLength);
    if (clamped > prevAutoFillRef.current && clamped > pin.length) {
      playPinKeySound();
    }
    prevAutoFillRef.current = clamped;
  }, [autoFillCount, pinLength, pin.length]);

  useEffect(() => {
    if (pin.length === pinLength && onUnlock) {
      const timer = window.setTimeout(() => {
        onUnlock();
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [pin, pinLength, onUnlock]);

  const append = (digit: string) => {
    if (pin.length >= pinLength) return;
    playPinKeySound();
    setPin((value) => (value.length < pinLength ? value + digit : value));
  };
  const backspace = () => {
    if (pin.length === 0) return;
    playPinKeySound();
    setPin((value) => value.slice(0, -1));
  };

  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div
      dir="ltr"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif',
      }}
      className={cn(
        "flex h-full w-full items-center justify-center px-4 py-4",
        className
      )}
    >
      <div
        className={cn(
          "w-full max-w-[260px] text-center",
          isLight ? "text-[#171615]" : "text-[#ebe6dc]"
        )}
      >
        {heading && (
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            {heading}
          </h2>
        )}
        {description && (
          <p
            className={cn(
              "mt-1 text-xs",
              isLight ? "text-[#5e5953]" : "text-[#ebe6dc]/70"
            )}
          >
            {description}
          </p>
        )}

        <div className="mt-4 flex justify-center gap-3">
          {Array.from({ length: pinLength }).map((_, index) => (
            <span
              key={index}
              className={cn(
                "size-3 rounded-full border transition-all duration-200",
                isLight ? "border-[#171615]/50" : "border-[#ebe6dc]/60",
                index < effectiveLength
                  ? isLight
                    ? "scale-110 border-[#171615] bg-[#171615]"
                    : "scale-110 border-[#ebe6dc] bg-[#ebe6dc] shadow-[0_0_8px_rgba(235,230,220,0.45)]"
                  : "bg-transparent"
              )}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 place-items-center gap-2.5 sm:gap-3">
          {digits.map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => append(digit)}
              className={cn(
                "flex size-11 cursor-pointer items-center justify-center rounded-full border text-lg font-normal backdrop-blur-xl transition-all duration-150 active:scale-95 sm:size-12",
                isLight
                  ? "border-black/15 bg-white/55 text-[#171615] hover:bg-white/80"
                  : "border-white/20 bg-white/[0.09] text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] hover:bg-white/[0.18]"
              )}
            >
              {digit}
            </button>
          ))}

          {labels.biometric ? (
            <button
              type="button"
              aria-label={labels.biometric}
              onClick={onUnlock}
              className={cn(
                "flex size-11 cursor-pointer items-center justify-center rounded-full transition-all duration-150 active:scale-95 sm:size-12",
                isLight
                  ? "text-[#171615]/80 hover:bg-black/10"
                  : "text-[#ebe6dc]/80 hover:bg-white/[0.12] hover:text-[#ebe6dc]"
              )}
            >
              <Fingerprint className="size-5" strokeWidth={1.75} />
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          <button
            type="button"
            onClick={() => append("0")}
            className={cn(
              "flex size-11 cursor-pointer items-center justify-center rounded-full border text-lg font-normal backdrop-blur-xl transition-all duration-150 active:scale-95 sm:size-12",
              isLight
                ? "border-black/15 bg-white/55 text-[#171615] hover:bg-white/80"
                : "border-white/20 bg-white/[0.09] text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] hover:bg-white/[0.18]"
            )}
          >
            0
          </button>

          <button
            type="button"
            aria-label={labels.backspace}
            onClick={backspace}
            className={cn(
              "flex size-11 cursor-pointer items-center justify-center rounded-full transition-all duration-150 active:scale-95 disabled:opacity-35 sm:size-12",
              isLight
                ? "text-[#171615]/80 hover:bg-black/10"
                : "text-[#ebe6dc]/80 hover:bg-white/[0.12] hover:text-[#ebe6dc]"
            )}
            disabled={pin.length === 0}
          >
            <Delete className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth30;
