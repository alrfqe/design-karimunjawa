"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import Button from "@/components/ui/Button";
import { tours } from "@/data/tours";
import { useLanguage } from "@/lib/i18n";

export default function Tours() {
  const { lang } = useLanguage();

  const copy = {
    id: {
      tag: "Paket",
      title: "Paket Perjalanan yang Disusun Rapi",
      description:
        "Rute yang dikurasi dengan ritme yang enak, bukan itinerary yang tergesa-gesa.",
      from: "Mulai",
      perPerson: "/ Orang",
      cta: "Lihat Paket",
    },
    en: {
      tag: "Tours",
      title: "Handcrafted Tour Packages",
      description: "Curated journeys designed to be felt, not rushed.",
      from: "From",
      perPerson: "/ Per Person",
      cta: "View Packages",
    },
  };

  return (
    <section id="tours" className="section-padding bg-white">
      <div className="section-container">
        {/* Header */}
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
            className="text-gray-text text-sm sm:text-base mt-3 max-w-[500px] mx-auto"
          >
            {copy[lang].description}
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8"
        >
          {tours[lang].map((tour) => (
            <motion.div
              key={tour.name}
              variants={fadeInUp}
              className="group rounded-card overflow-hidden bg-light-bg border border-gray-border/20 hover:shadow-xl transition-shadow duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-dark text-xs font-medium rounded-full px-3 py-1">
                  {tour.duration}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3 className="font-cal text-xl sm:text-2xl text-dark">
                  {tour.name}
                </h3>
                <p className="text-gray-text text-sm mt-2 leading-relaxed">
                  {tour.description}
                </p>
                <div className="flex items-center justify-between mt-5">
                  <div className="text-dark">
                    <span className="text-xs text-gray-text">
                      {copy[lang].from}
                    </span>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-sm text-gray-mid">$</span>
                      <span className="font-cal text-2xl">{tour.price}</span>
                      <span className="text-xs text-gray-text ml-1">
                        {copy[lang].perPerson}
                      </span>
                    </div>
                  </div>
                  <Button href="#conversion" variant="teal" className="text-sm">
                    {copy[lang].cta}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
