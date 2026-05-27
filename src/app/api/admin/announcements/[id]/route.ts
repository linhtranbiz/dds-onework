import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { canPublishAnnouncements } from '@/lib/auth/rbac';
import { audit } from '@/lib/auth/audit';
import { ANNOUNCEMENT_CATEGORIES } from '@/lib/constants';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  titleVi: z.string().max(200).optional(),
  titleEn: z.string().max(200).optional(),
  summaryVi: z.string().max(500).nullable().optional(),
  summaryEn: z.string().max(500).nullable().optional(),
  contentVi: z.string().optional(),
  contentEn: z.string().optional(),
  category: z.enum(ANNOUNCEMENT_CATEGORIES).optional(),
  audience: z.string().optional(),
  pinned: z.boolean().optional(),
  publish: z.boolean().optional(),
  expiresAt: z.string().nullable().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!canPublishAnnouncements(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch (e) { return NextResponse.json({ error: 'INVALID_INPUT', detail: (e as Error).message }, { status: 400 }); }

  const data: Record<string, unknown> = { ...body };
  if (body.publish === true) data.publishedAt = new Date();
  if (body.publish === false) data.publishedAt = null;
  delete data.publish;
  if (body.expiresAt) data.expiresAt = new Date(body.expiresAt); else if (body.expiresAt === null) data.expiresAt = null;

  const updated = await prisma.announcement.update({ where: { id: params.id }, data });
  await audit({ userId: s!.sub, action: body.publish ? 'announcement.publish' : 'announcement.update', entity: 'Announcement', entityId: updated.id });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const s = await getSession();
  if (!canPublishAnnouncements(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  await prisma.announcement.delete({ where: { id: params.id } });
  await audit({ userId: s!.sub, action: 'announcement.delete', entity: 'Announcement', entityId: params.id });
  return NextResponse.json({ ok: true });
}
