"use client";

import { motion } from "framer-motion";
import { brandsAndPlatforms, type BrandTile } from "@/data/portfolio";

function PlatformTile({ name, tag }: BrandTile) {
  return (
    <div className="group inline-flex flex-col items-center justify-center h-20 md:h-24 w-48 md:w-56 shrink-0 mx-3 rounded-xl bg-card border border-border shadow-card hover:border-gold/40 hover:shadow-gold-glow hover:-translate-y-1 transition-all duration-300 px-5 text-center">
      <span className="font-heading text-sm md:text-base font-semibold text-text group-hover:text-gold transition-colors duration-300 leading-tight">
        {name}
      </span>
      <span className="text-[10px] uppercase tracking-[0.18em] text-text-muted mt-1.5">
        {tag}
      </span>
    </div>
  );
}

export default function ClientLogos() {
  const repeated = [...brandsAndPlatforms, ...brandsAndPlatforms];

  return (
    <section className="relative py-10 md:py-14 border-y border-border">
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center eyebrow mb-8"
        >
          Organizations &amp; Platforms I Work With
        </motion.p>

        <div className="hidden md:block relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex w-max animate-marquee-slow">
            {repeated.map((item, idx) => (
              <PlatformTile key={`${item.name}-${idx}`} name={item.name} tag={item.tag} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:hidden place-items-center">
          {brandsAndPlatforms.map((item) => (
            <PlatformTile key={item.name} name={item.name} tag={item.tag} />
          ))}
        </div>
      </div>
    </section>
  );
}
