"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolio";

interface WorkPreviewProps {
  name: string;
  subtitle: string;
  initials: string;
}

function WorkPreview({ name, subtitle, initials }: WorkPreviewProps) {
  return (
    <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden">
      <div className="absolute top-0 inset-x-0 flex items-center gap-2 bg-[#0F0F0F] px-4 py-2.5 z-10">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[11px] text-text-muted truncate font-body">
          {subtitle}
        </span>
      </div>

      <div className="preview-surface relative h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#0d0d0d] pt-8 transition-transform duration-500 group-hover:scale-110">
        <div className="absolute inset-0 bg-gold-radial opacity-40" />
        <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-2xl border border-gold/30 bg-background/80 shadow-gold-glow flex items-center justify-center">
          <span className="font-heading text-4xl font-bold gold-text select-none">
            {initials}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 bg-background/0 group-hover:bg-background/70 transition-colors duration-300 flex items-end justify-start p-5 pointer-events-none">
        <span className="font-heading text-xl gold-text font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {name}
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Key Engagements</p>
          <h2 className="section-heading">
            Campaigns &amp; growth, <span className="gold-text">executed end-to-end</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
              className="card-base overflow-hidden group flex flex-col h-full"
            >
              <div className="h-[3px] w-full bg-gold-gradient" />
              <div className="overflow-hidden">
                <WorkPreview
                  name={project.name}
                  subtitle={project.subtitle}
                  initials={project.initials}
                />
              </div>

              <div className="p-5 sm:p-7 flex flex-col flex-1">
                <h3 className="font-heading text-lg sm:text-xl font-semibold mb-3">{project.name}</h3>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="text-[11px] tracking-wide uppercase text-gold/90 bg-gold/[0.08] border border-gold/20 rounded-full px-3 py-1"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 flex-1">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-gold/80 font-medium mb-1">
                      Challenge
                    </p>
                    <p className="text-text-muted text-sm leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-gold/80 font-medium mb-1">
                      What I Did
                    </p>
                    <p className="text-text-muted text-sm leading-relaxed">{project.solution}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-gold/80 font-medium mb-1">
                      Outcome
                    </p>
                    <p className="text-text text-sm leading-relaxed">{project.outcome}</p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-gold/40 px-5 py-2.5 text-sm font-medium text-gold hover:bg-gold hover:text-background transition-all duration-300"
                >
                  Discuss Similar Work <ArrowRight size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
