import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { audit } from '@/lib/auth/audit';
import { getSession } from '@/lib/auth/session';
import { canApproveAccessRequests } from '@/lib/auth/rbac';
import type { UserRole } from '@/lib/constants';

const CreateBody = z.object({
  fullName: z.string().min(1).max(120),
  employeeId: z.string().max(40).optional(),
  department: z.string().min(1).max(60),
  position: z.string().min(1).max(120),
  companyEmail: z.string().email(),
  phone: z.string().max(40).optional(),
  requestedSystem: z.enum(['ERP_FRONT', 'ODOO', 'BOTH']),
  requestedModules: z.array(z.string()).optional(),
  reason: z.string().min(5).max(2000),
  directManager: z.string().max(120).optional(),
  requestedStart: z.string().optional(),
});

function nextNumber() {
  return 'AR-' + Date.now().toString(36).toUpperCase();
}

export async function POST(req: NextRequest) {
  let body: z.infer<typeof CreateBody>;
  try { body = CreateBody.parse(await req.json()); }
  catch (e) {
    return NextResponse.json({ error: 'INVALID_INPUT', detail: (e as Error).message }, { status: 400 });
  }
  const created = await prisma.accessRequest.create({
    data: {
      requestNumber: nextNumber(),
      fullName: body.fullName,
      employeeId: body.employeeId,
      department: body.department,
      position: body.position,
      companyEmail: body.companyEmail.toLowerCase(),
      phone: body.phone,
      requestedSystem: body.requestedSystem,
      requestedModules: body.requestedModules ? JSON.stringify(body.requestedModules) : null,
      reason: body.reason,
      directManager: body.directManager,
      requestedStart: body.requestedStart ? new Date(body.requestedStart) : null,
    },
  });
  await audit({ action: 'access_request.create', entity: 'AccessRequest', entityId: created.id, meta: { email: body.companyEmail } });
  return NextResponse.json({ ok: true, id: created.id, number: created.requestNumber });
}

export async function GET() {
  const s = await getSession();
  if (!canApproveAccessRequests(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  const items = await prisma.accessRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  return NextResponse.json({ items });
}
