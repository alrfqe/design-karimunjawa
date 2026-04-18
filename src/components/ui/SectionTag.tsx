"use client";

import { motion } from "framer-motion";
import { fadeInUp, viewportConfig } from "@/lib/animations";

interface SectionTagProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
}

export default function SectionTag({
  children,
  variant = "light",
}: SectionTagProps) {
  const styles = {
    light:
      "bg-light-bg text-gray-text border border-gray-border/30",
    dark: "bg-white/10 text-white/80 border border-white/20",
  };

  return (
    <motion.span
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`inline-block rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide ${styles[variant]}`}
    >
      {children}
    </motion.span>
  );
}
