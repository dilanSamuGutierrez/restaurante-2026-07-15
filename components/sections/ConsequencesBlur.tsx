"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

function useCountdown(target: Date) {
  const [remaining, setRemaining] = useState(() => target.getTime() - Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(target.getTime() - Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const clamped = Math.max(0, remaining);
  const days = Math.floor(clamped / (1000 * 60 * 60 * 24));
  const hours = Math.floor((clamped / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((clamped / (1000 * 60)) % 60);
  const seconds = Math.floor((clamped / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function ConsequencesBlur() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const blur = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 1]);

  const seasonEnd = new Date("2026-09-30T23:59:59");
  const { days, hours, minutes, seconds } = useCountdown(seasonEnd);

  return (
    <section
      ref={ref}
      className="full-bleed relative w-screen min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div style={{ filter, opacity }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&q=80"
          alt="BRIEF: foto horizontal a sangre completa — mesa de temporada vacía con una sola vela consumiéndose, salón desenfocándose hacia el fondo oscuro, luz cálida tenue y decreciente, ambiente melancólico y elegante, tonos vino y ámbar apagado"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 gradient-dark-full" />

      <div className="relative z-10 text-center px-6">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-6">
          Temporada limitada
        </p>
        <h2 className="font-display italic text-[clamp(2.2rem,6vw,4.5rem)] text-cream leading-tight max-w-3xl mx-auto">
          Las mesas de esta temporada se agotan
        </h2>
        <p className="text-cream/70 max-w-xl mx-auto mt-6 text-base md:text-lg">
          El menú de degustación cambia con la temporada. Cuando el reloj
          llegue a cero, este recorrido de sabores desaparece.
        </p>

        <div className="flex justify-center gap-4 md:gap-8 mt-12">
          {[
            { label: "Días", value: days },
            { label: "Horas", value: hours },
            { label: "Min", value: minutes },
            { label: "Seg", value: seconds },
          ].map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <span className="font-display text-4xl md:text-6xl text-gold tabular-nums">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="text-cream/50 text-[10px] md:text-xs uppercase tracking-[0.2em] mt-2">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
