"use client";

import { useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { FOTOS, fotoSrc } from "../fotos";

// Fotos del finde en una grilla de celdas que comparten borde. Van a color
// (acá la foto es el contenido, no un retrato de apoyo) y cada una abre el
// visor: un <dialog> nativo (Esc, foco y capa superior gratis) con ← →.
export function Fotos() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const foto = current === null ? null : FOTOS[current];

  const open = (i: number) => {
    setCurrent(i);
    dialog.current?.showModal();
  };
  const move = (step: number) =>
    setCurrent((i) => (i === null ? i : (i + step + FOTOS.length) % FOTOS.length));

  return (
    <section id="fotos" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">// fotos</p>
        </Reveal>
        <Reveal>
          <ul className="fotos cells">
            {FOTOS.map((f, i) => (
              <li key={f.key} className={f.big ? "foto-big" : undefined}>
                <button type="button" className="foto" aria-haspopup="dialog" onClick={() => open(i)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={fotoSrc(f.key, 800)}
                    srcSet={`${fotoSrc(f.key, 800)} 800w, ${fotoSrc(f.key, 1800)} 1800w`}
                    sizes={
                      f.big
                        ? "(max-width: 880px) 100vw, (max-width: 1296px) 50vw, 624px"
                        : "(max-width: 880px) 50vw, (max-width: 1296px) 25vw, 312px"
                    }
                    alt={f.alt}
                    width={1800}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <dialog
        ref={dialog}
        className="foto-dialog"
        aria-label="fotos de build 101"
        onClose={() => setCurrent(null)}
        onClick={(e) => {
          // click afuera de la foto y de los controles
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {foto && current !== null ? (
          <>
            {/* key: al pasar de foto no queda la anterior mientras carga */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={foto.key} src={fotoSrc(foto.key, 1800)} alt={foto.alt} width={1800} height={1200} />
            <div className="foto-bar">
              <span className="label" aria-live="polite">
                {String(current + 1).padStart(2, "0")} / {FOTOS.length}
              </span>
              <div className="foto-ctl">
                <button type="button" aria-label="foto anterior" onClick={() => move(-1)}>
                  ←
                </button>
                <button type="button" aria-label="foto siguiente" onClick={() => move(1)}>
                  →
                </button>
                <button type="button" aria-label="cerrar" onClick={() => dialog.current?.close()}>
                  ×
                </button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
