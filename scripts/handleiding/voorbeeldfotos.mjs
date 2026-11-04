// Draws the placeholder product photos and the example logo for the manual.
// Plain shapes, no brand: the manual must never show customer material.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "handleiding", "voorbeeld");
const NAVY = "#1F2A44";
const GREY = "#3A3D42";

const shapes = {
  jas: `<path d="M300 180 l-110 60 -70 260 90 30 30 -120 v460 h320 v-460 l30 120 90 -30 -70 -260 -110 -60 q-50 60 -100 60 q-50 0 -100 -60z" fill="${NAVY}"/><path d="M400 180 v690" stroke="#fff" stroke-width="6" opacity=".5"/><circle cx="470" cy="330" r="18" fill="#fff" opacity=".8"/>`,
  polo: `<path d="M290 170 l-120 60 -50 200 90 30 20 -80 v480 h340 v-480 l20 80 90 -30 -50 -200 -120 -60 q-55 50 -110 50 q-55 0 -110 -50z" fill="${NAVY}"/><path d="M360 170 l40 90 40 -90" fill="none" stroke="#fff" stroke-width="8"/><circle cx="470" cy="330" r="16" fill="#fff" opacity=".8"/>`,
  broek: `<path d="M240 140 h320 l-20 760 h-120 l-20 -520 -20 520 h-120z" fill="${GREY}"/><path d="M240 230 h320" stroke="#fff" stroke-width="6" opacity=".4"/>`,
  schoen: `<path d="M160 640 q0 -120 120 -120 h60 l120 -220 q160 -40 200 80 l60 220 q40 60 -40 80 h-500 q-20 0 -20 -40z" fill="#111"/><path d="M160 700 h560" stroke="#9a8a6a" stroke-width="40"/><path d="M360 520 l100 -170" stroke="#fff" stroke-width="6" opacity=".4"/>`,
  vlag: `<rect x="372" y="120" width="16" height="800" fill="#777"/><path d="M388 130 q140 20 240 0 v620 q-100 20 -240 0z" fill="${NAVY}"/><path d="M388 130 q140 20 240 0 v300 q-100 20 -240 0z" fill="#C2185B" opacity=".85"/>`,
  geurhanger: `<path d="M400 170 l200 300 h-110 l110 170 h-130 l130 190 h-400 l130 -190 h-130 l110 -170 h-110z" fill="#2E7D5B"/><rect x="385" y="130" width="30" height="50" rx="8" fill="#666"/><circle cx="400" cy="700" r="40" fill="#fff" opacity=".85"/>`,
};

const html = (inner, w, h) =>
  `<html><body style="margin:0;background:#f4f4f2"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg></body></html>`;

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 800, height: 1000 }, deviceScaleFactor: 1 });
  for (const [name, inner] of Object.entries(shapes)) {
    await page.setContent(html(inner, 800, 1000));
    await page.screenshot({ path: path.join(OUT, `${name}.png`), clip: { x: 0, y: 0, width: 800, height: 1000 }, omitBackground: true });
    console.log(`ok ${name}.png`);
  }
  // Logo (wide) and icon (square): a simple wordmark, no brand.
  await page.setViewportSize({ width: 400, height: 132 });
  await page.setContent(
    `<html><body style="margin:0;background:#fff"><svg xmlns="http://www.w3.org/2000/svg" width="400" height="132"><rect x="10" y="26" width="80" height="80" rx="18" fill="${NAVY}"/><path d="M30 86 l20 -40 20 40" stroke="#fff" stroke-width="8" fill="none"/><text x="108" y="84" font-family="Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="${NAVY}">Voorbeeld</text></svg></body></html>`,
  );
  await page.screenshot({ path: path.join(OUT, "logo.png") });
  await page.setViewportSize({ width: 128, height: 128 });
  await page.setContent(
    `<html><body style="margin:0;background:#fff"><svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" rx="28" fill="${NAVY}"/><path d="M32 96 l32 -64 32 64" stroke="#fff" stroke-width="12" fill="none"/></svg></body></html>`,
  );
  await page.screenshot({ path: path.join(OUT, "icoon.png") });
  await browser.close();
  console.log("ok logo.png icoon.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
