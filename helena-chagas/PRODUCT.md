# Product

<!-- impeccable:product-schema 1 -->

> Fonte: briefing completo do usuário (sem rodada de perguntas, a pedido dele). Itens marcados "inferido" são suposições a confirmar.

## Platform

web

## Stack

Definida pelo usuário: Next.js, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Supabase, Google Calendar API, WhatsApp Cloud API, Vercel, Playwright. Shadcn/UI listado, usado só onde houver ganho real (inferido). Serviços gratuitos primeiro; nenhum serviço pago sem autorização.

## Users

Mulheres brasileiras adultas, classe média e baixa, de várias idades, etnias, tons de pele e biotipos. Buscam beleza, autocuidado, qualidade e preço acessível. Público predominantemente mobile. A tarefa: entender o trabalho do studio e marcar um horário sem cadastro.

## Product Purpose

Site de divulgação com agendamento online para o studio Helena Chagas Nail Design. Transmitir acolhimento, autoestima, confiança e profissionalismo e converter visitantes em clientes. Sucesso: a visitante chega ao agendamento e conclui com poucos campos (nome e WhatsApp).

## Positioning

Sofisticação acessível: ambiente e identidade de studio premium, sem ostentação nem aparência de preço exorbitante. Estrutura reaproveitável (white label) para outros studios de beleza.

## Operating Context

Studio com seis posições de atendimento (três de cada lado, corredor central livre), até seis atendimentos simultâneos. Agendamento por procedimento, profissional (ou primeira disponível), data e horário. Confirmação por WhatsApp e sincronia com Google Agenda (Fase 2). Painel administrativo pelo celular (Fase 2).

## Capabilities and Constraints

- Fase 1: só visual e front. Fase 2 (após aprovação do visual): Supabase, Google Calendar, WhatsApp Cloud API, painel, deploy. Deploy só com aprovação explícita.
- Light Mode. Paleta: Creme #F8EFE0, Nude #E6C5AD, Rosé #CA998C, Cobre #B47859, Marrom #633B29.
- Dados comerciais NÃO fornecidos e pendentes de confirmação: serviços finais, preços, durações, horários, endereço, WhatsApp, redes sociais, nomes das profissionais, depoimentos.
- Marca de demonstração: a "Helena Chagas" é fictícia, peça de portfólio do autor do site (aviso "projeto demonstrativo" obrigatório).
- Imagens de IA são ilustrativas, nunca prova de trabalho real. Sem marcas d'água de terceiros.
- Credenciais só em `.env`. Nenhuma integração simulada apresentada como real.

## Brand Commitments

- Nome: Helena Chagas Nail Design.
- Logotipo fornecido preservado integralmente (cobre degradê, script manuscrita, ramo botânico, unha cobre, "NAIL DESIGN" espaçado).
- Elementos botânicos delicados; tipografia elegante e legível; design editorial premium; pouco dourado e pouco rosa.
- Hero: vídeo animado só do logotipo, 16:9, ~8s, fundo creme, sem áudio, loop; textos e botões em HTML/CSS, não no vídeo.
- Texto sugerido: "Sua beleza, seu momento." / "Cuidado, delicadeza e autoestima em cada detalhe." CTAs: "Agendar meu horário" e "Conheça nosso trabalho".

## Evidence on Hand

- Logo: `assets/source/1.jpg` (2000×2000, fundo creme).
- Vídeo da logo: 864×480, 8s, com áudio a remover.
- Imagens de IA do studio e de clientes (ilustrativas) e fotos de banco de imagens (Unsplash/Pexels) ajustadas à paleta.
- Ausentes (não fabricar): depoimentos reais, fotos de trabalhos reais da Helena, preços, endereço, contatos, equipe real.

## Product Principles

1. Agendar em poucos toques no celular vence qualquer efeito.
2. Nada inventado: o que falta aparece como pendente, em um único arquivo de configuração.
3. Acolhimento e diversidade reais: representatividade de tons de pele e biotipos.
4. Estrutura white label: marca, serviços, equipe e contatos configuráveis; dados isolados por estabelecimento.
5. Movimento com função, respeitando prefers-reduced-motion.

## Accessibility & Inclusion

WCAG 2.2 AA como requisito. Contraste adequado, foco visível, alvos de toque confortáveis, `prefers-reduced-motion`. LGPD para dados pessoais (nome e WhatsApp).
