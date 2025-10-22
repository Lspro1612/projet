# Mesures de sécurité

## Frontend
- Utilisation de React Router avec navigation contrôlée et messages d&apos;erreur génériques.
- Contenu statique auditable, aucune information sensible stockée côté client.
- Requêtes API via Axios avec gestion des erreurs et affichage clair pour l&apos;utilisateur.
- Respect des bonnes pratiques d&apos;accessibilité (ARIA, focus, responsivité) pour limiter les risques d&apos;usabilité.

## Backend
- `helmet` pour sécuriser les en-têtes HTTP.
- `cors` configuré par variable d&apos;environnement pour restreindre les origines autorisées.
- Parsing JSON natif d&apos;Express, limites de surface d&apos;attaque.
- Messages d&apos;erreur uniformes sans divulgation d&apos;informations sensibles.
- Structure prête pour intégrer une base MySQL avec comptes dédiés et mot de passe fort.

## Base de données
- Jeu d&apos;essai séparé (`schema.sql`, `seed.sql`).
- Contrainte d&apos;unicité sur les champs critiques (email, slug, service).
- Relations avec clés étrangères et suppression en cascade contrôlée.

## Hébergement (recommandations)
- Mise en place de HTTPS obligatoire via certificat TLS.
- Stockage des secrets dans des variables d&apos;environnement (pas dans le code).
- Sauvegardes automatiques de la base avec rotation hebdomadaire.
