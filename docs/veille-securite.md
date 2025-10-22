# Veille sécurité

## Sources consultées
- [CERT-FR](https://www.cert.ssi.gouv.fr/)
- [OWASP Top 10 (2021)](https://owasp.org/Top10/)
- Bulletins npm audit (via `npm audit` lors de l&apos;installation des dépendances)

## Vulnérabilités surveillées
- **Injection SQL** : prévention par l&apos;utilisation de requêtes préparées (prévu avec `mysql2`).
- **Cross-Site Scripting (XSS)** : composant React sécurisé par défaut, absence d&apos;injection HTML.
- **Sécurité des dépendances** : vérification via `npm audit` et mise à jour régulière des packages.
- **Sécurité des formulaires** : validation côté client + prévoir une validation côté serveur.

## Actions réalisées
- Audit des dépendances au moment de la création du projet (versions à jour au 1er semestre 2024).
- Application des bonnes pratiques OWASP (CORS restreint, entêtes sécurisés, erreurs génériques).
- Préparation de scripts SQL avec contraintes d&apos;intégrité afin de limiter les incohérences et attaques par duplication.
