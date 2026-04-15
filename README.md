# Marketing Agency Management System

Production-ready foundation for a scalable agency dashboard using Next.js App Router, Tailwind CSS, Prisma, JWT auth, and RBAC.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- JWT auth with role checks
- Zustand for UI state
- Recharts for KPI visualization

## Main Modules

- Authentication & RBAC
- Users, Departments, Clients, Tasks
- Dashboard analytics
- API routes for core resources
- Prisma schema for enterprise growth

## Setup

1. Copy `.env.example` to `.env`
2. Set `DATABASE_URL` and `JWT_SECRET`
3. Run:

```bash
npm install
npx prisma generate
npm run dev
```

## Suggested Next Steps for Production

- Replace demo login with Prisma + `bcryptjs`
- Add audit trails on all mutations
- Implement S3-compatible file uploads
- Add pagination, caching, and background job queue
- Add CSV/PDF export and real-time notifications
