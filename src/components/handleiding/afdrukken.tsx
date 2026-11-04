import { voorRol } from "@/handleiding/content";
import { ROL_LABEL } from "@/handleiding/schema";
import { type HandleidingCtx } from "./ctx";
import { AfdrukKnop } from "./afdruk-knop";
import { Begrippen, ProbleemPagina } from "./begrippen";
import { PaginaUitleg } from "./pagina-uitleg";
import { SopPagina } from "./sop-pagina";

/**
 * The whole manual for one role in reading order: getting started, then per
 * page its explanation and tasks, then terms and problems. Print CSS in
 * globals.css hides the shell and starts every task on a new page.
 */
export function Afdrukbundel({ ctx }: { ctx: HandleidingCtx }) {
  const inhoud = voorRol(ctx.rol);
  const beginnen = inhoud.sops.filter((s) => s.sectie === "beginnen");
  const opPagina = new Set<string>();
  const perPagina = inhoud.paginas.map((p) => {
    const sops = p.watKunJe.map((id) => inhoud.sops.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s);
    sops.forEach((s) => opPagina.add(s.id));
    return { pagina: p, sops };
  });
  const rest = inhoud.sops.filter((s) => s.sectie !== "beginnen" && !opPagina.has(s.id));
  const bijgewerkt = [...inhoud.sops, ...inhoud.paginas].map((x) => x.laatstGecontroleerd).sort().pop() ?? "";
  const datumTekst = bijgewerkt ? new Date(bijgewerkt).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" }) : "";

  return (
    <div className="afdruk mx-auto max-w-4xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Handleiding afdrukken</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            De volledige handleiding voor {ROL_LABEL[ctx.rol].toLowerCase()}: {inhoud.sops.length} taken, {inhoud.paginas.length} pagina&apos;s.
          </p>
        </div>
        <AfdrukKnop />
      </div>

      <div className="hidden print:block">
        <h1 className="text-3xl font-semibold tracking-tight">Handleiding {ROL_LABEL[ctx.rol]}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Bestelportaal · bijgewerkt {datumTekst}</p>
      </div>

      <div className="space-y-12">
        {beginnen.length ? (
          <section>
            <h2 className="afdruk-deel mb-4 text-xl font-semibold">Beginnen</h2>
            <div className="space-y-10">
              {beginnen.map((s) => (
                <SopPagina key={s.id} ctx={ctx} sop={s} inAfdruk />
              ))}
            </div>
          </section>
        ) : null}

        {perPagina.map(({ pagina, sops }) => (
          <section key={pagina.id}>
            <PaginaUitleg ctx={ctx} pagina={pagina} inAfdruk />
            <div className="mt-8 space-y-10">
              {sops.map((s) => (
                <SopPagina key={s.id} ctx={ctx} sop={s} inAfdruk />
              ))}
            </div>
          </section>
        ))}

        {rest.length ? (
          <section>
            <h2 className="afdruk-deel mb-4 text-xl font-semibold">Overige taken</h2>
            <div className="space-y-10">
              {rest.map((s) => (
                <SopPagina key={s.id} ctx={ctx} sop={s} inAfdruk />
              ))}
            </div>
          </section>
        ) : null}

        {inhoud.begrippen.length ? <Begrippen ctx={ctx} inAfdruk /> : null}

        {inhoud.problemen.length ? (
          <section>
            <h2 className="afdruk-deel mb-4 text-xl font-semibold">Problemen oplossen</h2>
            <div className="space-y-8">
              {inhoud.problemen.map((p) => (
                <ProbleemPagina key={p.id} ctx={ctx} probleem={p} inAfdruk />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <footer className="afdruk-voet hidden print:block">
        Handleiding {ROL_LABEL[ctx.rol].toLowerCase()} · laatst bijgewerkt {datumTekst}
      </footer>
    </div>
  );
}
