import Link from "next/link";
import metrics from "@/wrapped/metrics.json";
import { NUMBER_LOCALE, ROUTES, type Lang } from "../i18n";

// Cinta arriba de todo de la landing: anuncia /wrapped con los números del
// snapshot (wrapped/metrics.json) pasando en loop. Toda la cinta es el link.

const t = metrics.totals;
const COPY = {
  es: {
    label: "build 101 wrapped disponible: mirá los números de la hackathon",
    items: (n: (v: number) => string) => [
      "wrapped disponible",
      `${n(t.commits)} commits`,
      `${n(t.linesAdded)} líneas escritas`,
      `${n(t.teams)} equipos`,
      `${n(t.builders)} builders`,
      "mirá los números del finde →",
    ],
  },
  en: {
    label: "build 101 wrapped is out: see the hackathon in numbers",
    items: (n: (v: number) => string) => [
      "wrapped is out",
      `${n(t.commits)} commits`,
      `${n(t.linesAdded)} lines written`,
      `${n(t.teams)} teams`,
      `${n(t.builders)} builders`,
      "see the weekend in numbers →",
    ],
  },
};

function Strip({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <span className="wbanner-strip" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className={i === 0 ? "wbanner-item hot" : "wbanner-item"}>
          {item}
        </span>
      ))}
    </span>
  );
}

export function WrappedBanner({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const fmt = new Intl.NumberFormat(NUMBER_LOCALE[lang]);
  const items = c.items((v) => fmt.format(v));
  return (
    <Link href={ROUTES.wrapped[lang]} className="wbanner" aria-label={c.label}>
      <span className="wbanner-tag">
        <span className="wbanner-dot" aria-hidden />
        build 101 wrapped
      </span>
      <span className="wbanner-rail">
        {/* dos copias iguales: la animación corre una y la otra la reemplaza sin salto */}
        <span className="wbanner-track">
          <Strip items={items} />
          <Strip items={items} hidden />
        </span>
      </span>
    </Link>
  );
}
