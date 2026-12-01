"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { siteConfig } from "@/lib/site.config";

export default function Portfolio() {
  const { portfolio, portfolioFilters } = siteConfig;
  const [filter, setFilter] = useState("todos");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  // O filtro vive na URL (?estilo=natural): dá para compartilhar e voltar para ele.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("estilo");
    // Lido só no cliente depois da hidratação, para não divergir do HTML do servidor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q && portfolioFilters.some((f) => f.id === q)) setFilter(q);
  }, [portfolioFilters]);

  const chooseFilter = (id: string) => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "todos") url.searchParams.delete("estilo");
    else url.searchParams.set("estilo", id);
    window.history.replaceState(null, "", url);
  };

  const items = useMemo(
    () => (filter === "todos" ? portfolio : portfolio.filter((p) => (p.tags as readonly string[]).includes(filter))),
    [filter, portfolio],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active !== null && !d.open) d.showModal();
    if (active === null && d.open) d.close();
  }, [active]);

  const close = () => {
    setActive(null);
    lastTrigger.current?.focus();
  };

  const step = (dir: 1 | -1) =>
    setActive((i) => (i === null ? i : (i + dir + items.length) % items.length));

  const current = active !== null ? items[active] : null;

  return (
    <section id="portfolio" className="section relative bg-white">
            <div className="wrap">
        <div className="mx-auto max-w-[620px] text-center" data-reveal>
          <h2 className="display-lg">Nosso trabalho</h2>
          <p className="mt-6 text-ink-soft">
            Formatos, cores e acabamentos para inspirar a sua próxima escolha.
          </p>
          {siteConfig.demo && (
            <p className="mt-3 text-sm text-ink-soft">
              Imagens ilustrativas: ainda não são trabalhos reais do studio.
            </p>
          )}
        </div>

        <div
          role="group"
          aria-label="Filtrar por estilo"
          className="mt-10 flex flex-wrap justify-center gap-2"
          data-reveal
        >
          {portfolioFilters.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => chooseFilter(f.id)}
                className={`inline-flex min-h-11 items-center rounded-xl border px-4 text-[0.8125rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ${
                  on
                    ? "border-copper-deep bg-copper-deep text-white"
                    : "border-brown/35 text-brown hover:border-brown hover:bg-blush"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <ul
          key={filter}
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-8 md:[&>li:nth-child(3n+2)]:mt-14"
          aria-live="polite"
        >
          {items.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setActive(i);
                }}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-blush text-left"
                aria-label={`Ampliar: ${p.title}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 768px) 30vw, 46vw"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-brown-deep/90 to-transparent p-4 pt-14 text-cream opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <span className="font-display text-xl leading-none">{p.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current?.title ?? "Imagem ampliada"}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto max-h-[92svh] overscroll-contain w-[min(94vw,880px)] overflow-hidden rounded-[22px] bg-white p-0 text-brown shadow-2xl"
      >
        {current && (
          <div className="flex max-h-[92svh] flex-col md:flex-row">
            <div className="relative min-h-0 flex-1 bg-blush">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(min-width: 768px) 520px, 94vw"
                className="mx-auto max-h-[62svh] w-auto object-contain md:max-h-[88svh]"
              />
            </div>
            <div className="flex flex-col justify-between gap-6 p-6 md:w-[260px]">
              <div>
                <h3 className="font-display text-3xl">{current.title}</h3>
                <p className="mt-3 text-sm text-ink-soft">Imagem ilustrativa.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={() => step(-1)}>
                  Anterior
                </button>
                <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={() => step(1)}>
                  Próxima
                </button>
                <button type="button" className="btn btn-primary !min-h-11 !px-4" onClick={close} autoFocus>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
