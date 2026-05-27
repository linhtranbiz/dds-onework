import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { canApproveAccessRequests } from '@/lib/auth/rbac';
import { audit } from '@/lib/auth/audit';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  action: z.enum(['APPROVE', 'REJECT', 'INFO_REQUIRED']),
  note: z.string().max(2000).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!canApproveAccessRequests(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch { return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 }); }
  const status = body.action === 'APPROVE' ? 'APPROVED' : body.action === 'REJECT' ? 'REJECTED' : 'INFO_REQUIRED';
  const updated = await prisma.accessRequest.update({
    where: { id: params.id },
    data: { status, reviewerId: s!.sub, reviewerNote: body.note, reviewedAt: new Date() },
  });
  await audit({ userId: s!.sub, action: `access_request.${body.action.toLowerCase()}`, entity: 'AccessRequest', entityId: updated.id });
  return NextResponse.json({ ok: true, status });
}
