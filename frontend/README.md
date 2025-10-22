# Frontend – Trouve ton artisan

Application React construite avec Vite. Elle consomme l&apos;API REST exposée par le dossier `../backend` pour afficher l&apos;annuaire des artisans de la région Auvergne-Rhône-Alpes.

## Démarrage

```bash
cd frontend
cp .env.example .env
# Ajuster l'URL de l'API si nécessaire
npm install
npm run dev
```

L&apos;application sera disponible sur [http://localhost:5173](http://localhost:5173).

## Scripts disponibles

- `npm run dev` : lance le serveur de développement Vite.
- `npm run build` : génère la version de production.
- `npm run preview` : lance un serveur local de prévisualisation après build.
- `npm run lint` : vérifie la qualité du code avec ESLint.

## Structure

- `src/components` : composants réutilisables (cartes, navigation, SEO...).
- `src/pages` : pages principales de l&apos;application (accueil, catégorie, fiche artisan, accessibilité).
- `src/layouts` : gabarits d&apos;interface.
- `src/services` : accès aux données via Axios.
- `src/styles` : styles Sass organisés par blocs.

## Accessibilité & SEO

- Navigation clavier complète et focus visibles.
- Fil d&apos;Ariane pour se repérer.
- Pages enrichies avec des balises Open Graph et meta description.
- Gestion des annonces ARIA lors du chargement des listes d&apos;artisans.
