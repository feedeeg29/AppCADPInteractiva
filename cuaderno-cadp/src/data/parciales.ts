import type { Ejercicio } from "./types";
import { parciales2026 } from "./guia/parciales2026";
import { parciales1 } from "./guia/parciales1";
import { parciales2 } from "./guia/parciales2";

/** Parciales de fechas anteriores, resueltos. Del más nuevo al más viejo. */
export const PARCIALES: Ejercicio[] = [...parciales2026, ...parciales1, ...parciales2];
