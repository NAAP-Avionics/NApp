# Backend API Routes

## Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`

## Tickets
- `POST /api/tickets`
- `GET /api/tickets/me`
- `GET /api/tickets`
- `PATCH /api/tickets/:id/status`

## Announcements
- `GET /api/announcements`
- `POST /api/announcements`

## Users (Admin)
- `GET /api/users`
- `PATCH /api/users/:id/department`

## Dashboard (Admin)
- `GET /api/dashboard/metrics`

## Notifications
- `GET /api/notifications`
- `POST /api/notifications/emergency-broadcast`

## Campus Map
- `GET /api/map/pins`
