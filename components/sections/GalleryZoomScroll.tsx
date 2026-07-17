"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { galleryDishes } from "@/lib/data";

const altBriefs: Record<string, string> = {
  "res-carbon":
    "BRIEF: foto horizontal a sangre completa — corte de res reposando sobre tabla de madera junto a brasas encendidas, plano cenital ligero, luz cálida de fuego lateral, ambiente dramático oscuro, tonos rojizo y ámbar intenso",
  pulpo:
    "BRIEF: foto horizontal a sangre completa — tentáculo de pulpo braseado con marcas de parrilla sobre puré de raíz, plano medio a 45 grados, luz cálida direccional, fondo oscuro desenfocado, tonos tostado y vino",
  "cocina-abierta":
    "BRIEF: foto horizontal a sangre completa — cocina abierta con cocineros trabajando frente a la brasa visible desde el salón, plano general angular, luz cálida ambiente mixta con destellos de fuego, atmósfera viva y envolvente, tonos ámbar y negro",
  chef:
    "BRIEF: foto horizontal a sangre completa — retrato del chef ejecutivo iluminado por el resplandor de las brasas, plano medio frontal, luz rasante cálida desde abajo, expresión concentrada, fondo oscuro, alto contraste dramático",
  postre:
    "BRIEF: foto horizontal a sangre completa — higo asado caramelizado con hilo de miel sobre plato oscuro, plano macro cenital, luz suave lateral cálida, fondo negro mate, tonos púrpura y dorado",
};

function ZoomImage({
  dish,
  index,
}: {
  dish: (typeof galleryDishes)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.72, 1, 0.72]);
  const radius = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, 32]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.4]);

  return (
    <div
      ref={ref}
      className="relative h-[85vh] md:h-screen w-full flex items-center justify-center"
    >
      <motion.div
        style={{ scale, opacity, borderRadius: radius }}
        className="relative w-full h-full overflow-hidden"
      >
        <Image
          src={dish.image}
          alt={altBriefs[dish.id]}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 gradient-dark-bottom" />
        <div className="absolute bottom-10 left-6 md:left-16">
          <p className="text-gold uppercase tracking-[0.25em] text-xs mb-2">
            {dish.course}
          </p>
          <h3 className="font-display italic text-[clamp(1.8rem,4vw,3.2rem)] text-cream">
            {dish.name}
          </h3>
        </div>
        <div className="absolute top-6 right-6 md:right-10 text-cream/50 text-sm font-body">
          {String(index + 1).padStart(2, "0")} / {String(galleryDishes.length).padStart(2, "0")}
        </div>
      </motion.div>
    </div>
  );
}

export default function GalleryZoomScroll() {
  return (
    <section id="galeria" className="full-bleed relative w-screen bg-carbon py-16 md:py-0">
      <div className="text-center py-16 px-6">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
          El recorrido
        </p>
        <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
          Menú, cocina y salón
        </h2>
      </div>
      {galleryDishes.map((dish, i) => (
        <ZoomImage key={dish.id} dish={dish} index={i} />
      ))}
    </section>
  );
}
