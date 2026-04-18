"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionTag from "@/components/ui/SectionTag";
import { blogs } from "@/data/blogs";
import { useLanguage } from "@/lib/i18n";

export default function Blogs() {
  const { lang } = useLanguage();

  const copy = {
    id: {
      tag: "Blog",
      title: "Baca cerita yang bikin ingin segera berangkat",
      cta: "Baca Selengkapnya",
    },
    en: {
      tag: "Blogs",
      title: "Explore stories that inspire travel",
      cta: "Read More",
    },
  };

  return (
    <section id="blogs" className="section-padding bg-light-bg">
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
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogs[lang].map((blog) => (
            <motion.article
              key={blog.title}
              variants={fadeInUp}
              className="group cursor-pointer"
            >
              <div className="relative rounded-card overflow-hidden aspect-[16/10] mb-4">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <span className="text-gray-mid text-xs sm:text-sm">
                {blog.date}
              </span>
              <h3 className="font-cal text-lg sm:text-xl text-dark mt-1.5 group-hover:text-teal transition-colors duration-200">
                {blog.title}
              </h3>
              <p className="text-gray-text text-sm mt-1.5 leading-relaxed">
                {blog.excerpt}
              </p>
              <div className="flex items-center gap-1 mt-3 text-teal text-sm font-medium group-hover:gap-2 transition-all duration-200">
                {copy[lang].cta}
                <ArrowUpRight size={14} />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
