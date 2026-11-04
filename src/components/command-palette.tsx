"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { SidebarNavItem } from "@/components/app-sidebar";
import type { Rol } from "@/handleiding/schema";
import { hrefVoor, zoek } from "@/handleiding/zoeken";
import { useZoekindex } from "@/components/handleiding/zoekvak";

export function CommandPalette({
  items,
  helpBasePath,
  helpRol,
  helpRolParam,
}: {
  items: SidebarNavItem[];
  /** With these the palette also answers "Hoe doe ik…" from the manual. */
  helpBasePath?: string;
  helpRol?: Rol;
  helpRolParam?: string;
}) {
  const [open, setOpen] = useState(false);
  const [tekst, setTekst] = useState("");
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  function ga(href: string) {
    setOpen(false);
    router.push(href);
  }

  const q = tekst.trim().toLowerCase();
  const navItems = q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title="Zoeken" description="Zoek een pagina of een taak uit de handleiding">
      <CommandInput placeholder={helpBasePath ? "Zoek een pagina of typ wat je wilt doen…" : "Zoek een pagina…"} value={tekst} onValueChange={setTekst} />
      <CommandList>
        <CommandEmpty>Niets gevonden.</CommandEmpty>
        {navItems.length ? (
          <CommandGroup heading="Navigatie">
            {navItems.map((i) => (
              <CommandItem key={i.href} value={`nav ${i.label}`} onSelect={() => ga(i.href)}>
                {i.label}
              </CommandItem>
            ))}
          </CommandGroup>
        ) : null}
        {helpBasePath && helpRol ? (
          <HulpGroep tekst={tekst} basePath={helpBasePath} rol={helpRol} rolParam={helpRolParam} open={open} onGa={ga} />
        ) : null}
      </CommandList>
    </CommandDialog>
  );
}

/** Top three SOPs for the typed text, plus a way into the manual. */
function HulpGroep({
  tekst,
  basePath,
  rol,
  rolParam,
  open,
  onGa,
}: {
  tekst: string;
  basePath: string;
  rol: Rol;
  rolParam?: string;
  open: boolean;
  onGa: (href: string) => void;
}) {
  const idx = useZoekindex(open ? basePath : "");
  const resultaten = useMemo(() => {
    if (!idx || tekst.trim().length < 2) return [];
    return zoek(idx.index, idx.docs, tekst, { rol, max: 3 }).filter((r) => r.type === "sop");
  }, [idx, tekst, rol]);
  const q = rolParam ? `?rol=${rolParam}` : "";
  return (
    <CommandGroup heading="Hoe doe ik…">
      {resultaten.map((r) => (
        <CommandItem key={r.doelId} value={`hulp ${tekst} ${r.titel}`} onSelect={() => onGa(hrefVoor(basePath, r, rolParam))}>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <span className="flex-1 truncate">{r.titel}</span>
          {r.stap ? <span className="text-xs text-muted-foreground">stap {r.stap.nummer}</span> : null}
        </CommandItem>
      ))}
      <CommandItem value={`hulp ${tekst} handleiding openen`} onSelect={() => onGa(`${basePath}${q}`)}>
        <BookOpen className="h-4 w-4 text-muted-foreground" /> Handleiding openen
      </CommandItem>
    </CommandGroup>
  );
}
