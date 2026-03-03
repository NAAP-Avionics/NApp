# NApp Monorepo

NApp (National Aviation Academy of the Philippines – Basa Palmayo Campus App) is a full-stack campus services platform for students, instructors, and administrators.

## Monorepo Structure

- `backend/` – Node.js + Express API with JWT auth, RBAC, ticketing, announcements, analytics, notifications, and campus map endpoints.
- `web-admin/` – Next.js admin/instructor dashboard with analytics and management pages.
- `mobile-app/` – Expo React Native app for students/instructors with bottom tabs and service screens.
- `docs/` – Architecture, schema, and API docs.

## Quick Start

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Web Admin

```bash
cd web-admin
cp .env.example .env.local
npm install
npm run dev
```

### 3) Mobile App

```bash
cd mobile-app
cp .env.example .env
npm install
npm run start
```

## Deliverables Checklist

- [x] Folder structure
- [x] Backend API routes
- [x] Database schema and relational keys
- [x] Frontend screens
- [x] Seed data
- [x] Local run instructions

## Detailed Guide

- See `docs/HOW_IT_WORKS_AND_TEST.md` for architecture flow and end-to-end local/API testing steps.
