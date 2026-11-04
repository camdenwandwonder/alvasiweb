import type { Rol } from "@/handleiding/schema";

/** Where the manual lives and who reads it; shared by every manual page. */
export type HandleidingCtx = {
  rol: Rol;
  /** "/handleiding" or "/admin/handleiding". */
  basePath: string;
  /** Alvasi reads another role: kept as ?rol= on every link. */
  rolParam?: string;
  /** SOP ids the reader lacks the right for. */
  geblokkeerd: string[];
};

export function link(ctx: Pick<HandleidingCtx, "basePath" | "rolParam">, pad: string, hash?: string): string {
  const q = ctx.rolParam ? `?rol=${ctx.rolParam}` : "";
  return `${ctx.basePath}${pad}${q}${hash ? `#${hash}` : ""}`;
}

export function datum(iso: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}
