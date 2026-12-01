"use client";

import { useEffect, useState } from "react";
import { Arrow } from "./icons";

/** Botão fixo no celular: aparece depois do hero e some na área de agendamento. */
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("topo");
    const book = document.getElementById("agendar");
    if (!hero || !book) return;
    let heroOut = false;
    let inBook = false;
    const update = () => {
      const on = heroOut && !inBook;
      setShow(on);
      document.documentElement.style.scrollPaddingBottom = on ? "96px" : "";
    };
    const a = new IntersectionObserver(([e]) => {
      heroOut = !e.isIntersecting;
      update();
    });
    const b = new IntersectionObserver(([e]) => {
      inBook = e.isIntersecting;
      update();
    }, { rootMargin: "0px 0px -20% 0px" });
    a.observe(hero);
    b.observe(book);
    return () => {
      document.documentElement.style.scrollPaddingBottom = "";
      a.disconnect();
      b.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 transition-[transform,opacity,visibility] duration-500 [transition-timing-function:var(--ease-out-expo)] md:hidden ${
        show ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-6 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <a href="#agendar" tabIndex={show ? 0 : -1} className="btn btn-primary w-full shadow-xl">
        Agendar meu horário
        <Arrow className="h-4 w-4" />
      </a>
    </div>
  );
}
