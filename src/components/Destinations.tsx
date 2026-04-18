"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeInUp, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import Button from "@/components/ui/Button";
import { DestinationEntry, destinations } from "@/data/destinations";
import { useLanguage } from "@/lib/i18n";

export default function Destinations() {
  const { lang } = useLanguage();
  const [activeDestination, setActiveDestination] = useState<DestinationEntry | null>(null);

  useEffect(() => {
    if (!activeDestination) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDestination(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDestination]);

  const copy = {
    id: {
      tag: "Destinasi",
      title: "Destinasi yang Paling Disukai",
      description: "Setiap card bisa dibuka untuk melihat artikel mini, vibe spot, dan alasan kenapa ia layak masuk itinerary.",
      cta: "Lihat Semua",
      openLabel: "Buka cerita destinasi",
      highlightLabel: "Kenapa banyak tamu suka spot ini",
      idealForLabel: "Paling cocok untuk",
      bestMomentLabel: "Waktu terbaik",
      routeLabel: "Catatan itinerary",
      photoLabel: "Foto destinasi",
      closeLabel: "Tutup",
      tapHint: "Klik untuk lihat detail",
    },
    en: {
      tag: "Destinations",
      title: "Most Loved Destinations",
      description: "Open each card to explore a mini editorial, destination mood, and why it deserves a place in the route.",
      cta: "View All",
      openLabel: "Open destination story",
      highlightLabel: "Why guests keep choosing this stop",
      idealForLabel: "Best for",
      bestMomentLabel: "Best moment",
      routeLabel: "Itinerary note",
      photoLabel: "Destination photo",
      closeLabel: "Close",
      tapHint: "Tap to explore",
    },
  };

  return (
    <>
      <section
        id="destinations"
        className="section-padding bg-dark overflow-hidden"
      >
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <SectionTag variant="dark">{copy[lang].tag}</SectionTag>
              <motion.h2
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="font-cal text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.1] tracking-tight text-white mt-4"
              >
                {copy[lang].title}
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="text-white/60 text-sm sm:text-base mt-2"
              >
                {copy[lang].description}
              </motion.p>
            </div>
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <Button href="#tours" variant="teal">
                {copy[lang].cta}
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="overflow-x-auto scrollbar-hide px-5 sm:px-10">
          <div className="flex gap-5 sm:gap-6 min-w-max snap-x snap-mandatory pb-2">
            {destinations[lang].map((dest, index) => (
              <motion.button
                key={dest.name}
                type="button"
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                variants={fadeInUp}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                onClick={() => setActiveDestination(dest)}
                aria-label={`${copy[lang].openLabel}: ${dest.name}`}
                className="group relative flex-shrink-0 w-[260px] sm:w-[300px] lg:w-[340px] rounded-card overflow-hidden aspect-[2/3] cursor-pointer snap-start text-left focus:outline-none focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-dark"
              >
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 top-0 p-4 sm:p-5 flex justify-between items-start">
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[11px] font-medium tracking-[0.18em] uppercase text-white/85 backdrop-blur-sm">
                    {dest.label}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <h3 className="font-cal text-2xl sm:text-3xl text-white">
                    {dest.name}
                  </h3>
                  <p className="text-white/75 text-sm mt-2 leading-relaxed">
                    {dest.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
                    <span>{copy[lang].tapHint}</span>
                    <span aria-hidden="true">+</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeDestination ? (
          <motion.div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDestination(null)}
          >
            <div className="flex h-full items-end sm:items-center justify-center sm:p-6">
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
                className="relative flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[28px] bg-[#f7f3ea] text-dark sm:h-auto sm:max-h-[88vh] sm:rounded-[32px] sm:grid sm:grid-cols-[1.05fr_0.95fr] shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-label={activeDestination.name}
              >
                <button
                  type="button"
                  onClick={() => setActiveDestination(null)}
                  className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/50 focus:outline-none focus:ring-2 focus:ring-white/80"
                  aria-label={copy[lang].closeLabel}
                >
                  X
                </button>

                <div className="relative h-[34vh] min-h-[280px] sm:h-full">
                  <img
                    src={activeDestination.image}
                    alt={activeDestination.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent sm:bg-gradient-to-r sm:from-black/10 sm:via-transparent sm:to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                    <div className="inline-flex items-center rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
                      {activeDestination.label}
                    </div>
                    <p className="mt-3 max-w-md text-sm text-white/85">
                      {copy[lang].photoLabel}
                    </p>
                  </div>
                </div>

                <div className="overflow-y-auto px-5 pb-8 pt-5 sm:px-8 sm:py-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-800/80">
                    {activeDestination.name}
                  </p>
                  <h3 className="mt-3 font-cal text-[30px] leading-[1.02] tracking-tight text-dark sm:text-[40px]">
                    {activeDestination.articleTitle}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-dark/82">
                    {activeDestination.intro}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-dark/72 sm:text-[15px]">
                    {activeDestination.story}
                  </p>

                  <div className="mt-6 rounded-[28px] bg-white/80 p-5 shadow-[0_20px_60px_rgba(25,25,25,0.08)]">
                    <h4 className="font-cal text-xl text-dark">
                      {copy[lang].highlightLabel}
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {activeDestination.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-6 text-dark/80"
                        >
                          <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-teal-800" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 grid gap-5 lg:grid-cols-2">
                    <div className="rounded-[28px] border border-dark/10 bg-white/55 p-5">
                      <h4 className="font-cal text-xl text-dark">
                        {copy[lang].idealForLabel}
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {activeDestination.idealFor.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-6 text-dark/78"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[28px] border border-dark/10 bg-[#123a43] p-5 text-white">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                          {copy[lang].bestMomentLabel}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-white/86">
                          {activeDestination.bestMoment}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-white/10 pt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                          {copy[lang].routeLabel}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-white/86">
                          {activeDestination.routeNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
