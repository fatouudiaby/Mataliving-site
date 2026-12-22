# Mata Living — prototype fonctionnel

## Lancer
Ouvrez `index.html` dans un navigateur (ou déposez le dossier sur Netlify / Vercel / OVH). Aucune installation.

## Se connecter

**Sur le site en ligne (mataliving.fr)** — il n'y a pas de compte de démonstration,
et c'est voulu : les comptes sont réels, dans votre base Supabase.

| Espace | Identifiant |
|---|---|
| Administrateur | votre email d'administratrice |
| Client | son identifiant `ML-xxxx` (ou son email) + son mot de passe ou son code provisoire |

Un client oublie son mot de passe : « Mot de passe oublié ? » sur l'écran de connexion.
Vous voulez lui redonner la main : espace administrateur → le client → « Nouveau code ».

**En local, fichier ouvert sans base** — si vous ouvrez `index.html` après avoir mis
`url: ""` dans `SB` (en haut de `js/app.js`), l'application bascule en mode démonstration, avec des données
fictives et deux comptes de test :

| Espace | Email | Mot de passe |
|---|---|---|
| Propriétaire | marie@demo.fr | owner123 |
| Administrateur | admin@mata.fr | admin123 |

Ces deux comptes **n'existent que dans ce mode**. Ils ne fonctionnent pas sur
mataliving.fr, et c'est normal.

## Parcours de test
1. Propriétaire : « Demander une prestation » → statut Demande.
2. Admin : Réservations → Détail → Valider + attribuer à un collaborateur (simple annuaire).
3. Admin : sur la fiche d'intervention, changer le statut, rédiger le rapport, ajouter photos avant/après, signaler un problème.
4. Propriétaire : voir rapport/photos, notifications. Admin : créer un devis, le propriétaire l'accepte → facture + acompte.

## Limites à connaître (honnêtement)
- Les données sont stockées **dans le navigateur (localStorage)** : ce n'est pas une vraie base de données ni une authentification sécurisée. Pour la mise en ligne réelle, brancher **Supabase** (Postgres + Auth + Storage + règles RLS par rôle) ; les tables correspondent aux clés de l'objet `D`.
- Paiements : **Stripe**. Emails : **Resend/Brevo**. SMS : **Twilio**. Rappels 48 h / 24 h : tâche planifiée (Supabase cron / Edge Function). Rien n'est envoyé ni débité sans ces clés.


Admin → Propriétaires → « Nouveau code » : génère un nouveau code provisoire (l'ancien mot de passe est invalidé) et permet de le copier ou de l'envoyer par email.

## Envoi automatique des accès par email (EmailJS)
À la validation d'une demande (ou « Nouveau code »), le site rédige un email d'accueil (identifiant + code provisoire + lien de connexion) et l'envoie au client si EmailJS est configuré. Sinon, le texte reste affiché pour copie / messagerie.
1. Créez un compte sur emailjs.com, ajoutez un *Email Service* (Gmail, Outlook, SMTP…) → **Service ID**.
2. Créez un *Email Template* : destinataire `{{to_email}}`, objet `{{subject}}`, contenu `{{{message_html}}}` → **Template ID**.
3. Account → API keys → **Public Key**.
4. Admin → « Paiements & intégrations » : saisissez les 3 valeurs, enregistrez, puis « Envoyer un email de test ».
Pour la production, préférez un envoi côté serveur (Resend/Brevo) afin de ne pas exposer de clés dans la page.

## PDF des devis et factures
Bouton « PDF » sur chaque devis/facture (propriétaire et admin) : un document à l'en-tête Mata Living s'affiche ; « Enregistrer en PDF / Imprimer » ouvre la fenêtre d'impression du navigateur → destination « Enregistrer au format PDF ». Les mentions légales (SIRET, TVA, IBAN) se renseignent dans Admin → Paiements & intégrations. À vérifier avec votre comptable : numérotation, TVA et mentions obligatoires.

## Mode Supabase (étape 1 : comptes)
Le site est relié à votre projet Supabase (adresse et clé publique en tête de `js/app.js`, constante `SB`). Reliés à la vraie base : formules/prestations/zones sur le site public, demande de compte, connexion (email admin ou identifiant ML-xxxx client), validation par l'admin avec identifiant + code provisoire, changement de mot de passe à la 1re connexion, notifications, liste des propriétaires, profil.
Pas encore reliés (bandeau d'avertissement affiché, rien n'est conservé) : logements, interventions, devis, factures, clés, collaborateurs, tarifs/zones/formules éditables.
Pour revenir au mode démo local : mettre `url:''` dans `SB`.

---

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
proprement à 1. Lancez aussi `supabase/etape15-numerotation.sql`, qui empêche
définitivement les trous de numérotation.

## Langues : français, anglais, espagnol

Un sélecteur **FR / EN / ES** apparaît dans la barre du site public et dans la barre
latérale de l'espace client. Le choix est retenu dans le navigateur du visiteur : il le
retrouve à sa prochaine visite.

Ce qui est traduit : tout le site public et tout l'espace client, y compris les devis,
factures et avoirs en PDF que le client télécharge.

Ce qui reste en français, volontairement :

- **L'espace administrateur**, puisque vous êtes la seule à y entrer.
- **Les pages légales** (mentions, CGV, confidentialité). Ce sont des documents de droit
  français : une traduction devrait être relue par un juriste pour engager l'entreprise.
  En anglais et en espagnol, un encadré prévient le visiteur et l'invite à vous demander
  une traduction.
- **Les emails automatiques** (codes d'accès, rappels 48 h et 24 h). Dites-le moi si
  vous voulez les traduire aussi : ils sont dans les Edge Functions, c'est faisable.
- **Les données que vous saisissez** : noms de logements, consignes, motifs, messages.
  C'est normal, ce sont vos mots et ceux de vos clients.

### Ajouter ou corriger une traduction

Tout est dans deux tableaux dans `js/app.js` (partie TRADUCTIONS) :

- `TRX` : les textes traduits en entier. La clé est le texte français **exact**, accents
  et apostrophes typographiques compris.
- `TRP` : les morceaux remplacés à l'intérieur d'une phrase (noms de prestations, mois,
  « /mois »…). Ils sont essayés du plus long au plus court.

Un texte français absent des deux tableaux s'affiche simplement en français : rien ne
casse. Les montants et les dates suivent automatiquement la langue choisie.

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
