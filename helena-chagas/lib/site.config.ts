/**
 * Configuração única do studio (white label).
 * Para outro estabelecimento: troque este arquivo e os arquivos em /public.
 * Qualquer campo `null` aparece no site como "a confirmar" — nada é inventado.
 */

export type Service = {
  id: string;
  name: string;
  description: string;
  /** minutos; null = pendente de confirmação */
  durationMin: number | null;
  /** reais; null = pendente de confirmação */
  priceFrom: number | null;
  /** foto ilustrativa do serviço */
  image: { src: string; alt: string };
};

export type Professional = {
  id: string;
  /** null = nome pendente de confirmação */
  name: string | null;
};

export type PortfolioItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  tags: string[];
  /** tudo aqui é ilustrativo até o studio enviar fotos próprias */
  illustrative: true;
};

export const siteConfig = {
  /** false enquanto for projeto demonstrativo: mantém o site fora dos buscadores */
  indexable: false,
  demo: true,
  brand: {
    name: "Helena Chagas Nail Design",
    short: "Helena Chagas",
    tagline: "Sua beleza, seu momento.",
    description:
      "Cuidado, delicadeza e autoestima em cada detalhe. Studio de unhas com agendamento online.",
    logo: { src: "/images/logo.webp", width: 760, height: 394 },
  },
  theme: {
    cream: "#F8EFE0",
    nude: "#E6C5AD",
    rose: "#CA998C",
    copper: "#B47859",
    brown: "#633B29",
  },
  hero: {
    videoMp4: "/media/hero-logo.mp4",
    videoWebm: "/media/hero-logo.webm",
    poster: "/media/hero-poster.webp",
    /** cor média do vídeo, para o painel não "estourar" ao carregar */
    videoBg: "#E6D5C3",
  },
  contact: {
    /** somente dígitos com DDI, ex.: 5511999999999 — null = pendente */
    whatsapp: null as string | null,
    /** dados de EXEMPLO (marca fictícia): trocar pelos reais do studio */
    phone: "(11) 90000-0000" as string | null,
    email: "contato@helenachagas.example" as string | null,
    instagram: "@helenachagas.demo" as string | null,
    address: "Rua das Flores, 123" as string | null,
    city: "São Paulo, SP" as string | null,
    mapsUrl: null as string | null,
    hours: "Seg a sex, 9h às 19h. Sáb, 9h às 15h" as string | null,
  },
  studio: {
    stations: 6,
    professionals: 6,
  },
  services: [
    {
      id: "esmaltacao",
      name: "Esmaltação tradicional",
      description: "Cor e brilho com acabamento cuidadoso, nas suas unhas naturais.",
      durationMin: 60 as number | null,
      priceFrom: 60 as number | null,
      image: { src: "/images/servico-esmaltacao.webp", alt: "Mão com unhas curtas esmaltadas em nude, sobre uma manta de tricô bege" },
    },
    {
      id: "alongamento",
      name: "Alongamento",
      description: "Formatos amendoado, bailarina e outros, no comprimento que combina com você.",
      durationMin: 150 as number | null,
      priceFrom: 150 as number | null,
      image: { src: "/images/servico-alongamento.webp", alt: "Mãos com unhas longas em lilás claro brilhante, sobre cetim branco" },
    },
    {
      id: "nail-art",
      name: "Nail art e acabamentos",
      description: "Francesinha, brilho, cromado e detalhes delicados.",
      durationMin: 90 as number | null,
      priceFrom: 80 as number | null,
      image: { src: "/images/servico-nail-art.webp", alt: "Mão com unhas amendoadas em nude e desenho de ondas brancas, com um colar fino" },
    },
    {
      id: "manutencao",
      name: "Manutenção e cuidado",
      description: "Para manter suas unhas bonitas e saudáveis entre uma sessão e outra.",
      durationMin: 90 as number | null,
      priceFrom: 100 as number | null,
      image: { src: "/images/servico-manutencao.webp", alt: "Uma mão segurando um pote de creme hidratante e a outra tocando o creme, sobre fundo bege" },
    },
  ] satisfies Service[],
  professionals: [
    { id: "p1", name: null },
    { id: "p2", name: null },
    { id: "p3", name: null },
    { id: "p4", name: null },
    { id: "p5", name: null },
    { id: "p6", name: null },
  ] satisfies Professional[],
  portfolio: [
    {
      id: "nude-amendoado",
      src: "/images/nude-amendoado.webp",
      width: 1100,
      height: 1467,
      alt: "Mão com unhas amendoadas em rosa nude, apoiada sobre um guardanapo branco",
      title: "Nude amendoado",
      tags: ["amendoado"],
      illustrative: true,
    },
    {
      id: "nude-perolas",
      src: "/images/nude-perolas.webp",
      width: 1100,
      height: 1464,
      alt: "Mão com unhas amendoadas em nude, apoiada num tecido branco com pérolas",
      title: "Nude com pérolas",
      tags: ["amendoado"],
      illustrative: true,
    },
    {
      id: "rosa-brilho",
      src: "/images/rosa-brilho.webp",
      width: 853,
      height: 1067,
      alt: "Mão com unhas amendoadas em rosa, uma delas com glitter, sobre fundo rosa claro",
      title: "Rosa com brilho",
      tags: ["amendoado", "brilho"],
      illustrative: true,
    },
    {
      id: "rosado-delicado",
      src: "/images/rosado-delicado.webp",
      width: 746,
      height: 933,
      alt: "Mãos cruzadas com unhas curtas em rosa claro, sobre um tecido branco",
      title: "Rosado delicado",
      tags: ["natural"],
      illustrative: true,
    },
    {
      id: "cartela-esmaltes",
      src: "/images/cartela-esmaltes.webp",
      width: 1100,
      height: 1651,
      alt: "Três esmaltes em tons de cinza, nude e vinho sobre uma bancada clara",
      title: "A cartela de cores",
      tags: ["esmaltes"],
      illustrative: true,
    },
    {
      id: "arte-fina",
      src: "/images/arte-fina.webp",
      width: 1100,
      height: 1375,
      alt: "Mão com unhas curtas, duas com desenho de traço fino, sobre cetim pêssego e manga listrada",
      title: "Arte em traço fino",
      tags: ["natural"],
      illustrative: true,
    },
  ] satisfies PortfolioItem[],
  portfolioFilters: [
    { id: "todos", label: "Todos" },
    { id: "amendoado", label: "Amendoado" },
    { id: "natural", label: "Natural" },
    { id: "brilho", label: "Com brilho" },
    { id: "esmaltes", label: "Esmaltes" },
  ] as { id: string; label: string }[],
  /** vazio até existirem depoimentos reais — a seção não é exibida */
  testimonials: [] as { id: string; name: string; text: string }[],
  faq: [
    {
      q: "Preciso de cadastro para agendar?",
      a: "Não. Você informa só o nome e o WhatsApp.",
    },
    {
      q: "Como funciona o agendamento?",
      a: "Escolha o procedimento, a profissional (ou a primeira disponível), a data e o horário. Antes de confirmar, você revê o resumo.",
    },
    {
      q: "Posso escolher quem vai me atender?",
      a: "Pode. Se não tiver preferência, escolha a primeira disponível.",
    },
    {
      q: "Quanto custa e quanto tempo leva?",
      a: "Os valores e as durações ficam visíveis ao escolher cada procedimento. Eles serão definidos pelo studio.",
    },
    {
      q: "Como cancelo ou reagendo?",
      a: "Pelo WhatsApp da confirmação. O fluxo completo de cancelamento e reagendamento entra junto com a agenda real.",
    },
  ],
  nav: [
    { href: "#servicos", label: "Serviços" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#studio", label: "Studio" },
    { href: "#duvidas", label: "Dúvidas" },
    { href: "#contato", label: "Contato" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export const formatPrice = (v: number | null) =>
  v === null
    ? "Valor a confirmar"
    : `A partir de ${v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;

export const formatDuration = (m: number | null) =>
  m === null ? "Duração a confirmar" : m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m} min`;
