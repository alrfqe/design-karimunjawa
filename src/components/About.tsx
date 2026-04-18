"use client";

import { motion } from "framer-motion";
import { fadeInUp, scaleIn, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n";

export default function About() {
  const { lang } = useLanguage();

  const content = {
    id: {
      tag: "Tentang Kami",
      title:
        "Kami merancang perjalanan pulau yang terasa ringan, pelan, dan berkesan",
      description:
        "Karimun Jawa paling nikmat saat ritmenya pas. Kami menyusun itinerary yang seimbang antara island hopping, snorkeling, sunset beach, dan momen santai di desa pulau, jadi setiap hari terasa penuh tanpa terasa padat. Dari logistik kedatangan sampai rute boat, semuanya disiapkan agar pengalaman terasa mulus dan personal.",
      cta: "Lihat Paket",
      imageAlt: "Lanskap pantai Karimun Jawa",
    },
    en: {
      tag: "About Us",
      title:
        "We design island journeys that feel easy, slow, and unforgettable",
      description:
        "Karimun Jawa is best enjoyed with the right rhythm. We craft thoughtful itineraries that balance island hopping, snorkeling, sunset beaches, and laid-back village moments, so every day feels full without feeling rushed. From arrival logistics to boat routes, our planning keeps the experience smooth and personal.",
      cta: "See Packages",
      imageAlt: "Karimun Jawa beach landscape",
    },
  };

  return (
    <section id="about" className="section-padding bg-white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="section-container grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-16 items-center"
      >
        {/* Left: Text */}
        <div className="order-2 sm:order-1">
          <SectionTag>{content[lang].tag}</SectionTag>
          <motion.h2
            variants={fadeInUp}
            className="font-cal text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.1] tracking-tight text-dark mt-4 sm:mt-5"
          >
            {content[lang].title}
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-gray-text text-sm sm:text-base leading-relaxed mt-4 sm:mt-5"
          >
            {content[lang].description}
          </motion.p>
          <motion.div variants={fadeInUp} className="mt-6 sm:mt-8">
            <Button href="#tours" variant="teal">
              {content[lang].cta}
            </Button>
          </motion.div>
        </div>

        {/* Right: Image */}
        <motion.div variants={scaleIn} className="order-1 sm:order-2">
          <div className="relative rounded-card overflow-hidden aspect-[4/5]">
            <img
              src="/photo/main.png"
              alt={content[lang].imageAlt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
