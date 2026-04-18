"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import Ticker from "@/components/ui/Ticker";
import { testimonials } from "@/data/testimonials";
import { useLanguage } from "@/lib/i18n";

export default function Testimonials() {
  const { lang } = useLanguage();

  const copy = {
    id: {
      tag: "Testimoni",
      title: "Cerita dari Traveler Kami",
    },
    en: {
      tag: "Testimonials",
      title: "What Our Travellers Say",
    },
  };

  return (
    <section id="testimonials" className="section-padding bg-white overflow-hidden">
      <div className="section-container text-center mb-10 sm:mb-14">
        <SectionTag>{copy[lang].tag}</SectionTag>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="font-cal text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.1] tracking-tight text-dark mt-4"
        >
          {copy[lang].title}
        </motion.h2>
      </div>

      <Ticker speed="slow">
        <div className="flex gap-5 sm:gap-6 px-2.5 sm:px-3">
          {testimonials[lang].map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[320px] sm:w-[380px] bg-light-bg border border-gray-border/20 rounded-card p-6 sm:p-7"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-dark text-sm sm:text-base leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 mt-5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <span className="font-semibold text-dark text-sm">
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Ticker>
    </section>
  );
}
