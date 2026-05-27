# DDS OneWork — ERP Front System

Secure bilingual (Vietnamese / English) employee gateway to DDS Group's Odoo ERP.
Acts as the front portal for sign-in, ERP module access, department tools, helpdesk, access requests, announcements, HR self-service, and admin control.

> **Status:** MVP scaffold for DDS Group. Phase 1 redirect-to-Odoo is live; Phase 2/3 Odoo API integration is stubbed with clear hooks in `src/lib/odoo/`.

---

## Tech stack

| Layer            | Choice                                              |
|------------------|-----------------------------------------------------|
| Framework        | Next.js 14 (App Router) + React 18 + TypeScript     |
| Styling          | Tailwind CSS                                        |
| Internationalisation | `next-intl` (locales: `vi`, `en`, default `vi`) |
| Auth             | JWT session cookie (`jose`), bcrypt password hashing |
| Database         | Prisma ORM — SQLite (dev) / PostgreSQL (prod)       |
| Validation       | Zod                                                 |
| Deployment       | Hostinger VPS / Docker / Nginx                      |

---

## Quick start

```bash
# 1. Install
npm install

# 2. Create the SQLite dev database and seed it
npx prisma db push
npm run prisma:seed

# 3. Start dev server
npm run dev
# → http://localhost:3000  (auto-redirects to /vi)
```

### Seeded login accounts

All seed users share password **`DDS@OneWork2025`**.

| Email                       | Role         | Department          |
|-----------------------------|--------------|---------------------|
| admin@ddspetro.com          | SUPER_ADMIN  | IT                  |
| it.admin@ddspetro.com       | IT_ADMIN     | IT                  |
| director@ddspetro.com       | DIRECTOR     | Management          |
| manager@ddspetro.com        | MANAGER      | Finance             |
| staff@ddspetro.com          | DEPT_STAFF   | Sales               |
| employee@ddspetro.com       | EMPLOYEE     | HR & Admin          |

⚠️ **Rotate the password and `AUTH_SECRET` before any non-dev deployment.**

---

## Scripts

| Script                 | Purpose                                              |
|------------------------|------------------------------------------------------|
| `npm run dev`          | Start Next.js dev server                             |
| `npm run build`        | Production build                                     |
| `npm run start`        | Run production build                                 |
| `npm run typecheck`    | TypeScript check (no emit)                           |
| `npm run lint`         | ESLint                                               |
| `npm run prisma:push`  | Sync schema to DB without migration history          |
| `npm run prisma:migrate` | Create + run a new migration                       |
| `npm run prisma:seed`  | Seed reference data + sample users                   |
| `npm run db:reset`     | Drop, re-migrate, and re-seed (destructive)          |
| `npm run prisma:studio`| Open Prisma Studio                                   |

---

## Project layout

```
src/
├── app/
│   ├── [locale]/              # All user-facing pages (vi | en)
│   │   ├── page.tsx           # Landing
│   │   ├── login/             # Login + LoginForm
│   │   ├── forgot-password/
│   │   ├── request-access/
│   │   ├── helpdesk/          # Public ticket creation
│   │   ├── security-notice/
│   │   ├── legal/             # privacy, terms
│   │   ├── dashboard/         # Employee dashboard
│   │   ├── erp/               # Odoo Access Center
│   │   ├── tools/             # Department tool hub + [department]
│   │   ├── announcements/     # List + [id]
│   │   ├── hr/                # Leave, attendance, policies, handbook, support
│   │   ├── documents/
│   │   ├── training/
│   │   ├── notifications/
│   │   ├── approvals/
│   │   ├── search/
│   │   ├── culture/
│   │   ├── profile/
│   │   └── admin/             # Admin panel (users, roles, access-requests, helpdesk, announcements, content, audit, settings)
│   └── api/                   # API routes (auth, helpdesk, access-request, leave, odoo, admin/*)
├── components/
│   ├── ui/                    # Button, Input, Select, Textarea, Card, Badge, FormField, States
│   ├── layout/                # Logo, Header, Footer, Sidebar, Public/Employee/Admin layouts
│   ├── common/                # LanguageSwitcher, PermissionGuard, RoleBadge, SecurityNotice, OdooAccessButton
│   ├── dashboard/             # ModuleCard, AnnouncementCard, DashboardWidget
│   └── forms/                 # HelpdeskForm, AccessRequestForm
├── lib/
│   ├── auth/                  # rbac, session (JWT), password, audit
│   ├── odoo/                  # config, client (placeholder JSON-RPC), types
│   ├── data/                  # department-tools mock data
│   ├── constants.ts           # canonical enums (roles, statuses, categories…)
│   ├── prisma.ts
│   └── utils/cn.ts
├── i18n/                      # routing, request config
├── messages/                  # vi.json, en.json
└── middleware.ts              # Locale + auth + admin gating
prisma/
├── schema.prisma              # 17 models, indexes, relations
└── seed.ts                    # Departments, roles, perms, modules, users, sample announcements
```

---

## Authentication & RBAC

- **Sessions** are signed JWTs stored in an `httpOnly` `dds_session` cookie (`jose`, HS256). A non-httpOnly `dds_role` cookie lets middleware gate admin routes without a DB hit.
- **Roles** (lowest → highest): `PUBLIC < EMPLOYEE < DEPT_STAFF < MANAGER < DIRECTOR < IT_ADMIN < SUPER_ADMIN`.
- **Middleware** (`middleware.ts`) enforces:
  - Locale prefix (`/vi`, `/en`, default `vi`).
  - Public allow-list: landing, login, forgot/reset, request-access, helpdesk, security-notice, legal.
  - Everything else requires a session.
  - `/admin/*` requires `IT_ADMIN`, `SUPER_ADMIN`, or `DIRECTOR`.
- **RBAC helpers** live in `src/lib/auth/rbac.ts` — use `hasMinRole`, `isAdmin`, `canApproveAccessRequests`, `canPublishAnnouncements`, `canManageUsers`.
- **Audit** every privileged action via `src/lib/auth/audit.ts`.
- **Login security**: failed-attempt counter, 15-minute account lock after `RATE_LIMIT_LOGIN_PER_MIN` failures, `LoginAttempt` rows for forensics.

---

## Odoo integration

Existing Odoo ERP: <https://odoo19.ddspetro.com/odoo>

### Phase 1 — Redirect (LIVE)
The `OdooAccessButton` component and ERP Access Center (`/erp`) deep-link directly to Odoo Web URLs. Module URLs are stored in `OdooModule.odooUrl` and seeded for 12 modules.

### Phase 2 — API authentication (STUB)
`src/lib/odoo/client.ts` exposes:
- `health()` — pings `/web/database/list` if Odoo creds are present.
- `authenticate(login, password)` — to be implemented against `/web/session/authenticate`.
- `fetchUserModules(uid)` — to be implemented against `ir.module.module`.

### Phase 3 — Widgets (STUB)
- `fetchPendingApprovals(uid)` — `approval.request`
- `fetchAssignedTasks(uid)` — `project.task`

To enable, set in `.env`:
```
ODOO_BASE_URL=https://odoo19.ddspetro.com
ODOO_WEB_URL=https://odoo19.ddspetro.com/odoo
ODOO_DB=<db_name>
ODOO_USERNAME=<api_user>
ODOO_API_KEY=<token>   # or ODOO_PASSWORD
```
Credentials are read **server-side only** (`src/lib/odoo/config.ts`) and never exposed to the client.

---

## Bilingual content

- Default locale: **vi**. Routes: `/vi/*` and `/en/*`. Switcher in the header.
- All UI strings live in `src/messages/{vi,en}.json`.
- DB content fields are bilingual at the column level: `titleVi`/`titleEn`, `nameVi`/`nameEn`, `descriptionVi`/`descriptionEn`, `contentVi`/`contentEn`.

---

## Switching to Postgres (production)

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Set `DATABASE_URL="postgresql://..."` in `.env`.
3. Run:
   ```bash
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```

---

## See also
- [`DEPLOY-HOSTINGER.md`](./DEPLOY-HOSTINGER.md) — full VPS deployment guide.
- [`SECURITY-CHECKLIST.md`](./SECURITY-CHECKLIST.md) — pre-production review checklist.
