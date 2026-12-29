"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  SearchCheck,
  ShoppingBag,
  Target,
  type LucideIcon,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/portfolio";

const iconMap: Record<ServiceItem["icon"], LucideIcon> = {
  SearchCheck,
  Target,
  ShoppingBag,
  BarChart3,
};

export default function Services() {
  return (
    <section id="services" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Services</p>
          <h2 className="section-heading">
            End-to-end growth, <span className="gold-text">backed by analytics</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.08 * idx }}
                className="card-base p-5 sm:p-8 group"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-gold/15 group-hover:scale-105">
                    {Icon && <Icon size={22} className="text-gold" />}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold">{service.category}</h3>
                    <p className="text-text-muted text-sm leading-relaxed mt-1">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 pl-1">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 size={15} className="text-gold shrink-0" />
                      <span className="text-text text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
