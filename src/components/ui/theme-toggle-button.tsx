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
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative flex size-8 cursor-pointer items-center justify-center rounded-full bg-transparent text-[#ebe6dc] ${className}`}
    >
      {/* Outer ring + right half-ring (transparent cutouts, zero background halo) */}
      <motion.svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 110,
          damping: 16,
          mass: 0.9,
        }}
        aria-hidden="true"
      >
        <path
          d="M120 8C58.144 8 8 58.144 8 120C8 181.856 58.144 232 120 232C181.856 232 232 181.856 232 120C232 58.144 181.856 8 120 8ZM120 208V170C92.386 170 70 147.614 70 120C70 92.386 92.386 70 120 70V32C168.601 32 208 71.399 208 120C208 168.601 168.601 208 120 208Z"
          fill="currentColor"
        />
      </motion.svg>

      {/* Inner half-disc rotating in counter-motion */}
      <motion.svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: isDark ? -180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 130,
          damping: 15,
          mass: 0.8,
        }}
        aria-hidden="true"
      >
        <path
          d="M120 70C147.614 70 170 92.386 170 120C170 147.614 147.614 170 120 170V70Z"
          fill="currentColor"
        />
      </motion.svg>
    </motion.button>
  );
}
