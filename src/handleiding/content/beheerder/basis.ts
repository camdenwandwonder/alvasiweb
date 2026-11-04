import type { Rol } from "@/handleiding/schema";

/** Shared constants for the manager content. */
export const DATUM = "2026-11-04";
export const BH: Rol[] = ["beheerder"];
/** Tasks Alvasi does the same way on the company page. */
export const BH_SA: Rol[] = ["beheerder", "superadmin"];

/** The step Alvasi takes instead of opening the menu item. */
export const ALVASI_PERSONEEL = {
  tekst: "Bij Alvasi: ga naar **Bedrijven**, open het bedrijf en kies het tabblad **Personeel**.",
  alleenVoor: ["superadmin"] as Rol[],
};
export const ALVASI_INSTELLINGEN = {
  tekst: "Bij Alvasi: ga naar **Bedrijven**, open het bedrijf en kies het tabblad **Instellingen en huisstijl**.",
  alleenVoor: ["superadmin"] as Rol[],
};
