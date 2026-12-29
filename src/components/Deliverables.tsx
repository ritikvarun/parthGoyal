"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { deliverables } from "@/data/portfolio";

export default function Deliverables() {
  return (
    <section className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10"
        >
          <p className="eyebrow mb-4">What I Deliver</p>
          <h2 className="section-heading">
            Every project, <span className="gold-text">built to perform</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
          {deliverables.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.06 * idx }}
              className="card-base p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4"
            >
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <CheckCircle2 size={18} className="text-gold" />
              </span>
              <span className="text-text text-sm sm:text-base font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
