// ============================================================
// <build 101> — fotos del evento (sección "fotos" de la landing)
// Cada foto son dos archivos 3:2 en public/fotos/: <key>-800.webp (grilla) y
// <key>-1800.webp (visor y pantallas grandes). El orden es el de la grilla:
// 14 fotos, dos grandes (2×2), llenan justo 4 columnas en desktop y 2 en el
// celular. Si sumás o sacás, que siga cerrando.
// ============================================================

export type Foto = {
  key: string;
  alt: string;
  /** ocupa 2×2 celdas */
  big?: boolean;
};

export const FOTOS: readonly Foto[] = [
  { key: "todos", alt: "foto grupal: participantes, jurado, mentores y organizadores en el atrio de la FIUM", big: true },
  { key: "founders", alt: "Ramiro, Bruno y Mateo se ríen en el escenario de build 101" },
  { key: "mate", alt: "tres personas se ríen con un mate en la mano" },
  { key: "aplausos", alt: "el público aplaude en la escalera del atrio" },
  { key: "simulador", alt: "dos personas se divierten en el simulador de carreras" },
  { key: "escalera", alt: "tres participantes se ríen con sus laptops en la escalera" },
  { key: "apertura", alt: "el atrio lleno durante la apertura" },
  { key: "amigos", alt: "seis personas abrazadas frente a la pantalla de build 101" },
  { key: "wrapped", alt: "los organizadores en el escenario, sorprendidos por un commit de 47.392 líneas" },
  { key: "cafe", alt: "tres participantes sonríen con un café" },
  { key: "final", alt: "el jurado y el público en el atrio durante la final" },
  { key: "finalistas", alt: "los equipos finalistas juntos en el escenario", big: true },
  { key: "pitch", alt: "un equipo presenta en el escenario frente al público" },
  { key: "podio", alt: "un equipo del podio con sus premios frente a la pantalla de build 101" },
];

export const fotoSrc = (key: string, w: 800 | 1800) => `/fotos/${key}-${w}.webp`;
