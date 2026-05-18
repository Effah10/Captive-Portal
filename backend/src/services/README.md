# Services

Shared business logic used across modules (e.g. email, encryption, external APIs).

Keep HTTP concerns in **controllers** and database access in **modules** or dedicated repositories. Place cross-cutting integrations here when multiple modules need them.
