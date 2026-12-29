"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Experience</p>
          <h2 className="section-heading">
            A track record of <span className="gold-text">ownership</span>
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 md:pl-10">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-gold via-gold/30 to-transparent" />
          <div className="space-y-10 sm:space-y-14">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="relative"
              >
                <span className="absolute -left-[1.875rem] sm:-left-[2.375rem] md:-left-[2.875rem] top-1.5 w-3 h-3 rounded-full bg-gold shadow-gold-glow" />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
                  <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-semibold">{exp.role}</h3>
                  <span className="text-gold text-sm font-medium">{exp.period}</span>
                </div>
                {exp.company && (
                  <p className="text-text-muted text-sm mb-4">{exp.company}</p>
                )}
                <ul className="space-y-2 mt-3">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="text-text-muted text-sm md:text-base leading-relaxed flex gap-3"
                    >
                      <span className="text-gold mt-1.5 shrink-0">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
