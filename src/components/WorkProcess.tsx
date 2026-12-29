"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/portfolio";

export default function WorkProcess() {
  return (
    <section id="process" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Work Process</p>
          <h2 className="section-heading">
            A clear path, <span className="gold-text">start to finish</span>
          </h2>
        </motion.div>

        <div className="hidden lg:flex items-start justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-text/10" />
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.06 * idx }}
              className="relative flex flex-col items-center text-center w-[13%]"
            >
              <span className="w-10 h-10 rounded-full bg-card border border-gold/40 flex items-center justify-center font-heading text-sm font-semibold text-gold z-10">
                {idx + 1}
              </span>
              <p className="mt-4 font-heading font-semibold text-text text-sm">{step.title}</p>
              <p className="mt-1.5 text-text-muted text-xs leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="lg:hidden relative pl-12">
          <div className="absolute left-[1.125rem] top-2 bottom-2 w-px bg-text/15" />
          <div className="space-y-7">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.05 * idx }}
                className="relative"
              >
                <span className="absolute -left-12 top-0 w-9 h-9 rounded-full bg-card border border-gold/40 flex items-center justify-center font-heading text-sm font-semibold text-gold">
                  {idx + 1}
                </span>
                <p className="font-heading font-semibold text-text">{step.title}</p>
                <p className="mt-1 text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
