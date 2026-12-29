"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Layers,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import { whyChooseMe, type WhyChooseMeItem } from "@/data/portfolio";

const iconMap: Record<WhyChooseMeItem["icon"], LucideIcon> = {
  Layers,
  Target,
  SearchCheck,
  Globe,
  MessageCircle,
  ShieldCheck,
};

export default function WhyChooseMe() {
  return (
    <section id="why-choose-me" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Why Choose Me</p>
          <h2 className="section-heading">
            Built for business owners <span className="gold-text">who need results</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {whyChooseMe.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.06 * idx }}
                className="card-base p-5 sm:p-7 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-gold/15 group-hover:scale-105">
                  {Icon && <Icon size={20} className="text-gold" />}
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
