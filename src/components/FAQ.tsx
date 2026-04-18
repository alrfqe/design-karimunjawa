"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import { faqs } from "@/data/faqs";
import { useLanguage } from "@/lib/i18n";

export default function FAQ() {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  const localizedFaqs = faqs[lang];
  const leftFaqs = localizedFaqs.slice(0, Math.ceil(localizedFaqs.length / 2));
  const rightFaqs = localizedFaqs.slice(Math.ceil(localizedFaqs.length / 2));

  const copy = {
    id: {
      tag: "FAQ",
      title: "Pertanyaan yang Paling Sering Ditanyakan",
    },
    en: {
      tag: "FAQs",
      title: "Frequently Asked Questions",
    },
  };

  return (
    <section id="faqs" className="section-padding bg-white">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
          <div>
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
        </div>

        {/* Accordion Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0"
        >
          {/* Left Column */}
          <div>
            {leftFaqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>
          {/* Right Column */}
          <div>
            {rightFaqs.map((faq, i) => {
              const idx = i + leftFaqs.length;
              return (
                <FAQItem
                  key={idx}
                  faq={faq}
                  isOpen={openIndex === idx}
                  onToggle={() => toggle(idx)}
                />
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="border-b border-gray-border/30 py-5"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 text-left"
      >
        <span className="font-semibold text-dark text-sm sm:text-base">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-light-bg flex items-center justify-center mt-0.5"
        >
          <Plus size={14} className="text-dark" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.12, 0.23, 0.5, 1] }}
            className="overflow-hidden"
          >
            <p className="text-gray-text text-sm leading-relaxed pt-3">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
