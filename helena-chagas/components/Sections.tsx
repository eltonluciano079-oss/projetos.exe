import Image from "next/image";
import { siteConfig } from "@/lib/site.config";
import { Check, Plus, Sprig, WhatsAppIcon } from "./icons";
import LogoCard from "./LogoCard";

const FACTS = [
  `${siteConfig.studio.stations} posições de atendimento, três de cada lado`,
  "Corredor central livre para circular com conforto",
  "Luz quente, mobiliário funcional e decoração organizada",
];

export function Studio() {
  return (
    <section id="studio" className="section bg-cream">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-7" data-reveal>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] lg:aspect-[1/1]">
            <Image
              src="/images/studio-ambiente.webp"
              alt="Studio com três posições de atendimento de cada lado e corredor central livre, em tons de rosé e madeira clara"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          {siteConfig.demo && <p className="mt-3 text-center text-sm text-ink-soft lg:text-left">Imagem ilustrativa do ambiente.</p>}
        </div>
        <div className="lg:col-span-5">
          <h2 className="display-lg text-center lg:text-left" data-reveal>
            Conheça nosso studio.
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-center text-ink-soft lg:mx-0 lg:text-left" data-reveal>
            Um espaço pensado para você relaxar enquanto cuidamos de cada detalhe.
          </p>
          <ul className="mx-auto mt-8 w-fit max-w-full space-y-4 lg:mx-0" data-stagger>
            {FACTS.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-copper-deep" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a href="#agendar" className="btn btn-primary mx-auto mt-10 flex w-fit lg:mx-0 lg:inline-flex">
            Agendar meu horário
          </a>
          <LogoCard className="mt-12 max-w-[480px]" />
        </div>
      </div>
    </section>
  );
}

const VALUES: { title: string; text: string }[] = [
  { title: "Acolhimento", text: "Você é recebida com calma, sem pressa e sem julgamento." },
  { title: "Autoestima", text: "Cada detalhe pensado para você se olhar e se sentir bem." },
  { title: "Confiança", text: "Procedimento explicado, tempo combinado, resultado conversado antes." },
  { title: "Profissionalismo", text: "Ambiente organizado e atendimento cuidadoso do começo ao fim." },
];

export function Experience() {
  return (
    <section id="experiencia" className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <h2 className="display-lg mx-auto max-w-[18ch] text-center lg:col-span-5 lg:mx-0 lg:text-left" data-reveal>
          Do primeiro contato ao último detalhe.
        </h2>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7" data-stagger>
          {VALUES.map((v) => (
            <li key={v.title} className="border-t border-brown/25 pt-6 text-center lg:text-left">
              <h3 className="font-display text-[1.5rem]">{v.title}</h3>
              <p className="mx-auto mt-2 max-w-[32ch] text-[0.95rem] text-ink-soft lg:mx-0">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  const list = siteConfig.testimonials;
  if (list.length === 0) return null;
  return (
    <section id="depoimentos" className="section bg-white">
      <div className="wrap">
        <h2 className="display-lg">O que dizem as clientes.</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {list.map((t) => (
            <li key={t.id}>
              <blockquote className="font-display text-3xl leading-snug">“{t.text}”</blockquote>
              <p className="mt-3 text-sm text-ink-soft">{t.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="section bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 className="display-lg lg:col-span-5" data-reveal>
          Perguntas frequentes.
        </h2>
        <div className="lg:col-span-7" data-reveal>
          {siteConfig.faq.map((f) => (
            <details key={f.q} className="group border-b border-brown/25 first:border-t">
              <summary className="group/q flex min-h-16 items-center justify-between gap-6 py-4">
                <span className="font-display text-[1.5rem] leading-snug transition-colors duration-300 group-hover/q:text-copper-deep sm:text-[1.75rem]">{f.q}</span>
                <Plus className="faq-icon h-5 w-5 shrink-0 text-copper-deep transition-transform duration-300" />
              </summary>
              <p className="max-w-[56ch] pb-6 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const pending = "A confirmar";

export function Contact() {
  const c = siteConfig.contact;
  const rows: [string, string | null][] = [
    ["WhatsApp", c.phone ?? c.whatsapp],
    ["Endereço", c.address ? `${c.address}${c.city ? `, ${c.city}` : ""}` : null],
    ["Horário de funcionamento", c.hours],
    ["Instagram", c.instagram],
    ["E-mail", c.email],
  ];
  const waHref = c.whatsapp ? `https://wa.me/${c.whatsapp}` : null;
  return (
    <section id="contato" className="section bg-cream">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal>
          <div className="mb-6 flex items-end justify-center lg:justify-start" aria-hidden="true">
            <Sprig className="h-20 w-40 text-copper/70" />
            <Sprig className="-ml-6 h-20 w-40 -scale-x-100 text-copper/70" />
          </div>
          <h2 className="display-lg text-center lg:text-left">Vamos conversar?</h2>
          <p className="mx-auto mt-6 max-w-[36ch] text-center text-ink-soft lg:mx-0 lg:text-left">Tire dúvidas ou combine um horário direto com o studio.</p>
          <div className="mt-8 flex flex-col items-center lg:items-start">
            {waHref ? (
              <a href={waHref} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            ) : (
              <>
                <button type="button" className="btn btn-primary" disabled>
                  <WhatsAppIcon className="h-5 w-5" />
                  Falar no WhatsApp
                </button>
                <p className="mt-3 text-center text-sm text-ink-soft lg:text-left">Demonstração: o botão não abre conversa real.</p>
              </>
            )}
          </div>
        </div>

        <dl className="lg:col-span-7" data-stagger>
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-t border-brown/25 py-5 last:border-b sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6">
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">{k}</dt>
              <dd className={`font-display text-2xl [text-wrap:balance] [overflow-wrap:anywhere] ${v ? "" : "text-ink-soft"}`}>{v ?? pending}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  const { brand, demo } = siteConfig;
  return (
    <footer className="bg-white pb-28 pt-14 md:pb-14">
      <div className="wrap flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <Image src={brand.logo.src} alt={brand.name} width={brand.logo.width} height={brand.logo.height} loading="lazy" className="h-[72px] w-auto" />
          <p className="mt-4 max-w-[42ch] text-sm text-ink-soft">{brand.description}</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start">
          {siteConfig.nav.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-brown no-underline hover:text-copper-deep">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="wrap mt-10 border-t border-brown/20 pt-6 text-center text-sm text-ink-soft md:text-left">
        {demo && (
          <p>
            Projeto demonstrativo: <span translate="no">{brand.name}</span> é uma marca fictícia. Imagens ilustrativas, geradas
            por IA ou de bancos de imagens gratuitos. Preços, horários e contatos são exemplos.
          </p>
        )}
        <p className="mt-2">
          Dados pessoais informados no agendamento (nome e WhatsApp) são usados apenas para
          confirmar o horário, conforme a LGPD.
        </p>
      </div>
    </footer>
  );
}
