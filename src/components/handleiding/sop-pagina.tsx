import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, Eye, ListChecks, Lock } from "lucide-react";
import { ALLE_BEGRIPPEN, ALLE_PROBLEMEN, ALLE_SOPS, vindPagina } from "@/handleiding/content";
import { stappenVoor } from "@/handleiding/documenten";
import { PERMISSION_LABEL } from "@/lib/permissions";
import { ROL_LABEL, type Sop } from "@/handleiding/schema";
import { cn } from "@/lib/utils";
import { datum, link, type HandleidingCtx } from "./ctx";
import { heeftOpname, Opname } from "./opname";
import { Inline, Tekst } from "./tekst";

/** Resolves related ids to links across SOPs, terms and problems. */
export function gerelateerdeLinks(ctx: HandleidingCtx, ids: string[] = []) {
  return ids
    .map((id) => {
      const s = ALLE_SOPS.find((x) => x.id === id);
      if (s) return { id, titel: s.titel, href: link(ctx, `/sop/${id}`), soort: "Hoe doe ik" };
      const b = ALLE_BEGRIPPEN.find((x) => x.id === id);
      if (b) return { id, titel: b.term, href: link(ctx, "/begrippen", id), soort: "Begrip" };
      const p = ALLE_PROBLEMEN.find((x) => x.id === id);
      if (p) return { id, titel: p.vraag, href: link(ctx, `/problemen/${id}`), soort: "Probleem" };
      return null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
}

/** "Toon mij" link: opens the real page with the step spotlighted. */
export function toonMijHref(sop: Sop, stapIndex: number): string | null {
  const st = sop.stappen[stapIndex];
  if (!st?.toonMij) return null;
  const r = st.toonMij.route;
  return `${r}${r.includes("?") ? "&" : "?"}toon=${sop.id}:${stapIndex}`;
}

export function SopPagina({ ctx, sop, inAfdruk = false }: { ctx: HandleidingCtx; sop: Sop; inAfdruk?: boolean }) {
  const geblokkeerd = ctx.geblokkeerd.includes(sop.id);
  const stappen = stappenVoor(sop, ctx.rol);
  const pagina = sop.pagina ? vindPagina(sop.pagina) : undefined;
  const andere = sop.pagina ? ALLE_SOPS.filter((s) => s.pagina === sop.pagina && s.id !== sop.id && s.rollen.includes(ctx.rol)) : [];
  const gerelateerd = gerelateerdeLinks(ctx, sop.gerelateerd);
  const Kop = inAfdruk ? "h2" : "h1";

  return (
    <article className={cn("mx-auto max-w-4xl", inAfdruk && "afdruk-sop")}>
      {!inAfdruk ? (
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Link href={link(ctx, "")} className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Handleiding
          </Link>
          {pagina ? (
            <>
              <span>/</span>
              <Link href={link(ctx, `/pagina/${pagina.id}`)} className="hover:text-foreground">
                {pagina.titel}
              </Link>
            </>
          ) : null}
        </nav>
      ) : null}

      <header className="mb-6">
        <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Hoe doe ik</p>
        <Kop className="text-2xl font-semibold tracking-tight">{sop.titel}</Kop>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {sop.rollen.map((r) => (
            <span key={r} className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", r === ctx.rol ? "bg-[var(--brand)]/10 text-[var(--brand)]" : "bg-muted text-muted-foreground")}>
              {ROL_LABEL[r]}
            </span>
          ))}
          {sop.recht ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" /> {PERMISSION_LABEL[sop.recht] ?? sop.recht}
            </span>
          ) : null}
        </div>
        {geblokkeerd ? (
          <p className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            Hiervoor heb je het recht &ldquo;{PERMISSION_LABEL[sop.recht ?? ""] ?? sop.recht}&rdquo; nodig. Vraag dit aan je bedrijfsbeheerder.
          </p>
        ) : null}
      </header>

      <div className={cn("space-y-7", geblokkeerd && !inAfdruk && "opacity-80")}>
        <section>
          <h3 className="mb-1.5 text-sm font-semibold">Wat en waarom</h3>
          <Tekst tekst={sop.watEnWaarom} />
        </section>

        {sop.voorafNodig?.length ? (
          <section>
            <h3 className="mb-1.5 text-sm font-semibold">Vooraf nodig</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {sop.voorafNodig.map((v, i) => (
                <li key={i} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
                  <span>
                    <Inline tekst={v} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section>
          <h3 className="mb-3 text-sm font-semibold">Stappen</h3>
          <ol className="space-y-5">
            {stappen.map((st, i) => {
              const nummer = i + 1;
              const index = sop.stappen.indexOf(st);
              const toon = !inAfdruk ? toonMijHref(sop, index) : null;
              const metOpname = heeftOpname(st.opname);
              return (
                <li key={index} id={`stap-${nummer}`} className={cn("grid items-start gap-4 scroll-mt-20", metOpname && "md:grid-cols-[2fr_3fr]")}>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-semibold text-[var(--brand-foreground)]">
                      {nummer}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <Tekst tekst={st.tekst} className="text-foreground" />
                      {toon && !geblokkeerd ? (
                        <Link href={toon} className="mt-2 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted">
                          <Eye className="h-3.5 w-3.5" /> Toon mij
                        </Link>
                      ) : null}
                    </div>
                  </div>
                  {st.opname ? <Opname opname={st.opname} nummer={nummer} prioriteit={i === 0} /> : null}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="rounded-xl border border-green-200 bg-green-50/60 p-4">
          <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-green-900">
            <ListChecks className="h-4 w-4" /> Resultaat
          </h3>
          <Tekst tekst={sop.resultaat} className="text-green-900/80" />
        </section>

        {sop.alsHetMisgaat?.length ? (
          <section>
            <h3 className="mb-2 text-sm font-semibold">Als het misgaat</h3>
            <ul className="divide-y rounded-xl border">
              {sop.alsHetMisgaat.map((m, i) => (
                <li key={i} className="px-4 py-3 text-sm">
                  <p className="font-medium">
                    <Inline tekst={m.probleem} />
                  </p>
                  <p className="mt-0.5 text-muted-foreground">
                    <Inline tekst={m.oplossing} />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {!inAfdruk && (gerelateerd.length || andere.length) ? (
          <section className="grid gap-4 md:grid-cols-2">
            {gerelateerd.length ? (
              <div>
                <h3 className="mb-2 text-sm font-semibold">Gerelateerd</h3>
                <ul className="space-y-1 text-sm">
                  {gerelateerd.map((g) => (
                    <li key={g.id}>
                      <Link href={g.href} className="text-[var(--brand)] underline-offset-2 hover:underline">
                        {g.titel}
                      </Link>
                      <span className="ml-1.5 text-xs text-muted-foreground">{g.soort}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {andere.length ? (
              <div>
                <h3 className="mb-2 text-sm font-semibold">Andere taken op deze pagina</h3>
                <ul className="space-y-1 text-sm">
                  {andere.slice(0, 8).map((s) => (
                    <li key={s.id}>
                      <Link href={link(ctx, `/sop/${s.id}`)} className="text-[var(--brand)] underline-offset-2 hover:underline">
                        {s.titel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        ) : null}

        <p className="border-t pt-3 text-xs text-muted-foreground">Laatst gecontroleerd op {datum(sop.laatstGecontroleerd)}.</p>
      </div>
    </article>
  );
}
