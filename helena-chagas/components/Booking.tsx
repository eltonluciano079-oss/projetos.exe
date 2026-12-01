"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { siteConfig, formatDuration, formatPrice } from "@/lib/site.config";
import { Arrow, Check, WhatsAppIcon } from "./icons";

type Day = { iso: string; weekday: string; day: string; month: string; long: string };
type Step = 0 | 1 | 2 | 3 | 4;

const HINTS = [
  "Escolha um procedimento para continuar.",
  "Escolha a profissional ou a primeira disponível.",
  "Escolha o dia e o horário.",
  "Preencha nome, WhatsApp e aceite para continuar.",
  "",
];
const STEPS = ["Procedimento", "Profissional", "Data e horário", "Seus dados", "Revisão"];
/** Horários de EXEMPLO. A grade real vem da agenda (Fase 2). */
const DEMO_TIMES = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
const phoneValid = (v: string) => /^\d{10,11}$/.test(v.replace(/\D/g, ""));

function buildDays(): Day[] {
  const out: Day[] = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    out.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      weekday: d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
      day: String(d.getDate()),
      month: d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""),
      long: d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }),
    });
  }
  return out;
}

const NO_DAYS: Day[] = [];
let clientDays: Day[] | null = null;
const subscribeNever = () => () => {};
const getClientDays = () => (clientDays ??= buildDays());
const getServerDays = () => NO_DAYS;

export default function Booking() {
  const { services, professionals, contact } = siteConfig;
  const [step, setStep] = useState<Step>(0);
  const [done, setDone] = useState(false);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [proId, setProId] = useState<string | null>(null);
  const [dayIso, setDayIso] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState(false);
  const [hintState, setHintState] = useState<{ text: string; sel: string }>({ text: "", sel: "" });
  // Os dias dependem da data de hoje: o servidor renderiza vazio e o cliente preenche.
  const days = useSyncExternalStore(subscribeNever, getClientDays, getServerDays);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Clique em um serviço da lista pré-seleciona o procedimento.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-service]");
      if (!t?.dataset.service) return;
      setServiceId(t.dataset.service);
      setDone(false);
      setStep(1);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const service = services.find((s) => s.id === serviceId) ?? null;
  const day = days.find((d) => d.iso === dayIso) ?? null;
  const sel = `${serviceId}|${proId}|${dayIso}|${time}`;
  const hint = hintState.sel === sel ? hintState.text : "";

  const proLabel = (id: string | null) => {
    if (!id) return "";
    if (id === "any") return "Primeira disponível";
    const i = professionals.findIndex((p) => p.id === id);
    return professionals[i]?.name ?? `Profissional ${i + 1}`;
  };

  const errors = useMemo(
    () => ({
      name: name.trim().length < 2 ? "Digite seu nome." : "",
      phone: phoneValid(phone) ? "" : "Digite um WhatsApp com DDD, por exemplo (11) 91234-5678.",
      consent: consent ? "" : "Para continuar, aceite o uso dos dados para confirmar o horário.",
    }),
    [name, phone, consent],
  );

  const canNext = [
    !!serviceId,
    !!proId,
    !!dayIso && !!time,
    !errors.name && !errors.phone && !errors.consent,
    true,
  ][step];

  const goto = (s: Step) => {
    setStep(s);
    setTouched(false);
    setHintState({ text: "", sel });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };
  const next = () => {
    if (step === 3) setTouched(true);
    if (!canNext) {
      if (step === 3) {
        const firstBad = errors.name ? "b-name" : errors.phone ? "b-phone" : "b-consent";
        requestAnimationFrame(() => document.getElementById(firstBad)?.focus());
      } else {
        setHintState({ text: HINTS[step], sel });
      }
      return;
    }
    if (step === 4) return setDone(true);
    goto((step + 1) as Step);
  };

  const summary = [
    ["Procedimento", service?.name],
    ["Profissional", proLabel(proId)],
    ["Data", day?.long],
    ["Horário", time ?? undefined],
  ] as const;

  const waText = encodeURIComponent(
    `Olá! Quero agendar: ${service?.name ?? ""}, ${day?.long ?? ""} às ${time ?? ""}. Profissional: ${proLabel(proId)}. Meu nome: ${name.trim()}.`,
  );
  const waHref = contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${waText}` : null;

  const reset = () => {
    setDone(false);
    setStep(0);
    setServiceId(null);
    setProId(null);
    setDayIso(null);
    setTime(null);
    setName("");
    setPhone("");
    setConsent(false);
    setTouched(false);
  };

  const tile =
    "flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-2xl border border-brown/30 bg-white px-4 py-3 text-left transition-[background-color,border-color,transform] duration-300 hover:border-brown has-[:checked]:border-copper-deep has-[:checked]:bg-copper-deep has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brown active:scale-[0.99]";

  return (
    <section id="agendar" className="section bg-blush">
      <div className="wrap">
        <div className="max-w-[640px]" data-reveal>
          <h2 className="display-lg">Agende seu horário.</h2>
          <p className="mt-6 text-ink-soft">Sem cadastro. Só nome e WhatsApp, e você revê tudo antes de confirmar.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          {/* Resumo lateral */}
          <aside className="hidden rounded-[22px] bg-white/80 p-8 lg:col-span-4 lg:block" aria-label="Resumo do agendamento">
            <h3 className="font-display text-2xl">Seu agendamento</h3>
            <dl className="mt-6 space-y-5">
              {summary.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-display text-xl">{v || <span className="text-ink-soft">—</span>}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div ref={panelRef} className="min-w-0 rounded-[22px] bg-white p-5 shadow-[0_24px_50px_-28px_rgb(99_59_41/0.4)] sm:p-8 lg:col-span-8">
            {done ? (
              <div role="status" aria-live="polite">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-copper-deep text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-4xl">Resumo pronto, {name.trim().split(" ")[0]}.</h3>
                <p className="mt-4 max-w-[52ch] text-ink-soft">
                  Esta é uma demonstração: ainda não há agenda real conectada, então nenhum horário
                  foi reservado. A reserva, a confirmação por WhatsApp e a sincronia com o Google
                  Agenda entram na próxima fase.
                </p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {summary.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">{k}</dt>
                      <dd className="font-display text-xl">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {waHref ? (
                    <a className="btn btn-primary" href={waHref} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5" /> Enviar pelo WhatsApp
                    </a>
                  ) : (
                    <button type="button" className="btn btn-primary" disabled>
                      <WhatsAppIcon className="h-5 w-5" /> Enviar pelo WhatsApp
                    </button>
                  )}
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    Novo agendamento
                  </button>
                </div>
                {!waHref && (
                  <p className="mt-3 text-sm text-ink-soft">O envio pelo WhatsApp será ativado quando o número do studio for confirmado.</p>
                )}
              </div>
            ) : (
              <form
                className="min-w-0"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
              >
                <ol className="flex gap-2" aria-label="Etapas">
                  {STEPS.map((s, i) => (
                    <li
                      key={s}
                      aria-current={i === step ? "step" : undefined}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-copper-deep" : "bg-brown/15"}`}
                    >
                      <span className="visually-hidden">{s}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Passo {step + 1} de {STEPS.length}
                </p>
                <h3 ref={headingRef} tabIndex={-1} className="mt-1 font-display text-4xl outline-none">
                  {STEPS[step]}
                </h3>

                <div className="mt-6 min-w-0" key={step}>
                  {step === 0 && (
                    <fieldset>
                      <legend className="visually-hidden">Escolha o procedimento</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {services.map((s) => (
                          <label key={s.id} className={tile}>
                            <input
                              type="radio"
                              name="service"
                              value={s.id}
                              checked={serviceId === s.id}
                              onChange={() => setServiceId(s.id)}
                              className="visually-hidden"
                            />
                            <span>
                              <span className="block font-display text-xl leading-tight">{s.name}</span>
                              <span className="block text-[0.8rem] opacity-85">
                                {formatPrice(s.priceFrom)} · {formatDuration(s.durationMin)}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset>
                      <legend className="visually-hidden">Escolha a profissional</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[{ id: "any", name: "Primeira disponível" }, ...professionals].map((p, i) => (
                          <label key={p.id} className={tile}>
                            <input
                              type="radio"
                              name="pro"
                              value={p.id}
                              checked={proId === p.id}
                              onChange={() => setProId(p.id)}
                              className="visually-hidden"
                            />
                            <span className="font-display text-xl">
                              {p.id === "any" ? "Primeira disponível" : (p.name ?? `Profissional ${i}`)}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <div>
                      <fieldset className="min-w-0">
                        <legend className="mb-3 text-sm font-semibold">Dia</legend>
                        <div className="relative -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
                          {days.map((d) => (
                            <label
                              key={d.iso}
                              className="flex min-h-[76px] w-[68px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-2xl border border-brown/30 transition-colors duration-300 hover:border-brown has-[:checked]:border-copper-deep has-[:checked]:bg-copper-deep has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brown"
                            >
                              <input type="radio" name="day" value={d.iso} checked={dayIso === d.iso} onChange={() => { setDayIso(d.iso); setTime(null); }} className="visually-hidden" />
                              <span className="text-[0.7rem] font-semibold uppercase tracking-wider">{d.weekday}</span>
                              <span className="font-display text-2xl leading-none">{d.day}</span>
                              <span className="text-[0.7rem] uppercase opacity-80">{d.month}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <fieldset className="mt-6">
                        <legend className="mb-3 text-sm font-semibold">Horário</legend>
                        {dayIso ? (
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                            {DEMO_TIMES.map((t) => (
                              <label key={t} className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-brown/30 font-semibold transition-colors duration-300 hover:border-brown has-[:checked]:border-copper-deep has-[:checked]:bg-copper-deep has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brown">
                                <input type="radio" name="time" value={t} checked={time === t} onChange={() => setTime(t)} className="visually-hidden" />
                                {t}
                              </label>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-ink-soft">Escolha um dia para ver os horários.</p>
                        )}
                        <p className="mt-3 text-[0.8rem] text-ink-soft">Horários de exemplo. A agenda real é conectada na próxima fase.</p>
                      </fieldset>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="grid gap-5">
                      <div>
                        <label htmlFor="b-name" className="text-sm font-semibold">Nome</label>
                        <input
                          id="b-name"
                          name="name"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          aria-invalid={touched && !!errors.name}
                          aria-describedby={touched && errors.name ? "e-name" : undefined}
                          className="mt-2 min-h-[52px] w-full rounded-xl border border-brown/40 bg-white px-4 focus:border-brown"
                          placeholder="Maria Silva…"
                        />
                        {touched && errors.name && <p id="e-name" className="mt-2 text-sm font-semibold text-[#8a2f1c]">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="b-phone" className="text-sm font-semibold">WhatsApp</label>
                        <input
                          id="b-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          value={phone}
                          onChange={(e) => setPhone(maskPhone(e.target.value))}
                          aria-invalid={touched && !!errors.phone}
                          aria-describedby={touched && errors.phone ? "e-phone" : undefined}
                          className="mt-2 min-h-[52px] w-full rounded-xl border border-brown/40 bg-white px-4 focus:border-brown"
                          placeholder="(11) 91234-5678…"
                        />
                        {touched && errors.phone && <p id="e-phone" className="mt-2 text-sm font-semibold text-[#8a2f1c]">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="flex cursor-pointer items-start gap-3 text-sm">
                          <input
                            id="b-consent"
                            name="consent"
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            aria-describedby={touched && errors.consent ? "e-consent" : undefined}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--c-brown)]"
                          />
                          <span>Aceito que o studio use meu nome e WhatsApp apenas para confirmar este horário (LGPD).</span>
                        </label>
                        {touched && errors.consent && <p id="e-consent" className="mt-2 text-sm font-semibold text-[#8a2f1c]">{errors.consent}</p>}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <p className="text-ink-soft">Confira os dados antes de confirmar.</p>
                      <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                        {[...summary, ["Nome", name.trim()], ["WhatsApp", phone]].map(([k, v]) => (
                          <div key={k as string}>
                            <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">{k}</dt>
                            <dd className="font-display text-xl">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>

                {hint && (
                  <p role="alert" className="mt-6 text-sm font-semibold text-[#8a2f1c]">
                    {hint}
                  </p>
                )}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => goto(Math.max(0, step - 1) as Step)}
                    disabled={step === 0}
                  >
                    Voltar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {step === 4 ? "Confirmar agendamento" : "Continuar"}
                    <Arrow className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
