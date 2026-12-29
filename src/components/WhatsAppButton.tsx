"use client";

import { motion } from "framer-motion";
import { siteInfo } from "@/data/portfolio";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M16.004 2.667c-7.363 0-13.334 5.97-13.334 13.333 0 2.352.615 4.646 1.782 6.666L2.667 29.333l6.84-1.795a13.27 13.27 0 0 0 6.497 1.696h.006c7.363 0 13.333-5.97 13.333-13.334 0-3.562-1.388-6.912-3.907-9.43a13.24 13.24 0 0 0-9.432-3.803Zm0 24.4h-.005a11.1 11.1 0 0 1-5.66-1.55l-.406-.242-4.06 1.065 1.084-3.96-.264-.407a11.05 11.05 0 0 1-1.694-5.906c0-6.117 4.978-11.094 11.096-11.094a11.02 11.02 0 0 1 7.85 3.256 11.02 11.02 0 0 1 3.246 7.845c-.002 6.118-4.98 11.093-11.187 11.093Zm6.086-8.31c-.334-.167-1.976-.975-2.282-1.086-.306-.112-.529-.167-.751.167-.223.334-.863 1.086-1.058 1.309-.195.223-.39.25-.724.084-.334-.168-1.41-.52-2.686-1.658-.993-.886-1.664-1.98-1.86-2.314-.194-.334-.02-.514.147-.68.15-.15.334-.39.5-.585.168-.195.223-.334.335-.557.111-.223.055-.418-.028-.585-.084-.167-.751-1.81-1.03-2.48-.27-.65-.546-.562-.751-.573l-.64-.011c-.223 0-.585.083-.891.417s-1.169 1.142-1.169 2.786c0 1.644 1.197 3.232 1.364 3.455.167.223 2.356 3.598 5.71 5.046.797.344 1.42.55 1.906.703.801.254 1.53.218 2.106.132.643-.096 1.976-.808 2.254-1.588.278-.78.278-1.448.195-1.588-.084-.14-.306-.223-.64-.39Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <motion.a
      href={siteInfo.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Parth Goyal on WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-black/40"
    >
      <motion.span
        animate={{ scale: [1, 1.6, 1.6], opacity: [0.6, 0, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3.5, ease: "easeOut" }}
        className="absolute inset-0 rounded-full bg-[#25D366]"
      />
      <span className="relative">
        <WhatsAppIcon />
      </span>
    </motion.a>
  );
}
