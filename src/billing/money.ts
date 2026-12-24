/** Montant en centimes entiers : aucune erreur d'arrondi entre deux calculs. */
export type Cents = number;

export const toCents = (euros: number): Cents => Math.round((euros + Number.EPSILON) * 100);
export const toEuros = (cents: Cents): number => cents / 100;

/** Taux en pourcentage : percent(80000, 15) vaut 12000. */
export const percent = (amount: Cents, rate: number): Cents => Math.round((amount * rate) / 100);
