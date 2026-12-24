# Mata Living

Site de Mata Living, en Next.js. **Refonte en cours :** le site en ligne est encore
l'ancienne version, sur la branche `main`. Ne pas fusionner cette branche dans `main`
avant d'avoir basculé l'hébergement (voir plus bas).

## Lancer en local

```bash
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
| Une photo | `public/images/` (garder le même nom, voir [docs/photos.md](docs/photos.md)) |
| Les couleurs | le début de `src/styles/globals.css` (jetons Tailwind) |

Une clé oubliée dans une langue fait échouer le build : le site en ligne n'est pas touché.

## État actuel

- **Fait :** vitrine en trois langues, pages légales, formulaires avec validation côté serveur.
- **Mode démonstration :** les formulaires n'envoient et n'enregistrent rien. Le branchement de
  Supabase se fera dans `src/data/requests.ts` et `src/data/catalog.ts`.
- **À faire :** facturation, espace client, espace administrateur, connexion.

## Avant la mise en ligne

- Compléter les mentions entre crochets dans `src/content/legal/`.
- Mettre à jour l'hébergeur dans `mentions.txt` et `confidentialite.txt` : ils citent GitHub Pages.
- Déployer sur Netlify et tester, **puis** faire pointer le domaine vers Netlify, **puis**
  fusionner dans `main`. GitHub Pages ne sait pas faire tourner cette version : fusionner
  avant couperait mataliving.fr. Le fichier `CNAME` ne sert qu'à GitHub Pages et pourra
  alors être supprimé.

Les règles de facturation à reprendre sont dans [docs/regles-metier.md](docs/regles-metier.md).

## Vérifier avant de publier

`npm run lint`, `npm test` (règles de facturation, dans `src/billing/`) et `npm run build`.
