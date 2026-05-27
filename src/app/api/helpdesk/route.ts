import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { audit } from '@/lib/auth/audit';
import { getSession } from '@/lib/auth/session';
import { TICKET_CATEGORIES, TICKET_PRIORITIES } from '@/lib/constants';

const Body = z.object({
  fullName: z.string().min(1).max(120),
  employeeId: z.string().max(40).optional(),
  email: z.string().email(),
  phone: z.string().max(40).optional(),
  department: z.string().max(60).optional(),
  category: z.enum(TICKET_CATEGORIES),
  priority: z.enum(TICKET_PRIORITIES),
  subject: z.string().min(2).max(200),
  description: z.string().min(5).max(5000),
});

function nextTicket() {
  return 'IT-' + Date.now().toString(36).toUpperCase();
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  let body: z.infer<typeof Body>;
  try { body = Body.parse(await req.json()); }
  catch (e) {
    return NextResponse.json({ error: 'INVALID_INPUT', detail: (e as Error).message }, { status: 400 });
  }
  const created = await prisma.helpdeskTicket.create({
    data: {
      ticketNumber: nextTicket(),
      requesterId: session?.sub,
      requesterName: body.fullName,
      requesterEmail: body.email.toLowerCase(),
      requesterPhone: body.phone,
      department: body.department,
      category: body.category,
      priority: body.priority,
      subject: body.subject,
      description: body.description,
    },
  });
  await audit({
    userId: session?.sub, action: 'helpdesk.create', entity: 'HelpdeskTicket', entityId: created.id,
    meta: { category: body.category, priority: body.priority },
  });
  return NextResponse.json({ ok: true, id: created.id, number: created.ticketNumber });
}

export async function GET() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const tickets = await prisma.helpdeskTicket.findMany({
    where: s.role === 'IT_ADMIN' || s.role === 'SUPER_ADMIN' ? {} : { requesterId: s.sub },
    orderBy: { createdAt: 'desc' },
    take: 200,
  });
  return NextResponse.json({ items: tickets });
}
