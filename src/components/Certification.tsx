"use client";

import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Certification() {
  return (
    <section id="education" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <p className="eyebrow mb-4">Education</p>
          <h2 className="section-heading">
            Academic <span className="gold-text">background</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.06 * idx }}
              className="card-base p-5 sm:p-7 md:p-8 flex gap-4 sm:gap-5 items-start"
            >
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gold/10 flex items-center justify-center shrink-0">
                <GraduationCap size={22} className="text-gold sm:w-[26px] sm:h-[26px]" />
              </div>

              <div>
                {item.badge && (
                  <span className="inline-block text-[11px] uppercase tracking-[0.15em] text-gold font-medium mb-1.5">
                    {item.badge}
                  </span>
                )}
                <h3 className="font-heading text-lg md:text-xl font-semibold mb-1">
                  {item.degree}
                </h3>
                <p className="text-text-muted text-sm mb-4">{item.institution}</p>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-gold" /> {item.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-gold" /> Agra, Uttar Pradesh
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
