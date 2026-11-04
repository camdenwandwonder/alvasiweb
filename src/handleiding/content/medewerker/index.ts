import type { RolInhoud } from "@/handleiding/schema";
import { beginnen } from "./beginnen";
import { winkel } from "./winkel";
import { winkelwagen } from "./winkelwagen";
import { bestellingen } from "./bestellingen";
import { profiel } from "./profiel";
import { paginas } from "./paginas";
import { begrippen } from "./begrippen";
import { problemen } from "./problemen";

/** Everything an employee (and a manager who shops) needs. */
export const inhoud: RolInhoud = {
  sops: [...beginnen, ...winkel, ...winkelwagen, ...bestellingen, ...profiel],
  paginas,
  begrippen,
  problemen,
};
