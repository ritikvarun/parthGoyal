"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { aboutHighlights } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container grid lg:grid-cols-[0.9fr_1.1fr] gap-8 sm:gap-10 lg:gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow mb-4">About Myself</p>
          <h2 className="section-heading">
            Turning <span className="gold-text">Strategy &amp; Data</span> Into Measurable Growth
          </h2>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-muted text-base md:text-lg leading-relaxed"
          >
            Results-driven Digital Marketing Executive with 4+ years of experience in SEO, social
            media marketing, lead generation, and performance marketing. Skilled in Technical SEO,
            keyword research, Meta Ads, LinkedIn outreach, and digital analytics.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-muted text-base md:text-lg leading-relaxed mt-5"
          >
            Experienced in creating weekly reports, automating workflows using Google Sheets &amp;
            Microsoft Excel, and managing multi-platform digital campaigns across websites and
            marketplaces to improve online visibility, boost conversions, and generate qualified
            leads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 grid sm:grid-cols-2 gap-x-6 gap-y-4"
          >
            {aboutHighlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-gold shrink-0" />
                <span className="text-text text-sm md:text-base">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
