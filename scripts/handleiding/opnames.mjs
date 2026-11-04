// Takes every screenshot the manual asks for, from the capture views.
// Usage: start `next dev -p 3100` and run `npm run handleiding:opnames`.
// Output: public/handleiding/opnames/*.png and public/handleiding/manifest.json.
import { chromium } from "playwright";
import { execSync } from "node:child_process";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.OPNAME_URL ?? "http://localhost:3100";
const OUT = path.join(process.cwd(), "public", "handleiding", "opnames");
const MANIFEST = path.join(process.cwd(), "public", "handleiding", "manifest.json");
const ONLY = process.argv.slice(2); // optional view names to re-capture

const PAD = 40;
const MIN_W = 640;
const MIN_H = 220;

function bestandsnaam(view, helpId) {
  return `${view}${helpId ? `__${helpId}` : ""}.png`.replace(/[^a-z0-9_.-]/gi, "-");
}

async function main() {
  const lijst = await (await fetch(`${BASE}/opname/lijst`)).json();
  const taken = lijst.opnames.filter((o) => !ONLY.length || ONLY.includes(o.view));
  await mkdir(OUT, { recursive: true });
  let manifest = { gemaaktOp: null, commit: null, opnames: {} };
  try {
    manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  } catch {
    /* eerste keer */
  }
  const browser = await chromium.launch();
  const fouten = [];
  let n = 0;

  for (const o of taken) {
    const view = lijst.views[o.view];
    if (!view) {
      fouten.push(`Opname "${o.view}" bestaat niet als view.`);
      continue;
    }
    const context = await browser.newContext({
      viewport: { width: view.breedte, height: 800 },
      deviceScaleFactor: 2,
      locale: "nl-NL",
      timezoneId: "Europe/Amsterdam",
      colorScheme: "light",
    });
    if (Object.keys(view.localStorage).length) {
      await context.addInitScript((items) => {
        for (const [k, v] of Object.entries(items)) localStorage.setItem(k, v);
      }, view.localStorage);
    }
    const page = await context.newPage();
    try {
      await page.goto(`${BASE}/opname/${o.view}`, { waitUntil: "networkidle" });
      await page.waitForSelector('body[data-opname-klaar="1"]', { timeout: 20000 });
      await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; }" });
      const naam = bestandsnaam(o.view, o.helpId);
      const bestand = path.join(OUT, naam);
      let entry;
      if (o.helpId) {
        const el = page.locator(`[data-help-id="${o.helpId}"]`).first();
        if ((await el.count()) === 0) throw new Error(`element data-help-id="${o.helpId}" niet gevonden`);
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(150);
        const box = await el.boundingBox();
        if (!box) throw new Error(`element data-help-id="${o.helpId}" is onzichtbaar`);
        const vw = view.breedte;
        const vh = 800;
        let w = Math.max(MIN_W, box.width + PAD * 2);
        let h = Math.max(MIN_H, box.height + PAD * 2);
        w = Math.min(w, vw);
        h = Math.min(h, vh);
        let x = box.x + box.width / 2 - w / 2;
        let y = box.y + box.height / 2 - h / 2;
        x = Math.max(0, Math.min(x, vw - w));
        y = Math.max(0, Math.min(y, vh - h));
        await page.screenshot({ path: bestand, clip: { x, y, width: w, height: h } });
        entry = {
          bestand: `/handleiding/opnames/${naam}`,
          breedte: Math.round(w),
          hoogte: Math.round(h),
          markering: {
            x: (box.x - x) / w,
            y: (box.y - y) / h,
            w: box.width / w,
            h: box.height / h,
          },
        };
      } else {
        await page.screenshot({ path: bestand, fullPage: false });
        entry = { bestand: `/handleiding/opnames/${naam}`, breedte: view.breedte, hoogte: 800, markering: null };
      }
      manifest.opnames[`${o.view}#${o.helpId ?? ""}`] = entry;
      n++;
      console.log(`ok  ${naam}`);
    } catch (e) {
      fouten.push(`${o.view}${o.helpId ? `#${o.helpId}` : ""}: ${e.message}`);
      console.log(`FOUT ${o.view}${o.helpId ? `#${o.helpId}` : ""}: ${e.message}`);
    } finally {
      await context.close();
    }
  }
  await browser.close();

  manifest.gemaaktOp = new Date().toISOString();
  try {
    manifest.commit = execSync("git rev-parse --short HEAD").toString().trim();
  } catch {
    manifest.commit = null;
  }
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`\n${n} opnames gemaakt, ${fouten.length} fouten.`);
  if (fouten.length) {
    console.log(fouten.map((f) => ` - ${f}`).join("\n"));
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
