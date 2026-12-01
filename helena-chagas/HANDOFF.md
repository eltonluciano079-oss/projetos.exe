# Prompt de retomada (colar após limpar o contexto)

Você é o agente **Picasso** (landing pages). Responda em português do Brasil, direto e curto; sem textões. Retomamos o projeto **Helena Chagas Nail Design** (marca FICTÍCIA, peça de portfólio do usuário).

## Onde está tudo
- Código: `/home/user/helena-chagas` (Next 16.4.6, React 19, Tailwind 4, TypeScript, GSAP, Playwright). **Não é repositório git e o ambiente é temporário**: pedir ao usuário um repositório do GitHub e subir o projeto antes de qualquer coisa longa.
- Contexto: `PRODUCT.md`, `.impeccable/surfaces/app-page-tsx.md` (direction contract), `.impeccable/review/` (capturas), `AGENTS.md` (Next 16 tem mudanças; ler `node_modules/next/dist/docs/` se tocar em APIs do Next).
- Config única do studio (white label): `lib/site.config.ts`. Tudo `null` aparece como "a confirmar".
- Comandos: `npm run build` · `npx next start -p 3100` (matar antes: `pkill -f next-server`) · `npx playwright test --trace off` (usa `localhost:3100`) · prévia estática: `npm i --no-save esbuild @tailwindcss/cli` e `node scripts/build-preview.mjs` (gera `preview-dist/`).
- Prévia publicada (privada): https://claude.ai/artifact/5YWswqicmDXV5irodYGAu6 (v2). Republicar: tool Artifact, `file_path=preview-dist/index.html`, `root=preview-dist`, `files` com os arquivos alterados (app.js, app.css...).

## Estado (Fase 1, só visual/front; aguardando aprovação do usuário)
- Visual atual: fundo branco com faixas creme/blush; hero com foto de mão + vídeo da logo em cartão logo abaixo; cabeçalho com logo centralizada (logo maior a pedido); botões em cobre-profundo `#9C6247`; Instrument Serif + Montserrat + Allura (só em "seu momento."). Seções: Hero, Serviços (4 colunas sem ícone), Portfólio (5 fotos, filtros, lightbox), Studio, Experiência (4 valores), Agendamento (5 passos, só demonstração), FAQ, Contato, Footer. Depoimentos ocultos (sem dados).
- Removidos a pedido: ícones de unha (genéricos; **só voltam com exemplos do usuário**), imagem das mulheres mostrando as mãos, seção da equipe.
- Testes: 25 passam, 1 pulado de propósito (Playwright, 1440px e 390px; inclui axe, agendamento, galeria, vídeo, regressões de overflow e de revelação).
- **Ainda não feito:** 3 revisões independentes (funcionalidade, segurança, visual/desempenho), `impeccable detect --json --changed` + finish reviewer, DESIGN.md, aprovação do usuário.
- **Fase 2 (só após aprovação do visual):** Supabase, Google Agenda, WhatsApp Cloud API, painel admin, deploy Vercel (deploy só com aprovação explícita). Projeto de módulo: `scheduling` fundo com interface `availability / book / cancel / reschedule`; adaptadores Supabase, Google Calendar, WhatsApp, cada um com versão em memória para testes; `tenant_id` em tudo; unicidade no banco. Credenciais só em `.env` (ver `.env.example`).

## Regras que valem sempre
- Nunca inventar preços, endereço, horários, contatos, nomes, depoimentos. Faltou = "a confirmar". Aviso "projeto demonstrativo, marca fictícia" permanece.
- Imagens de IA são ilustrativas. Fotos de terceiros: não remover marca d'água nem crédito (`@studio_lorenacassia`, DailyLifestyleBlog etc. ficam de fora). Fotos usadas vêm de Unsplash/Pexels (licença livre; conferir na página antes de publicar).
- Referências visuais e marcações em vermelho do usuário valem mais que o briefing escrito.
- Nada de gastar créditos (Morphix: 5 restantes, 5 por imagem) sem mostrar prompt e custo e receber "gere".
- Skills de design: `impeccable` tem prioridade. Não declarar conclusão sem evidência de teste. Nenhuma integração simulada como real.
- Gravar lições no `picasso.md` só se o usuário pedir (ainda não gravado).

## Armadilhas já resolvidas (não repetir)
- CSS próprio fica em `@layer base/components`; estilos sem layer (ex.: skeleton do Artifact) vencem. Na prévia o `body` é estilizado por `<style>` não-layered em `scripts/build-preview.mjs`.
- Fontes e easing em CSS custom usam valores literais (o Tailwind CLI não emite variáveis `@theme inline`).
- Revelação ao rolar usa IntersectionObserver (ScrollTrigger só em parallax/ramo); `.js-reveal` só entra com movimento permitido.
- Inputs `visually-hidden` dentro de rolagem horizontal precisam de `relative` no contêiner (senão estouram a página).
- Fotos pendentes: estilos pedidos no briefing sem imagem (preta brilhante, bailarina, cromada marrom, verde-esmeralda). Fotos mais claras e arejadas são a prioridade visual (crítica de design).

## Próximos passos sugeridos
1. Perguntar ao usuário o que ainda incomoda no visual e pedir os exemplos de ícones de unha, se quiser ícones.
2. Conseguir um repositório do GitHub e subir o projeto.
3. Trocar fotos escuras do portfólio por claras; FAQ em fundo branco (hoje colado no blush do agendamento); integrar melhor o cartão do vídeo.
4. Rodar as 3 revisões, o detector e gerar DESIGN.md.
5. Só depois da aprovação: Fase 2.

## Créditos das fotos (Pexels, licença livre)
- `nude-perolas.webp`: Elena Sher, https://www.pexels.com/photo/elegant-close-up-of-hand-with-manicure-and-pearl-details-34941685/
- `rosado-delicado.webp`: cottonbro studio, https://www.pexels.com/photo/photo-of-a-woman-s-hands-6941115/ (recorte 4:5)
- `arte-fina.webp`: Pexels, foto 7664093 (https://www.pexels.com/photo/7664093/; autor a confirmar na página), recorte 4:5. Substitui `detalhe-delicado.webp` (roupa preta).
- `rosa-brilho.webp`: Pexels, foto 939835 (https://www.pexels.com/photo/939835/; autor a confirmar na página), recorte 4:5. Substitui `nude-brilho.webp` (fundo escuro).
- `hero-maos.webp`: Pexels, foto 10182680 (https://www.pexels.com/photo/10182680/; autor a confirmar na página), recorte 4:4,2. Substitui `hero-mao.webp` (repetia a foto do portfólio).

## Escopo (definido pelo usuário)
Site institucional, só para apresentação/exibição. O foco é o front-end perfeito. A Fase 2 (Supabase, Google Agenda, WhatsApp Cloud API, painel admin, módulo `scheduling`, deploy) está FORA do escopo, salvo pedido novo. O agendamento fica como demonstração visual.
- Serviços (Pexels, fotos em https://www.pexels.com/photo/<id>/, autores a confirmar): `servico-esmaltacao.webp` 3557600; `servico-alongamento.webp` 30794447; `servico-nail-art.webp` 13867817; `servico-manutencao.webp` 9774611. Recortes 4:5 com leve tom quente.

## Estado atual (fim da sessão)
- Fase 1 visual concluída, aguardando aprovação final do usuário. Fase 2 fora do escopo (site de exibição).
- Prévia (privada): https://claude.ai/artifact/5YWswqicmDXV5irodYGAu6 (v16). Branch: `helena-chagas-nail-design`, pasta `helena-chagas/` do repositório `eltonluciano079-oss/projetos.exe`.
- Verificado: tsc, lint e build com saída 0; 49 testes Playwright passam (1 pulado de propósito); axe WCAG 2.2 AA com 0 violações a 1440px e 390px; sem estouro horizontal de 320 a 1920px.
- Pendências que só o usuário resolve: testar no celular real e com leitor de tela, fotos reais do studio, autores das fotos do Pexels, contato real.
- Armadilhas: limpar `.next/cache/images` ao trocar foto com o mesmo nome; Tailwind 4 espelha com a propriedade `scale` (não `transform`); axe exige `browser.newContext()`; a prévia estática precisa de `npm i --no-save esbuild @tailwindcss/cli`.
