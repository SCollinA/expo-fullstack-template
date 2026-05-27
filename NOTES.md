# Sanitization Notes

This repository is a public template with a generic catalog/items example domain.

Removed or replaced:

- Product names, copy, private domains, bundle IDs, store metadata, and production deployment identifiers.
- Product-specific models, screens, data, ML tooling, import provider code, screenshots, and proprietary business logic.
- Real auth, subscription, app build, static hosting, and API identifiers.
- Private runbooks and ad-hoc operational scripts.

Preserved as template architecture:

- Monorepo workspace layout.
- Expo app setup and route organization.
- Shared packages for components, types, utilities, database, cache, and jobs.
- Express API structure with typed contracts and validation wrappers.
- Worker/import pipeline shape with placeholder provider behavior.
- Database migration/seed pattern.
- CI/release/deployment placeholders that require repository secrets and variables before deployment jobs run.
- Static marketing and legal pages.
