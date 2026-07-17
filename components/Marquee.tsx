"use client";

const items = [
  "Temporada de higo",
  "Res madurada 45 días",
  "Trufa de otoño",
  "Vino natural de Valle de Guadalupe",
  "Pesca del día",
  "Miel de brasa",
];

export default function Marquee() {
  const loop = [...items, ...items];

  return (
    <div className="full-bleed border-y border-gold/25 bg-wine/40 py-4 overflow-hidden">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center shrink-0 px-8">
            <span className="font-display italic text-xl md:text-2xl text-gold whitespace-nowrap">
              {item}
            </span>
            <span className="mx-8 text-gold/50">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
