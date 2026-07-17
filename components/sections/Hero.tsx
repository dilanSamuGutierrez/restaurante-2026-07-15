"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="full-bleed relative h-screen min-h-[640px] w-screen overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="BRIEF: foto horizontal a sangre completa — llamas altas de brasa de encino iluminando un corte de carne sobre la parrilla en primer plano desenfocado, plano contrapicado desde el nivel del fuego, luz cálida y dorada de la propia flama como única fuente, ambiente oscuro y dramático, tonos ámbar profundo y negro carbón, atmósfera de cocina abierta nocturna"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-kenburns"
        />
      </div>
      <div className="absolute inset-0 gradient-dark-full" />
      <div className="absolute inset-0 smoke-overlay" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="uppercase tracking-[0.4em] text-gold text-xs md:text-sm mb-6"
        >
          Cocina de fuego · Menú de degustación
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5 }}
          className="font-display italic text-cream leading-[0.95] text-[clamp(3rem,9vw,8rem)]"
        >
          ASCUA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 max-w-xl text-cream/80 text-base md:text-lg font-light"
        >
          Un salón íntimo, una brasa que no se apaga y un recorrido de vinos
          pensado para quedarse en la memoria.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
          href="#reservas"
          className="mt-10 border border-gold text-gold uppercase tracking-[0.2em] text-sm px-8 py-3 hover:bg-gold hover:text-carbon transition-colors"
        >
          Reservar una mesa
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-cream/50 text-[10px] uppercase tracking-[0.3em]">
          Desciende
        </span>
        <div className="relative w-px h-16 bg-cream/20 overflow-hidden">
          <div className="absolute top-0 left-0 w-px h-6 bg-gold animate-scroll-line" />
        </div>
      </motion.div>
    </section>
  );
}
