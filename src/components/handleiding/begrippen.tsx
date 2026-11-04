import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { voorRol } from "@/handleiding/content";
import type { Probleem } from "@/handleiding/schema";
import { cn } from "@/lib/utils";
import { datum, link, type HandleidingCtx } from "./ctx";
import { gerelateerdeLinks } from "./sop-pagina";
import { Inline, Tekst } from "./tekst";

export function Begrippen({ ctx, inAfdruk = false }: { ctx: HandleidingCtx; inAfdruk?: boolean }) {
  const begrippen = [...voorRol(ctx.rol).begrippen].sort((a, b) => a.term.localeCompare(b.term, "nl"));
  const Kop = inAfdruk ? "h2" : "h1";
  return (
    <div className={cn("mx-auto max-w-3xl", inAfdruk && "afdruk-pagina")}>
      {!inAfdruk ? (
        <nav className="mb-4 text-sm text-muted-foreground">
          <Link href={link(ctx, "")} className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Handleiding
          </Link>
        </nav>
      ) : null}
      <Kop className="text-2xl font-semibold tracking-tight">Begrippen</Kop>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">De woorden die het portaal gebruikt, in gewone taal.</p>
      <dl className="divide-y rounded-xl border bg-card">
        {begrippen.map((b) => {
          const gerelateerd = gerelateerdeLinks(ctx, b.gerelateerd);
          return (
            <div key={b.id} id={b.id} className="scroll-mt-20 px-5 py-4">
              <dt className="font-semibold">{b.term}</dt>
              <dd className="mt-1">
                <Tekst tekst={b.uitleg} />
                {!inAfdruk && gerelateerd.length ? (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Zie ook:{" "}
                    {gerelateerd.map((g, i) => (
                      <span key={g.id}>
                        {i > 0 ? ", " : ""}
                        <Link href={g.href} className="text-[var(--brand)] underline-offset-2 hover:underline">
                          {g.titel}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : null}
              </dd>
            </div>
          );
        })}
        {!begrippen.length ? <p className="px-5 py-4 text-sm text-muted-foreground">Nog geen begrippen.</p> : null}
      </dl>
    </div>
  );
}

export function ProbleemPagina({ ctx, probleem, inAfdruk = false }: { ctx: HandleidingCtx; probleem: Probleem; inAfdruk?: boolean }) {
  const gerelateerd = gerelateerdeLinks(ctx, probleem.gerelateerd);
  const Kop = inAfdruk ? "h3" : "h1";
  return (
    <article className={cn("mx-auto max-w-3xl", inAfdruk && "afdruk-pagina")}>
      {!inAfdruk ? (
        <nav className="mb-4 text-sm text-muted-foreground">
          <Link href={link(ctx, "")} className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Handleiding
          </Link>
        </nav>
      ) : null}
      <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Probleem oplossen</p>
      <Kop className="text-2xl font-semibold tracking-tight">{probleem.vraag}</Kop>
      <div className="mt-5 space-y-6">
        <section>
          <h3 className="mb-1.5 text-sm font-semibold">Waardoor komt het</h3>
          <Tekst tekst={probleem.oorzaak} />
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold">Zo los je het op</h3>
          <ol className="space-y-2">
            {probleem.oplossing.map((o, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand)] text-xs font-semibold text-[var(--brand-foreground)]">{i + 1}</span>
                <span className="pt-0.5">
                  <Inline tekst={o} />
                </span>
              </li>
            ))}
          </ol>
        </section>
        {!inAfdruk && gerelateerd.length ? (
          <section>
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
          </section>
        ) : null}
        <p className="border-t pt-3 text-xs text-muted-foreground">Laatst gecontroleerd op {datum(probleem.laatstGecontroleerd)}.</p>
      </div>
    </article>
  );
}
