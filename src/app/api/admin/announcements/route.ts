import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth/session';
import { canPublishAnnouncements } from '@/lib/auth/rbac';
import { audit } from '@/lib/auth/audit';
import { ANNOUNCEMENT_CATEGORIES } from '@/lib/constants';
import type { UserRole } from '@/lib/constants';

const Body = z.object({
  titleVi: z.string().min(1).max(200),
  titleEn: z.string().min(1).max(200),
  summaryVi: z.string().max(500).optional(),
  summaryEn: z.string().max(500).optional(),
  contentVi: z.string().min(1),
  contentEn: z.string().min(1),
  category: z.enum(ANNOUNCEMENT_CATEGORIES).default('GENERAL'),
  audience: z.string().default('ALL'),
  pinned: z.boolean().default(false),
  publish: z.boolean().default(true),
  expiresAt: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const s = await getSession();
  if (!canPublishAnnouncements(s?.role as UserRole)) return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  let body;
  try { body = Body.parse(await req.json()); }
  catch (e) { return NextResponse.json({ error: 'INVALID_INPUT', detail: (e as Error).message }, { status: 400 }); }

  const created = await prisma.announcement.create({
    data: {
      titleVi: body.titleVi, titleEn: body.titleEn,
      summaryVi: body.summaryVi, summaryEn: body.summaryEn,
      contentVi: body.contentVi, contentEn: body.contentEn,
      category: body.category, audience: body.audience, pinned: body.pinned,
      publishedAt: body.publish ? new Date() : null,
      expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
      authorId: s!.sub,
    },
  });
  await audit({ userId: s!.sub, action: body.publish ? 'announcement.publish' : 'announcement.create', entity: 'Announcement', entityId: created.id });
  return NextResponse.json({ ok: true, id: created.id });
}
