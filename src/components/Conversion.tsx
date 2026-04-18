"use client";

import { motion } from "framer-motion";
import { scaleIn, fadeInUp, viewportConfig } from "@/lib/animations";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n";

export default function Conversion() {
  const { lang } = useLanguage();

  const content = {
    id: {
      title: "Siap ke Karimun Jawa?",
      description:
        "Ceritakan gaya liburanmu, lalu kami bantu susun island escape yang pas, mulai dari weekend singkat sampai getaway snorkeling yang lebih panjang.",
      cta: "Mulai Rencanakan",
    },
    en: {
      title: "Ready for Karimun Jawa?",
      description:
        "Tell us your travel style and we'll shape the right island escape, from quick weekend breaks to longer snorkeling getaways.",
      cta: "Start Planning",
    },
  };

  return (
    <section id="conversion" className="relative overflow-hidden py-24 sm:py-32 lg:py-40 bg-cream-bg">
      {/* Decorative gradient circles */}
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-teal/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-teal/5 rounded-full blur-3xl" />

      <div className="relative z-10 section-container text-center">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <h2 className="font-cal text-[32px] sm:text-[44px] lg:text-[64px] leading-[1.05] tracking-tight text-dark max-w-[750px] mx-auto">
            {content[lang].title}
          </h2>
        </motion.div>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-gray-text text-sm sm:text-base lg:text-lg mt-4 sm:mt-6 max-w-[500px] mx-auto leading-relaxed"
        >
          {content[lang].description}
        </motion.p>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-8 sm:mt-10"
        >
          <Button href="#home" variant="white">
            {content[lang].cta}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
