import type { RolInhoud } from "@/handleiding/schema";
import { sops as overzicht } from "./overzicht";
import { sops as productie } from "./productie";
import { sops as bedrijven } from "./bedrijven";
import { sops as catalogus } from "./catalogus";
import { sops as configuratie } from "./configuratie";
import { sops as systeem } from "./systeem";
import { paginas } from "./paginas";
import { begrippen, problemen } from "./begrippen";

/** Content for the role "superadmin" (Alvasi). */
export const inhoud: RolInhoud = {
  sops: [...overzicht, ...productie, ...bedrijven, ...catalogus, ...configuratie, ...systeem],
  paginas,
  begrippen,
  problemen,
};
