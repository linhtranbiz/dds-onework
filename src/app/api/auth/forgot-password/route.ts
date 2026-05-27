import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { audit } from '@/lib/auth/audit';

const Body = z.object({ email: z.string().email() });

// Placeholder: in production wire to email service. For now we just audit and return ok.
export async function POST(req: NextRequest) {
  let payload: z.infer<typeof Body>;
  try { payload = Body.parse(await req.json()); }
  catch { return NextResponse.json({ ok: true }); /* avoid email enumeration */ }

  const user = await prisma.user.findUnique({ where: { email: payload.email.toLowerCase() } });
  if (user) {
    // TODO: generate one-time token, store in DB, send email
    await audit({ userId: user.id, action: 'auth.forgot_password_requested' });
  }
  return NextResponse.json({ ok: true });
}
