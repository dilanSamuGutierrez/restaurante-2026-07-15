"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[65] transition-colors duration-500 ${
        scrolled
          ? "bg-carbon/90 backdrop-blur-sm border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between h-20">
        <a
          href="#top"
          className="font-display italic text-2xl md:text-3xl tracking-wide text-cream"
        >
          ASCUA
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm uppercase tracking-[0.15em] text-cream/80 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reservas"
          className="hidden md:inline-block border border-gold text-gold text-sm uppercase tracking-[0.15em] px-5 py-2 hover:bg-gold hover:text-carbon transition-colors"
        >
          Reservar
        </a>

        <button
          aria-label="Abrir menú"
          className="md:hidden text-cream flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-6 bg-cream transition-transform ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-cream transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-px w-6 bg-cream transition-transform ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-carbon/98 border-t border-gold/20 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base uppercase tracking-[0.15em] text-cream/80 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservas"
            onClick={() => setOpen(false)}
            className="border border-gold text-gold text-sm uppercase tracking-[0.15em] px-5 py-3 text-center hover:bg-gold hover:text-carbon transition-colors"
          >
            Reservar — {site.phoneDisplay}
          </a>
        </div>
      )}
    </motion.header>
  );
}
