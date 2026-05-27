import { NextResponse } from 'next/server';
import { health } from '@/lib/odoo/client';
import { getSession } from '@/lib/auth/session';

export async function GET() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const h = await health();
  return NextResponse.json(h);
}
