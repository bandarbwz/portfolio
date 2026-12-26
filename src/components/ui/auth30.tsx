"use client";

import { Delete, Fingerprint } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Auth30Props {
  heading?: string;
  description?: string;
  pinLength?: number;
  autoFillCount?: number;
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
  labels = { biometric: "Use biometrics", backspace: "Delete" },
  onUnlock,
  className,
}: Auth30Props) {
  const [pin, setPin] = useState("");
  const effectiveLength = Math.max(pin.length, Math.min(autoFillCount, pinLength));

  useEffect(() => {
    if (pin.length === pinLength && onUnlock) {
      const timer = window.setTimeout(() => {
        onUnlock();
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [pin, pinLength, onUnlock]);

  const append = (digit: string) =>
    setPin((value) => (value.length < pinLength ? value + digit : value));
  const backspace = () => setPin((value) => value.slice(0, -1));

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
      <div className="w-full max-w-[260px] text-center text-[#ebe6dc]">
        {heading && (
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            {heading}
          </h2>
        )}
        {description && (
          <p className="mt-1 text-xs text-[#ebe6dc]/70">{description}</p>
        )}

        <div className="mt-4 flex justify-center gap-3">
          {Array.from({ length: pinLength }).map((_, index) => (
            <span
              key={index}
              className={cn(
                "size-3 rounded-full border border-[#ebe6dc]/60 transition-all duration-200",
                index < effectiveLength
                  ? "scale-110 border-[#ebe6dc] bg-[#ebe6dc] shadow-[0_0_8px_rgba(235,230,220,0.45)]"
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
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.09] text-lg font-normal text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-xl transition-all duration-150 hover:bg-white/[0.18] active:scale-95 sm:size-12"
            >
              {digit}
            </button>
          ))}

          {labels.biometric ? (
            <button
              type="button"
              aria-label={labels.biometric}
              onClick={onUnlock}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full text-[#ebe6dc]/80 transition-all duration-150 hover:bg-white/[0.12] hover:text-[#ebe6dc] active:scale-95 sm:size-12"
            >
              <Fingerprint className="size-5" strokeWidth={1.75} />
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          <button
            type="button"
            onClick={() => append("0")}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.09] text-lg font-normal text-[#ebe6dc] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] backdrop-blur-xl transition-all duration-150 hover:bg-white/[0.18] active:scale-95 sm:size-12"
          >
            0
          </button>

          <button
            type="button"
            aria-label={labels.backspace}
            onClick={backspace}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full text-[#ebe6dc]/80 transition-all duration-150 hover:bg-white/[0.12] hover:text-[#ebe6dc] active:scale-95 disabled:opacity-35 sm:size-12"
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
