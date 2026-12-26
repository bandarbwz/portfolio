"use client";

import { motion } from "framer-motion";

interface ThemeToggleButtonProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

export function ThemeToggleButton1({
  isDark,
  onToggle,
  className = "",
}: ThemeToggleButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 340, damping: 22 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#ebe6dc] bg-transparent text-[#ebe6dc] ${className}`}
    >
      {/* Static crisp outer ring */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="geometricPrecision"
        className="pointer-events-none absolute size-[18px]"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      {/* Inner half-disc in its own centered <motion.svg> so it rotates strictly around (12, 12) */}
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="geometricPrecision"
        className="pointer-events-none absolute size-[18px]"
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 16,
          mass: 0.85,
        }}
        aria-hidden="true"
      >
        <path d="M12 3a9 9 0 0 0 0 18V3Z" fill="currentColor" />
      </motion.svg>
    </motion.button>
  );
}
