"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/data/portfolio";

export default function Stats() {
  return (
    <section className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
              className="card-base p-5 sm:p-7 md:p-8 text-center"
            >
              {stat.value !== null ? (
                <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold gold-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
              ) : (
                <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold gold-text">
                  {stat.display ?? "—"}
                </p>
              )}
              <p className="text-text-muted text-xs sm:text-sm md:text-base mt-2 sm:mt-3 leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
