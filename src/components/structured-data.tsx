import { contactEmail, siteUrl } from "@/app/site";
import type { Locale } from "@/i18n/config";

/**
 * Fiche de l'entreprise pour les moteurs de recherche. Ajouter l'adresse et le téléphone
 * quand les mentions légales seront complètes, et les prix une fois la grille validée.
 */
export function StructuredData({ locale, description }: { locale: Locale; description: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#entreprise`,
    name: "Mata Living",
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/photo-accueil.jpg`,
    email: contactEmail,
    description,
    areaServed: { "@type": "City", name: "Orléans" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
