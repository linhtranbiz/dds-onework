import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, db: 'up', ts: new Date().toISOString() });
  } catch (e) {
    return NextResponse.json({ ok: false, db: 'down', error: (e as Error).message }, { status: 503 });
  }
}
