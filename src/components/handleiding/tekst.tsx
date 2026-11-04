import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Inline **bold** only; everything else is plain text. */
export function Inline({ tekst, markeer }: { tekst: string; markeer?: string[] }) {
  const parts = tekst.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-foreground">
            <Markeer tekst={p.slice(2, -2)} termen={markeer} />
          </strong>
        ) : (
          <Markeer key={i} tekst={p} termen={markeer} />
        ),
      )}
    </>
  );
}

/** Highlights search terms (word starts) in plain text. */
export function Markeer({ tekst, termen }: { tekst: string; termen?: string[] }) {
  const t = (termen ?? []).filter((x) => x.length > 1);
  if (!t.length) return <>{tekst}</>;
  const re = new RegExp(`(\\b(?:${t.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})[\\p{L}]*)`, "giu");
  const parts = tekst.split(re);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-sm bg-[var(--brand)]/15 px-0.5 text-inherit">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Small markdown: paragraphs separated by blank lines, "- " lists, **bold**.
 * Enough for step texts and explanations; nothing more is allowed.
 */
export function Tekst({ tekst, className }: { tekst: string; className?: string }) {
  const blokken = tekst.trim().split(/\n\s*\n/);
  return (
    <div className={cn("space-y-2 text-sm leading-relaxed text-muted-foreground", className)}>
      {blokken.map((b, i) => {
        const regels = b.split("\n");
        if (regels.every((r) => r.trim().startsWith("- "))) {
          return (
            <ul key={i} className="list-disc space-y-1 pl-5">
              {regels.map((r, j) => (
                <li key={j}>
                  <Inline tekst={r.trim().slice(2)} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>
            {regels.map((r, j) => (
              <Fragment key={j}>
                {j > 0 ? <br /> : null}
                <Inline tekst={r} />
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
