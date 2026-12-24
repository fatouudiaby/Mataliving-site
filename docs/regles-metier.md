# Règles métier à conserver

Règles de l'ancienne application, à reprendre dans la nouvelle version. Les chemins de
menus et `js/app.js` désignent l'ancienne application : son code complet reste dans
l'historique git (`git show 3886d75:js/app.js`).

## TVA (décembre 2026)

Espace administrateur → **Paiements & intégrations** → bloc **TVA**.

- **Non assujettie (franchise en base)** : réglage par défaut. Les devis et factures
  sortent sans TVA et portent la mention « TVA non applicable, art. 293 B du CGI ».
- **Assujettie** : vous choisissez le taux (20 % par défaut) et vous précisez si les
  prix que vous saisissez sont HT ou TTC. L'application calcule l'autre.

Le taux est **figé sur chaque document au moment de son émission**. Si vous passez à la
TVA l'an prochain, vos anciens devis et factures restent exactement comme ils ont été
envoyés. Les acomptes de 30 % et les relances d'encaissement sont calculés sur le TTC.

## Avoirs

Une facture émise ne se supprime pas et ne se modifie pas : on émet un avoir.

Espace administrateur → **Devis & factures** → bouton **Avoir** sur la ligne de la facture.
Vous indiquez le montant TTC à créditer (total ou partiel) et le motif, obligatoire.

- L'avoir porte son propre numéro (AVO-…) et référence la facture d'origine.
- Si l'avoir couvre la totalité, la facture passe en « Annulée ».
- La facture d'origine ne peut plus être supprimée tant qu'un avoir la référence.
- Les avoirs apparaissent dans leur propre tableau, chez vous et chez le client, avec
  leur PDF.

## Avant votre première vraie facture

Les devis et factures actuellement en base sont ceux de nos essais, et leur numérotation
porte des trous. Supprimez-les quand vous aurez votre SIRET : votre série repartira
proprement à 1. Lancez aussi `../supabase/etape15-numerotation.sql`, qui empêche
définitivement les trous de numérotation.

## Offre : résidences secondaires non louées (décembre 2026)

Le site est réservé aux propriétaires d'une résidence secondaire **non louée**, avec un
abonnement mensuel fixe. En haut de `js/app.js`, le réglage `LOCATION = false` masque la
commission sur loyers et les prestations liées à la location (annonces, conseils
tarifaires, shooting photo), sur le site public et dans l'espace client. Rien n'est
supprimé en base : ces prestations restent visibles dans l'espace administrateur.

## Commission sur les loyers

> **Fonction masquée** depuis décembre 2026 (voir ci-dessus). La suite ne s'applique que
> si `LOCATION` repasse à `true`.

La commission **s'ajoute** à l'abonnement. Elle se règle par formule, dans
l'espace administrateur → **Abonnements** → colonne « Commission sur loyers (%) ».
Un taux à 0 n'affiche rien sur le site.

Sur la page publique, la formule concernée indique alors, sous le prix mensuel :
« + 12,5 % des loyers perçus — commission sur nos prestations de présence et de
coordination ». Cette formulation n'est pas un détail (voir l'avertissement plus bas).

### Facturer une commission

Espace administrateur → **Devis & factures** → bouton **Facturer une commission**.
Vous choisissez le client, le mois (le mois précédent est proposé), le montant des
loyers qu'il vous a déclaré, et le taux (pré-rempli depuis sa formule, modifiable).
Le montant se calcule devant vous, TVA comprise si vous y êtes assujettie.

La facture conserve la période et le loyer déclaré, pour qu'on puisse toujours
refaire le calcul plus tard. **Une même période ne peut pas être facturée deux fois
au même client** : la base le refuse, même en cas de double clic.

Mata Living n'encaisse pas les loyers : le montant est celui que le client déclare.
La commission est donc facturée à partir de sa déclaration, comme un honoraire.

### Avertissement — à faire valider

Prélever un pourcentage sur les loyers d'autrui est la signature de la **gestion
locative**, activité réglementée par la **loi Hoguet** (loi n° 70-9 du 2 janvier 1970),
qui exige une carte professionnelle G, une garantie financière et une assurance
responsabilité civile professionnelle.

Ce qui place Mata Living en dehors de ce cadre, c'est que l'entreprise ne s'occupe
ni des annonces, ni des réservations, ni des encaissements : elle facture des
prestations de conciergerie, et le loyer ne sert que de base de calcul convenue.
La distinction est réelle, mais elle est fine, et les prestations « Proposition
d'annonce locative » et « Conseils tarifaires » tirent dans l'autre sens.

Deux précautions :

1. Faire valider le montage par un avocat ou par la CCI avant de le publier.
2. Écrire dans les CGV, noir sur blanc, que la commission rémunère les prestations
   de présence et de coordination, le loyer n'étant qu'une base de calcul.

## Coordination de travaux

Quand vous faites intervenir un prestataire extérieur (artisan, entreprise de
ménage, dépanneur), vous facturez vos honoraires de coordination.

**Règle de principe : l'artisan facture directement votre client.** Vous n'avancez
rien et vous ne refacturez rien. Si vous payiez l'artisan 800 € pour refacturer
900 €, ce seraient 900 € qui entreraient dans votre chiffre d'affaires, pas 100 € :
votre plafond de micro-entreprise se remplirait avec l'argent de l'artisan.

### Réglage

Espace administrateur → **Paiements & intégrations** → bloc **Coordination de travaux**.
Trois valeurs, réglées sur **15 %, minimum 25 €, plafond 400 €**.

Le **minimum** sert à ce qu'une petite intervention paie quand même votre déplacement :
15 % d'une serrurerie à 90 €, cela ferait 13,50 €.

Le **plafond** sert à l'inverse. Un pourcentage fixe devient indéfendable sur un gros
chantier : 15 % d'une salle de bain à 8 000 €, cela ferait 1 200 € pour quelques
passages, et c'est le genre de facture qui fait partir un client. Avec le plafond,
vous facturez 400 €, ce qui reste très correct et ne se discute pas. Mettez 0 pour
n'avoir aucun plafond.

Repères du marché, si vous voulez vous situer : un gestionnaire locatif facture 5 à
10 % de suivi de travaux, un syndic 2 à 5 % sur les gros chantiers, un maître d'œuvre
8 à 15 % — mais lui conçoit le projet, met en concurrence et dirige le chantier.

### Facturer

Espace administrateur → **Devis & factures** → **Facturer une coordination**.
Vous saisissez le client, le prestataire, la nature des travaux et le montant que
l'artisan facture. Le taux, le minimum et le plafond sont pré-remplis mais modifiables
au cas par cas. Le calcul s'affiche en direct, et il vous dit toujours quelle règle
a joué : « 400,00 € — plafond appliqué, le taux donnait 1 200,00 € ». La mention
apparaît aussi sur la facture, pour que le client voie le même raisonnement.

La facture ne porte **que vos honoraires**. Le montant des travaux reste écrit
dessus, comme base de calcul et comme justificatif, avec cette mention automatique :

> Les travaux, d'un montant de 800,00 €, sont facturés directement au client par
> Chauffage Loiret. Mata Living ne facture que sa prestation de coordination.

Cette phrase protège autant votre client que vous : elle dit noir sur blanc qui
facture quoi. Elle est traduite en anglais et en espagnol.

Dernier conseil : annoncez votre taux de coordination **à l'avance**, dans le devis.
Une commission découverte après coup sur la facture d'un artisan fâche durablement.
