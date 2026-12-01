"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site.config";

const link =
  "text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-brown no-underline transition-colors hover:text-copper-deep";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { brand, nav } = siteConfig;
  const left = nav.slice(0, 3);
  const right = nav.slice(3);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-brown/10 bg-white/90 backdrop-blur-md"
      style={{ height: "var(--header-h)" }}
    >
      <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center">
          <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
            {left.map((l) => (
              <a key={l.href} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-xl text-brown lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>

        <a href="#topo" translate="no" aria-label={`${brand.name}, início`} className="flex items-center justify-center">
          <Image
            src={brand.logo.src}
            alt={brand.name}
            width={brand.logo.width}
            height={brand.logo.height}
            priority
            className="h-[58px] w-auto md:h-[70px]"
          />
        </a>

        <div className="flex items-center justify-end gap-8">
          <nav aria-label="Secundária" className="hidden items-center gap-8 lg:flex">
            {right.map((l) => (
              <a key={l.href} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#agendar" className="btn btn-primary !min-h-11 !px-5 !text-[0.8125rem]">
            Agendar
          </a>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal (celular)"
          className="absolute inset-x-0 top-full border-b border-brown/10 bg-white lg:hidden"
        >
          <ul className="wrap flex flex-col py-2">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center border-b border-brown/10 font-display text-3xl text-brown no-underline last:border-0"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
