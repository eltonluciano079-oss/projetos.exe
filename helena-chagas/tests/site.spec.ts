import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { execSync } from "node:child_process";

const consoleProblems = (page: Page) => {
  const errs: string[] = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errs.push(`requestfailed: ${r.url()}`));
  page.on("response", (r) => r.status() >= 400 && errs.push(`http ${r.status()}: ${r.url()}`));
  return errs;
};

/** Leva a seção à tela como uma pessoa faria, para os gatilhos de rolagem (GSAP) dispararem. */
async function reveal(page: Page, selector: string) {
  await page.locator(selector).first().evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(1400);
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

test.describe("Helena Chagas Nail Design", () => {
  test("carrega sem erros e sem rolagem horizontal", async ({ page }, info) => {
    const errs = consoleProblems(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await scrollThrough(page);
    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
    expect(m.sw, "rolagem horizontal").toBeLessThanOrEqual(m.cw);
    expect(errs, errs.join("\n")).toEqual([]);
    await page.screenshot({ path: `evidence/${info.project.name}-full.png`, fullPage: true });
    await page.screenshot({ path: `evidence/${info.project.name}-hero.png` });
  });

  test("hero: textos e botões em HTML, vídeo mudo em loop, arquivo sem áudio", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Sua beleza");
    await expect(page.getByRole("link", { name: /Agendar meu horário/ }).first()).toHaveAttribute("href", "#agendar");
    await expect(page.getByRole("link", { name: /Conheça nosso trabalho/ })).toHaveAttribute("href", "#portfolio");
    const v = page.locator("video");
    await expect(v).toHaveJSProperty("muted", true);
    await expect(v).toHaveJSProperty("loop", true);
    const streams = execSync(
      "ffprobe -v error -show_entries stream=codec_type -of csv=p=0 public/media/hero-logo.mp4",
    ).toString();
    expect(streams).not.toContain("audio");
    const dur = Number(
      execSync("ffprobe -v error -show_entries format=duration -of csv=p=0 public/media/hero-logo.mp4").toString(),
    );
    expect(dur).toBeGreaterThan(7);
    expect(dur).toBeLessThan(9);
  });

  test("hero: vídeo toca com movimento normal (pausa fora da tela)", async ({ page }) => {
    await page.goto("/");
    await page.locator("video").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForFunction(() => {
      const v = document.querySelector("video") as HTMLVideoElement | null;
      return !!v && !v.paused && v.currentTime > 0.2;
    }, null, { timeout: 15000 });
  });

  test("cartão da logo mora na seção do Studio, não entre o hero e os serviços", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#studio video")).toHaveCount(1);
    await expect(page.locator("video")).toHaveCount(1);
    const heroBottom = await page.locator("#topo").evaluate((e) => e.getBoundingClientRect().bottom + window.scrollY);
    const servTop = await page.locator("#servicos").evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
    expect(Math.abs(servTop - heroBottom)).toBeLessThan(2);
  });

  test("hero: cartão da logo é baixo e o vídeo continua nítido", async ({ page }) => {
    await page.goto("/");
    const card = page.locator("video").locator("xpath=..");
    const box = await card.boundingBox();
    const vw = page.viewportSize()!.width;
    expect(box!.height).toBeLessThanOrEqual(vw >= 1024 ? 260 : 170);
    // o vídeo (864px de largura) não pode ser exibido muito maior que o original
    expect(box!.width).toBeLessThanOrEqual(580);
    const logoVisible = await page.locator("video").evaluate((v: HTMLVideoElement) => {
      const r = v.getBoundingClientRect();
      return r.height > 0 && getComputedStyle(v).objectFit === "cover";
    });
    expect(logoVisible).toBe(true);
  });

  test("hero: botão pausa e retoma o vídeo (WCAG 2.2.2)", async ({ page }) => {
    await page.goto("/");
    await page.locator("video").evaluate((el) => el.scrollIntoView({ block: "center" }));
    const btn = page.getByRole("button", { name: "Pausar animação do logotipo" });
    const box = await btn.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(43.9);
    expect(box!.height).toBeGreaterThanOrEqual(43.9);
    await page.waitForFunction(() => !(document.querySelector("video") as HTMLVideoElement).paused, null, { timeout: 15000 });
    await btn.click();
    await expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await btn.click();
    await expect(btn).toHaveAttribute("aria-pressed", "false");
    await page.waitForFunction(() => !(document.querySelector("video") as HTMLVideoElement).paused, null, { timeout: 15000 });
  });

  test("hero: vídeo fica pausado com prefers-reduced-motion", async ({ browser }, info) => {
    const ctx = await browser.newContext({ ...info.project.use, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.waitForTimeout(1200);
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await ctx.close();
  });

  test("portfólio: filtros e lightbox funcionam", async ({ page }) => {
    await page.goto("/");
    const list = page.locator("#portfolio ul[aria-live]");
    await reveal(page, "#portfolio ul[aria-live]");
    await expect(list.locator("li")).toHaveCount(6);
    await page.getByRole("button", { name: "Natural", exact: true }).click();
    await expect(list.locator("li")).toHaveCount(2);
    await page.getByRole("button", { name: "Todos", exact: true }).click();
    await expect(list.locator("li")).toHaveCount(6);
    await list.locator("li button").first().click();
    const dlg = page.getByRole("dialog");
    await expect(dlg).toBeVisible();
    await expect(dlg).toContainText("Imagem ilustrativa");
    await dlg.getByRole("button", { name: "Próxima" }).click();
    await page.keyboard.press("Escape");
    await expect(dlg).toBeHidden();
  });

  test("agendamento: fluxo completo com validação", async ({ page }, info) => {
    await page.goto("/");
    await reveal(page, "#agendar form");
    const next = page.getByRole("button", { name: /Continuar|Confirmar agendamento/ });
    const buttonsInside = async (label: string) => {
      const m = await page.locator("#agendar form").evaluate((f) => {
        const box = f.getBoundingClientRect();
        return [...f.querySelectorAll("button[type=button], button[type=submit]")].map((b) => {
          const r = b.getBoundingClientRect();
          return { t: (b.textContent || "").trim(), over: Math.max(r.right - box.right, box.left - r.left) };
        });
      });
      for (const b of m) expect(b.over, `${label}: "${b.t}" passa da borda do cartão`).toBeLessThanOrEqual(0.5);
    };

    // sem escolher nada, não avança e explica o motivo
    await buttonsInside("passo 1");
    await next.click();
    await expect(page.getByText("Passo 1 de 5")).toBeVisible();
    await expect(page.locator("#agendar").getByRole("alert")).toContainText("Escolha um procedimento");

    await page.getByLabel(/Alongamento/).check({ force: true });
    await next.click();
    await expect(page.getByText("Passo 2 de 5")).toBeVisible();
    await page.getByLabel("Primeira disponível").check({ force: true });
    await next.click();
    await expect(page.getByText("Passo 3 de 5")).toBeVisible();
    await expect(page.locator("#agendar")).toContainText("Horários de exemplo.");
    await expect(page.locator("#agendar")).not.toContainText("próxima fase", { timeout: 500 });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "rolagem horizontal no passo 3 (dias)").toBeLessThanOrEqual(0);
    await page.locator('input[name="day"]').nth(1).check({ force: true });
    await page.locator('input[name="time"]').nth(2).check({ force: true });
    await next.click();
    await expect(page.getByText("Passo 4 de 5")).toBeVisible();

    // dados inválidos mostram erros
    await next.click();
    await expect(page.getByText("Digite seu nome.")).toBeVisible();
    await expect(page.getByText(/Digite um WhatsApp com DDD/)).toBeVisible();
    await page.getByLabel("Nome", { exact: true }).fill("Maria Souza");
    await page.getByLabel("WhatsApp", { exact: true }).fill("1199");
    await next.click();
    await expect(page.getByText(/Digite um WhatsApp com DDD/)).toBeVisible();
    await page.getByLabel("WhatsApp", { exact: true }).fill("11912345678");
    await expect(page.getByLabel("WhatsApp", { exact: true })).toHaveValue("(11) 91234-5678");
    await next.click();
    await expect(page.getByText(/aceite o uso dos dados/)).toBeVisible();
    await page.getByLabel(/Aceito que o studio/).check();
    await next.click();

    await expect(page.getByText("Passo 5 de 5")).toBeVisible();
    await buttonsInside("passo 5");
    await expect(page.locator("#agendar")).toContainText("Maria Souza");
    await expect(page.locator("#agendar")).toContainText("(11) 91234-5678");
    await page.screenshot({ path: `evidence/${info.project.name}-agendamento-revisao.png` });
    await next.click();

    // honestidade: sem backend, nada é "reservado"
    await expect(page.locator("#agendar")).toContainText("nenhum horário foi reservado");
    await expect(page.locator("#agendar")).not.toContainText("Google Agenda");
    await expect(page.locator("#agendar")).not.toContainText("próxima fase", { timeout: 500 });
  });

  test("portfólio: filtro vai para a URL e volta ao abrir o link", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#portfolio ul[aria-live]");
    await page.getByRole("button", { name: "Natural", exact: true }).click();
    await expect(page).toHaveURL(/estilo=natural/);
    await page.reload();
    await expect(page.getByRole("button", { name: "Natural", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#portfolio ul[aria-live] li")).toHaveCount(2);
  });

  test("agendamento: aviso aparece sem escolha e some ao escolher", async ({ page }) => {
    await page.goto("/");
    await page.locator("#agendar").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Continuar" }).click();
    await expect(page.locator('#agendar [role="alert"]')).toContainText("Escolha um procedimento");
    await page.getByRole("radio", { name: /Esmaltação tradicional/ }).check({ force: true });
    await expect(page.locator('#agendar [role="alert"]')).toHaveCount(0);
  });

  test("agendamento: os 14 dias aparecem depois da hidratação", async ({ page }) => {
    await page.goto("/");
    await page.locator("#agendar").scrollIntoViewIfNeeded();
    await page.getByRole("radio", { name: /Esmaltação tradicional/ }).check({ force: true });
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.getByRole("radio", { name: /Primeira disponível/ }).check({ force: true });
    await page.getByRole("button", { name: "Continuar" }).click();
    await expect(page.locator('input[name="day"]')).toHaveCount(14);
  });

  test("agendamento: erro no passo 3 leva o foco ao primeiro campo inválido", async ({ page }) => {
    await page.goto("/");
    await page.locator("#agendar").scrollIntoViewIfNeeded();
    await page.getByRole("radio", { name: /Esmaltação tradicional/ }).check({ force: true });
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.getByRole("radio", { name: /Primeira disponível/ }).check({ force: true });
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.locator('input[name="day"]').first().check({ force: true });
    await page.locator('input[name="time"]').first().check({ force: true });
    await page.getByRole("button", { name: "Continuar" }).click();
    await page.getByRole("button", { name: "Continuar" }).click();
    await expect(page.locator("#b-name")).toBeFocused();
    await expect(page.locator('input[name="name"]')).toHaveCount(1);
  });

  test("agendamento: clicar num serviço pré-seleciona o procedimento", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#servicos ul");
    await page.locator("#servicos a[data-service]").nth(1).click();
    await expect(page.getByText("Passo 2 de 5")).toBeVisible();
  });

  test("filtrar o portfólio não deixa as seções de baixo invisíveis", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#portfolio ul[aria-live]");
    await page.getByRole("button", { name: "Natural", exact: true }).click();
    await page.waitForTimeout(500);
    await page.locator("#agendar form").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(page.locator("#agendar form")).toBeVisible({ timeout: 4000 });
    await expect(page.locator("#agendar [data-reveal]").first()).toHaveCSS("opacity", "1", { timeout: 4000 });
  });

  test("FAQ abre e fecha", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#duvidas details");
    const d = page.locator("#duvidas details").first();
    await d.locator("summary").click();
    await expect(d).toHaveJSProperty("open", true);
    await d.locator("summary").click();
    await expect(d).toHaveJSProperty("open", false);
  });

  test("serviços: cada um tem uma foto com alt e as linhas continuam alinhadas", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#servicos ul");
    const items = page.locator("#servicos ul > li");
    await expect(items).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      const img = items.nth(i).locator("img");
      await expect(img).toHaveCount(1);
      expect(((await img.getAttribute("alt")) ?? "").length).toBeGreaterThan(10);
    }
    const tops = await page.locator("#servicos a[data-service]").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
    if (page.viewportSize()!.width >= 1024) expect(new Set(tops).size).toBe(1);
  });

  test("celular: fotos dos serviços ficam baixas para a página não ficar longa", async ({ page }) => {
    await page.goto("/");
    await reveal(page, "#servicos ul");
    const hs = await page.locator("#servicos ul > li > div").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    const vw = page.viewportSize()!.width;
    if (vw < 640) for (const h of hs) expect(h).toBeLessThanOrEqual(215);
  });

  test("todas as imagens carregam ao rolar a página devagar", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 350) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 140));
      }
    });
    await page.waitForTimeout(1200);
    const bad = await page.evaluate(() =>
      [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src),
    );
    expect(bad).toEqual([]);
  });

  test("teclado: cada controle tem nome e foco visível, sem armadilha", async ({ page }) => {
    await page.goto("/");
    const seen: { name: string; ring: boolean; tag: string }[] = [];
    for (let i = 0; i < 90; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        const name = (el.getAttribute("aria-label") || el.textContent || (el as HTMLInputElement).placeholder || el.getAttribute("title") || "").trim();
        const labelled = !!el.id && !!document.querySelector(`label[for="${el.id}"]`);
        const wrapped = !!el.closest("label");
        const ring = (parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== "none") || cs.boxShadow !== "none";
        return { name: name || (labelled || wrapped ? "label" : ""), ring, tag: el.tagName };
      });
      if (!info) break;
      seen.push(info);
    }
    expect(seen.length).toBeGreaterThan(15);
    expect(seen.filter((s) => !s.name).map((s) => s.tag)).toEqual([]);
    // rádios visualmente ocultos mostram o foco no rótulo (has-focus-visible); os demais precisam do anel
    expect(seen.filter((s) => !s.ring && s.tag !== "INPUT").map((s) => s.name)).toEqual([]);
    expect(seen[0].name).toContain("Pular");
  });

  test("contato: ramos em par (dois ramos espelhados, não um sozinho)", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#contato svg.sprig")).toHaveCount(2);
    const boxes = await page.locator("#contato svg.sprig").evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) };
      }),
    );
    expect(boxes[0].top).toBe(boxes[1].top);
    expect(boxes[0].w).toBe(boxes[1].w);
    expect(boxes[1].left).toBeGreaterThan(boxes[0].left);
    const flip = await page.locator("#contato svg.sprig").nth(1).evaluate((e) => {
      const cs = getComputedStyle(e);
      return { scale: cs.scale, transform: cs.transform };
    });
    expect(flip.scale.startsWith("-") || flip.transform.startsWith("matrix(-")).toBe(true);
    const first = await page.locator("#contato svg.sprig").nth(0).evaluate((e) => getComputedStyle(e).scale);
    expect(first.startsWith("-")).toBe(false);
  });

  test("contato: título 'Vamos conversar?' centralizado no celular", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile-390");
    await page.goto("/");
    const h = page.locator("#contato h2");
    await h.scrollIntoViewIfNeeded();
    const r = await h.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const t = range.getBoundingClientRect();
      return { center: t.left + t.width / 2, vw: document.documentElement.clientWidth };
    });
    expect(Math.abs(r.center - r.vw / 2)).toBeLessThanOrEqual(2);
  });

  test("celular: botões do Studio e do Contato centralizados, bloco do Contato no mesmo eixo", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile-390");
    await page.goto("/");
    const centers = async (sel: string) =>
      page.locator(sel).first().evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { c: r.left + r.width / 2, vw: document.documentElement.clientWidth };
      });
    for (const sel of [
      "#studio a.btn-primary",
      "#contato .btn-primary",
      "#contato .btn-primary + p",
      "#contato p.text-ink-soft",
    ]) {
      const m = await centers(sel);
      expect(Math.abs(m.c - m.vw / 2), sel).toBeLessThanOrEqual(2);
    }
    const sprigs = await page.locator("#contato svg.sprig").evaluateAll((els) => {
      const a = els[0].getBoundingClientRect();
      const b = els[1].getBoundingClientRect();
      return { c: (a.left + b.right) / 2, vw: document.documentElement.clientWidth };
    });
    expect(Math.abs(sprigs.c - sprigs.vw / 2), "ramos").toBeLessThanOrEqual(4);
  });

  test("celular: logo e descrição do rodapé centralizadas; desktop segue à esquerda", async ({ page }, info) => {
    await page.goto("/");
    const m = await page.locator("footer").evaluate((f) => {
      const img = f.querySelector("img")!.getBoundingClientRect();
      const p = f.querySelector("p")!.getBoundingClientRect();
      return { ic: img.left + img.width / 2, pc: p.left + p.width / 2, il: img.left, pl: p.left, vw: document.documentElement.clientWidth };
    });
    if (info.project.name === "mobile-390") {
      expect(Math.abs(m.ic - m.vw / 2), "logo").toBeLessThanOrEqual(2);
      expect(Math.abs(m.pc - m.vw / 2), "descrição").toBeLessThanOrEqual(2);
    } else {
      expect(Math.abs(m.il - m.pl)).toBeLessThanOrEqual(1);
    }
  });

  test("celular: menu e texto legal do rodapé centralizados; desktop segue à esquerda", async ({ page }, info) => {
    await page.goto("/");
    const m = await page.locator("footer").evaluate((f) => {
      const links = [...f.querySelectorAll("nav a")].map((a) => a.getBoundingClientRect());
      const left = Math.min(...links.map((r) => r.left));
      const right = Math.max(...links.map((r) => r.right));
      const rows = new Set(links.map((r) => Math.round(r.top))).size;
      const legal = [...f.querySelectorAll(".border-t p")].map((p) => getComputedStyle(p).textAlign);
      return { c: (left + right) / 2, left, rows, legal, vw: document.documentElement.clientWidth };
    });
    if (info.project.name === "mobile-390") {
      expect(Math.abs(m.c - m.vw / 2), "menu").toBeLessThanOrEqual(2);
      expect(m.legal.length).toBeGreaterThan(0);
      for (const a of m.legal) expect(a).toBe("center");
    } else {
      for (const a of m.legal) expect(["start", "left"]).toContain(a);
    }
  });

  test("experiência: desktop = título à esquerda e valores em 2 colunas; celular centralizado", async ({ page }, info) => {
    await page.goto("/");
    const m = await page.locator("#experiencia").evaluate((s) => {
      const h = s.querySelector("h2")!.getBoundingClientRect();
      const items = [...s.querySelectorAll("ul > li")].map((li) => {
        const r = li.getBoundingClientRect();
        return { left: Math.round(r.left), top: Math.round(r.top), align: getComputedStyle(li).textAlign, border: getComputedStyle(li).borderTopWidth };
      });
      return { hl: Math.round(h.left), hr: Math.round(h.right), items, vw: document.documentElement.clientWidth };
    });
    expect(m.items.length).toBe(4);
    if (info.project.name === "desktop-1440") {
      expect(new Set(m.items.map((i) => i.left)).size, "2 colunas").toBe(2);
      for (const i of m.items) expect(i.left, "valores à direita do título").toBeGreaterThan(m.hr);
      for (const i of m.items) expect(i.border).not.toBe("0px");
    } else {
      for (const i of m.items) expect(i.align).toBe("center");
    }
  });

  test("studio: no celular título, texto, lista e legenda no mesmo eixo; desktop à esquerda", async ({ page }, info) => {
    await page.goto("/");
    const m = await page.locator("#studio").evaluate((s) => {
      const text = (el: Element) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const r = range.getBoundingClientRect();
        return { c: r.left + r.width / 2, l: r.left };
      };
      const box = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { c: r.left + r.width / 2, l: r.left };
      };
      const h = s.querySelector("h2")!;
      const p = h.nextElementSibling!;
      const ul = s.querySelector("ul")!;
      const cap = [...s.querySelectorAll("p")].find((x) => x.textContent?.includes("ilustrativa"))!;
      return { h: text(h), p: text(p), ul: box(ul), cap: text(cap), vw: document.documentElement.clientWidth };
    });
    if (info.project.name === "mobile-390") {
      for (const k of ["h", "p", "ul", "cap"] as const) expect(Math.abs(m[k].c - m.vw / 2), k).toBeLessThanOrEqual(3);
    } else {
      expect(Math.abs(m.h.l - m.p.l)).toBeLessThanOrEqual(1);
    }
  });

  test("portfólio (celular): degradê do título é leve, cobre pouco da foto e o texto segue legível", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile-390");
    await page.goto("/");
    const m = await page.locator("#portfolio ul li button span.absolute").first().evaluate((s) => {
      const bg = getComputedStyle(s).backgroundImage;
      const alpha = Number(/\/\s*([0-9.]+)\)\s*0%/.exec(bg)?.[1] ?? "NaN");
      return { alpha, ratio: s.getBoundingClientRect().height / s.parentElement!.getBoundingClientRect().height };
    });
    expect(m.alpha, "opacidade inicial do degradê").toBeLessThanOrEqual(0.8);
    expect(m.ratio, "parte da foto coberta").toBeLessThanOrEqual(0.45);
    // pior caso: foto branca sob o degradê (#4a2b1d) com texto creme (#f8efe0)
    const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const L = (rgb: number[]) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
    const base = [74, 43, 29].map((c) => c * m.alpha + 255 * (1 - m.alpha));
    const ratio = (L([248, 239, 224]) + 0.05) / (L(base) + 0.05);
    expect(ratio, "contraste do título").toBeGreaterThanOrEqual(4.5);
  });

  test("hero: nada invade a margem esquerda em larguras de tablet (768 a 1023)", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop-1440");
    for (const w of [768, 900, 1023]) {
      await page.setViewportSize({ width: w, height: 1024 });
      await page.goto("/");
      const gutter = await page.locator("#topo .wrap").evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft));
      const out = await page.locator("#topo svg.sprig").evaluateAll((els) =>
        els.filter((e) => getComputedStyle(e).display !== "none").map((e) => Math.round(e.getBoundingClientRect().left)),
      );
      for (const left of out) expect(left, `ramo a ${w}px`).toBeGreaterThanOrEqual(gutter);
    }
  });

  test("FAQ: a pergunta responde ao mouse (cor muda no hover)", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop-1440");
    await page.goto("/");
    const q = page.locator("#duvidas summary span").first();
    await q.scrollIntoViewIfNeeded();
    const before = await q.evaluate((e) => getComputedStyle(e).color);
    await page.locator("#duvidas summary").first().hover();
    await page.waitForTimeout(700);
    const after = await q.evaluate((e) => getComputedStyle(e).color);
    expect(after).not.toBe(before);
  });

  test("desktop: botão do Contato continua à esquerda", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop-1440");
    await page.goto("/");
    const r = await page.locator("#contato .btn-primary").first().evaluate((el) => {
      const b = el.getBoundingClientRect();
      const h = document.querySelector("#contato h2")!.getBoundingClientRect();
      return { bl: b.left, hl: h.left };
    });
    expect(Math.abs(r.bl - r.hl)).toBeLessThanOrEqual(1);
  });

  test("dados de demonstração em números, marcados como exemplo", async ({ page }) => {
    await page.goto("/");
    const serv = page.locator("#servicos");
    await expect(serv).toContainText("A partir de R$");
    await expect(serv).toContainText("2h30");
    await expect(serv).toContainText("R$ 60,00");
    await expect(serv).not.toContainText("a confirmar");
    const c = page.locator("#contato");
    await expect(c).toContainText("(11) 90000-0000");
    await expect(c).toContainText("123");
    await expect(c).toContainText("9h às 19h");
    await expect(c).not.toContainText("A confirmar");
    await expect(page.locator("footer")).toContainText("marca fictícia");
    await expect(page.locator("footer")).toContainText("exemplos");
    await expect(page.locator("#depoimentos")).toHaveCount(0);
  });

  test("imagens: todas com alt e sem deformação", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => ((i as HTMLImageElement).loading = "eager")));
    await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), null, { timeout: 15000 });
    const bad = await page.evaluate(() =>
      Array.from(document.images)
        .map((i) => ({
          src: i.currentSrc.split("/").pop(),
          alt: i.getAttribute("alt"),
          ok: i.complete && i.naturalWidth > 0,
          ratio: i.naturalWidth / i.naturalHeight,
          shown: i.getBoundingClientRect().width / i.getBoundingClientRect().height,
          fit: getComputedStyle(i).objectFit,
        }))
        .filter((i) => i.alt === null || !i.ok || (i.fit === "fill" && Math.abs(i.ratio - i.shown) / i.ratio > 0.03)),
    );
    expect(bad).toEqual([]);
  });

  test("menu mobile abre e navega (somente celular)", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile-390");
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.getByRole("link", { name: "Portfólio" }).first().click();
    await expect(page).toHaveURL(/#portfolio/);
  });

  test("acessibilidade: axe sem violações sérias", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    await page.waitForTimeout(1200); // termina a transição do botão fixo do celular
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const serious = r.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
  });
});
