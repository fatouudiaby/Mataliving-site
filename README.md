# Mata Living — le site

Ce dépôt contient le site Mata Living. Il est relié à Netlify : **chaque modification
enregistrée ici est mise en ligne toute seule, en une à deux minutes.**

Ce guide explique comment faire de petites modifications directement depuis GitHub,
sans rien installer. Les notes techniques complètes sont dans [LISEZMOI.md](LISEZMOI.md),
et le guide des photos dans [PHOTOS.md](PHOTOS.md).

---

## Ce que contient le dépôt

| Fichier ou dossier | Ce qu'il contient |
|---|---|
| `index.html` | La page d'entrée. Elle est presque vide : vous n'aurez en général pas besoin d'y toucher. |
| `js/app.js` | **Tous les textes du site** et son fonctionnement (page d'accueil, espaces client et administrateur, traductions). |
| `css/style.css` | L'apparence : couleurs, polices, tailles, mise en page. |
| `assets/` | Les logos et les photos. |
| `supabase/` | Les scripts de la base de données (à ne pas modifier sans aide). |

Dans `js/app.js`, de grands titres en commentaire, comme celui-ci, découpent le fichier
en parties :

```
// =============================================================================
// PAGE PUBLIQUE (vitrine du site)
// =============================================================================
```

---

## Modifier un texte, pas à pas

1. Sur la page du dépôt, cliquez sur le dossier **js**, puis sur **app.js**.
2. Cliquez sur l'icône **crayon** ✏️ en haut à droite du fichier (« Edit this file »).
3. Pour trouver le texte, cliquez dans le fichier puis faites **Ctrl + F** (ou **Cmd + F**
   sur Mac) et tapez quelques mots de la phrase à changer.
4. Modifiez la phrase.
5. Cliquez sur le bouton vert **Commit changes…** en haut à droite, écrivez en une ligne
   ce que vous avez changé (par exemple « Nouveau titre d'accueil »), puis confirmez
   avec **Commit changes**.
6. Attendez une à deux minutes et rechargez votre site : la modification est en ligne.

### Les trois règles pour ne rien casser

- **Ne changez que le texte lui-même.** Ne supprimez pas les signes qui l'entourent :
  les guillemets `"` ou `` ` ``, les chevrons `<` `>`, les virgules en fin de ligne,
  ni ce qui est entre `${` et `}`.
- Dans une phrase écrite entre guillemets droits `"…"`, n'ajoutez pas vous-même de
  guillemet droit `"`. Utilisez plutôt les guillemets français « … » ou l'apostrophe
  typographique ’.
- **Pensez aux traductions.** Le site existe en anglais et en espagnol. Quand vous changez
  une phrase française, cherchez-la aussi dans la partie **TRADUCTIONS** (avec Ctrl + F) :
  elle y apparaît sous la forme `"phrase française": "traduction",`. Remplacez la phrase
  française par la nouvelle, à l'identique, et mettez à jour la traduction. Sinon, les
  visiteurs anglais ou espagnols verront cette phrase en français.

### Où trouver quoi dans `js/app.js`

| Je veux changer… | Cherchez la partie… | Exemple de mots à chercher |
|---|---|---|
| Le titre et les textes de la page d'accueil | **PAGE PUBLIQUE** | `Votre patrimoine` |
| Les garanties (« Confier ses clés, sans y penser ») | **PAGE PUBLIQUE** | `Une présence tracée` |
| Les cartes « Nos prestations » | **FAMILLES DE PRESTATIONS** | `Veiller sur le logement` |
| Le formulaire de contact | **PAGE PUBLIQUE** | `Parlons de votre logement` |
| Les traductions anglaises et espagnoles | **TRADUCTIONS** | la phrase française |
| Les mentions légales, CGV, confidentialité | **TEXTES LÉGAUX PAR DÉFAUT** | `contact@mataliving.fr` |
| Les noms des menus des espaces connectés | **MENUS DES ESPACES** | `Tableau de bord` |

---

## Ce qui ne se modifie pas ici

Les **prix, prestations, zones de déplacement, formules d'abonnement et textes légaux**
affichés sur le site en ligne viennent de votre base de données. Ils se changent depuis
**votre espace administrateur** sur le site (menus « Prestations & tarifs », « Zones & frais »,
« Abonnements », « Textes légaux »), pas dans le code. Les chiffres que vous verrez dans la
partie « DONNÉES DE DÉMONSTRATION » ne servent qu'au mode démonstration.

---

## Changer une photo

1. Préparez votre photo et donnez-lui **exactement** le nom de celle à remplacer
   (par exemple `photo-accueil.jpg`). La liste est dans [PHOTOS.md](PHOTOS.md).
2. Sur la page du dépôt, ouvrez le dossier **assets**.
3. Cliquez sur **Add file** → **Upload files**, déposez votre photo, puis **Commit changes**.

## Changer une couleur

Ouvrez `css/style.css` : les couleurs de la marque sont tout en haut, chacune avec une
note qui dit à quoi elle sert (par exemple `--ol: #46503f; /* vert olive */`). Changez
seulement le code couleur après les deux-points.

---

## En cas d'erreur

Pas de panique : rien n'est perdu.

- **Revenir à la version d'avant sur le site :** dans Netlify, ouvrez votre site →
  **Deploys** → cliquez sur une mise en ligne précédente → **Publish deploy**.
  Le site revient immédiatement à cette version.
- **Voir ce qui a changé :** sur GitHub, cliquez sur **Commits** (l'horloge au-dessus de la
  liste des fichiers). Chaque modification y est listée, avec ce qui a été ajouté (en vert)
  et retiré (en rouge).
