# NApp Architecture

## Layers

- **Client apps**: Expo mobile app + Next.js web dashboard.
- **API layer**: Express modules by domain (auth, tickets, announcements, users, dashboard).
- **Data layer**: PostgreSQL with relational schema and FK constraints.
- **Notifications**: FCM integration point in notifications module (currently mocked).

## Security

- JWT auth with role claims.
- RBAC middleware for route protection.
- Input validation using `express-validator`.
- Helmet + CORS + centralized error handling.
