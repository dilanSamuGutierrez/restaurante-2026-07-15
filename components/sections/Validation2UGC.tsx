"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ugcPosts } from "@/lib/data";

const altBriefs: Record<string, string> = {
  ugc1:
    "BRIEF: foto cuadrada estilo redes sociales — comensal sonriendo brindando con copa de vino tinto en el salón de ASCUA, luz cálida ambiente de vela, encuadre casual a la altura de los ojos, tonos vino y ámbar",
  ugc2:
    "BRIEF: foto cuadrada estilo redes sociales — plato de carne a la brasa recién servido fotografiado desde arriba por el comensal, luz cálida de mesa, encuadre informal con mano sosteniendo cubierto, tonos tostado",
  ugc3:
    "BRIEF: foto cuadrada estilo redes sociales — pareja celebrando aniversario con velas y copas en mesa íntima, luz de vela cálida, encuadre espontáneo, tonos vino profundo y dorado",
  ugc4:
    "BRIEF: foto cuadrada estilo redes sociales — grupo de amigos brindando alrededor de la barra de vinos, luz ambiente cálida tenue, encuadre grupal informal, tonos ámbar oscuro",
  ugc5:
    "BRIEF: foto cuadrada estilo redes sociales — primer plano de brasas y parrilla tomado por comensal curioso desde la barra de cocina abierta, luz de fuego como fuente principal, tonos naranja intenso",
  ugc6:
    "BRIEF: foto cuadrada estilo redes sociales — mesa compartida con múltiples platos de temporada servidos para degustar, luz cálida cenital de mesa, encuadre editorial casual, tonos tierra y vino",
};

export default function Validation2UGC() {
  return (
    <section id="validacion-2" className="full-bleed relative w-screen bg-carbon py-24">
      <div className="text-center mb-14 px-6">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
          Nuestros comensales
        </p>
        <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
          Lo que se comparte en la mesa
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
        {ugcPosts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group relative aspect-square overflow-hidden"
          >
            <Image
              src={post.image}
              alt={altBriefs[post.id]}
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-carbon/0 group-hover:bg-carbon/40 transition-colors duration-500" />

            {post.rating && (
              <span className="absolute top-2 right-2 bg-gold text-carbon text-[10px] px-2 py-1 rounded-2xl font-semibold">
                ★ 5.0
              </span>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-2.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-carbon/90 to-transparent">
              <div className="flex items-center gap-1.5">
                <div className="relative w-5 h-5 rounded-full overflow-hidden border border-gold/40">
                  <Image
                    src={post.avatar}
                    alt={`BRIEF: avatar circular pequeño — retrato de perfil de comensal ${post.user}, foto tipo selfie casual, iluminación natural suave`}
                    fill
                    sizes="20px"
                    className="object-cover"
                  />
                </div>
                <span className="text-cream text-[10px]">{post.user}</span>
              </div>
              <span className="text-cream/80 text-[10px] flex items-center gap-1">
                ♥ {post.likes}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
