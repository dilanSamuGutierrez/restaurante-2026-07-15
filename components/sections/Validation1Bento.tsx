"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { bentoItems } from "@/lib/data";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>{display.toLocaleString("es-MX")}</span>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function Validation1Bento() {
  return (
    <section className="relative py-28 px-6 md:px-10 bg-carbon">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
            Reconocimiento
          </p>
          <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
            Ocho años sosteniendo la brasa
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5"
        >
          {/* Cita del crítico - grande */}
          <motion.div variants={cardVariants} transition={{ duration: 0.7 }} className="md:col-span-2 md:row-span-2">
            <TiltCard className="relative h-full min-h-[320px] rounded-2xl overflow-hidden border border-gold/20">
              <Image
                src={bentoItems[0].image as string}
                alt="BRIEF: retrato editorial vertical — crítica gastronómica sentada a la mesa de madera oscura, luz de vela lateral cálida, expresión contemplativa, fondo desenfocado del salón en tonos vino, tono íntimo y elegante"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 gradient-dark-bottom" />
              <div className="absolute bottom-0 p-6 md:p-8">
                <p className="font-display italic text-xl md:text-2xl text-cream leading-snug mb-4">
                  &ldquo;{bentoItems[0].quote}&rdquo;
                </p>
                <p className="text-gold text-sm">{bentoItems[0].author}</p>
                <p className="text-cream/50 text-xs">{bentoItems[0].role}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* Rating */}
          <motion.div variants={cardVariants} transition={{ duration: 0.7 }} className="md:col-span-1">
            <TiltCard className="h-full rounded-2xl border border-gold/20 bg-wine/30 p-6 flex flex-col justify-center items-center text-center">
              <div className="flex gap-1 mb-3 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="w-4 h-4 fill-gold">
                    <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 14.9 4.4 18l1.4-6.2L1 7.5l6.4-.6z" />
                  </svg>
                ))}
              </div>
              <p className="font-display text-4xl text-cream">{bentoItems[1].score}</p>
              <p className="text-cream/60 text-xs mt-2">{bentoItems[1].label}</p>
            </TiltCard>
          </motion.div>

          {/* Premio */}
          <motion.div variants={cardVariants} transition={{ duration: 0.7 }} className="md:col-span-1">
            <TiltCard className="relative h-full min-h-[150px] rounded-2xl overflow-hidden border border-gold/20">
              <Image
                src={bentoItems[4].image as string}
                alt="BRIEF: fotografía cuadrada — copa de vino tinto y cubiertos de plata sobre mantel oscuro, luz cenital tenue, macro detalle, tonos vino y dorado, ambiente de reconocimiento y prestigio"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-0 gradient-dark-bottom" />
              <div className="absolute bottom-0 p-5">
                <p className="text-gold font-display italic text-lg">{bentoItems[4].title}</p>
                <p className="text-cream/60 text-xs">{bentoItems[4].label}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* Cifra 1 */}
          <motion.div variants={cardVariants} transition={{ duration: 0.7 }} className="md:col-span-1">
            <TiltCard className="h-full rounded-2xl border border-gold/20 p-6 flex flex-col justify-center items-center text-center bg-bordeaux/60">
              <p className="font-display text-5xl text-gold">
                <AnimatedNumber value={bentoItems[2].value as number} />
                {bentoItems[2].suffix}
              </p>
              <p className="text-cream/60 text-xs mt-3">{bentoItems[2].label}</p>
            </TiltCard>
          </motion.div>

          {/* Cifra 2 */}
          <motion.div variants={cardVariants} transition={{ duration: 0.7 }} className="md:col-span-1">
            <TiltCard className="h-full rounded-2xl border border-gold/20 p-6 flex flex-col justify-center items-center text-center bg-bordeaux/60">
              <p className="font-display text-5xl text-gold">
                <AnimatedNumber value={bentoItems[3].value as number} />
                {bentoItems[3].suffix}
              </p>
              <p className="text-cream/60 text-xs mt-3">{bentoItems[3].label}</p>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
