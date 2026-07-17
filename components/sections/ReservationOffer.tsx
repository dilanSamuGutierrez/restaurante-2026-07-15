"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { timeSlots } from "@/lib/data";

function buildCalendarDays() {
  const today = new Date();
  const days: { date: Date; label: number; disabled: boolean }[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({ date: d, label: d.getDate(), disabled: d.getDay() === 1 }); // lunes cerrado
  }
  return days;
}

export default function ReservationOffer() {
  const days = useMemo(buildCalendarDays, []);
  const [selectedDay, setSelectedDay] = useState(days[1]?.date.getDate() ?? days[0].label);
  const [selectedTime, setSelectedTime] = useState(timeSlots[2]);
  const [tables, setTables] = useState(7);

  useEffect(() => {
    const interval = setInterval(() => {
      setTables((prev) => {
        if (prev <= 2) return 2;
        return Math.random() > 0.6 ? prev - 1 : prev;
      });
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reservas" className="py-28 px-6 md:px-10 bg-bordeaux">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">
            Reserva tu mesa
          </p>
          <h2 className="font-display italic text-[clamp(2rem,5vw,3.5rem)] text-cream">
            Una mesa, un menú de degustación
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl overflow-hidden border border-gold/25 bg-carbon grid grid-cols-1 md:grid-cols-2"
        >
          <div className="relative min-h-[280px] md:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1000&q=80"
              alt="BRIEF: foto vertical a sangre completa — mesa reservada con mantelería oscura, velas encendidas y copas de vino, luz cálida tenue de vela como fuente principal, ambiente íntimo de wine-cellar, tonos vino y dorado"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 gradient-dark-bottom md:bg-gradient-to-r md:from-transparent md:to-carbon/40" />
          </div>

          <div className="p-6 md:p-10">
            <div className="flex items-center justify-between mb-6">
              <p className="text-cream/70 text-sm uppercase tracking-[0.2em]">
                Selecciona fecha
              </p>
              <motion.span
                key={tables}
                initial={{ scale: 1.3, color: "#C9A24B" }}
                animate={{ scale: 1, color: "#F5EEE2" }}
                className="text-xs bg-wine/50 border border-gold/30 px-3 py-1 rounded-2xl"
              >
                {tables} mesas disponibles hoy
              </motion.span>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-8">
              {days.map((d) => (
                <button
                  key={d.date.toISOString()}
                  disabled={d.disabled}
                  onClick={() => setSelectedDay(d.label)}
                  className={`aspect-square text-xs md:text-sm flex items-center justify-center border transition-colors ${
                    d.disabled
                      ? "border-cream/5 text-cream/20 cursor-not-allowed"
                      : selectedDay === d.label
                      ? "bg-gold text-carbon border-gold font-semibold"
                      : "border-cream/15 text-cream/70 hover:border-gold/60"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <p className="text-cream/70 text-sm uppercase tracking-[0.2em] mb-4">
              Selecciona hora
            </p>
            <div className="flex flex-wrap gap-2 mb-10">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`px-4 py-2 rounded-2xl text-sm border transition-colors ${
                    selectedTime === t
                      ? "bg-gold text-carbon border-gold"
                      : "border-cream/20 text-cream/70 hover:border-gold/60"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button className="w-full bg-gold text-carbon uppercase tracking-[0.2em] text-sm py-4 hover:bg-cream transition-colors font-medium">
              Confirmar reserva — {selectedDay} · {selectedTime}
            </button>
            <p className="text-cream/40 text-xs mt-4">
              Menú de degustación de 7 tiempos con maridaje opcional. Sin
              cargo hasta confirmar.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
