"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BookOpen, CircleHelp, Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { Rol } from "@/handleiding/schema";
import { Tekst } from "./tekst";
import { Zoekvak } from "./zoekvak";

type Paneel = {
  pagina: { id: string; titel: string; watIsHet: string; waaromBestaatHet: string } | null;
  sops: { id: string; titel: string; recht: string | null; geblokkeerd: boolean }[];
};

/**
 * The "?" in the header: a side panel with the explanation of the current
 * page, its tasks and a compact search. Opens with the ? key as well.
 */
export function HulpKnop({ rol, basePath, rolParam }: { rol: Rol; basePath: string; rolParam?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [paneel, setPaneel] = useState<Paneel | null>(null);
  const [laden, setLaden] = useState(false);
  const q = rolParam ? `?rol=${rolParam}` : "";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "?" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) || t.isContentEditable)) return;
      e.preventDefault();
      setOpen((o) => !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    let live = true;
    setLaden(true);
    fetch(`${basePath}/paneel?pad=${encodeURIComponent(pathname)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d: Paneel) => live && setPaneel(d))
      .catch(() => live && setPaneel({ pagina: null, sops: [] }))
      .finally(() => live && setLaden(false));
    return () => {
      live = false;
    };
  }, [open, pathname, basePath]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Hoe werkt deze pagina?"
        title="Hoe werkt deze pagina? (toets ?)"
        className="inline-flex h-10 items-center gap-1.5 rounded-full border bg-card px-3 text-sm font-medium transition hover:bg-muted"
      >
        <CircleHelp className="h-5 w-5" />
        <span className="hidden sm:inline">Hulp</span>
      </button>

      {open ? (
        <Sheet open onOpenChange={(o) => (o ? null : setOpen(false))}>
          <SheetContent className="flex w-full flex-col p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
            <SheetHeader className="border-b px-5 py-4">
              <SheetTitle className="flex items-center gap-2">
                <CircleHelp className="h-4 w-4 text-[var(--brand)]" />
                {paneel?.pagina ? paneel.pagina.titel : "Hulp"}
              </SheetTitle>
              <SheetDescription className="sr-only">Uitleg van deze pagina en de taken die je hier kunt doen.</SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-4">
              <Zoekvak rol={rol} basePath={basePath} rolParam={rolParam} onKies={() => setOpen(false)} />

              {laden && !paneel ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              ) : paneel?.pagina ? (
                <>
                  <section>
                    <h3 className="mb-1.5 text-sm font-semibold">Wat is deze pagina</h3>
                    <Tekst tekst={paneel.pagina.watIsHet} />
                    <h3 className="mt-3 mb-1.5 text-sm font-semibold">Waarom bestaat ze</h3>
                    <Tekst tekst={paneel.pagina.waaromBestaatHet} />
                    <Link
                      href={`${basePath}/pagina/${paneel.pagina.id}${q}`}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 text-sm text-[var(--brand)] underline-offset-2 hover:underline"
                    >
                      Volledige uitleg en naslag <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </section>
                  {paneel.sops.length ? (
                    <section>
                      <h3 className="mb-2 text-sm font-semibold">Wat kun je hier</h3>
                      <ul className="divide-y rounded-xl border">
                        {paneel.sops.map((s) => (
                          <li key={s.id}>
                            <Link
                              href={`${basePath}/sop/${s.id}${q}`}
                              onClick={() => setOpen(false)}
                              className={cn("flex items-center justify-between gap-2 px-3 py-2.5 text-sm hover:bg-muted", s.geblokkeerd && "text-muted-foreground")}
                            >
                              <span>
                                {s.titel}
                                {s.geblokkeerd ? <span className="ml-1.5 text-xs text-amber-700">(beheerder)</span> : null}
                              </span>
                              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </>
              ) : paneel ? (
                <p className="text-sm text-muted-foreground">Voor deze pagina is er nog geen aparte uitleg. Zoek hierboven, of open de volledige handleiding.</p>
              ) : null}
            </div>

            <div className="border-t px-5 py-3">
              <Link
                href={`${basePath}${q}`}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--brand)] underline-offset-2 hover:underline"
              >
                <BookOpen className="h-4 w-4" /> Volledige handleiding
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      ) : null}
    </>
  );
}
