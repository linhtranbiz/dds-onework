import { prisma } from '../prisma';

export async function audit(params: {
  userId?: string | null;
  action: string;
  entity?: string;
  entityId?: string;
  ip?: string | null;
  userAgent?: string | null;
  meta?: Record<string, unknown>;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: params.userId ?? null,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId,
        ip: params.ip ?? undefined,
        userAgent: params.userAgent ?? undefined,
        meta: params.meta ? JSON.stringify(params.meta) : undefined,
      },
    });
  } catch (e) {
    console.error('audit failed', e);
  }
}
