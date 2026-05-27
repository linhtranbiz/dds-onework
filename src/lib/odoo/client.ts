/**
 * Odoo XML-RPC / JSON-RPC client placeholder.
 *
 * Phase 1 (current): Provides safe redirect URLs to Odoo Web.
 * Phase 2: Implements `authenticate` and `fetchUserModules` via Odoo's JSON-RPC
 *          endpoint (`/web/session/authenticate`, `/jsonrpc`).
 * Phase 3: Implements widget data fetchers (`fetchPendingApprovals`, `fetchAssignedTasks`).
 *
 * Important:
 *  - Never expose credentials on the client. All calls go through Next.js
 *    server routes (e.g. /api/odoo/*).
 *  - Audit every Odoo API call via `audit(...)`.
 *  - Read config from `odooConfig`.
 */
import { odooConfig, isOdooConfigured } from './config';
import type { OdooHealth, OdooPendingApproval, OdooTask } from './types';

export function getOdooWebUrl(path = ''): string {
  const base = odooConfig.webUrl.replace(/\/$/, '');
  if (!path) return base;
  return base + (path.startsWith('/') ? path : `/${path}`);
}

export async function health(): Promise<OdooHealth> {
  const configured = isOdooConfigured();
  const base: OdooHealth = {
    configured,
    baseUrl: odooConfig.baseUrl,
    webUrl: odooConfig.webUrl,
    db: odooConfig.db || null,
    reachable: null,
    latencyMs: null,
  };
  if (!configured) {
    return { ...base, message: 'Odoo credentials not configured — running in redirect-only mode.' };
  }
  try {
    const start = Date.now();
    const res = await fetch(`${odooConfig.baseUrl}/web/database/list`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', params: {} }),
      cache: 'no-store',
    });
    return { ...base, reachable: res.ok, latencyMs: Date.now() - start };
  } catch (e) {
    return { ...base, reachable: false, latencyMs: null, message: (e as Error).message };
  }
}

// ─── Phase 2 placeholders ────────────────────────────────────────────────────

export async function authenticate(_login: string, _password: string): Promise<{ uid: number } | null> {
  // TODO Phase 2:
  // POST {baseUrl}/web/session/authenticate
  // body: { jsonrpc: '2.0', params: { db, login, password } }
  // Persist session_id cookie server-side and tie to DDS user.
  throw new Error('Odoo authenticate not yet implemented — Phase 2.');
}

export async function fetchUserModules(_uid: number): Promise<string[]> {
  // TODO Phase 2: call ir.module.module on Odoo to discover installed modules
  // the user has access to. Filter against DDS OdooModule list.
  return [];
}

export async function fetchPendingApprovals(_uid: number): Promise<OdooPendingApproval[]> {
  // TODO Phase 3: search_read on `approval.request` filtered by `user_ids`/`approver_ids`.
  return [];
}

export async function fetchAssignedTasks(_uid: number): Promise<OdooTask[]> {
  // TODO Phase 3: search_read on `project.task` where user_ids contains uid.
  return [];
}
