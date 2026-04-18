"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import { useLanguage } from "@/lib/i18n";

function InstagramIcon({ size, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} width={size || 24} height={size || 24}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const gallery = [
  "/photo/main.png",
  "/photo/Gemini_Generated_Image_3e0lz23e0lz23e0l.png",
  "/photo/Gemini_Generated_Image_4gyz1k4gyz1k4gyz.png",
  "/photo/Gemini_Generated_Image_586d82586d82586d.png",
  "/photo/Gemini_Generated_Image_f9wdgrf9wdgrf9wd.png",
  "/photo/Gemini_Generated_Image_jvjsayjvjsayjvjs.png",
  "/photo/Gemini_Generated_Image_n4s9mcn4s9mcn4s9.png",
  "/photo/Gemini_Generated_Image_rhjo13rhjo13rhjo.png",
];

export default function TravelStories() {
  const { lang } = useLanguage();

  const copy = {
    id: {
      tag: "Sosial",
      title: "Ikuti Vibe Kami",
      description: "Tag #VibeWithKarimunJawa untuk ikut tampil di sini.",
      altPrefix: "Cerita perjalanan",
    },
    en: {
      tag: "Social",
      title: "Vibe with Us",
      description: "Tag #VibeWithKarimunJawa to get featured.",
      altPrefix: "Travel story",
    },
  };

  return (
    <section id="stories" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-10 sm:mb-14">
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
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-gray-text text-sm sm:text-base mt-3"
          >
            {copy[lang].description}
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {gallery.map((src, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
            >
              <img
                src={src}
                alt={`${copy[lang].altPrefix} ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
