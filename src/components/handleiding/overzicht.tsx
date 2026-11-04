import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, FileText, Printer, Sparkles } from "lucide-react";
import { voorRol } from "@/handleiding/content";
import { ROL_LABEL, SECTIES } from "@/handleiding/schema";
import { cn } from "@/lib/utils";
import { link, type HandleidingCtx } from "./ctx";
import { RolBadge, Rolkiezer } from "./rolkiezer";
import { Zoekvak } from "./zoekvak";

/** The front page of the manual for one role: search first, then three calm columns. */
export function HandleidingOverzicht({ ctx, rolkiezer }: { ctx: HandleidingCtx; rolkiezer?: boolean }) {
  const inhoud = voorRol(ctx.rol);
  const blok = new Set(ctx.geblokkeerd);
  const beginnen = inhoud.sops.filter((s) => s.sectie === "beginnen");
  const nieuw = [...inhoud.sops].sort((a, b) => b.laatstGecontroleerd.localeCompare(a.laatstGecontroleerd)).slice(0, 5);
  const secties = SECTIES.filter((s) => s.rollen.includes(ctx.rol) && s.key !== "beginnen")
    .map((s) => ({ ...s, aantal: inhoud.sops.filter((x) => x.sectie === s.key).length }))
    .filter((s) => s.aantal > 0);
  const populair = inhoud.sops.filter((s) => s.populair).slice(0, 8);
  const problemen = inhoud.problemen.slice(0, 6);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Handleiding</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Alles wat je in het portaal kunt doen, stap voor stap. <RolBadge rol={ctx.rol} />
          </p>
        </div>
        <div className="flex items-center gap-2">
          {rolkiezer ? <Rolkiezer rol={ctx.rol} pad={ctx.basePath} /> : null}
          <Link href={link(ctx, "/afdrukken")} className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm hover:bg-muted">
            <Printer className="h-4 w-4" /> Afdrukken
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <Zoekvak rol={ctx.rol} basePath={ctx.basePath} rolParam={ctx.rolParam} geblokkeerd={ctx.geblokkeerd} groot />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Kolom icon={Sparkles} titel="Beginnen">
          <ul className="space-y-1.5">
            {beginnen.map((s) => (
              <li key={s.id}>
                <Regel href={link(ctx, `/sop/${s.id}`)} tekst={s.titel} geblokkeerd={blok.has(s.id)} />
              </li>
            ))}
            {inhoud.begrippen.length ? (
              <li>
                <Regel href={link(ctx, "/begrippen")} tekst="Begrippen: budget, credits, maximum, aanvraag, functie" />
              </li>
            ) : null}
          </ul>
          {nieuw.length ? (
            <div className="mt-4 border-t pt-3">
              <p className="mb-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">Wat is nieuw</p>
              <ul className="space-y-1">
                {nieuw.map((s) => (
                  <li key={s.id}>
                    <Regel href={link(ctx, `/sop/${s.id}`)} tekst={s.titel} klein />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Kolom>

        <Kolom icon={FileText} titel="Per pagina">
          <ul className="space-y-1.5">
            {inhoud.paginas.map((p) => (
              <li key={p.id}>
                <Regel href={link(ctx, `/pagina/${p.id}`)} tekst={p.titel} />
              </li>
            ))}
            {!inhoud.paginas.length ? <li className="text-sm text-muted-foreground">Nog geen pagina-uitleg.</li> : null}
          </ul>
        </Kolom>

        <Kolom icon={BookOpen} titel="Hoe doe ik…">
          <ul className="space-y-1.5">
            {secties.map((s) => (
              <li key={s.key}>
                <Regel href={link(ctx, `/sectie/${s.key}`)} tekst={s.label} aantal={s.aantal} />
              </li>
            ))}
          </ul>
        </Kolom>
      </div>

      {populair.length || problemen.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {populair.length ? (
            <section className="rounded-xl border bg-card p-5">
              <h2 className="mb-3 text-sm font-semibold">Meest gelezen</h2>
              <ul className="space-y-1.5">
                {populair.map((s) => (
                  <li key={s.id}>
                    <Regel href={link(ctx, `/sop/${s.id}`)} tekst={s.titel} geblokkeerd={blok.has(s.id)} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {problemen.length ? (
            <section className="rounded-xl border bg-card p-5">
              <h2 className="mb-3 flex items-center gap-1.5 text-sm font-semibold">
                <CircleHelp className="h-4 w-4 text-muted-foreground" /> Problemen oplossen
              </h2>
              <ul className="space-y-1.5">
                {problemen.map((p) => (
                  <li key={p.id}>
                    <Regel href={link(ctx, `/problemen/${p.id}`)} tekst={p.vraag} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}

      <p className="mt-8 text-xs text-muted-foreground">
        Je leest de handleiding voor {ROL_LABEL[ctx.rol].toLowerCase()}. Druk op <kbd className="rounded border px-1">?</kbd> op elke pagina voor uitleg van die pagina.
      </p>
    </div>
  );
}

function Kolom({ icon: Icon, titel, children }: { icon: typeof BookOpen; titel: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border bg-card p-5">
      <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
        <Icon className="h-4 w-4 text-[var(--brand)]" /> {titel}
      </h2>
      {children}
    </section>
  );
}

export function Regel({ href, tekst, aantal, geblokkeerd, klein }: { href: string; tekst: string; aantal?: number; geblokkeerd?: boolean; klein?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-start justify-between gap-2 rounded-md py-1 text-foreground transition hover:text-[var(--brand)]",
        klein ? "text-sm" : "text-[15px]",
        geblokkeerd && "text-muted-foreground",
      )}
    >
      <span>
        {tekst}
        {geblokkeerd ? <span className="ml-1.5 text-xs text-amber-700">(beheerder)</span> : null}
      </span>
      {aantal != null ? (
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{aantal}</span>
      ) : (
        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
      )}
    </Link>
  );
}
