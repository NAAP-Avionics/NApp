# How NApp Works and How to Test It

This guide explains runtime flow and gives a practical test checklist for backend, web admin, and mobile apps.

---

## 1) How the system works

### A. Overall architecture

- **Mobile app (`mobile-app`)**: Student/instructor client using Expo Router tabs (Home, Tickets, Map, Profile).
- **Web admin (`web-admin`)**: Admin/instructor dashboard for announcements, tickets, users, analytics.
- **Backend API (`backend`)**: Express service with JWT authentication, role-based access control, and modular domain routes.
- **Database (PostgreSQL)**: Relational schema for users, roles, departments, tickets, announcements, notifications, and activity logs.

### B. Auth and role routing

1. User logs in (`POST /api/auth/login`).
2. Backend validates credentials and signs a JWT containing user role.
3. Clients send `Authorization: Bearer <token>` on protected endpoints.
4. Middleware enforces role permissions (`student`, `instructor`, `admin`).

### C. Ticket workflow

1. Student submits concern ticket with category + description (+ optional photo URL).
2. Instructor/admin views ticket queue.
3. Ticket transitions through status:
   - `Submitted`
   - `In Review`
   - `Resolved`
4. Notifications module can store user notifications; emergency broadcast creates notifications for all users.

### D. Announcements workflow

- Admin/instructor creates categorized announcements.
- Students read announcements via protected endpoint.
- FCM hook point is in notifications flow (currently mocked in backend code).

---

## 2) Local setup

### Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 15+

### Backend setup

```bash
cd backend
cp .env.example .env
npm install
```

Create DB and import schema:

```bash
createdb napp
psql -d napp -f prisma/schema.sql
```

Seed sample data:

```bash
npm run db:seed
```

Run backend:

```bash
npm run dev
```

Health check:

```bash
curl http://localhost:4000/health
```

Expected JSON:

```json
{"status":"ok","service":"napp-api"}
```

---

## 3) API testing (manual)

### A. Login as seeded users

#### Student

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"student@napp.edu.ph","password":"Password123!"}'
```

#### Instructor

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"instructor@napp.edu.ph","password":"Password123!"}'
```

#### Admin

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@napp.edu.ph","password":"Password123!"}'
```

> Save each JWT token and use it as `Bearer` token.

### B. Student flow

- Create ticket: `POST /api/tickets`
- View own tickets: `GET /api/tickets/me`
- View announcements: `GET /api/announcements`
- View map pins: `GET /api/map/pins`

### C. Instructor/Admin flow

- List all tickets: `GET /api/tickets`
- Update status: `PATCH /api/tickets/:id/status`
- Post announcement: `POST /api/announcements`

### D. Admin-only flow

- List users: `GET /api/users`
- Assign user department: `PATCH /api/users/:id/department`
- Read dashboard metrics: `GET /api/dashboard/metrics`

---

## 4) One-command backend smoke test

After backend is running and seeded:

```bash
bash backend/scripts/smoke-test.sh
```

It verifies:

1. health endpoint
2. student login
3. announcements read
4. own tickets read
5. ticket creation
6. map pins read

---

## 5) Web admin testing

```bash
cd web-admin
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`:

- `/` redirects to login route
- `/admin/analytics`
- `/admin/tickets`
- `/admin/announcements`
- `/admin/users`

> Current pages are scaffold UI pages. Next step is wiring data fetches to backend APIs.

---

## 6) Mobile app testing

```bash
cd mobile-app
cp .env.example .env
npm install
npm run start
```

Then:

- Press `a` for Android emulator OR
- Press `i` for iOS simulator OR
- Scan QR with Expo Go

Validate tabs/screens:

- Home
- Tickets
- Map
- Profile

> Current mobile screens are scaffold placeholders, ready for API integration.

---

## 7) Suggested QA checklist

- [ ] Invalid login returns `401`
- [ ] Student cannot call admin endpoints (returns `403`)
- [ ] Ticket status only allows valid values
- [ ] Announcement category validation rejects invalid values
- [ ] Dashboard endpoint requires admin JWT
- [ ] Map endpoint returns expected campus pins list

