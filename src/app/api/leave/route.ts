import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSession } from '@/lib/auth/session';
import { audit } from '@/lib/auth/audit';

const Body = z.object({
  type: z.enum(['ANNUAL', 'SICK', 'UNPAID', 'OTHER']),
  start: z.string().min(1),
  end: z.string().min(1),
  reason: z.string().max(2000).optional(),
});

// Placeholder: when Odoo HR is connected, post to hr.leave via JSON-RPC.
export async function POST(req: NextRequest) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }
  await audit({ userId: s.sub, action: 'hr.leave_request', meta: { ...body } });
  return NextResponse.json({ ok: true, pendingOdooSync: true });
}
