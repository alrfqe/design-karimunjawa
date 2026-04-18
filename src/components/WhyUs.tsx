"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { Shield, Compass, Heart, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function WhyUs() {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);

  const content = {
    id: {
      tag: "Kenapa Kami",
      title: "Kenapa Liburan Bersama Kami",
      imageAlt: "Garis pantai Karimun Jawa",
      reasons: [
        {
          icon: Compass,
          title: "Pengalaman yang Dipilih Rapi",
          description:
            "Penginapan, boat, dan rute dipilih dengan pertimbangan ritme liburan Karimun Jawa yang paling enak dijalani.",
        },
        {
          icon: Heart,
          title: "Disusun Sesuai Gayamu",
          description:
            "Trip bisa disesuaikan dengan gaya jalan, budget, dan tempo liburan yang kamu mau.",
        },
        {
          icon: Shield,
          title: "Pendampingan dari Awal Sampai Akhir",
          description:
            "Mulai dari transfer, timing boat, island stop, sampai sesi sunset, semuanya dipetakan dengan jelas.",
        },
        {
          icon: Users,
          title: "Dipercaya Banyak Traveler",
          description:
            "Kami menyusun perjalanan yang terasa aman, jelas, dan tetap personal untuk setiap tamu.",
        },
      ],
    },
    en: {
      tag: "Why Us",
      title: "Why Travel With Us",
      imageAlt: "Karimun Jawa shoreline",
      reasons: [
        {
          icon: Compass,
          title: "Handpicked Experiences",
          description:
            "Handpicked stays, boats, and routes curated by travel planners who understand Karimun Jawa's pace and logistics.",
        },
        {
          icon: Heart,
          title: "Tailored to You",
          description:
            "Trips tailored to your style and your budget. Every journey is unique, just like you.",
        },
        {
          icon: Shield,
          title: "End-to-End Care",
          description:
            "From transfers and boat timing to island stops and sunset sessions, every detail is mapped clearly.",
        },
        {
          icon: Users,
          title: "1+ Million Followers",
          description:
            "Join our growing community of adventurers who trust us with their dream vacations.",
        },
      ],
    },
  };

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Background Image */}
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        <img
          src="/photo/Gemini_Generated_Image_n4s9mcn4s9mcn4s9.png"
          alt={content[lang].imageAlt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 section-container">
        <div className="text-center mb-10 sm:mb-14">
          <motion.span
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="inline-block bg-white/10 text-white/80 border border-white/20 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium"
          >
            {content[lang].tag}
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="font-cal text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.1] tracking-tight text-white mt-4"
          >
            {content[lang].title}
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {content[lang].reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={fadeInUp}
              className="glass-card rounded-card p-6 sm:p-8 hover:bg-white/[0.15] transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                <reason.icon size={24} className="text-white" />
              </div>
              <h3 className="font-cal text-xl sm:text-2xl text-white">
                {reason.title}
              </h3>
              <p className="text-white/60 text-sm sm:text-base mt-2 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
