"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import { useLanguage } from "@/lib/i18n";

export default function Experience() {
  const { lang } = useLanguage();

  const content = {
    id: {
      tag: "Pengalaman",
      title: "Jelajahi Berdasarkan Pengalaman",
      items: [
        {
          title: "Island Hopping",
          description:
            "Berlayar ke pulau kecil, sandbar, dan pantai tenang dalam satu hari yang santai.",
          image: "/photo/Gemini_Generated_Image_4gyz1k4gyz1k4gyz.png",
        },
        {
          title: "Snorkeling",
          description:
            "Menikmati coral garden dangkal, ikan reef, dan air laut yang jernih.",
          image: "/photo/Gemini_Generated_Image_jvjsayjvjsayjvjs.png",
        },
        {
          title: "Sunset & Seafood",
          description:
            "Menutup hari dengan seafood bakar, cahaya keemasan, dan angin pantai yang nyaman.",
          image: "/photo/Gemini_Generated_Image_f9wdgrf9wdgrf9wd.png",
        },
        {
          title: "Slow Island Living",
          description:
            "Menikmati sepeda santai, pemandangan mangrove, dan ritme pelan kehidupan pulau.",
          image: "/photo/Gemini_Generated_Image_t2g2fnt2g2fnt2g2.png",
        },
      ],
    },
    en: {
      tag: "Experiences",
      title: "Explore by Experience",
      items: [
        {
          title: "Island Hopping",
          description:
            "Cruise between small islands, sandbars, and quiet beaches in one relaxed day.",
          image: "/photo/Gemini_Generated_Image_4gyz1k4gyz1k4gyz.png",
        },
        {
          title: "Diving & Snorkeling",
          description:
            "Swim over shallow coral gardens, reef fish, and clear blue water.",
          image: "/photo/Gemini_Generated_Image_jvjsayjvjsayjvjs.png",
        },
        {
          title: "Sunset & Seafood",
          description:
            "End the day with grilled seafood, golden light, and sea breeze by the shore.",
          image: "/photo/Gemini_Generated_Image_f9wdgrf9wdgrf9wd.png",
        },
        {
          title: "Slow Island Living",
          description:
            "Enjoy bike rides, mangrove views, and the easy pace of Karimun Jawa village life.",
          image: "/photo/Gemini_Generated_Image_t2g2fnt2g2fnt2g2.png",
        },
      ],
    },
  };

  return (
    <section id="experience" className="section-padding bg-light-bg">
      <div className="section-container">
        <div className="text-center mb-10 sm:mb-14">
          <SectionTag>{content[lang].tag}</SectionTag>
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="font-cal text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.1] tracking-tight text-dark mt-4"
          >
            {content[lang].title}
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {content[lang].items.map((exp) => (
            <motion.div
              key={exp.title}
              variants={fadeInUp}
              className="group relative rounded-card overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <h3 className="font-cal text-xl sm:text-2xl text-white">
                  {exp.title}
                </h3>
                <p className="text-white/70 text-sm mt-1.5 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
