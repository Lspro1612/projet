# Backend – Trouve ton artisan

API REST Express qui alimente l&apos;application React du projet. Les données sont servies depuis des fichiers JSON pour faciliter le prototypage, mais la structure suit le modèle de la base MySQL fournie dans `/database`.

## Installation

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Le serveur écoute par défaut sur [http://localhost:4000](http://localhost:4000).

## Endpoints

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Vérifie l&apos;état de l&apos;API |
| GET | `/api/categories` | Liste les catégories d&apos;artisans |
| GET | `/api/artisans` | Liste des artisans (filtres `search`, `category`, `limit`) |
| GET | `/api/artisans/:id` | Détail d&apos;un artisan |

## Sécurité

- **Helmet** protège contre les en-têtes vulnérables courants.
- **CORS** restreint l&apos;origine aux clients autorisés via la variable d&apos;environnement `CORS_ORIGIN`.
- **Validation basique** des paramètres (`id`, `search`, `category`).
- **Logs contrôlés** : les erreurs serveur sont envoyées dans la console, la réponse reste générique pour ne pas exposer d&apos;informations sensibles.

## Aller plus loin

Le contrôleur `artisanController` illustre comment brancher un vrai accès MySQL : il suffirait de remplacer la lecture des fichiers JSON par des appels via `mysql2` en s&apos;appuyant sur les scripts SQL du dossier `database`.
