"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site.config";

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
        className="block aspect-[21/9] w-full object-cover"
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

/** Cartão com a logo em movimento: toca só quando visível, respeita movimento reduzido e tem pausa. */
export default function LogoCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] shadow-[0_24px_50px_-28px_rgb(99_59_41/0.4)] ${className}`}
      style={{ backgroundColor: siteConfig.hero.videoBg }}
      data-reveal
    >
      <LogoVideo />
    </div>
  );
}
