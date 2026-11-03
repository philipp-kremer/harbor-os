// Prüfung der Startseite (#12) im Browser: Kontrast, Überlauf, Zielgröße, Konsolenfehler, Screenshots.
// Braucht Chromium, darum nicht in `npm test`. Aufruf: npm run check:startseite
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const PORT = Number(process.env.PORT ?? 3123);
const URL = `http://localhost:${PORT}/`;
const OUT = process.env.OUT_DIR ?? join(tmpdir(), "harbor-startseite");
const WIDTHS = [1440, 768, 390];
const THEMES = ["light", "dark"] as const;

const server = spawn("npx", ["next", "start", "-p", String(PORT)], { stdio: "ignore" });
for (let i = 0; i < 60; i++) {
  if (await fetch(URL).then((r) => r.ok, () => false)) break;
  await new Promise((r) => setTimeout(r, 500));
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const problems: string[] = [];
const contrastRows = new Map<string, { ratio: number; need: number; sample: string }>();

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme });
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(URL, { waitUntil: "networkidle" });

    // Seite füllen: 7 Aufgaben (Plan + "Danach"), eine erledigt, damit alle Zustände sichtbar sind.
    for (let i = 1; i <= 7; i++) {
      await page.fill("#todo-in", `Aufgabe ${i}`);
      await page.click("button[type=submit]");
    }
    // click statt check(): die erledigte Aufgabe wandert nach unten, check() würde die nächste abhaken.
    await page.locator("input[type=checkbox]").first().click();
    await page.evaluate(() => document.fonts.ready);

    const tag = `${theme}-${width}`;
    const r = await page.evaluate(() => {
      const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number) as number[];
      const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      const lum = (c: number[]) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
      const over = (top: number[], under: number[]) => {
        const a = top[3] ?? 1;
        return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a));
      };
      const bgOf = (el: Element): number[] => {
        const chain: number[][] = [];
        for (let e: Element | null = el; e; e = e.parentElement) {
          const c = parse(getComputedStyle(e).backgroundColor);
          if ((c[3] ?? 1) > 0) chain.push(c);
          if ((c[3] ?? 1) === 1) break;
        }
        return chain.reduceRight((under, c) => over(c, under), parse(getComputedStyle(document.body).backgroundColor).slice(0, 3));
      };
      const ratio = (fg: number[], bg: number[]) => {
        const f = over(fg, bg);
        const [a, b] = [lum(f), lum(bg)];
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      };
      const contrast: { color: string; bg: string; ratio: number; need: number; sample: string }[] = [];
      const add = (el: Element, cs: CSSStyleDeclaration, sample: string) => {
        const fs = parseFloat(cs.fontSize);
        const large = fs >= 24 || (fs >= 18.66 && Number(cs.fontWeight) >= 700);
        const bg = bgOf(el);
        const fg = parse(cs.color);
        contrast.push({ color: cs.color, bg: `rgb(${bg.map(Math.round).join(", ")})`, ratio: ratio(fg, bg), need: large ? 3 : 4.5, sample: sample.trim().slice(0, 30) });
      };
      for (const el of document.body.querySelectorAll("*")) {
        const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent!.trim()).map((n) => n.textContent).join(" ");
        const box = el.getBoundingClientRect();
        if (own && box.width > 0 && getComputedStyle(el).visibility === "visible" && !el.closest(".sr-only")) add(el, getComputedStyle(el), own);
        if (el instanceof HTMLInputElement && el.placeholder) add(el, getComputedStyle(el, "::placeholder"), `Platzhalter: ${el.placeholder}`);
      }
      const small = [...document.querySelectorAll("button, input, label, a")]
        .map((el) => ({ el, box: el.getBoundingClientRect() }))
        .filter(({ el, box }) => box.width > 0 && !el.closest(".sr-only") && !(el.tagName === "LABEL" && !el.querySelector("input")))
        .filter(({ el, box }) => box.height < 44 && !(el instanceof HTMLInputElement && el.type === "checkbox"))
        .map(({ el, box }) => `${el.tagName.toLowerCase()} "${(el.textContent || (el as HTMLInputElement).placeholder || "").trim().slice(0, 20)}" ${Math.round(box.height)}px`);
      const de = document.documentElement;
      return { contrast, small, scrollWidth: de.scrollWidth, clientWidth: de.clientWidth };
    });

    if (r.scrollWidth !== r.clientWidth) problems.push(`${tag}: Überlauf scrollWidth ${r.scrollWidth} != clientWidth ${r.clientWidth}`);
    for (const s of r.small) problems.push(`${tag}: Ziel unter 44px: ${s}`);
    for (const e of errors) problems.push(`${tag}: Konsolenfehler: ${e}`);
    for (const c of r.contrast) {
      const key = `${theme} | ${c.color} auf ${c.bg} | ${c.need}`;
      if (!contrastRows.has(key)) contrastRows.set(key, { ratio: c.ratio, need: c.need, sample: c.sample });
      if (c.ratio < c.need) problems.push(`${tag}: Kontrast ${c.ratio.toFixed(2)} < ${c.need} (${c.color} auf ${c.bg}) bei "${c.sample}"`);
    }
    await page.screenshot({ path: join(OUT, `${tag}.png`), fullPage: true });
    await page.close();
  }
}

await browser.close();
server.kill();

console.log("| Thema | Farbe auf Grund | Soll | Ist | Beispiel |\n|---|---|---|---|---|");
for (const [key, v] of [...contrastRows].sort()) {
  const [theme, pair] = key.split(" | ");
  console.log(`| ${theme} | ${pair} | ${v.need}:1 | ${v.ratio.toFixed(2)}:1${v.ratio < v.need ? " FEHLER" : ""} | ${v.sample} |`);
}
console.log(`\nScreenshots: ${OUT}`);
const unique = [...new Set(problems)];
console.log(unique.length ? `\n${unique.length} Befunde:\n${unique.join("\n")}` : "\nKeine Befunde.");
process.exit(unique.length ? 1 : 0);
