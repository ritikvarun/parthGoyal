"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { siteInfo } from "@/data/portfolio";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    website: "",
    budget: "",
    requirements: "",
  });
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Digital Marketing inquiry from ${formData.businessName || formData.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.businessName && `Business: ${formData.businessName}`,
        formData.website && `Current website: ${formData.website}`,
        formData.budget && `Budget range: ${formData.budget}`,
        "",
        "Requirements:",
        formData.requirements,
      ]
        .filter((line): line is string => Boolean(line) || line === "")
        .join("\n")
    );
    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-12 sm:py-16 md:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="section-heading">
            Let&apos;s grow your <span className="gold-text">digital presence</span>.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            <a href={`mailto:${siteInfo.email}`} className="flex items-center gap-4 card-base p-4 sm:p-5">
              <span className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-gold" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-text-muted">Email</p>
                <p className="text-sm text-text break-all">{siteInfo.email}</p>
              </div>
            </a>

            <a href={siteInfo.phoneHref} className="flex items-center gap-4 card-base p-4 sm:p-5">
              <span className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-gold" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-text-muted">Phone</p>
                <p className="text-sm text-text">{siteInfo.phone}</p>
              </div>
            </a>

            <div className="inline-flex items-center gap-2 card-base px-4 py-2.5 rounded-full max-w-full">
              <MapPin size={15} className="text-gold shrink-0" />
              <span className="text-xs sm:text-sm text-text">{siteInfo.location}</span>
            </div>

            <a
              href={siteInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-full bg-gold-gradient text-background px-6 py-3.5 font-medium shadow-gold-glow hover:shadow-gold-glow-lg transition-all duration-300"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>

            <a
              href={siteInfo.phoneHref}
              className="flex items-center justify-center gap-2 w-full rounded-full border border-border px-6 py-3.5 font-medium text-text hover:border-gold/50 hover:text-gold transition-all duration-300"
            >
              <Phone size={18} /> Call {siteInfo.phone}
            </a>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Parth Goyal"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                aria-label="Send email to Parth Goyal"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Mail size={18} />
              </a>
              <a
                href={siteInfo.phoneHref}
                aria-label="Call Parth Goyal"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Phone size={18} />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card/60 backdrop-blur-xl shadow-card p-5 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="text-xs text-text-muted mb-2 block">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text placeholder:text-text-muted focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs text-text-muted mb-2 block">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text placeholder:text-text-muted focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="businessName" className="text-xs text-text-muted mb-2 block">
                  Business Name
                </label>
                <input
                  id="businessName"
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text placeholder:text-text-muted focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all"
                  placeholder="Your company or brand"
                />
              </div>
              <div>
                <label htmlFor="website" className="text-xs text-text-muted mb-2 block">
                  Current Website <span className="text-text-muted/60">(if any)</span>
                </label>
                <input
                  id="website"
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text placeholder:text-text-muted focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all"
                  placeholder="yourbusiness.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="budget" className="text-xs text-text-muted mb-2 block">
                Estimated Budget
              </label>
              <select
                id="budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all appearance-none"
              >
                <option value="" className="bg-card">
                  Select a range
                </option>
                <option value="Under ₹15,000" className="bg-card">
                  Under ₹15,000
                </option>
                <option value="₹15,000 – ₹40,000" className="bg-card">
                  ₹15,000 – ₹40,000
                </option>
                <option value="₹40,000 – ₹1,00,000" className="bg-card">
                  ₹40,000 – ₹1,00,000
                </option>
                <option value="₹1,00,000+" className="bg-card">
                  ₹1,00,000+
                </option>
                <option value="Full-time / Consulting Role" className="bg-card">
                  Full-time / Consulting Role
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="requirements" className="text-xs text-text-muted mb-2 block">
                Project Requirements
              </label>
              <textarea
                id="requirements"
                required
                rows={4}
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full bg-background/60 border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-text placeholder:text-text-muted focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none transition-all resize-none"
                placeholder="Tell me about your SEO, Meta Ads, e-commerce, or marketing goals..."
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 font-medium text-gold hover:bg-gold hover:text-background transition-all duration-300"
            >
              {status === "sent" ? "Opening your mail app…" : "Send Message"} <Send size={16} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
