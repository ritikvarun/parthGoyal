"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { solutions } from "@/data/portfolio";

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Solutions</p>
          <h2 className="section-heading">
            How I can <span className="gold-text">help your business</span>
          </h2>
          <p className="text-text-muted text-base mt-4 leading-relaxed max-w-xl">
            Every business is at a different stage — pick the path that matches where you are, or
            ask for something tailored in between.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {solutions.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
              className={`relative flex flex-col p-6 sm:p-8 rounded-3xl border transition-all duration-300 h-full ${
                tier.highlighted
                  ? "bg-card border-gold/50 shadow-gold-glow mt-3 lg:mt-0 lg:-translate-y-3"
                  : "card-base border-border"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient text-background text-[11px] font-semibold uppercase tracking-wide px-4 py-1">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading text-xl font-semibold mb-2">{tier.name}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-6">{tier.tagline}</p>

              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check size={16} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-text text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  tier.highlighted
                    ? "bg-gold-gradient text-background hover:shadow-gold-glow-lg hover:-translate-y-0.5"
                    : "border border-gold/40 text-gold hover:bg-gold hover:text-background"
                }`}
              >
                Get a Quote
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
