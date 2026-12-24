# Mata Living — nouvelle version (Next.js)

Refonte en cours. Le site en ligne reste celui de la racine du dépôt (`index.html`, `js/`, `css/`).

## Lancer en local

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

Avant de proposer une modification : `npm run lint` et `npm run build`.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Un texte du site | `src/content/fr.json`, `en.json` et `es.json` (mêmes clés dans les trois) |
| Un texte légal | `src/content/legal/*.txt` |
| Les formules et prestations affichées | `src/data/catalog.ts` |
| Une photo | `public/images/` (garder le même nom) |
| Les couleurs | le début de `src/styles/site.css` |

Une clé oubliée dans une langue fait échouer le build : le site en ligne n'est pas touché.

## État actuel

- **Fait :** vitrine en trois langues, pages légales, formulaires avec validation côté serveur.
- **Mode démonstration :** les formulaires n'envoient et n'enregistrent rien. Le branchement de
  Supabase se fera dans `src/data/requests.ts` et `src/data/catalog.ts`.
- **À faire :** facturation, espace client, espace administrateur, connexion.

## Avant la mise en ligne

- Compléter les mentions entre crochets dans `src/content/legal/`.
- Mettre à jour l'hébergeur dans `mentions.txt` et `confidentialite.txt` : ils citent GitHub Pages.
- Sur Netlify, choisir `web` comme dossier de base.
