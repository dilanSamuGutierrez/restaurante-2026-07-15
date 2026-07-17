import { site, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-carbon border-t border-gold/20 pt-16 pb-8 px-6 md:px-10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <p className="font-display italic text-3xl text-cream mb-3">
            {site.name}
          </p>
          <p className="text-cream/60 text-sm leading-relaxed">
            {site.tagline}. Cocina de fuego abierta, ambiente íntimo de
            wine-cellar y menús de degustación curados por nuestro
            sommelier.
          </p>
        </div>

        <div>
          <p className="text-gold uppercase text-xs tracking-[0.2em] mb-4">
            Horarios
          </p>
          <ul className="space-y-2 text-sm text-cream/70">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-cream/50">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-gold uppercase text-xs tracking-[0.2em] mb-4">
            Ubicación
          </p>
          <p className="text-sm text-cream/70 leading-relaxed mb-4">
            {site.addressLine1}
            <br />
            {site.addressLine2}
          </p>
          <div className="w-full aspect-video border border-gold/20 overflow-hidden">
            <iframe
              title="Mapa ASCUA"
              src={`https://maps.google.com/maps?q=${site.mapEmbedQuery}&z=15&output=embed`}
              className="w-full h-full grayscale contrast-125 opacity-80"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <p className="text-gold uppercase text-xs tracking-[0.2em] mb-4">
            Enlaces
          </p>
          <ul className="space-y-2 text-sm text-cream/70 mb-6">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-gold uppercase text-xs tracking-[0.2em] mb-3">
            Redes
          </p>
          <div className="flex gap-4 text-sm text-cream/70">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-14 pt-6 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/40">
        <p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
        <p>Prototipo diseñado por DILNIC STUDIO</p>
      </div>
    </footer>
  );
}
