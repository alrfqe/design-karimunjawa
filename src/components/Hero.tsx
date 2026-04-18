"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionTag from "@/components/ui/SectionTag";
import { fadeInUp, heroStagger } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

export default function Hero() {
  const { lang } = useLanguage();

  const content = {
    id: {
      tag: "Pengalaman Wisata Premium",
      titlePrefix: "Temukan Tenangnya",
      titleAccent: "Karimun Jawa",
      description:
        "Pulau berpasir putih, air turquoise yang tenang, coral garden, dan senja yang pelan dirangkai menjadi satu tropical escape yang effortless.",
      primaryCta: "Rencanakan Liburan",
      secondaryCta: "Lihat Detail",
      travellers: "traveler",
      reviews: "ulasan",
    },
    en: {
      tag: "Premium Travel Experience",
      titlePrefix: "Discover the Calm of",
      titleAccent: "Karimun Jawa",
      description:
        "White-sand islands, calm turquoise water, coral gardens, and slow sunset evenings curated into one effortless tropical escape.",
      primaryCta: "Plan Your Escape",
      secondaryCta: "Explore More",
      travellers: "travellers",
      reviews: "Reviews",
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Full Background Image */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/photo/main.png"
          alt="Karimun Jawa aerial view"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </motion.div>

      {/* Center Content */}
      <motion.div
        variants={heroStagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-[800px] mx-auto px-5 pt-20"
      >
        <motion.div
          variants={fadeInUp}
        >
          <SectionTag variant="dark">{content[lang].tag}</SectionTag>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="font-cal text-[36px] sm:text-[56px] lg:text-[72px] leading-[1.05] tracking-tight text-white mt-5 sm:mt-6"
        >
          {content[lang].titlePrefix}{" "}
          <span className="text-white">{content[lang].titleAccent}</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-white/70 text-sm sm:text-base lg:text-lg mt-4 sm:mt-5 max-w-[560px] mx-auto leading-relaxed"
        >
          {content[lang].description}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-7 sm:mt-8"
        >
          <Button href="#conversion" variant="white">
            {content[lang].primaryCta}
          </Button>
          <Button href="#about" variant="teal">
            {content[lang].secondaryCta}
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center justify-center gap-6 sm:gap-8 mt-8 sm:mt-10"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm text-white/60">
            <span className="font-semibold text-white">50k+</span>{" "}
            {content[lang].travellers}
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/60">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-white">4.9</span> stars (541k{" "}
            {content[lang].reviews})
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
