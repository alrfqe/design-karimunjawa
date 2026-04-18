"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "white" | "teal";
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "white",
  href = "#",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "group relative inline-flex items-center gap-2 rounded-btn pl-6 pr-1.5 py-1.5 font-semibold text-sm sm:text-base transition-all duration-300";
  const variants = {
    white: "bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.1)]",
    teal: "bg-teal text-white shadow-[0_2px_12px_rgba(3,61,74,0.3)]",
  };

  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span>{children}</span>
      <span
        className={`flex items-center justify-center w-9 h-9 rounded-full transition-transform duration-300 group-hover:rotate-[-15deg] ${
          variant === "white" ? "bg-black text-white" : "bg-white text-teal"
        }`}
      >
        <ArrowUpRight size={16} strokeWidth={2.5} />
      </span>
    </motion.a>
  );
}
