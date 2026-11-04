/**
 * Guards the manual at build time:
 *  - every SOP, page, term and problem has a unique id and valid references;
 *  - every route a SOP points at exists as a page;
 *  - every data-help-id used in steps exists in the source;
 *  - every screenshot the content asks for is in the manifest;
 *  - content older than 90 days is reported (warning only).
 * Run with: npm run handleiding:check
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { ALLE_BEGRIPPEN, ALLE_PAGINAS, ALLE_PROBLEMEN, ALLE_SOPS } from "../../src/handleiding/content";
import { SECTIES, isVerouderd } from "../../src/handleiding/schema";

const ROOT = process.cwd();
const fouten: string[] = [];
const waarschuwingen: string[] = [];

function walk(dir: string, out: string[] = []): string[] {
  for (const e of readdirSync(dir)) {
    const p = path.join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// Routes: every page.tsx under src/app, with route groups removed and
// dynamic segments turned into a wildcard.
const routes = walk(path.join(ROOT, "src", "app"))
  .filter((f) => f.endsWith("page.tsx"))
  .map((f) =>
    f
      .slice(path.join(ROOT, "src", "app").length)
      .replace(/\/page\.tsx$/, "")
      .replace(/\/\([^)]+\)/g, "")
      .replace(/\[[^\]]+\]/g, "*") || "/",
  );
function routeBestaat(route: string): boolean {
  const pad = route.split("?")[0]!.replace(/\/$/, "") || "/";
  return routes.some((r) => {
    const re = new RegExp("^" + r.replace(/\*/g, "[^/]+") + "$");
    return re.test(pad);
  });
}

// data-help-id values present in the source.
const bron = walk(path.join(ROOT, "src")).filter((f) => /\.(tsx|ts)$/.test(f));
const helpIds = new Set<string>();
for (const f of bron) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/(?:data-help-id|helpId)=["'`{]+([a-z0-9-]+)/g)) helpIds.add(m[1]!);
  // Ids chosen in an expression, e.g. data-help-id={cond ? "a" : "b"}.
  for (const m of s.matchAll(/(?:data-help-id|helpId)=\{([^}]*)\}/g))
    for (const lit of m[1]!.matchAll(/"([a-z0-9-]+)"/g)) helpIds.add(lit[1]!);
}

const manifestPad = path.join(ROOT, "public", "handleiding", "manifest.json");
const manifest: { opnames: Record<string, unknown> } = existsSync(manifestPad)
  ? JSON.parse(readFileSync(manifestPad, "utf8"))
  : { opnames: {} };

const ids = new Map<string, string>();
function uniek(soort: string, id: string) {
  if (ids.has(id)) fouten.push(`Dubbel id "${id}" (${soort} en ${ids.get(id)}).`);
  else ids.set(id, soort);
  if (!/^[a-z0-9-]+$/.test(id)) fouten.push(`Id "${id}" moet kebab-case zijn.`);
}
for (const s of ALLE_SOPS) uniek("sop", s.id);
for (const p of ALLE_PAGINAS) uniek("pagina", p.id);
for (const b of ALLE_BEGRIPPEN) uniek("begrip", b.id);
for (const p of ALLE_PROBLEMEN) uniek("probleem", p.id);

const sectieKeys = new Set(SECTIES.map((s) => s.key));
const paginaIds = new Set(ALLE_PAGINAS.map((p) => p.id));

for (const s of ALLE_SOPS) {
  const waar = `SOP "${s.id}"`;
  if (!sectieKeys.has(s.sectie)) fouten.push(`${waar}: onbekende sectie "${s.sectie}".`);
  if (!s.rollen.length) fouten.push(`${waar}: geen rollen.`);
  if (s.pagina && !paginaIds.has(s.pagina)) fouten.push(`${waar}: pagina "${s.pagina}" bestaat niet.`);
  if (s.route && !routeBestaat(s.route)) fouten.push(`${waar}: route "${s.route}" bestaat niet.`);
  if (!s.stappen.length) fouten.push(`${waar}: geen stappen.`);
  if (s.stappen.length > 9) waarschuwingen.push(`${waar}: ${s.stappen.length} stappen, overweeg splitsen.`);
  if (s.bedoelingen.length < 5) waarschuwingen.push(`${waar}: maar ${s.bedoelingen.length} bedoelingen (streef naar 5–15).`);
  for (const [i, st] of s.stappen.entries()) {
    if (st.opname?.helpId && !helpIds.has(st.opname.helpId))
      fouten.push(`${waar} stap ${i + 1}: data-help-id "${st.opname.helpId}" bestaat niet in de code.`);
    if (st.opname && !manifest.opnames[`${st.opname.view}#${st.opname.helpId ?? ""}`])
      waarschuwingen.push(`${waar} stap ${i + 1}: opname "${st.opname.view}#${st.opname.helpId ?? ""}" is nog niet gemaakt.`);
    if (st.opname && st.opname.alt.length > 155) fouten.push(`${waar} stap ${i + 1}: alt-tekst langer dan 155 tekens.`);
    if (st.toonMij) {
      if (!routeBestaat(st.toonMij.route)) fouten.push(`${waar} stap ${i + 1}: toon-mij-route "${st.toonMij.route}" bestaat niet.`);
      if (!helpIds.has(st.toonMij.helpId)) fouten.push(`${waar} stap ${i + 1}: toon-mij data-help-id "${st.toonMij.helpId}" bestaat niet.`);
    }
  }
  for (const g of s.gerelateerd ?? []) if (!ids.has(g)) fouten.push(`${waar}: gerelateerd "${g}" bestaat niet.`);
  if (isVerouderd(s.laatstGecontroleerd)) waarschuwingen.push(`${waar}: laatst gecontroleerd op ${s.laatstGecontroleerd}, ouder dan 90 dagen.`);
}
for (const p of ALLE_PAGINAS) {
  const waar = `Pagina "${p.id}"`;
  if (!routeBestaat(p.route)) fouten.push(`${waar}: route "${p.route}" bestaat niet.`);
  for (const id of p.watKunJe) if (!ALLE_SOPS.some((s) => s.id === id)) fouten.push(`${waar}: watKunJe "${id}" bestaat niet.`);
  if (p.overzichtOpname && !manifest.opnames[`${p.overzichtOpname.view}#${p.overzichtOpname.helpId ?? ""}`])
    waarschuwingen.push(`${waar}: overzichtsopname "${p.overzichtOpname.view}" is nog niet gemaakt.`);
  if (isVerouderd(p.laatstGecontroleerd)) waarschuwingen.push(`${waar}: ouder dan 90 dagen.`);
}
for (const b of ALLE_BEGRIPPEN) for (const g of b.gerelateerd ?? []) if (!ids.has(g)) fouten.push(`Begrip "${b.id}": gerelateerd "${g}" bestaat niet.`);
for (const p of ALLE_PROBLEMEN) for (const g of p.gerelateerd ?? []) if (!ids.has(g)) fouten.push(`Probleem "${p.id}": gerelateerd "${g}" bestaat niet.`);

console.log(`Handleiding: ${ALLE_SOPS.length} SOP's, ${ALLE_PAGINAS.length} pagina's, ${ALLE_BEGRIPPEN.length} begrippen, ${ALLE_PROBLEMEN.length} problemen, ${helpIds.size} help-id's in de code.`);
if (waarschuwingen.length) console.log(`\n${waarschuwingen.length} waarschuwingen:\n` + waarschuwingen.map((w) => ` - ${w}`).join("\n"));
if (fouten.length) {
  console.error(`\n${fouten.length} fouten:\n` + fouten.map((f) => ` - ${f}`).join("\n"));
  process.exit(1);
}
console.log("\nHandleiding in orde.");
