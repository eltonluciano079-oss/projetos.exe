"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site.config";
import { Arrow, Sprig } from "./icons";

function LogoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const { hero } = siteConfig;

  const apply = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visible = v.dataset.visible !== "0";
    if (reduce || pausedRef.current || !visible) v.pause();
    else void v.play().catch(() => {});
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(([e]) => {
      v.dataset.visible = e.isIntersecting ? "1" : "0";
      apply();
    });
    io.observe(v);
    reduce.addEventListener("change", apply);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", apply);
    };
  }, [apply]);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    apply();
  };

  return (
    <>
      <video
        ref={ref}
        className="block aspect-video w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={hero.poster}
        aria-hidden="true"
      >
        <source src={hero.videoWebm} type="video/webm" />
        <source src={hero.videoMp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute bottom-2 right-2 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-copper-deep shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-deep"
      >
        <span className="sr-only">Pausar animação do logotipo</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
        </svg>
      </button>
    </>
  );
}

export default function Hero() {
  const { brand, hero } = siteConfig;
  return (
    <>
      <section id="topo" className="relative bg-white pt-[var(--header-h)]">
        <div className="wrap grid items-center gap-10 py-10 md:py-14 lg:min-h-[min(720px,calc(100svh-var(--header-h)))] lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <h1 className="display-xl rise" style={{ ["--d" as string]: "0.1s" }}>
              Sua beleza,
              <br />
              <span className="script text-copper-deep">seu momento.</span>
            </h1>
            <p className="rise mt-7 max-w-[36ch] text-lg text-ink-soft" style={{ ["--d" as string]: "0.25s" }}>
              Cuidado, delicadeza e autoestima em cada detalhe.
            </p>
            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ ["--d" as string]: "0.4s" }}>
              <a href="#agendar" className="btn btn-primary">
                Agendar meu horário
                <Arrow className="h-4 w-4" />
              </a>
              <a href="#portfolio" className="btn btn-ghost">
                Conheça nosso trabalho
              </a>
            </div>
            {siteConfig.demo && (
              <p className="rise mt-8 text-sm text-ink-soft" style={{ ["--d" as string]: "0.55s" }}>
                Projeto demonstrativo de <span translate="no">{brand.short}</span>: marca e imagens ilustrativas.
              </p>
            )}
          </div>

          <div className="rise relative order-1 lg:order-2 lg:col-span-6" style={{ ["--d" as string]: "0.1s" }}>
            <Sprig className="pointer-events-none absolute -left-6 -top-8 hidden h-24 w-48 -rotate-12 text-copper/70 md:block" />
            <div className="rounded-[28px] bg-blush p-3 md:p-4">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[20px] md:aspect-[4/4.2]">
                <Image
                  src="/images/hero-maos.webp"
                  alt="Duas mãos com unhas longas amendoadas em rosa nude, apoiadas numa mesa branca com flores ao fundo"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-10 md:pb-14">
        <div className="wrap">
          <div
            className="relative mx-auto max-w-[560px] overflow-hidden rounded-[22px] shadow-[0_24px_50px_-28px_rgb(99_59_41/0.4)]"
            style={{ backgroundColor: hero.videoBg }}
            data-reveal
          >
            <LogoVideo />
          </div>
        </div>
      </section>
    </>
  );
}
