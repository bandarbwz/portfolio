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
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`cursor-pointer rounded-full bg-[#171615] p-0.5 text-[#ebe6dc] ${className}`}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <motion.g
          style={{ originX: "120px", originY: "120px" }}
          animate={{ rotate: isDark ? -180 : 0 }}
          transition={{
            type: "spring",
            stiffness: 110,
            damping: 16,
            mass: 0.9,
          }}
        >
          <path
            d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5"
            fill="#ebe6dc"
          />
          <path
            d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5"
            fill="#171615"
          />
        </motion.g>
        <motion.path
          style={{ originX: "120px", originY: "120px" }}
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{
            type: "spring",
            stiffness: 95,
            damping: 15,
            mass: 1.05,
          }}
          d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
          fill="#ebe6dc"
        />
      </svg>
    </motion.button>
  );
}
