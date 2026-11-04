import type { RolInhoud } from "@/handleiding/schema";
import { sops as startGoedkeuringen } from "./start-goedkeuringen";
import { sops as bestellingen } from "./bestellingen";
import { sops as medewerkers } from "./medewerkers";
import { sops as functies } from "./functies";
import { sops as bestelregels } from "./bestelregels";
import { sops as namens } from "./namens";
import { sops as instellingen } from "./instellingen";
import { paginas } from "./paginas";
import { begrippen } from "./begrippen";
import { problemen } from "./problemen";

/** Content for the role "beheerder" (company manager and leidinggevende). */
export const inhoud: RolInhoud = {
  sops: [...startGoedkeuringen, ...bestellingen, ...medewerkers, ...functies, ...bestelregels, ...namens, ...instellingen],
  paginas,
  begrippen,
  problemen,
};
