"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight, Eye, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Rol, Sop } from "@/handleiding/schema";
import { Tekst } from "./tekst";

type Rect = { top: number; left: number; width: number; height: number };

/**
 * "Toon mij": with ?toon=<sopId>:<stapIndex> in the URL, the step's element
 * on the real page is spotlighted and a small card walks through the steps.
 */
export function ToonMij({ basePath, rol }: { basePath: string; rol: Rol }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const toon = params.get("toon");
  const [sop, setSop] = useState<Sop | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);

  const [sopId, indexTekst] = toon ? toon.split(":") : [null, null];
  const index = indexTekst ? Number(indexTekst) : NaN;

  useEffect(() => {
    if (!sopId) {
      setSop(null);
      return;
    }
    if (sop?.id === sopId) return;
    let live = true;
    fetch(`${basePath}/sop-json/${sopId}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { sop: Sop } | null) => live && setSop(d?.sop ?? null))
      .catch(() => live && setSop(null));
    return () => {
      live = false;
    };
  }, [sopId, basePath, sop?.id]);

  const stappen = sop ? sop.stappen.map((s, i) => ({ ...s, index: i })).filter((s) => !s.alleenVoor || s.alleenVoor.includes(rol)) : [];
  const positie = stappen.findIndex((s) => s.index === index);
  const stap = positie >= 0 ? stappen[positie]! : null;
  const hier = !!stap?.toonMij && stap.toonMij.route.split("?")[0] === pathname;

  // Follow the element through scrolling and resizing.
  useEffect(() => {
    if (!stap?.toonMij || !hier) {
      setRect(null);
      return;
    }
    const el = document.querySelector<HTMLElement>(`[data-help-id="${stap.toonMij.helpId}"]`);
    if (!el) {
      setRect(null);
      return;
    }
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    let frame = 0;
    const meet = () => {
      const r = el.getBoundingClientRect();
      setRect({ top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 });
      frame = requestAnimationFrame(meet);
    };
    frame = requestAnimationFrame(meet);
    return () => cancelAnimationFrame(frame);
  }, [stap, hier]);

  if (!toon || !sop || !stap) return null;

  function naar(p: number) {
    const doel = stappen[p];
    if (!doel) return;
    const route = doel.toonMij?.route ?? pathname;
    const sep = route.includes("?") ? "&" : "?";
    if (route.split("?")[0] === pathname) {
      const next = new URLSearchParams(params.toString());
      next.set("toon", `${sop!.id}:${doel.index}`);
      router.replace(`${pathname}?${next.toString()}`, { scroll: false });
    } else router.push(`${route}${sep}toon=${sop!.id}:${doel.index}`);
  }
  function sluit() {
    const next = new URLSearchParams(params.toString());
    next.delete("toon");
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  }

  return (
    <>
      {rect ? (
        <div
          aria-hidden
          className="pointer-events-none fixed z-[60] rounded-lg ring-2 ring-[var(--brand)] transition-[top,left,width,height] duration-150"
          style={{ ...rect, boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)" }}
        />
      ) : null}
      <div role="dialog" aria-label="Toon mij" className="fixed right-4 bottom-4 z-[61] w-[min(380px,calc(100vw-2rem))] rounded-xl border bg-background p-4 shadow-xl">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <Eye className="h-3.5 w-3.5" /> Stap {positie + 1} van {stappen.length}
          </p>
          <Button variant="ghost" size="icon-sm" aria-label="Toon mij sluiten" onClick={sluit}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <p className="mb-1 text-sm font-semibold">{sop.titel}</p>
        <Tekst tekst={stap.tekst} className="text-foreground" />
        {stap.toonMij && !hier ? (
          <div className="mt-3 rounded-lg bg-muted/60 px-3 py-2 text-sm">
            <p className="text-muted-foreground">Deze stap gebeurt op een andere pagina.</p>
            <Button size="sm" className="mt-2" onClick={() => naar(positie)}>
              Ga naar die pagina <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        ) : stap.toonMij && !rect ? (
          <p className="mt-2 text-xs text-muted-foreground">Het onderdeel staat nu niet in beeld. Scrol of open het eerst.</p>
        ) : null}
        <div className="mt-3 flex items-center justify-between gap-2">
          <Button variant="outline" size="sm" disabled={positie <= 0} onClick={() => naar(positie - 1)}>
            <ChevronLeft className="h-4 w-4" /> Vorige
          </Button>
          {positie < stappen.length - 1 ? (
            <Button size="sm" onClick={() => naar(positie + 1)}>
              Volgende <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button size="sm" onClick={sluit}>
              Klaar
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
