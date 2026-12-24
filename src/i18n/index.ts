import fr from "@/content/fr.json";
import en from "@/content/en.json";
import es from "@/content/es.json";
import type { Locale } from "./config";

/** Le français fait référence : une clé absente ailleurs fait échouer le build. */
export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, en, es };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
