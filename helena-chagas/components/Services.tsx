import { siteConfig, formatDuration, formatPrice } from "@/lib/site.config";

export default function Services() {
  return (
    <section id="servicos" className="section bg-cream">
      <div className="wrap">
        <div className="mx-auto max-w-[620px] text-center" data-reveal>
          <h2 className="display-lg">Cada unha, um cuidado.</h2>
          <p className="mt-6 text-ink-soft">Sem cadastro. Só nome e WhatsApp, e você revê tudo antes de confirmar.</p>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {siteConfig.services.map((s) => (
            <li key={s.id} className="flex flex-col items-center text-center">
              <span aria-hidden="true" className="block h-[2px] w-10 bg-copper-deep" />
              <h3 className="mt-6 flex font-display text-[1.5rem] leading-tight sm:min-h-[2.4em] sm:items-center">{s.name}</h3>
              <p className="mt-3 max-w-[30ch] flex-1 text-[0.95rem] text-ink-soft">{s.description}</p>
              <p className="mt-4 text-[0.8125rem] font-semibold tracking-wide">
                {formatPrice(s.priceFrom)}
                <br />
                {formatDuration(s.durationMin)}
              </p>
              <a
                href="#agendar"
                data-service={s.id}
                className="mt-5 inline-flex min-h-11 items-center border-b border-brown text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-brown no-underline transition-colors hover:border-copper-deep hover:text-copper-deep"
              >
                Agendar
                <span className="visually-hidden">&nbsp;{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
