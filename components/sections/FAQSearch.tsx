"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqItems } from "@/lib/data";

export default function FAQSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqItems;
    return faqItems.filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="faq" className="py-28 px-6 md:px-10 bg-carbon">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
            Preguntas frecuentes
          </p>
          <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
            Todo antes de tu visita
          </h2>
        </div>

        <div className="relative mb-10">
          <svg
            viewBox="0 0 24 24"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca: vestimenta, alérgenos, parking, niños, grupos, cancelación…"
            className="w-full bg-transparent border border-gold/30 rounded-2xl pl-12 pr-4 py-4 text-cream placeholder:text-cream/30 focus:border-gold outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {results.map((item) => (
              <motion.div
                key={item.q}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="border border-cream/10 rounded-2xl p-5 md:p-6 hover:border-gold/40 transition-colors"
              >
                <p className="font-display italic text-lg md:text-xl text-gold mb-2">
                  {item.q}
                </p>
                <p className="text-cream/70 text-sm md:text-base leading-relaxed">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          {results.length === 0 && (
            <p className="text-center text-cream/40 py-10">
              No encontramos resultados para &ldquo;{query}&rdquo;. Intenta con
              otra palabra o escríbenos por WhatsApp.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
