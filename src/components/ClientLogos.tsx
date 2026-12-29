"use client";

import { motion } from "framer-motion";
import { brandsAndPlatforms, type BrandTile } from "@/data/portfolio";

interface PlatformTileProps extends BrandTile {
  fluid?: boolean;
}

function PlatformTile({ name, tag, fluid = false }: PlatformTileProps) {
  return (
    <div
      className={`group inline-flex flex-col items-center justify-center rounded-xl bg-card border border-border shadow-card hover:border-gold/40 hover:shadow-gold-glow hover:-translate-y-1 transition-all duration-300 text-center ${
        fluid
          ? "w-full min-h-[76px] px-3 py-3"
          : "h-20 md:h-24 w-48 md:w-56 shrink-0 mx-3 px-5"
      }`}
    >
      <span className="font-heading text-xs sm:text-sm md:text-base font-semibold text-text group-hover:text-gold transition-colors duration-300 leading-tight">
        {name}
      </span>
      <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-text-muted mt-1.5">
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
          className="text-center eyebrow mb-6 sm:mb-8"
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

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 md:hidden">
          {brandsAndPlatforms.map((item) => (
            <PlatformTile key={item.name} name={item.name} tag={item.tag} fluid />
          ))}
        </div>
      </div>
    </section>
  );
}
