"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timelineSteps } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const altBriefs = [
  "BRIEF: foto vertical recortada — carta plastificada de restaurante genérico sobre mesa gris, luz fluorescente fría y plana, ambiente impersonal, tonos apagados grisáceos",
  "BRIEF: foto vertical recortada — cocina industrial con línea de emplatado veloz, luz fría cenital, movimiento borroso de manos, ambiente frío y mecánico",
  "BRIEF: foto vertical recortada — carta de vinos extensa sin curaduría abandonada sobre mesa vacía, luz mortecina, ambiente solitario, tonos grises y sepia apagado",
  "BRIEF: foto vertical recortada — mesa de restaurante vacía tras el servicio, sillas retiradas, luz apagándose, ambiente de olvido, tonos fríos y desaturados",
];

export default function ProblemTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-28 px-6 md:px-10 bg-bordeaux">
      <div ref={containerRef} className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
            El problema
          </p>
          <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
            Cenar afuera se volvió genérico
          </h2>
        </div>

        <div className="relative pl-10 md:pl-16">
          <div className="absolute left-3 md:left-5 top-0 bottom-0 w-px bg-cream/10" />
          <div
            ref={lineRef}
            className="absolute left-3 md:left-5 top-0 bottom-0 w-px bg-gold origin-top"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-20">
            {timelineSteps.map((step, i) => (
              <div key={step.id} className="relative flex gap-6 md:gap-10 items-start">
                <div className="absolute -left-10 md:-left-16 top-1 w-6 h-6 md:w-8 md:h-8 rounded-full bg-carbon border border-gold flex items-center justify-center">
                  <span className="text-gold text-[10px] md:text-xs font-body">
                    {step.id}
                  </span>
                </div>

                <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-2xl border border-gold/20">
                  <Image
                    src={step.image}
                    alt={altBriefs[i]}
                    fill
                    sizes="128px"
                    className="object-cover grayscale-[30%]"
                  />
                </div>

                <div>
                  <h3 className="font-display italic text-xl md:text-2xl text-cream mb-2">
                    {step.title}
                  </h3>
                  <p className="text-cream/60 text-sm md:text-base leading-relaxed max-w-md">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
