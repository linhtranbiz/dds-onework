# DDS OneWork — Security Checklist

Run this before every production deploy. Items marked **MUST** are blocking.

## Secrets & configuration
- [ ] **MUST** `AUTH_SECRET` is at least 32 random bytes (`openssl rand -base64 48`).
- [ ] **MUST** No real Odoo credentials are committed to source control.
- [ ] **MUST** `.env` is in `.gitignore` and not in any container image layer.
- [ ] `NEXT_PUBLIC_*` variables contain **no secrets** (anything `NEXT_PUBLIC_*` is shipped to the browser).
- [ ] Per-environment `.env` files (`dev`, `staging`, `prod`) are stored in a password manager / secrets vault.

## Accounts & passwords
- [ ] **MUST** Seeded admin password (`DDS@OneWork2025`) has been rotated.
- [ ] Default seed users (manager, staff, employee, director) are disabled or have their passwords rotated.
- [ ] Password policy enforced (length ≥ 10, mixed case, digits) — wire into `src/lib/auth/password.ts` `hashPassword` and the change-password flow.

## Authentication & session
- [ ] **MUST** Session cookie is `httpOnly`, `secure` (in prod), `sameSite=lax`.
- [ ] **MUST** Session JWT is signed (HS256, `jose`).
- [ ] Failed-login lockout is active (`RATE_LIMIT_LOGIN_PER_MIN`, 15-min lock).
- [ ] Idle timeout (`SESSION_IDLE_TIMEOUT_SECONDS`) is enforced.
- [ ] Forgot/reset password flow is wired to a real email provider.

## RBAC & route protection
- [ ] **MUST** `middleware.ts` blocks unauthenticated access to non-public routes.
- [ ] **MUST** Every `/admin/*` page is gated by `canAccessAdmin` and a server-side session check (defence in depth — don't rely on middleware alone).
- [ ] Every mutating API route validates `getSession()` and checks the relevant `canX()` RBAC helper.
- [ ] No client component trusts `dds_role` cookie value — it's only a hint for middleware; the JWT is the source of truth.

## Input handling
- [ ] **MUST** All request bodies validated with Zod (see `src/app/api/*/route.ts`).
- [ ] File uploads (when implemented) restrict MIME type, size (≤ 16 MB), and store outside the web root with virus scanning.
- [ ] All URLs in cross-tenant content are checked before rendering as `href`.

## Headers
- [ ] **MUST** `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` are set (configured in `next.config.mjs`).
- [ ] CSP added for prod once domains for Odoo iframes / static assets are confirmed.
- [ ] `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` is added once HTTPS is verified on the domain.

## Database
- [ ] **MUST** Postgres user has only the privileges needed (no SUPERUSER).
- [ ] **MUST** DB listens on `127.0.0.1` only; remote access via VPN if needed.
- [ ] Daily encrypted backups, with restore tested at least once.
- [ ] PII fields (email, phone) reviewed for retention policy.

## Logging & audit
- [ ] **MUST** `AuditLog` is populated on: login success/failure, logout, user create/update/disable, role change, access-request approve/reject, helpdesk update, announcement publish.
- [ ] Logs do not include passwords, tokens, or Odoo API keys.
- [ ] Log rotation/retention configured at the OS level.

## Odoo integration
- [ ] **MUST** Odoo credentials are server-side only.
- [ ] Outbound calls to Odoo include a request ID and are audited.
- [ ] Module URLs in `OdooModule.odooUrl` are validated to be on the configured `ODOO_BASE_URL` host (prevents redirect to attacker-controlled URLs via the admin UI).
- [ ] Redirect-to-Odoo opens in a new tab with `rel="noopener noreferrer"` (already implemented).

## Network
- [ ] **MUST** HTTPS-only — HTTP redirects to HTTPS at Nginx.
- [ ] **MUST** UFW or VPS firewall blocks all but SSH, 80, 443.
- [ ] `fail2ban` watches sshd and Nginx auth.
- [ ] DNS CAA record limits cert issuance to your CA.

## Operational
- [ ] PM2 (or systemd) restart on crash configured.
- [ ] Health endpoint (`/api/health`) is monitored externally (UptimeRobot, Hetzner Status, etc.).
- [ ] On-call rotation and incident contact published internally.
- [ ] DR plan: documented restore from latest backup, target RTO and RPO agreed.

## Pre-go-live
- [ ] All seeded test data removed or marked test-only.
- [ ] Privacy and terms pages (`/legal/*`) reviewed by Legal.
- [ ] Security notice (`/security-notice`) reviewed.
- [ ] User onboarding flow tested end-to-end with a real DDS employee account.
- [ ] Penetration test or at minimum a checklist run against OWASP ASVS L1.
