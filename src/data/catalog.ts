import type { Dictionary } from "@/i18n";

export type Plan = {
  id: string;
  name: string;
  maxHomes: number;
  pricePerMonth: number;
  /** Visites régulières incluses, par mois et par logement. */
  visitsIncluded: number;
};

export type ServiceId = keyof Dictionary["services"]["names"];
export type FamilyId = keyof Dictionary["services"]["families"];

/**
 * Formules relevées sur le site public en décembre 2026.
 * À remplacer par la lecture de la table « plans » de Supabase.
 */
const plans: Plan[] = [
  { id: "ponctuelle", name: "Ponctuelle", maxHomes: 1, pricePerMonth: 0, visitsIncluded: 0 },
  { id: "essentiel", name: "Essentiel", maxHomes: 1, pricePerMonth: 49, visitsIncluded: 4 },
  { id: "confort", name: "Confort", maxHomes: 3, pricePerMonth: 99, visitsIncluded: 4 },
  { id: "prestige", name: "Prestige", maxHomes: 10, pricePerMonth: 199, visitsIncluded: 4 },
];

export const getPlans = async (): Promise<Plan[]> => plans;

/** Prestations regroupées par famille ; la photo est /images/photo-<id>.jpg. */
export const serviceFamilies: { id: FamilyId; services: ServiceId[] }[] = [
  {
    id: "veiller",
    services: [
      "visite-reguliere",
      "visite-spontanee",
      "etat-general",
      "equipements",
      "aeration",
      "rapport",
    ],
  },
  { id: "entretenir", services: ["menage", "preparation", "linge", "maintenance"] },
  {
    id: "recevoir",
    services: ["cles", "livraisons", "presence", "coordination", "travaux"],
  },
];

/** Plus petite limite qui suffit ; à défaut, la plus grande proposée. */
export function recommendedMax(plans: Pick<Plan, "maxHomes">[], homes: number): number {
  const limits = plans.map((p) => p.maxHomes);
  const enough = limits.filter((max) => max >= homes);
  return enough.length ? Math.min(...enough) : Math.max(...limits);
}
