# build 101 — sitio

Landing e inscripción de [build 101](https://build101.dev), la hackathon de IA más grande de Uruguay (17 y 18 de octubre de 2026, Universidad de Montevideo · FIUM, LATU).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript, deploy en Vercel.
- CSS propio con tokens (`app/globals.css`) y la capa de terminal / easter eggs (`app/fx.css`). Sin Tailwind.
- Tipografía: Geist Sans para leer, Geist Mono para la voz "terminal" (wordmark, titular del hero, terminal, números).

## Correr en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run lint
npm test           # la ronda y cobertura de las traducciones
```

Para probar el envío de inscripciones en local, copiá `.env.example` a `.env.local` y completá las variables (ver abajo).

## Idiomas

El sitio está en español (`/`) y en inglés (`/en`), con las mismas páginas. `app/(es)` y `app/(en)` tienen solo las rutas; vistas y componentes son compartidos y reciben `lang` (los de cliente usan `useLang()`). La equivalencia entre URLs está en `ROUTES`, en `app/i18n.ts`.

- Quien llega de afuera a `/` va al idioma de su navegador, o al que haya elegido en el selector (cookie `lang`): `proxy.ts`. Las demás URLs abren siempre en su idioma, y los bots ven `/` en español.
- Los textos van al lado de donde se usan, en un objeto `{ es, en }`: si falta una clave en uno, el build falla.
- Equipos: `app/equipos/equipos.json` y su traducción `app/equipos/equipos.en.json` (por número de equipo). Prensa: campo `en` de cada nota en `app/press.ts`. `npm test` avisa si falta alguna.
- La inscripción guarda en la planilla los mismos valores en los dos idiomas.
- Imagen del preview del link: `scripts/og/card.html` → `public/opengraph-image.jpg` y `public/opengraph-image-en.jpg`.

## Dónde se edita cada cosa

| qué | dónde |
|---|---|
| Fechas, horarios, sede, fecha límite, organizadores, LinkedIn, mails | `app/event.ts` (fuente única de verdad) |
| Redes de build 101 (footer, schema `sameAs`, `/llms.txt`) | `SOCIALS` en `app/event.ts` |
| Abrir / cerrar inscripciones (en `false` se anuncia el cierre y se rechazan envíos) | `APPLY_OPEN` en `app/event.ts` |
| Preguntas frecuentes (se usan también en el schema y `/llms.txt`) | `app/faqs.tsx` |
| Sponsors por categoría y tamaño de cada logo | `app/components/Sponsors.tsx` + logos en `public/sponsors/` |
| Acompañamiento de mentores | `app/components/Mentors.tsx` + `MENTORS_DESCRIPTION` en `app/event.ts` |
| Jurado | `app/components/Jury.tsx` + `jury()` en `app/event.ts` |
| Fotos del evento | `app/fotos.ts` + `public/fotos/` |
| Fotos de la sede | `app/components/SedeCarousel.tsx` + `public/fium-*.webp` |

## Inscripción

- `/inscripcion` → elegir camino; `/inscripcion/equipo` (3 integrantes) y `/inscripcion/solo` (busca equipo).
- Flujo: datos → revisar → enviado (o error, conservando los datos).
- `POST /api/inscripcion` valida en el servidor (`lib/inscripcion.ts`) y escribe una fila en la Google Sheet **build 101 · Postulaciones** vía un web app de Apps Script.
- Configuración paso a paso: [`docs/inscripciones-google-sheets.md`](docs/inscripciones-google-sheets.md).

Variables de entorno (Vercel → Settings → Environment Variables):

```
GOOGLE_SHEETS_WEBHOOK_URL=      # URL /exec del web app de Apps Script
GOOGLE_SHEETS_WEBHOOK_SECRET=   # el mismo valor que SHARED_SECRET en el script
```

## build 101 wrapped

`/wrapped` son las tarjetas con los números de la hackathon (fuera del menú y del sitemap; la landing lo anuncia con una cinta arriba). Los datos salen de `npm run metrics`, que lee los repos de los equipos y escribe `wrapped/metrics.json`; la página lo importa al compilar. Cómo correrlo: [`docs/wrapped.md`](docs/wrapped.md).

## Easter eggs

La terminal del hero es interactiva (`help`), el código Konami (o tipear `deploy`) dispara la lluvia matrix, `crash` en la terminal muestra un error falso que se arregla solo, y "quiero participar" corre un deploy falso antes de abrir el formulario.

## La ronda · juego de inversión

Demo en `/invertir`, ranking en `/invertir/resultados`. Equipos y participantes en `lib/investment-game.ts`. Reglas, carga de datos reales y persistencia para Vercel: [docs/la-ronda.md](docs/la-ronda.md).
