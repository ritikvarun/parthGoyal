import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { navLinks, projects, siteInfo, technicalSkills } from "@/data/portfolio";

const footerServices = [
  "Technical & On-Page SEO",
  "Meta Ads & PPC Campaigns",
  "E-commerce Marketplace Growth",
  "Social Media Optimization (SMO)",
  "Analytics & Excel Reporting",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border pt-12 pb-20 sm:pb-8">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10">
          <div className="lg:col-span-1 sm:col-span-2">
            <p className="font-heading text-xl font-semibold mb-2">
              {siteInfo.firstName} <span className="gold-text">{siteInfo.lastName}</span>
            </p>
            <p className="text-text-muted text-sm">{siteInfo.tagline}</p>
            <p className="text-text-muted text-sm mt-4 leading-relaxed max-w-xs">
              Results-driven Digital Marketing Executive helping brands scale visibility,
              marketplace sales, and qualified leads.
            </p>
            <p className="flex items-center gap-2 text-text-muted text-xs mt-4">
              <MapPin size={13} className="text-gold shrink-0" />
              {siteInfo.location}
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={`mailto:${siteInfo.email}`}
                aria-label="Email Parth Goyal"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Mail size={15} />
              </a>
              <a
                href={siteInfo.phoneHref}
                aria-label="Call Parth Goyal"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Phone size={15} />
              </a>
              <a
                href={siteInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          <nav aria-label="Quick links">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Quick Links</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Services</p>
            <ul className="space-y-2">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-text-muted text-sm hover:text-gold transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Key engagements">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Experience</p>
            <ul className="space-y-2">
              {projects.map((project) => (
                <li key={project.name}>
                  <a
                    href="#projects"
                    className="text-text-muted text-sm hover:text-gold transition-colors duration-200"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Skills</p>
            <ul className="space-y-2">
              {technicalSkills.slice(0, 6).map((skill) => (
                <li key={skill} className="text-text-muted text-sm">
                  {skill}
                </li>
              ))}
            </ul>
            <p className="text-text-muted text-xs mt-4">{siteInfo.shortLocation}</p>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-text-muted text-xs">
            © 2026 {siteInfo.name} Portfolio. All rights reserved.
          </p>
          <p className="text-text-muted text-xs">
            Digital Marketer • {siteInfo.shortLocation} • {siteInfo.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
