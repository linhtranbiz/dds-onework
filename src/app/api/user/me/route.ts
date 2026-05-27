import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const user = await prisma.user.findUnique({
    where: { id: s.sub },
    select: { id: true, email: true, fullName: true, role: true, department: { select: { code: true, nameVi: true, nameEn: true } }, position: true, preferredLang: true },
  });
  return NextResponse.json({ user });
}
