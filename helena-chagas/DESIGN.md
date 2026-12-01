---
name: Helena Chagas Nail Design
description: Studio de unhas claro e fotográfico: branco, creme e blush, cobre nos botões, unhas como protagonistas.
colors:
  white: "#ffffff"
  cream: "#f8efe0"
  cream-deep: "#f1e2cd"
  blush: "#fbf1eb"
  nude: "#e6c5ad"
  rose: "#ca998c"
  copper: "#b47859"
  copper-deep: "#9c6247"
  brown: "#633b29"
  brown-deep: "#4a2b1d"
  ink-soft: "#684433"
  error: "#8a2f1c"
typography:
  display:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "4.75rem"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "0em"
  headline:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0em"
  title:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
  script:
    fontFamily: "Allura, cursive"
    fontSize: "1.18em"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0em"
rounded:
  sm: "12px"
  md: "14px"
  lg: "16px"
  xl: "22px"
  frame: "28px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  section: "clamp(72px, 11vw, 144px)"
components:
  button-primary:
    backgroundColor: "{colors.copper-deep}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.brown}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.brown}"
    rounded: "{rounded.md}"
    padding: "0 28px"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.blush}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "32px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brown}"
    rounded: "{rounded.sm}"
    height: "52px"
    padding: "0 16px"
  choice-tile:
    backgroundColor: "{colors.white}"
    textColor: "{colors.brown}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  choice-tile-selected:
    backgroundColor: "{colors.copper-deep}"
    textColor: "{colors.white}"
---

# Design System: Helena Chagas Nail Design

## Overview

**Creative North Star: "O Studio de Luz Suave"**

Um studio de unhas claro e fotográfico. A página é branco como papel, com faixas de creme e blush como luz de janela, e as unhas são as protagonistas: fotos grandes, arejadas, com fundos claros. O texto fala baixo, o cobre aparece só onde há ação, e a marca (logo em movimento, ramo botânico) assina sem competir com as fotos.

O tom é acolhedor e sofisticado sem ostentação: serifa fina de beleza nos títulos, sans geométrica limpa no texto, e um único toque de script em duas palavras que ecoa a logo. Nada de campos de cor escuros em tela cheia, e nada de cartões iguais empilhados como estrutura da página.

**Key Characteristics:**
- Branco como base; creme e blush só como faixas e molduras.
- Fotos claras e arejadas, nunca escuras; toda imagem ilustrativa é marcada como tal.
- Um botão forte por vista, em cobre profundo.
- Títulos em serifa fina (Gilda Display); script só em "seu momento.".
- Marca fictícia: o aviso de demonstração permanece visível.

## Colors

Paleta quente e clara: papel branco, luz creme e blush, com cobre como único acento e marrom para texto.

### Primary
- **Cobre Profundo** (#9c6247): botões primários, passo atual do agendamento, ícones de ação e seleção. Contraste 4,9:1 com texto branco.

### Secondary
- **Cobre** (#b47859): ramo botânico, seleção de texto e detalhes de marca. Não usar para texto pequeno.

### Neutral
- **Branco Papel** (#ffffff): fundo base da página, cartões e campos.
- **Creme** (#f8efe0): faixas de seção (Serviços, Studio, Contato).
- **Creme Profundo** (#f1e2cd): variação de creme para superfícies sobre creme.
- **Blush** (#fbf1eb): moldura do hero, seção de agendamento, hover do botão ghost.
- **Nude** (#e6c5ad) e **Rosé** (#ca998c): tinta suave e barra de rolagem; nunca como fundo de texto.
- **Marrom** (#633b29): texto principal, linhas e títulos.
- **Marrom Profundo** (#4a2b1d): fundo da janela de foto ampliada e legendas sobre foto.
- **Marrom Suave** (#684433): texto secundário.
- **Vermelho Terra** (#8a2f1c): mensagens de erro do formulário.

### Named Rules
**The One Copper Rule.** O cobre profundo aparece em uma ação principal por vista. Sua raridade é o que faz o botão ser encontrado.

**The Light Photo Rule.** Fotos usadas no site têm fundo claro e tom quente ou rosado. Foto escura ou de terceiros com marca d'água ou crédito de autor não entra.

## Typography

**Display Font:** Gilda Display (com Times New Roman)
**Body Font:** Montserrat Variable (com Montserrat, system-ui)
**Script Font:** Allura, só em duas palavras do hero

**Character:** serifa de moda e beleza, fina e de largura normal, contra uma sans geométrica limpa. O script ecoa a assinatura da logo e aparece uma vez.

### Hierarchy
- **Display** (400, `clamp(2.6rem, 5.6vw, 4.75rem)`, 1,06): título do hero.
- **Headline** (400, `clamp(2rem, 4.4vw, 3.25rem)`, 1,12): títulos de seção.
- **Title** (400, 1,5rem, 1,25): nome de serviço e valores de marca.
- **Body** (400, 1,0625rem, 1,65): texto corrido, até 65–75ch.
- **Label** (600, 0,75–0,8125rem, 0,14em, caixa alta): navegação, filtros, links "Agendar" e rótulos de lista.
- **Script** (400, 1,18em, 0,9): "seu momento." no hero.

### Named Rules
**The One Script Rule.** O script Allura aparece em duas palavras do hero e em nenhum outro lugar.

**The Balanced Heading Rule.** Títulos e textos curtos usam `text-wrap: balance`; corpo usa `pretty`. Não deixar palavra solta na última linha.

## Layout

Coluna única de leitura, contêiner de 1280px com margem lateral de 20px no celular e 40px a partir de 768px. Seções empilhadas com respiro vertical `clamp(72px, 11vw, 144px)`. O hero é uma grade de 12 colunas (texto 6, foto 6); Serviços e Experiência usam 4 colunas a partir de 1024px; o portfólio usa 2 colunas no celular e 3 a partir de 768px, com a coluna do meio deslocada para baixo (colagem leve). Cabeçalho fixo de 80px (92px a partir de 768px) com logo centralizada. Em celular, botão fixo "Agendar meu horário" no rodapé depois do hero.

Pontos de quebra: 640px, 768px, 1024px.

## Elevation & Depth

Plano por padrão, com sombras suaves só onde há ação ou destaque. Superfícies se separam principalmente por faixas de cor (branco, creme, blush), não por bordas.

### Shadow Vocabulary
- **Botão primário** (`0 6px 16px -8px rgb(156 98 71 / 0.6)`): em repouso.
- **Botão primário em hover** (`0 12px 22px -10px rgb(99 59 41 / 0.6)`): com elevação de 2px.
- **Cartão de destaque** (`0 24px 50px -28px rgb(99 59 41 / 0.4)`): cartão do vídeo da logo e painel de agendamento. Mesma sombra nos dois.

### Named Rules
**The Same Shadow Rule.** Um só tipo de sombra para cartões grandes. Não misturar sombras de força diferente.

## Shapes

Cantos arredondados em escala curta: 12px (campos), 14px (botões), 16px (opções do agendamento), 22px (cartões e fotos do portfólio), 28px (moldura externa do hero, com foto interna de 20px). Botões e filtros usam raio de 12 a 14px, nunca pílula. Fotos preenchem o cartão sem deformar. O ramo botânico em linha fina é o único adorno.

## Components

### Buttons
- **Shape:** raio de 14px, altura mínima de 52px.
- **Primary:** fundo cobre profundo, texto branco, 600, `0 28px` de padding, seta opcional.
- **Hover / Focus:** muda para marrom e sobe 2px; foco com contorno marrom de 2px e 3px de distância.
- **Ghost:** borda marrom de 1,5px, fundo transparente; hover em blush.
- **Desativado:** 55% de opacidade, sem sombra (botão de WhatsApp na demonstração).

### Chips (filtros do portfólio)
- **Style:** raio de 12px, borda marrom a 35%, texto em caixa alta com 0,1em de espaçamento.
- **State:** selecionado em cobre profundo com texto branco; `aria-pressed` ativo.

### Cards / Containers
- **Corner Style:** 22px.
- **Background:** branco sobre faixa blush (agendamento); foto direta sobre branco (portfólio).
- **Shadow Strategy:** ver Elevation & Depth.
- **Internal Padding:** 20px no celular, 32px a partir de 640px.
- **Coluna de serviço:** foto no topo com raio de 22px (4:3 no celular, 4:5 a partir de 640px), depois título, descrição, preço e link "Agendar". Título com altura reservada para 2 linhas e descrição que cresce, para os preços e botões ficarem alinhados entre as colunas.

### Inputs / Fields
- **Style:** borda marrom a 40%, fundo branco, raio de 12px, altura de 52px.
- **Focus:** contorno marrom de 2px.
- **Error:** mensagem em vermelho terra, 600, logo abaixo do campo; foco vai ao primeiro campo inválido.

### Navigation
- Cabeçalho branco a 90% com desfoque suave, links em caixa alta 0,75rem e 0,16em, hover em cobre profundo. No celular, menu de tela cheia com títulos em serifa de 1,875rem.

### Opções do agendamento (componente de assinatura)
Linhas com raio de 16px e altura mínima de 56px; selecionada vira cobre profundo com texto branco. Barra de progresso de 5 passos em cobre sobre marrom a 15%.

## Do's and Don'ts

### Do:
- **Do** usar fotos de fundo claro e tom quente, com `alt` descritivo e dimensões explícitas.
- **Do** usar cobre profundo (#9c6247) só na ação principal da vista.
- **Do** manter títulos em Gilda Display com `text-wrap: balance`.
- **Do** marcar toda imagem e dado de exemplo como ilustrativo.
- **Do** respeitar `prefers-reduced-motion`: vídeo pausado e revelações desligadas.

### Don't:
- **Don't** usar fundos escuros em tela cheia nem fotos escuras.
- **Don't** empilhar cartões iguais como estrutura da página.
- **Don't** usar o script Allura fora de "seu momento.".
- **Don't** colocar eyebrow, numeração de seção ou texto em gradiente.
- **Don't** usar contato real: telefone, e-mail e Instagram de exemplo são fictícios.
