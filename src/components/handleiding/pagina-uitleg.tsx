import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ALLE_SOPS, voorRol } from "@/handleiding/content";
import { SECTIES, type PaginaUitleg as PaginaUitlegType, type Sectie } from "@/handleiding/schema";
import { cn } from "@/lib/utils";
import { datum, link, type HandleidingCtx } from "./ctx";
import { Opname } from "./opname";
import { Regel } from "./overzicht";
import { Tekst } from "./tekst";

export function PaginaUitleg({ ctx, pagina, inAfdruk = false }: { ctx: HandleidingCtx; pagina: PaginaUitlegType; inAfdruk?: boolean }) {
  const sops = pagina.watKunJe.map((id) => ALLE_SOPS.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s && s.rollen.includes(ctx.rol));
  const blok = new Set(ctx.geblokkeerd);
  const Kop = inAfdruk ? "h2" : "h1";
  return (
    <article className={cn("mx-auto max-w-4xl", inAfdruk && "afdruk-pagina")}>
      {!inAfdruk ? (
        <nav className="mb-4 text-sm text-muted-foreground">
          <Link href={link(ctx, "")} className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Handleiding
          </Link>
        </nav>
      ) : null}
      <header className="mb-6">
        <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Pagina</p>
        <Kop className="text-2xl font-semibold tracking-tight">{pagina.titel}</Kop>
        {!inAfdruk ? (
          <Link href={pagina.route} className="mt-2 inline-flex items-center gap-1 text-sm text-[var(--brand)] underline-offset-2 hover:underline">
            Open de pagina <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        ) : null}
      </header>

      <div className="space-y-7">
        <section className="grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="mb-1.5 text-sm font-semibold">Wat is het</h3>
            <Tekst tekst={pagina.watIsHet} />
          </div>
          <div>
            <h3 className="mb-1.5 text-sm font-semibold">Waarom bestaat het</h3>
            <Tekst tekst={pagina.waaromBestaatHet} />
          </div>
        </section>

        {pagina.overzichtOpname ? <Opname opname={pagina.overzichtOpname} prioriteit /> : null}

        {sops.length ? (
          <section>
            <h3 className="mb-2 text-sm font-semibold">Wat kun je hier</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {sops.map((s) => (
                <li key={s.id}>
                  <Link
                    href={link(ctx, `/sop/${s.id}`)}
                    className={cn("group flex items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2.5 text-sm transition hover:border-[var(--brand)]/50", blok.has(s.id) && "text-muted-foreground")}
                  >
                    <span>
                      {s.titel}
                      {blok.has(s.id) ? <span className="ml-1.5 text-xs text-amber-700">(beheerder)</span> : null}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {pagina.naslag.length ? (
          <section>
            <h3 className="mb-2 text-sm font-semibold">Naslag: wat je op de pagina ziet</h3>
            <dl className="divide-y rounded-xl border text-sm">
              {pagina.naslag.map((n) => (
                <div key={n.naam} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[180px_1fr]">
                  <dt className="font-medium">{n.naam}</dt>
                  <dd className="text-muted-foreground">{n.uitleg}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <p className="border-t pt-3 text-xs text-muted-foreground">Laatst gecontroleerd op {datum(pagina.laatstGecontroleerd)}.</p>
      </div>
    </article>
  );
}

/** All SOPs of one section, for the "Hoe doe ik…" column. */
export function SectieLijst({ ctx, sectie }: { ctx: HandleidingCtx; sectie: Sectie }) {
  const def = SECTIES.find((s) => s.key === sectie);
  const sops = voorRol(ctx.rol).sops.filter((s) => s.sectie === sectie);
  const blok = new Set(ctx.geblokkeerd);
  return (
    <div className="mx-auto max-w-3xl">
      <nav className="mb-4 text-sm text-muted-foreground">
        <Link href={link(ctx, "")} className="inline-flex items-center gap-1 hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Handleiding
        </Link>
      </nav>
      <h1 className="text-2xl font-semibold tracking-tight">{def?.label ?? sectie}</h1>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">
        {sops.length} {sops.length === 1 ? "taak" : "taken"}
      </p>
      <ul className="divide-y rounded-xl border bg-card px-4">
        {sops.map((s) => (
          <li key={s.id} className="py-1">
            <Regel href={link(ctx, `/sop/${s.id}`)} tekst={s.titel} geblokkeerd={blok.has(s.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
