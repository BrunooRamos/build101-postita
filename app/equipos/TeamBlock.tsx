import { LinkedInIcon } from "../components/Founders";
import { CopyLink } from "./CopyLink";
import { ShotBox } from "./ShotBox";
import { ROUTES, type Lang } from "../i18n";
import { host, initials, placeLabel, result, slug, subtitle, title, type Builder, type Team } from "./data";

const COPY = {
  es: {
    team: "equipo",
    unpublished: "el proyecto todavía no está publicado.",
    how: "cómo lo hicieron",
    view: "$ ver",
    material: { pitch: "pitch", video: "video", afiche: "afiche" } as Record<string, string>,
    ofTeam: (what: string) => `${what} del equipo`,
    photo: "foto de",
    university: "universidad",
    company: "empresa",
    contact: (name: string, linkedin: boolean) => `${name} en ${linkedin ? "LinkedIn" : "la web"}`,
  },
  en: {
    team: "team",
    unpublished: "this project hasn't been published yet.",
    how: "how they built it",
    view: "$ view",
    material: { pitch: "pitch", video: "video", afiche: "poster" } as Record<string, string>,
    ofTeam: (what: string) => `team ${what}`,
    photo: "photo of",
    university: "university",
    company: "company",
    contact: (name: string, linkedin: boolean) => `${name} on ${linkedin ? "LinkedIn" : "the web"}`,
  },
};

// Un equipo: número, producto y one-liner, captura del demo y los tres
// builders. Vive en la lista (/equipos#07, que es el link que se comparte) y
// también en la página propia (/equipos/07).
export function TeamBlock({ lang, team, heading = "h2" }: { lang: Lang; team: Team; heading?: "h1" | "h2" }) {
  const c = COPY[lang];
  const n = slug(team);
  const link = `${ROUTES.teams[lang]}#${n}`;
  const H = heading;
  const sub = subtitle(team, lang);
  const place = result(team);
  // el video se reproduce en la ventanita; pitch y afiches quedan como link
  const videos = team.material.filter((m) => m.tipo === "video");
  const docs = team.material.filter((m) => m.tipo !== "video");
  return (
    <article id={n} className="eq-team" aria-labelledby={`eq-${n}`}>
      <header className="eq-head">
        <a href={link} className="eq-num" aria-label={`${c.team} ${n}`}>
          {n}
        </a>
        <div className="eq-titles">
          <H id={`eq-${n}`} className="eq-title">
            {title(team, lang)}
          </H>
          {sub || place ? (
            <p className="eq-sub">
              {place ? <span className={`eq-place ${place.puesto !== null && place.puesto <= 3 ? "eq-place-win" : ""}`}>{placeLabel(place.puesto, lang)}</span> : null}
              {sub ? `// ${sub}` : null}
            </p>
          ) : null}
        </div>
        <CopyLink path={link} label={title(team, lang)} />
      </header>

      <div className={`eq-body ${team.captura ? "" : "eq-body-noshot"}`}>
        <div className="eq-about">
          {team.oneliner ? <p className="eq-oneliner">{team.oneliner}</p> : <p className="eq-oneliner eq-muted">{c.unpublished}</p>}
          {team.stack.length ? (
            <ul className="eq-stack" aria-label="stack">
              {team.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ) : null}
          {team.detalle || team.integrantes.some((p) => p.aporte) ? (
            <div className="eq-detail">
              <p className="eq-detail-label">// {c.how}</p>
              {team.detalle ? <p>{team.detalle}</p> : null}
              <ul>
                {team.integrantes
                  .filter((p) => p.aporte)
                  .map((p) => (
                    <li key={p.nombre}>
                      <span>{p.nombre.split(" ")[0].toLowerCase()}</span> {p.aporte}
                    </li>
                  ))}
              </ul>
            </div>
          ) : null}
          <div className="eq-links">
            {team.demo ? (
              <a href={team.demo} target="_blank" rel="noopener noreferrer" className="eq-link eq-link-demo">
                <span>$ open</span> {host(team.demo)} ↗
              </a>
            ) : null}
            {team.repos.map((r) => (
              <a key={r} href={r} target="_blank" rel="noopener noreferrer" className="eq-link">
                <span>$ git</span> {host(r).replace(/^github\.com\//, "")} ↗
              </a>
            ))}
            {docs.map((m) => (
              <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="eq-link">
                <span>{c.view}</span> {c.material[m.tipo] ?? m.tipo} ↗
              </a>
            ))}
          </div>
        </div>
        {team.captura ? (
          <ShotBox
            image={team.captura}
            label={shotLabel(team, lang)}
            href={team.demo ?? docs[0]?.url ?? team.repos[0] ?? null}
            video={videos[0] ? videos[0].url.replace(/\/view$/, "/preview") : null}
            name={title(team, lang)}
          />
        ) : null}
      </div>

      <ul className="eq-people">
        {team.integrantes.map((p) => (
          <Person key={p.nombre} lang={lang} p={p} />
        ))}
      </ul>
    </article>
  );
}

/** Lo que dice la barrita de la ventana: de dónde sale la imagen. */
function shotLabel(team: Team, lang: Lang) {
  const c = COPY[lang];
  if (team.demo) return host(team.demo);
  if (team.material.some((m) => m.tipo === "video")) return c.ofTeam(c.material.video);
  if (team.material.length) return c.ofTeam(c.material[team.material[0].tipo] ?? team.material[0].tipo);
  return team.repos[0] ? host(team.repos[0]) : "";
}

function Person({ lang, p }: { lang: Lang; p: Builder }) {
  const c = COPY[lang];
  const linkedin = Boolean(p.link?.includes("linkedin.com"));
  return (
    <li className={`eq-person ${p.link ? "eq-person-linked" : ""}`}>
      <div className="eq-photo">
        {p.foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.foto} alt={`${c.photo} ${p.nombre}`} width={240} height={240} loading="lazy" />
        ) : (
          <span aria-hidden>{initials(p.nombre)}</span>
        )}
      </div>
      <div className="eq-id">
        <p className="eq-name">{p.nombre}</p>
        {p.estudia ? (
          <p className="eq-line">
            <span>{c.university}</span> {p.estudia}
          </p>
        ) : null}
        {p.trabaja ? (
          <p className="eq-line">
            <span>{c.company}</span> {p.trabaja}
          </p>
        ) : null}
      </div>
      {p.link ? (
        <a className="eq-contact" href={p.link} target="_blank" rel="noopener noreferrer" aria-label={c.contact(p.nombre, linkedin)}>
          {linkedin ? <LinkedInIcon /> : <span aria-hidden>↗</span>}
        </a>
      ) : null}
    </li>
  );
}
