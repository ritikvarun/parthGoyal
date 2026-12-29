"use client";

import { motion } from "framer-motion";
import { softSkills, technicalSkills, toolsAndPlatforms } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <p className="eyebrow mb-4">Skills &amp; Platforms</p>
          <h2 className="section-heading">
            The <span className="gold-text">toolkit</span> behind every campaign
          </h2>
        </motion.div>

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-5 font-medium">
            Technical Skills
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {technicalSkills.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.03 * idx }}
                whileHover={{ y: -3 }}
                className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full border border-border bg-card text-xs sm:text-sm text-text hover:border-gold/50 hover:text-gold hover:shadow-gold-glow transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-5 font-medium">
            Tools &amp; Platforms
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {toolsAndPlatforms.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.05 * idx }}
                className="card-base p-5 sm:p-6"
              >
                <h3 className="font-heading text-base font-semibold text-text mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs text-gold/90 bg-gold/[0.08] border border-gold/20 rounded-full px-3 py-1"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-5 font-medium">
            Soft Skills
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {softSkills.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.03 * idx }}
                whileHover={{ y: -3 }}
                className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full border border-border bg-card text-xs sm:text-sm text-text-muted hover:border-gold/50 hover:text-gold hover:shadow-gold-glow transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
