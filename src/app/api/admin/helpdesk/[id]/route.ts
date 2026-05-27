import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { audit } from '@/lib/auth/audit';
import { TICKET_STATUSES } from '@/lib/constants';

const Body = z.object({
  status: z.enum(TICKET_STATUSES).optional(),
  assigneeId: z.string().nullable().optional(),
  internalNote: z.string().max(5000).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!s || (s.role !== 'IT_ADMIN' && s.role !== 'SUPER_ADMIN' && s.role !== 'MANAGER')) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  let body;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }

  const data: Record<string, unknown> = { ...body };
  if (body.status === 'RESOLVED' || body.status === 'CLOSED') data.resolvedAt = new Date();

  const updated = await prisma.helpdeskTicket.update({ where: { id: params.id }, data });
  await audit({ userId: s.sub, action: 'helpdesk.update', entity: 'HelpdeskTicket', entityId: updated.id, meta: { ...body } });
  return NextResponse.json({ ok: true });
}
