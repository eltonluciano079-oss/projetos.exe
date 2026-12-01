"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Movimento global. Cada efeito tem uma função:
 *  - [data-reveal]  : revela o bloco ao entrar na tela (orienta a leitura)
 *  - [data-stagger] : filhos entram em sequência (listas e galeria)
 *  - [data-parallax]: deslocamento discreto de imagens grandes (profundidade)
 *  - .sprig         : o ramo botânico se desenha ao entrar (assinatura da marca)
 * Só transform/opacity/stroke. Nada roda com prefers-reduced-motion.
 *
 * A revelação usa IntersectionObserver (não posições em cache), então continua
 * correta quando a altura da página muda (filtro do portfólio, imagens, fontes).
 */
export default function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = document.documentElement;
      root.classList.add("js-reveal");

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            io.unobserve(el);
            if (el.hasAttribute("data-stagger")) {
              Array.from(el.children).forEach((c, i) => {
                (c as HTMLElement).style.transitionDelay = `${i * 90}ms`;
                c.classList.add("reveal-in");
              });
            } else {
              el.classList.add("reveal-in");
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
      );
      document.querySelectorAll("[data-reveal], [data-stagger]").forEach((el) => io.observe(el));

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 6;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<SVGElement>(".sprig").forEach((svg) => {
        gsap.fromTo(
          svg.querySelectorAll("path"),
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: "power2.out",
            stagger: 0.05,
            scrollTrigger: { trigger: svg, start: "top 90%", once: true },
          },
        );
      });

      return () => {
        io.disconnect();
        root.classList.remove("js-reveal");
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
