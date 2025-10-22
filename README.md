# Trouve ton artisan – Plateforme web

Projet pédagogique complet visant à concevoir et développer une plateforme de mise en relation entre les habitants de la région Auvergne-Rhône-Alpes et des artisans qualifiés.

## Contexte

- **Client** : Région Auvergne-Rhône-Alpes.
- **Objectif** : proposer un annuaire digital des artisans partenaires avec fiches détaillées, formulaire de contact et moteur de recherche.
- **Public cible** : particuliers et entreprises de la région souhaitant trouver un artisan local.

## Ce qui a été réalisé

L'itération livrée couvre l'ensemble du périmètre attendu pour un prototype fonctionnel :

- **Frontend React (Vite)** : pages d'accueil, catégories, fiche artisan, accessibilité ainsi que les composants UI partagés (recherche, navigation, cartes, statistiques...).
- **Backend Express** : API REST sécurisée exposant les catégories et artisans depuis des jeux de données représentatifs prêts à être remplacés par MySQL.
- **Base de données MySQL** : scripts SQL de création et d'alimentation alignés sur le modèle conceptuel fourni.
- **Documentation projet** : charte graphique, maquettes, stratégie sécurité et veille.

Chaque dossier du dépôt correspond à un livrable de ces lots et peut être exploité indépendamment.

## Architecture du dépôt

```text
projet/
├── backend/       # API REST Express (Node.js)
├── frontend/      # Interface utilisateur React (Vite)
├── database/      # Scripts SQL (schéma + données de démonstration)
├── docs/          # Documentation complémentaire (sécurité, veille, maquettes)
└── README.md      # Ce fichier
```

## Prérequis

- Node.js 18+
- npm 9+
- MySQL 8 (ou MariaDB compatible)

## Installation rapide

1. **Cloner le dépôt**
   ```bash
   git clone <url-du-repo>
   cd projet
   ```

2. **Installer et lancer l&apos;API**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```

3. **Installer et lancer le frontend**
   ```bash
   cd ../frontend
   cp .env.example .env
   npm install
   npm run dev
   ```

4. **Préparer la base de données (optionnel pour la démo)**
   ```bash
   mysql -u <utilisateur> -p < database/schema.sql
   mysql -u <utilisateur> -p < database/seed.sql
   ```

## Démarrage détaillé

### 1. Lancer l'API Express

1. Copier le fichier d'exemple d'environnement et adapter si besoin :
   ```bash
   cd backend
   cp .env.example .env
   ```
2. Vérifier/ajuster les variables dans `.env` :
   - `PORT` : port d'écoute (par défaut `4000`).
   - `CORS_ORIGIN` : URL du frontend autorisée (par défaut `http://localhost:5173`).
3. Installer les dépendances et démarrer le serveur :
   ```bash
   npm install
   npm run dev
   ```
4. Tester les endpoints depuis le navigateur ou un client HTTP :
   - `http://localhost:4000/api/health`
   - `http://localhost:4000/api/categories`
   - `http://localhost:4000/api/artisans?search=menuisier`

### 2. Lancer le frontend React

1. Copier le fichier d'exemple d'environnement :
   ```bash
   cd frontend
   cp .env.example .env
   ```
2. Mettre à jour `VITE_API_BASE_URL` si l'API tourne sur un port/adresse différente.
3. Installer les dépendances puis lancer Vite :
   ```bash
   npm install
   npm run dev
   ```
4. Ouvrir l'application sur [http://localhost:5173](http://localhost:5173) et naviguer dans les différentes pages.

### 3. Charger la base MySQL (optionnel)

Les fichiers du dossier `database/` permettent de mettre en place une instance MySQL contenant les mêmes données que l'API factice.

```bash
mysql -u <utilisateur> -p < database/schema.sql
mysql -u <utilisateur> -p < database/seed.sql
```

Une fois la base en place, vous pouvez brancher l'API Express sur MySQL en remplaçant la lecture des fichiers JSON par des requêtes SQL.

## Fonctionnalités clés

- Page d&apos;accueil immersive avec recherche instantanée.
- Navigation par univers (Bâtiment, Services, Fabrication, Alimentation).
- Fiches artisans complètes : description, engagements, galerie, formulaire de contact.
- Page accessibilité et mentions obligatoires.
- API sécurisée avec Helmet, CORS paramétrable et messages d&apos;erreur contrôlés.
- Scripts SQL prêts pour MySQL (schéma logique et jeu d&apos;essai cohérent).

## Documentation

- [`docs/identite-graphique.md`](docs/identite-graphique.md) : charte graphique et lignes directrices UI.
- [`docs/securite.md`](docs/securite.md) : mesures de sécurité mises en œuvre côté front/back et hébergement.
- [`docs/veille-securite.md`](docs/veille-securite.md) : synthèse de la veille sur les vulnérabilités.
- [`docs/maquettes.md`](docs/maquettes.md) : captures des maquettes Figma et enchaînement des écrans.

## Déploiement

Le projet est prêt pour un déploiement sur :

- **Frontend** : Netlify, Vercel ou Github Pages (build `npm run build`).
- **Backend** : Render, Railway, Clever Cloud ou serveur VPS (process manager type PM2).
- **Base de données** : service MySQL managé (PlanetScale, Clever Cloud, OVHcloud) ou serveur dédié.

## Tests & Qualité

- ESLint configuré pour le frontend et le backend.
- Architecture modulaire séparant contrôleurs, routes, utilitaires et données.
- Composants React testés manuellement (lancez `npm run dev` côté frontend).

## Licence

Projet réalisé dans un cadre pédagogique – droits réservés à la Région Auvergne-Rhône-Alpes / Centre Européen de Formation.
