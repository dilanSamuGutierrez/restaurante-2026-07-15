"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { site } from "@/lib/data";

function useCountdown(target: Date) {
  const [remaining, setRemaining] = useState(() => target.getTime() - Date.now());
  useEffect(() => {
    const id = setInterval(() => setRemaining(target.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const clamped = Math.max(0, remaining);
  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

function MagneticButton({ children, ...props }: HTMLMotionProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 12 });
  const sy = useSpring(y, { stiffness: 150, damping: 12 });

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default function CTAFinal() {
  const seasonEnd = new Date("2026-09-30T23:59:59");
  const { days, hours, minutes, seconds } = useCountdown(seasonEnd);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section
      id="cta-final"
      className="full-bleed relative w-screen min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1920&q=80"
          alt="BRIEF: foto horizontal a sangre completa — salón principal de ASCUA en penumbra con velas encendidas en cada mesa y resplandor lejano de la brasa al fondo, plano general profundo, luz cálida ambiente muy tenue, atmósfera íntima y solemne, tonos vino oscuro y ámbar"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 gradient-dark-full" />
      <div className="absolute inset-0 ember-overlay" />

      <div className="relative z-10 text-center px-6 py-24 w-full max-w-2xl mx-auto">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-6">
          Últimas mesas de la temporada
        </p>
        <h2 className="font-display italic text-[clamp(2.4rem,7vw,5.5rem)] text-cream leading-[0.95] mb-8">
          Reserva antes de que
          <br /> se apague la brasa
        </h2>

        <div className="flex justify-center gap-6 mb-10 text-cream/80">
          <span>{days}d</span>
          <span>{String(hours).padStart(2, "0")}h</span>
          <span>{String(minutes).padStart(2, "0")}m</span>
          <span>{String(seconds).padStart(2, "0")}s</span>
        </div>

        {sent ? (
          <p className="text-gold font-display italic text-2xl">
            Gracias — te contactaremos en breve para confirmar tu mesa.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          >
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="flex-1 bg-carbon/50 border border-cream/25 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold outline-none rounded-2xl"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Tu teléfono"
              className="flex-1 bg-carbon/50 border border-cream/25 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold outline-none rounded-2xl"
            />
            <MagneticButton
              type="submit"
              className="bg-gold text-carbon uppercase tracking-[0.2em] text-sm px-6 py-3 whitespace-nowrap hover:bg-cream transition-colors rounded-2xl"
            >
              Quiero mi mesa
            </MagneticButton>
          </form>
        )}

        <a
          href={`https://wa.me/${site.phoneWhatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 text-cream/60 text-sm underline underline-offset-4 hover:text-gold transition-colors"
        >
          O escríbenos directo por WhatsApp
        </a>
      </div>
    </section>
  );
}
