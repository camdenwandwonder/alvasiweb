import Link from "next/link";
import { ROL_LABEL, ROLLEN, type Rol } from "@/handleiding/schema";
import { cn } from "@/lib/utils";

/** Alvasi can read the manual as any role; the choice travels as ?rol=. */
export function Rolkiezer({ rol, pad }: { rol: Rol; pad: string }) {
  return (
    <div className="flex items-center gap-1 rounded-lg border bg-card p-0.5 text-sm" role="group" aria-label="Lees de handleiding als">
      {ROLLEN.map((r) => (
        <Link
          key={r}
          href={`${pad}?rol=${r}`}
          aria-current={r === rol ? "page" : undefined}
          className={cn(
            "rounded-md px-3 py-1.5 transition",
            r === rol ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {ROL_LABEL[r]}
        </Link>
      ))}
    </div>
  );
}

export function RolBadge({ rol }: { rol: Rol }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--brand)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--brand)]">
      Voor: {ROL_LABEL[rol]}
    </span>
  );
}
