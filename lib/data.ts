// Datos centrales del sitio ASCUA — cocina de fuego, alma de vino.

export const site = {
  name: "ASCUA",
  tagline: "Cocina de fuego, alma de vino",
  phoneDisplay: "+52 55 1234 5678",
  phoneWhatsapp: "5215512345678",
  addressLine1: "Av. de los Vinateros 214, Roma Norte",
  addressLine2: "Ciudad de México, CDMX 06700",
  hours: [
    { day: "Martes — Jueves", time: "19:00 — 23:30" },
    { day: "Viernes — Sábado", time: "19:00 — 01:00" },
    { day: "Domingo", time: "13:00 — 17:00 (comida)" },
    { day: "Lunes", time: "Cerrado" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Google", href: "https://google.com" },
  ],
  mapEmbedQuery: "Av+de+los+Vinateros+214+Roma+Norte+Ciudad+de+Mexico",
};

export const navLinks = [
  { label: "Menú", href: "#galeria" },
  { label: "Reservas", href: "#reservas" },
  { label: "Historias", href: "#validacion-2" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#cta-final" },
];

// ---------- Validación 1 — bento de prueba social ----------
export const bentoItems = [
  {
    id: "critico",
    type: "cita" as const,
    quote:
      "La brasa aquí no es una técnica, es una filosofía. Cada plato respira humo y memoria.",
    author: "Renata Solís",
    role: "Crítica gastronómica, Reforma Gourmet",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80",
  },
  {
    id: "rating",
    type: "rating" as const,
    score: "4.9",
    label: "en Google · 1,240 reseñas",
  },
  {
    id: "cifra",
    type: "cifra" as const,
    value: 8,
    suffix: " años",
    label: "de fuego encendido ininterrumpido",
  },
  {
    id: "cifra2",
    type: "cifra" as const,
    value: 40000,
    suffix: "+",
    label: "comensales servidos a la mesa",
  },
  {
    id: "premio",
    type: "premio" as const,
    title: "Tenedor de Plata 2025",
    label: "Guía Nacional de Restaurantes",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
];

// ---------- Problema — timeline ----------
export const timelineSteps = [
  {
    id: "01",
    title: "La mesa se volvió trámite",
    text: "Cadenas iguales, cartas plastificadas, meseros que recitan sin mirar. Comer afuera dejó de ser un ritual.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80",
  },
  {
    id: "02",
    title: "La prisa reemplazó el fuego",
    text: "Cocinas industriales que priorizan velocidad sobre carácter. El sabor se homogeneizó, el alma se perdió.",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
  },
  {
    id: "03",
    title: "El vino se volvió decoración",
    text: "Cartas extensas sin curaduría, servidas sin contexto ni compañía. Maridar dejó de ser una conversación.",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
  },
  {
    id: "04",
    title: "Cero memoria, cero regreso",
    text: "Sin una historia que contar, ninguna cena se queda. Comer se volvió desechable.",
    image:
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&q=80",
  },
];

// ---------- Solución — mesa servida en capas ----------
export const layeredDishes = [
  {
    id: "brasa",
    label: "Brasa viva",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80",
    depth: 40,
  },
  {
    id: "ingredientes",
    label: "Ingrediente de temporada",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80",
    depth: 70,
  },
  {
    id: "plato",
    label: "Plato terminado",
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=900&q=80",
    depth: 100,
  },
  {
    id: "copa",
    label: "Maridaje curado",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80",
    depth: 130,
  },
];

// ---------- Galería / menú — zoom scroll-driven ----------
export const galleryDishes = [
  {
    id: "res-carbon",
    name: "Res a las brasas de encino",
    course: "Fuego principal",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1600&q=80",
  },
  {
    id: "pulpo",
    name: "Pulpo braseado, puré de raíz",
    course: "Entrada de mar",
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1600&q=80",
  },
  {
    id: "cocina-abierta",
    name: "La cocina abierta, corazón del salón",
    course: "Interior",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80",
  },
  {
    id: "chef",
    name: "El chef y el fuego",
    course: "Retrato",
    image:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=1600&q=80",
  },
  {
    id: "postre",
    name: "Higo asado, miel de brasa",
    course: "Cierre dulce",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1600&q=80",
  },
];

// ---------- Reservas ----------
export const timeSlots = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];

// ---------- Validación 2 — feed UGC ----------
export const ugcPosts = [
  {
    id: "ugc1",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80",
    avatar: "https://i.pravatar.cc/80?img=32",
    user: "@marianalvz",
    likes: 482,
    rating: true,
  },
  {
    id: "ugc2",
    image:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80",
    avatar: "https://i.pravatar.cc/80?img=12",
    user: "@santiago.ruiz",
    likes: 219,
    rating: false,
  },
  {
    id: "ugc3",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=700&q=80",
    avatar: "https://i.pravatar.cc/80?img=47",
    user: "@ceci.gastro",
    likes: 631,
    rating: true,
  },
  {
    id: "ugc4",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&sat=-40",
    avatar: "https://i.pravatar.cc/80?img=5",
    user: "@rodrigo.vino",
    likes: 158,
    rating: false,
  },
  {
    id: "ugc5",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80",
    avatar: "https://i.pravatar.cc/80?img=21",
    user: "@fer.comensal",
    likes: 340,
    rating: false,
  },
  {
    id: "ugc6",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=700&q=80",
    avatar: "https://i.pravatar.cc/80?img=58",
    user: "@dieguito.eats",
    likes: 275,
    rating: true,
  },
];

// ---------- FAQ ----------
export const faqItems = [
  {
    q: "¿Hay código de vestimenta?",
    a: "Sugerimos smart casual. Evitamos shorts deportivos y sandalias de playa; todo lo demás es bienvenido.",
  },
  {
    q: "¿Manejan menú para alergias o restricciones?",
    a: "Sí. Notifícanos alergias o restricciones al reservar y el chef ajusta el menú de degustación sin perder intención.",
  },
  {
    q: "¿Hay estacionamiento?",
    a: "Contamos con valet parking de martes a domingo desde las 18:30 hasta el cierre.",
  },
  {
    q: "¿Reciben niños?",
    a: "El ambiente está pensado para una experiencia contemplativa de adultos; recibimos niños mayores de 10 años en el turno de domingo.",
  },
  {
    q: "¿Atienden grupos grandes?",
    a: "Grupos de hasta 12 personas en el salón principal; para eventos privados de más comensales, contáctanos con dos semanas de anticipación.",
  },
  {
    q: "¿Cuál es la política de cancelación?",
    a: "Cancelaciones sin costo hasta 24 horas antes de la reserva. Inasistencias sin aviso tienen cargo de cortesía por persona.",
  },
  {
    q: "¿El menú de degustación cambia?",
    a: "Sí, cambia con la temporada y la disponibilidad de brasa e ingrediente local; el chef anuncia el nuevo recorrido cada trimestre.",
  },
  {
    q: "¿Tienen opción vegetariana en el menú de degustación?",
    a: "Ofrecemos un recorrido vegetariano completo elaborado también a la brasa, con 24 horas de anticipación.",
  },
];
