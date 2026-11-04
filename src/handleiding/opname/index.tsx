import type { OpnameView } from "./types";
import { views as medewerker } from "./medewerker";
import { views as beheerder } from "./beheerder";
import { views as superadmin } from "./superadmin";

export type { OpnameView };

/** Every capture view by name. Names must be unique across roles. */
export const OPNAME_VIEWS: Record<string, OpnameView> = { ...medewerker, ...beheerder, ...superadmin };
