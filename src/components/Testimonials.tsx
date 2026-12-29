"use client";

import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { coreStrengths } from "@/data/portfolio";

export default function Testimonials() {
  return (
    <section id="strengths" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Core Strengths</p>
          <h2 className="section-heading">
            How I drive <span className="gold-text">consistent ROI</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {coreStrengths.map((item, idx) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
              className="card-base p-5 sm:p-7 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <Sparkles size={22} className="text-gold/60" aria-hidden="true" />
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} size={13} className="text-gold fill-gold" />
                  ))}
                </div>
              </div>

              <blockquote className="text-text text-sm md:text-base leading-relaxed flex-1">
                {item.detail}
              </blockquote>

              <figcaption className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shrink-0">
                  <span className="font-heading text-xs font-bold text-background">
                    {item.initials}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-text text-sm">{item.title}</p>
                  <p className="text-text-muted text-xs mt-0.5">{item.category}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
