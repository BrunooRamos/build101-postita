// ============================================================
// <build 101> — fotos del evento (sección "fotos" de la landing)
// Cada foto son dos archivos 3:2 en public/fotos/: <key>-800.webp (grilla) y
// <key>-1800.webp (visor y pantallas grandes). El orden es el de la grilla:
// 14 fotos, dos grandes (2×2), llenan justo 4 columnas en desktop y 2 en el
// celular. Si sumás o sacás, que siga cerrando.
// ============================================================

import type { Localized } from "./i18n";

export type Foto = {
  key: string;
  alt: Localized;
  /** ocupa 2×2 celdas */
  big?: boolean;
};

export const FOTOS: readonly Foto[] = [
  {
    key: "todos",
    alt: {
      es: "foto grupal: participantes, jurado, mentores y organizadores en el atrio de la FIUM",
      en: "group photo: participants, judges, mentors and organizers in the FIUM atrium",
    },
    big: true,
  },
  {
    key: "founders",
    alt: {
      es: "Ramiro, Bruno y Mateo se ríen en el escenario de build 101",
      en: "Ramiro, Bruno and Mateo laughing on the build 101 stage",
    },
  },
  {
    key: "mate",
    alt: {
      es: "tres personas se ríen con un mate en la mano",
      en: "three people laughing, one holding a mate",
    },
  },
  {
    key: "aplausos",
    alt: {
      es: "el público aplaude en la escalera del atrio",
      en: "the audience applauding on the atrium staircase",
    },
  },
  {
    key: "simulador",
    alt: {
      es: "dos personas se divierten en el simulador de carreras",
      en: "two people having fun on the racing simulator",
    },
  },
  {
    key: "escalera",
    alt: {
      es: "tres participantes se ríen con sus laptops en la escalera",
      en: "three participants laughing with their laptops on the staircase",
    },
  },
  {
    key: "apertura",
    alt: {
      es: "el atrio lleno durante la apertura",
      en: "the atrium packed during the opening",
    },
  },
  {
    key: "amigos",
    alt: {
      es: "seis personas abrazadas frente a la pantalla de build 101",
      en: "six people with their arms around each other in front of the build 101 screen",
    },
  },
  {
    key: "wrapped",
    alt: {
      es: "los organizadores en el escenario, sorprendidos por un commit de 47.392 líneas",
      en: "the organizers on stage, surprised by a 47,392-line commit",
    },
  },
  {
    key: "abrazo",
    alt: {
      es: "Mateo, Bruno y Ramiro abrazados frente a la pantalla de build 101",
      en: "Mateo, Bruno and Ramiro with their arms around each other in front of the build 101 screen",
    },
  },
  {
    key: "final",
    alt: {
      es: "el jurado y el público en el atrio durante la final",
      en: "the judges and the audience in the atrium during the final",
    },
  },
  {
    key: "finalistas",
    alt: {
      es: "los equipos finalistas juntos en el escenario",
      en: "the finalist teams together on stage",
    },
    big: true,
  },
  {
    key: "pitch",
    alt: {
      es: "un equipo presenta en el escenario frente al público",
      en: "a team presenting on stage in front of the audience",
    },
  },
  {
    key: "podio",
    alt: {
      es: "un equipo del podio con sus premios frente a la pantalla de build 101",
      en: "a podium team with their prizes in front of the build 101 screen",
    },
  },
];

export const fotoSrc = (key: string, w: 800 | 1800) => `/fotos/${key}-${w}.webp`;
