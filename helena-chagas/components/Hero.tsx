"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/site.config";
import { Arrow, Sprig } from "./icons";

function LogoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const { hero, brand } = siteConfig;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      if (reduce.matches || !visible) v.pause();
      else void v.play().catch(() => {});
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(v);
    reduce.addEventListener("change", sync);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="block aspect-video w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={hero.poster}
      role="img"
      aria-label={`Logotipo animado de ${brand.name}`}
    >
      <source src={hero.videoWebm} type="video/webm" />
      <source src={hero.videoMp4} type="video/mp4" />
    </video>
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
                Projeto demonstrativo de {brand.short}: marca e imagens ilustrativas.
              </p>
            )}
          </div>

          <div className="rise relative order-1 lg:order-2 lg:col-span-6" style={{ ["--d" as string]: "0.1s" }}>
            <Sprig className="pointer-events-none absolute -left-6 -top-8 hidden h-24 w-48 -rotate-12 text-copper/70 md:block" />
            <div className="rounded-[28px] bg-blush p-3 md:p-4">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[20px] md:aspect-[4/4.2]">
                <Image
                  src="/images/hero-mao.webp"
                  alt="Mão com unhas amendoadas em rosa nude, segurando um guardanapo branco"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Logotipo animado" className="bg-white pb-16 md:pb-24">
        <div className="wrap">
          <div
            className="mx-auto max-w-[1000px] overflow-hidden rounded-[22px] shadow-[0_24px_50px_-28px_rgb(99_59_41/0.45)]"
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
