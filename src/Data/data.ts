export interface Juego {
  id: string;
  titulo: string;
  genero: string;
  categoria: string;
  slugCategoria: string;
  precio: string;
  plataforma: string;
  imagen: string;
  descripcion: string;
}

export const juegos: Juego[] = [
  {
    id: "god-of-war",
    titulo: "God of War",
    genero: "Acción / Aventura",
    categoria: "Acción y Aventura",
    slugCategoria: "accion-aventura",
    precio: "49.99",
    plataforma: "PS5 / PC",
    imagen: "/imagenes/GoW-Trilogy_02-12-26.webp",
    descripcion: "Acompaña a Kratos y Atreus en una épica travesía llena de combates brutales y mitología nórdica.",
  },
  {
    id: "gta-vi",
    titulo: "GTA VI",
    genero: "Aventura",
    categoria: "Aventura",
    slugCategoria: "aventura",
    precio: "59.99",
    plataforma: "Multiplataforma",
    imagen: "/imagenes/maxresdefault.jpg",
    descripcion: "Explora Leonida y las calles de Vice City en el mundo abierto más ambicioso y dinámico.",
  },
  {
    id: "resident-evil",
    titulo: "Resident Evil",
    genero: "Horror",
    categoria: "Horror",
    slugCategoria: "survival-horror",
    precio: "39.99",
    plataforma: "PC / Xbox",
    imagen: "/imagenes/juegos_resident-evil_requiem.jpg",
    descripcion: "Tensión constante, gestión estratégica de recursos y supervivencia en entornos oscuros.",
  },
  {
    id: "mortal-kombat",
    titulo: "Mortal Kombat",
    genero: "Peleas",
    categoria: "Peleas",
    slugCategoria: "peleas",
    precio: "44.99",
    plataforma: "PS5 / Xbox / PC",
    imagen: "/imagenes/IV4HNZAZKRBDFLH27GJTFBNB6M.jpg",
    descripcion: "Combates uno a uno de ritmo ágil, movimientos especiales y arenas competitivas.",
  },
  {
    id: "the-last-of-us",
    titulo: "The Last of Us",
    genero: "Acción / Aventura",
    categoria: "Acción y Aventura",
    slugCategoria: "accion-aventura",
    precio: "54.99",
    plataforma: "PC / PS5",
    imagen: "/imagenes/images.jpeg",
    descripcion: "Una historia intensa de supervivencia en un mundo postapocalíptico lleno de peligros.",
  },
  {
    id: "clive-barkers-hellraiser-revival",
    titulo: "Clive Barker's Hellraiser Revival",
    genero: "Horror",
    categoria: "Horror",
    slugCategoria: "survival-horror",
    precio: "34.99",
    plataforma: "Multiplataforma",
    imagen: "/imagenes/capsule_616x353.jpg",
    descripcion: "Misterios ocultos, pasillos sombríos y terror psicológico extremo para sobrevivir.",
  },
];

export function obtenerCategorias() {
  const mapa = new Map<string, { nombre: string; slug: string }>();

  for (const juego of juegos) {
    if (!mapa.has(juego.slugCategoria)) {
      mapa.set(juego.slugCategoria, {
        nombre: juego.categoria,
        slug: juego.slugCategoria,
      });
    }
  }

  return Array.from(mapa.values());
}

export function obtenerJuegosPorCategoria(slug: string) {
  return juegos.filter((juego) => juego.slugCategoria === slug);
}

export function obtenerJuegoPorId(id: string) {
  return juegos.find((juego) => juego.id === id);
}