import { percent, type Cents } from "./money";

/** Un plafond à 0 signifie « aucun plafond ». */
export type CoordinationSettings = { rate: number; min: Cents; cap: Cents };

export const defaultCoordination: CoordinationSettings = { rate: 15, min: 2500, cap: 40000 };

export type CoordinationFee = { fee: Cents; appliedRule: "rate" | "min" | "cap" };

/** Honoraires de coordination, et la règle qui a joué pour l'expliquer au client. */
export function coordinationFee(works: Cents, s: CoordinationSettings): CoordinationFee {
  const byRate = percent(works, s.rate);
  const floored = Math.max(byRate, s.min);
  if (s.cap > 0 && floored > s.cap) return { fee: s.cap, appliedRule: "cap" };
  return { fee: floored, appliedRule: floored > byRate ? "min" : "rate" };
}
