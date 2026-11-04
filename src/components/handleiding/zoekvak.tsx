"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, Search, X } from "lucide-react";
import type MiniSearch from "minisearch";
import { cn } from "@/lib/utils";
import { ROL_LABEL, type Rol } from "@/handleiding/schema";
import { bedoeldeJe, hrefVoor, maakIndex, TYPE_LABEL, zoek, type ZoekDocument, type ZoekResultaat } from "@/handleiding/zoeken";
import { Markeer } from "./tekst";

type Index = { docs: ZoekDocument[]; index: MiniSearch<ZoekDocument> };
const cache = new Map<string, Promise<Index>>();

/** Loads the search documents once per base path and builds the index in the browser. */
export function useZoekindex(basePath: string): Index | null {
  const [idx, setIdx] = useState<Index | null>(null);
  useEffect(() => {
    if (!basePath) return;
    let live = true;
    let p = cache.get(basePath);
    if (!p) {
      p = fetch(`${basePath}/zoekindex`, { cache: "no-store" })
        .then((r) => r.json())
        .then((docs: ZoekDocument[]) => ({ docs, index: maakIndex(docs) }));
      cache.set(basePath, p);
    }
    p.then((i) => live && setIdx(i)).catch(() => cache.delete(basePath));
    return () => {
      live = false;
    };
  }, [basePath]);
  return idx;
}

export function Zoekvak({
  rol,
  basePath,
  rolParam,
  geblokkeerd = [],
  groot = false,
  autoFocus = false,
  onKies,
}: {
  rol: Rol;
  basePath: string;
  rolParam?: string;
  geblokkeerd?: string[];
  /** Large box for the overview page; compact for the panel. */
  groot?: boolean;
  autoFocus?: boolean;
  /** Called when a result is chosen (the panel closes itself). */
  onKies?: () => void;
}) {
  const idx = useZoekindex(basePath);
  const [q, setQ] = useState("");
  const [alleRollen, setAlleRollen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const term = q.trim();

  const resultaten = useMemo<ZoekResultaat[]>(() => {
    if (!idx || term.length < 2) return [];
    return zoek(idx.index, idx.docs, term, { rol, alleRollen, max: groot ? 12 : 6 });
  }, [idx, term, rol, alleRollen, groot]);
  const suggesties = useMemo(() => (idx && term.length >= 2 && !resultaten.length ? bedoeldeJe(idx.index, term, rol) : []), [idx, term, rol, resultaten.length]);
  const blok = new Set(geblokkeerd);

  return (
    <div className="w-full">
      <div className="relative">
        <Search className={cn("pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground", groot ? "left-4 h-5 w-5" : "left-3 h-4 w-4")} />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus={autoFocus}
          placeholder={groot ? "Wat wil je doen? Bijvoorbeeld: Jan mag maar 2 jassen per jaar" : "Zoek in de handleiding"}
          aria-label="Zoek in de handleiding"
          className={cn(
            "w-full rounded-xl border bg-background outline-none transition focus-visible:border-[var(--brand)] focus-visible:ring-4 focus-visible:ring-[var(--brand)]/15",
            groot ? "h-14 pr-12 pl-12 text-base shadow-sm" : "h-10 pr-9 pl-9 text-sm",
          )}
        />
        {!idx && term ? (
          <Loader2 className="absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        ) : term ? (
          <button
            type="button"
            aria-label="Zoekopdracht wissen"
            onClick={() => {
              setQ("");
              inputRef.current?.focus();
            }}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {term.length >= 2 && idx ? (
        <div className={cn("mt-3", groot && "rounded-xl border bg-card p-2 shadow-sm")}>
          {resultaten.length ? (
            <>
              <ul className="divide-y">
                {resultaten.map((r) => {
                  const geblokkeerdSop = r.type === "sop" && blok.has(r.doelId);
                  const andereRol = !r.rollen.includes(rol);
                  return (
                    <li key={`${r.type}:${r.doelId}`}>
                      <Link
                        href={hrefVoor(basePath, r, rolParam)}
                        onClick={onKies}
                        className={cn("block rounded-lg px-3 py-2.5 transition hover:bg-muted", geblokkeerdSop && "opacity-70")}
                      >
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{TYPE_LABEL[r.type]}</span>
                          {andereRol ? (
                            <span className="rounded bg-muted px-1.5 text-[11px] text-muted-foreground">
                              voor {r.rollen.map((x) => ROL_LABEL[x]).join(", ")}
                            </span>
                          ) : null}
                          {geblokkeerdSop ? <span className="text-[11px] text-amber-700">Vraag dit aan je bedrijfsbeheerder</span> : null}
                        </span>
                        <span className="block font-medium">
                          <Markeer tekst={r.titel} termen={r.termen} />
                        </span>
                        {r.stap ? (
                          <span className="mt-0.5 block text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">Open bij stap {r.stap.nummer}:</span>{" "}
                            <Markeer tekst={r.stap.tekst.replace(/\*\*/g, "").slice(0, 140)} termen={r.termen} />
                          </span>
                        ) : r.fragment ? (
                          <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">
                            <Markeer tekst={r.fragment.replace(/\*\*/g, "")} termen={r.termen} />
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <label className="mt-1 flex cursor-pointer items-center gap-2 px-3 py-2 text-xs text-muted-foreground">
                <input type="checkbox" checked={alleRollen} onChange={(e) => setAlleRollen(e.target.checked)} className="h-3.5 w-3.5" />
                Ook tonen voor andere rollen
              </label>
            </>
          ) : (
            <div className="px-3 py-4 text-sm">
              <p className="font-medium">Niets gevonden voor &ldquo;{term}&rdquo;.</p>
              {suggesties.length ? (
                <p className="mt-2 text-muted-foreground">
                  Bedoelde je{" "}
                  {suggesties.map((s, i) => (
                    <span key={s}>
                      {i > 0 ? (i === suggesties.length - 1 ? " of " : ", ") : ""}
                      <button type="button" onClick={() => setQ(s)} className="font-medium text-[var(--brand)] underline-offset-2 hover:underline">
                        {s}
                      </button>
                    </span>
                  ))}
                  ?
                </p>
              ) : null}
              <ul className="mt-2 list-disc space-y-0.5 pl-5 text-muted-foreground">
                <li>Probeer één of twee woorden, bijvoorbeeld &ldquo;maat&rdquo; of &ldquo;bestelling annuleren&rdquo;.</li>
                <li>Zoek op wat je wilt bereiken, niet op de naam van een knop.</li>
                {!alleRollen ? (
                  <li>
                    <button type="button" onClick={() => setAlleRollen(true)} className="text-[var(--brand)] underline-offset-2 hover:underline">
                      Zoek ook in de uitleg voor andere rollen
                    </button>
                    .
                  </li>
                ) : null}
              </ul>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
