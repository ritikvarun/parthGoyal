"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";

function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={isLight}
      className="relative w-9 h-9 rounded-full border border-border flex items-center justify-center text-text hover:border-gold hover:text-gold transition-all duration-300"
    >
      <Sun
        size={16}
        className={`absolute transition-all duration-300 ${
          isLight ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90"
        }`}
      />
      <Moon
        size={16}
        className={`absolute transition-all duration-300 ${
          isLight ? "opacity-0 scale-50 rotate-90" : "opacity-100 scale-100 rotate-0"
        }`}
      />
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = navLinks
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="section-container flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("#home");
          }}
          className="font-heading text-lg sm:text-xl md:text-2xl font-semibold tracking-wide transition-opacity duration-200 hover:opacity-80 whitespace-nowrap"
        >
          Parth <span className="gold-text">Goyal</span>
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="relative group">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className={`text-sm tracking-wide py-1 transition-colors duration-200 ${
                    isActive ? "text-gold" : "text-text-muted hover:text-gold"
                  }`}
                >
                  {item.label}
                </a>
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gold-gradient rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-gold/40 scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("#contact");
            }}
            className="hidden md:inline-flex items-center rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold hover:bg-gold hover:text-background hover:-translate-y-0.5 hover:shadow-gold-glow transition-all duration-300"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden text-text hover:text-gold transition-colors duration-200 p-1"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass-nav overflow-y-auto max-h-[calc(100vh-4rem)]"
          >
            <ul className="flex flex-col gap-1 px-6 py-5">
              {navLinks.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.04 * idx }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.href);
                    }}
                    className={`block py-3.5 transition-colors border-b border-border ${
                      activeHref === item.href
                        ? "text-gold"
                        : "text-text-muted hover:text-gold"
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.04 * navLinks.length }}
                className="pt-4"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("#contact");
                  }}
                  className="inline-flex items-center rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold hover:bg-gold hover:text-background transition-all duration-300"
                >
                  Let&apos;s Talk
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
