"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, TrendingUp, BarChart3, SearchCheck, ShoppingBag } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import { heroStats, siteInfo } from "@/data/portfolio";

const badgePills = [
  { icon: SearchCheck, label: "Technical SEO" },
  { icon: TrendingUp, label: "Meta Ads & PPC" },
  { icon: ShoppingBag, label: "E-commerce" },
  { icon: BarChart3, label: "Analytics & Excel" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 w-[32rem] h-[32rem] bg-gold-radial rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-gold-radial rounded-full blur-3xl opacity-20" />
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      <div className="section-container relative grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-4 py-1.5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-75 animate-glow-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            <span className="text-xs font-medium text-gold tracking-wide">
              Available for New Projects &amp; Growth Roles
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="eyebrow mb-5"
          >
            Digital Marketer • SEO &amp; Performance Specialist
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] font-semibold"
          >
            Marketing That <span className="gold-text">Grows Your Brand</span>, Traffic &amp;
            Qualified Leads
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-6 text-text-muted text-base md:text-lg leading-relaxed max-w-xl"
          >
            Results-driven Digital Marketing Executive with 4+ years of experience in Technical
            SEO, Meta Ads, social media marketing, e-commerce marketplaces, and data-backed
            reporting that improves visibility and drives ROI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient text-background px-7 py-3.5 font-medium shadow-gold-glow hover:shadow-gold-glow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Get in Touch <ArrowRight size={18} />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-medium text-text hover:border-gold/50 hover:text-gold transition-all duration-300"
            >
              View Experience
            </a>
            <a
              href={siteInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-full px-2 py-3.5 font-medium text-text-muted hover:text-gold transition-colors duration-300"
            >
              <Phone size={16} /> {siteInfo.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-7"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                {stat.value !== null ? (
                  <p className="font-heading text-2xl md:text-3xl font-semibold gold-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                ) : (
                  <p className="font-heading text-lg md:text-xl font-semibold text-gold">✓</p>
                )}
                <p className="text-xs md:text-sm text-text-muted mt-1 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-[300px] h-[420px] sm:w-[340px] sm:h-[480px] lg:w-[390px] lg:h-[560px] lg:-mt-8">
            <div className="relative w-full h-full rounded-[28px] p-8 border border-[rgba(212,175,55,0.4)] bg-card shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-0 bg-gold-radial opacity-70 pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-gold-radial opacity-60 blur-2xl pointer-events-none" />

              <div className="relative flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.25em] text-gold font-medium">
                  Executive Profile
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] text-gold">
                  <MapPin size={11} /> {siteInfo.shortLocation}
                </span>
              </div>

              <div className="relative flex flex-col items-center text-center my-auto">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[2px] bg-gold-gradient shadow-gold-glow mb-6">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                    <span className="font-heading text-4xl sm:text-5xl font-bold gold-text tracking-wider">
                      PG
                    </span>
                  </div>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-text">
                  {siteInfo.name}
                </h2>
                <p className="text-gold text-xs uppercase tracking-[0.25em] mt-2 font-medium">
                  {siteInfo.role}
                </p>
                <p className="text-text-muted text-xs sm:text-sm mt-3 max-w-[260px] leading-relaxed">
                  Telestone International Pvt. Ltd. • MBA Candidate (2026)
                </p>
              </div>

              <div className="relative grid grid-cols-2 gap-2.5 pt-5 border-t border-border">
                {badgePills.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.label}
                      className="flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2"
                    >
                      <Icon size={14} className="text-gold shrink-0" />
                      <span className="text-[11px] font-medium text-text truncate">
                        {pill.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
