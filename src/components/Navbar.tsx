"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
// ArrowUpRight used in overlay menu
import { slideDown } from "@/lib/animations";

export default function Navbar() {
  const { lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = {
    id: [
      { label: "Beranda", href: "#home" },
      { label: "Tentang", href: "#about" },
      { label: "Paket", href: "#tours" },
      { label: "Destinasi", href: "#destinations" },
      { label: "Blog", href: "#blogs" },
      { label: "FAQ", href: "#faqs" },
    ],
    en: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Tours", href: "#tours" },
      { label: "Destinations", href: "#destinations" },
      { label: "Blog", href: "#blogs" },
      { label: "FAQs", href: "#faqs" },
    ],
  };

  const copy = {
    id: {
      brand: "Karimun Jawa",
      cta: "Rencanakan Trip",
    },
    en: {
      brand: "Karimun Jawa",
      cta: "Plan a Trip",
    },
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        variants={slideDown}
        initial="hidden"
        animate="visible"
        className="fixed top-5 sm:top-7 left-0 right-0 z-50 flex justify-center"
      >
        <div
          className={`glass-dark rounded-pill flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "bg-black/40" : ""
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="text-white font-cal text-lg sm:text-xl tracking-tight whitespace-nowrap"
          >
            {copy[lang].brand}
          </a>

          <LanguageSwitcher compact />

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white p-0.5"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-7"
          >
            <div className="absolute top-6 left-1/2 -translate-x-1/2">
              <LanguageSwitcher />
            </div>

            {navLinks[lang].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white text-3xl sm:text-4xl font-cal tracking-wide hover:text-white/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#conversion"
              onClick={() => setMenuOpen(false)}
              className="mt-6 inline-flex items-center gap-2 bg-white text-black rounded-btn pl-6 pr-2 py-2 text-base font-semibold"
            >
              <span>{copy[lang].cta}</span>
              <span className="flex items-center justify-center w-9 h-9 bg-black text-white rounded-full">
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
