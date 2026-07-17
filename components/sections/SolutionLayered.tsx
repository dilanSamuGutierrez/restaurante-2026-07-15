"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { layeredDishes } from "@/lib/data";

const altBriefs: Record<string, string> = {
  brasa:
    "BRIEF: foto cuadrada macro — brasas de encino incandescentes en primer plano nítido, fondo negro absoluto, luz propia del ascua como única fuente, tonos naranja intenso y negro, alto contraste dramático",
  ingredientes:
    "BRIEF: foto cuadrada — ingrediente de temporada (raíces y hierbas) dispuesto sobre superficie oscura, luz lateral cálida tipo vela, sombras largas, tonos tierra y ámbar",
  plato:
    "BRIEF: foto cuadrada cenital — plato terminado de carne a la brasa con guarnición, luz cálida dramática desde un lado, fondo oscuro desenfocado, tonos vino y dorado, alto contraste",
  copa:
    "BRIEF: foto cuadrada — copa de vino tinto siendo servida junto al plato, luz de vela como fuente principal, movimiento sutil del líquido, tonos burdeos profundo y negro",
};

export default function SolutionLayered() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const listener = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isDesktop || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="full-bleed relative w-screen min-h-[120vh] md:min-h-screen bg-carbon overflow-hidden py-24 md:py-0 flex items-center"
    >
      <div className="absolute inset-0 gradient-dark-full opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
            La solución
          </p>
          <h2 className="font-display italic text-[clamp(2.2rem,5vw,4rem)] text-cream leading-tight mb-6">
            El plato se arma frente a ti
          </h2>
          <p className="text-cream/70 text-base md:text-lg leading-relaxed max-w-md">
            Brasa viva, ingrediente de temporada, técnica precisa y un
            maridaje curado por nuestro sommelier. Cuatro capas que se
            revelan en tu mesa, no en la cocina cerrada.
          </p>
        </div>

        <div className="relative h-[380px] md:h-[520px] w-full">
          {layeredDishes.map((dish, i) => (
            <LayeredImage
              key={dish.id}
              dish={dish}
              index={i}
              sx={sx}
              sy={sy}
              isDesktop={isDesktop}
              alt={altBriefs[dish.id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const layerPositions = [
  "left-[5%] top-[10%] w-[55%] h-[55%]",
  "right-[8%] top-0 w-[45%] h-[45%]",
  "left-[18%] bottom-0 w-[60%] h-[60%]",
  "right-0 bottom-[6%] w-[38%] h-[42%]",
];

function LayeredImage({
  dish,
  index,
  sx,
  sy,
  isDesktop,
  alt,
}: {
  dish: (typeof layeredDishes)[number];
  index: number;
  sx: ReturnType<typeof useSpring>;
  sy: ReturnType<typeof useSpring>;
  isDesktop: boolean;
  alt: string;
}) {
  const factor = (index + 1) * 14;
  const x = useTransform(sx, (v) => v * factor);
  const y = useTransform(sy, (v) => v * factor);

  return (
    <motion.div
      style={{
        x: isDesktop ? x : 0,
        y: isDesktop ? y : 0,
        zIndex: dish.depth,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className={`absolute rounded-2xl overflow-hidden border border-gold/25 shadow-2xl ${layerPositions[index % layerPositions.length]}`}
    >
      <Image
        src={dish.image}
        alt={alt}
        fill
        sizes="(max-width: 768px) 60vw, 320px"
        className="object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 gradient-dark-bottom p-3">
        <p className="text-cream text-xs uppercase tracking-wide">
          {dish.label}
        </p>
      </div>
    </motion.div>
  );
}
