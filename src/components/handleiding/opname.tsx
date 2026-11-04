import { leesManifest } from "@/handleiding/documenten";
import type { Opname as OpnameRef } from "@/handleiding/schema";
import { cn } from "@/lib/utils";

/**
 * A screenshot from the manifest with a numbered marker drawn over the
 * element it is about. Renders nothing when the screenshot does not exist
 * yet, so the manual never shows a broken image.
 */
export function Opname({
  opname,
  nummer,
  className,
  prioriteit,
}: {
  opname: OpnameRef;
  nummer?: number;
  className?: string;
  prioriteit?: boolean;
}) {
  const entry = leesManifest().opnames[`${opname.view}#${opname.helpId ?? ""}`];
  if (!entry) return null;
  const m = entry.markering;
  return (
    <figure className={cn("relative overflow-hidden rounded-xl border bg-[#f4f4f2]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={entry.bestand}
        alt={opname.alt}
        width={entry.breedte}
        height={entry.hoogte}
        loading={prioriteit ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
      {m ? (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute rounded-md ring-2 ring-[var(--brand)] ring-offset-2 ring-offset-white/60"
            style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%`, width: `${m.w * 100}%`, height: `${m.h * 100}%` }}
          />
          {nummer != null ? (
            <span
              aria-hidden
              className="pointer-events-none absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-semibold text-[var(--brand-foreground)] shadow-md ring-2 ring-white"
              style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%` }}
            >
              {nummer}
            </span>
          ) : null}
        </>
      ) : null}
    </figure>
  );
}

/** True when a screenshot exists, so layouts can reserve the column. */
export function heeftOpname(opname?: OpnameRef): boolean {
  if (!opname) return false;
  return !!leesManifest().opnames[`${opname.view}#${opname.helpId ?? ""}`];
}
