"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${site.phoneWhatsapp}?text=${encodeURIComponent(
    "Hola ASCUA, quisiera hacer una reservación."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-[65] flex items-center justify-center"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-slow" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg">
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.702 4.607 1.912 6.47L4 29l7.73-1.87A11.94 11.94 0 0016 27c6.627 0 12-5.373 12-12S22.628 3 16.001 3zm0 21.6c-2 0-3.86-.57-5.43-1.55l-.39-.23-3.86.93.93-3.76-.25-.4A9.56 9.56 0 016.4 15c0-5.3 4.3-9.6 9.6-9.6S25.6 9.7 25.6 15 21.3 24.6 16 24.6zm5.28-7.19c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.14-.19.29-.74.94-.9 1.13-.17.19-.33.22-.62.07-.29-.14-1.2-.44-2.28-1.4-.84-.75-1.41-1.68-1.57-1.96-.17-.29-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.39s1.02 2.77 1.17 2.96c.14.19 2 3.06 4.86 4.29.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.33z" />
        </svg>
      </span>
    </motion.a>
  );
}
