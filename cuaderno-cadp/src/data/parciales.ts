import type { Ejercicio } from "./types";
import { simulacros1 } from "./guia/simulacros1";
import { simulacros2 } from "./guia/simulacros2";
import { parciales2026 } from "./guia/parciales2026";
import { parciales1 } from "./guia/parciales1";
import { parciales2 } from "./guia/parciales2";

/** Primero los 10 parciales de práctica (inventados); después los reales, del más nuevo al más viejo. */
export const PARCIALES: Ejercicio[] = [...simulacros1, ...simulacros2, ...parciales2026, ...parciales1, ...parciales2];
