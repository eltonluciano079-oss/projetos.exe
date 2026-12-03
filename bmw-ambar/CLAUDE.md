# CLAUDE.md — Âmbar Moto

Site cinematográfico, em **português do Brasil**, para uma moto **fictícia** chamada "Âmbar Moto" (antes "BMW Ámbar"; renomeada para não usar marca real; nomes de arquivo bmw-* mantidos). Este arquivo existe para nenhuma sessão futura perder o contexto. Instruções do usuário valem mais que qualquer skill.

## Stack e pasta
- HTML, CSS e JS puros. Sem framework, sem build, sem dependência npm.
- Tudo vive em `bmw-ambar/`. Não mexer em nada fora dela (a raiz do repositório tem outros projetos).
- Entrega final: `bmw-ambar.zip` com `index.html` na RAIZ do zip e SOMENTE os arquivos usados. Listar o conteúdo do zip antes de encerrar.
- Base visual: skill `.claude/skills/gemini-frontend-design/SKILL.md` (Apache-2.0, do repo google-gemini/demolab). Onde o briefing divergir da skill, vale o briefing (ex.: hero com título à esquerda e moto à direita).

## Regra de ouro (inegociável)
**NÃO inventar** preço, ficha técnica, potência, cilindrada, peso, autonomia, modos de condução, prêmios ou números. Descrever só o que se vê na moto: tanque âmbar brilhante, farol redondo, assento acolchoado preto, cilindros do motor aparentes, escapamento cromado, rodas de raios, discos de freio, quadro preto. Nada de CTA de compra, formulário ou preço.

## Paleta (só o âmbar da referência + neutros escuros)
Amostrada de `ref/ref-lateral.webp`.

| Token | Valor | Uso |
|---|---|---|
| `--amber` | `#E98A2B` | acento único: CTA, linha 2 do titular, detalhes |
| `--amber-hi` | `#F7AD54` | brilho do sol, hover |
| `--amber-deep` | `#B85A12` | sombras do acento, bordas |
| `--ink` | `#0B0A09` | fundo principal e texto sobre âmbar |
| `--coal` | `#141210` | fundo de seção alternada |
| `--stone` | `#1E1B18` | superfícies |
| `--ash` | `#9A9088` | texto secundário (contraste ≥ 4,5 sobre `--ink`) |
| `--bone` | `#F1EBE3` | texto principal |

Nenhuma outra cor de destaque. Sem roxo, sem azul, sem gradiente neon.

## Tipografia
- **Plus Jakarta Sans** nos títulos (peso 700 a 800, tracking -0.02em a -0.05em).
- **Inter** no texto e na interface.
- No máximo 2 famílias. Corpo em no máximo 3 tamanhos. `font-variant-numeric: tabular-nums` quando preciso.
- Texto do corpo ≤ 65ch. Nada abaixo de 13px acima da dobra.
- Preferir fontes locais (`assets/fonts/*.woff2`) para o zip funcionar offline; se não der, `<link>` do Google Fonts.

## Copy
- Português do Brasil, frases curtas, sentido de campanha: sair da cidade ao amanhecer, seguir um caminho sem tudo planejado.
- Ligar hero, recorrido e encerramento numa só história.
- Sem eyebrows, sem chips decorativos, sem numeração decorativa, sem traço longo (—) no texto gerado, sem palavras vazias ("seamless", "elevate").
- Titular do hero em 2 linhas equilibradas: "Saia antes" / "que o barulho". CTA: "Seguir o caminho" (fundo âmbar, texto escuro).
- Pausa editorial: "A cidade dorme" / "Você escolhe o caminho" (2ª linha em âmbar), fundo liso, sem imagem nem vídeo.

## Movimento e acessibilidade
- Animar só `transform`, `opacity` e `clip-path`. Nunca `transition: all`. Easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- Respeitar `prefers-reduced-motion` (vídeo pausado, scroll sem animação, frame estático).
- Vídeo em loop: mudo, `playsinline`, `aria-hidden`, botão de pausa com alvo de 44px, só toca quando visível.
- Foco visível, contraste AA, HTML semântico, `lang="pt-BR"`.

## Ordem das seções
1. Hero (`bmw-portada-loop.mp4`, título à esquerda, moto à direita)
2. Pausa editorial tipográfica (transições suaves nas duas bordas, ida e volta, desktop e mobile)
3. Recorrido: sequência de ~240 frames em canvas, avançando com o scroll, textos curtos
4. Detalhes: estúdio, motor, tanque (imagem protagonista, texto curto)
5. O primeiro desvio (`bmw-conductor.jpg`)
6. Materiales (`bmw-materiales.jpg`)
7. Encerramento (`bmw-camino.jpg` + `bmw-estudio.jpg`), botão "volver arriba", rodapé simples (nome + links)

## Assets esperados em `assets/` (gerados no Google Flow pelo usuário)
`bmw-portada-loop.mp4` · `bmw-estudio.jpg` · `bmw-detalle-motor.jpg` · `bmw-detalle-tanque.jpg` · `bmw-recorrido-continuo.mp4` · `bmw-materiales.jpg` · `bmw-conductor.jpg` · `bmw-camino.jpg`
Frames do recorrido: `assets/frames/` (~240, WebP).

## Hero atual
`assets/bmw-portada-loop.mp4` é provisório: o vídeo de referência (864x480, 8 s) sem áudio, em vai-e-volta (ping-pong, 382 quadros) para o loop não saltar. `assets/bmw-portada-poster.jpg` é o 1º quadro. Quando o vídeo final do Flow chegar, substituir os dois mantendo os nomes.

## Referências (`ref/`, NÃO entram no zip)
`ref-lateral.webp` (1672x941), `ref-frente.webp` (1536x1024), `ref-traseira.webp` (1672x941), `ref-video.mp4` (864x480, 8 s, só referência de movimento). Enquanto os assets finais não existirem, a V1 usa `ref-lateral.webp` como hero.

## Fases e processo
- Fase 1: setup + V1 + screenshots (desktop 1440, mobile 390). PARAR e mostrar.
- Fase 2: pausa para o Google Flow. PARAR e aguardar os arquivos.
- Fase 3 a 5: integração, editorial, revisão e zip.
- Prova antes de nota: só dizer "pronto" com evidência fresca (screenshots, varredura de overflow em 320/390/768/1024/1280/1440/1920, console sem erros, peso dos assets). Limites que não dá para provar daqui (aparelho real, ritmo da animação) são ditos como limite.
- Um item de cada vez. Lista de tarefas atualizada a cada etapa.
- Não commitar, não fazer push e não publicar sem pedido explícito.
