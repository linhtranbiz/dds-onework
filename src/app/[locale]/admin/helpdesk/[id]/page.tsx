import { notFound } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/i18n/navigation';
import { prisma } from '@/lib/prisma';
import { TicketActions } from './TicketActions';
import { getLocale } from 'next-intl/server';

export default async function AdminTicketDetail({ params }: { params: { id: string } }) {
  const t = await prisma.helpdeskTicket.findUnique({ where: { id: params.id }, include: { requester: true, assignee: true } });
  if (!t) notFound();
  const locale = (await getLocale()) as 'vi' | 'en';

  const staff = await prisma.user.findMany({
    where: { status: 'ACTIVE', role: { in: ['IT_ADMIN', 'SUPER_ADMIN', 'MANAGER'] } },
    orderBy: { fullName: 'asc' },
    select: { id: true, fullName: true, email: true },
    take: 200,
  });

  return (
    <AdminLayout>
      <Link href="/admin/helpdesk" className="text-xs text-petroleum hover:underline">← Tickets</Link>
      <h1 className="mt-2 text-2xl font-bold text-navy">{t.subject}</h1>
      <div className="mt-1 flex items-center gap-2">
        <span className="font-mono text-xs">{t.ticketNumber}</span>
        <Badge tone="warning">{t.priority}</Badge>
        <Badge tone="info">{t.status}</Badge>
        <Badge tone="neutral">{t.category}</Badge>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="section-title">Description</h3>
          <p className="mt-2 whitespace-pre-line text-sm">{t.description}</p>
          {t.internalNote && (
            <>
              <h3 className="section-title mt-5">Internal note</h3>
              <p className="mt-2 whitespace-pre-line text-sm text-amber-800">{t.internalNote}</p>
            </>
          )}
          <h3 className="section-title mt-5">Requester</h3>
          <dl className="mt-2 grid grid-cols-2 gap-y-1.5 text-sm">
            <dt className="muted">Name</dt><dd>{t.requesterName}</dd>
            <dt className="muted">Email</dt><dd>{t.requesterEmail}</dd>
            <dt className="muted">Phone</dt><dd>{t.requesterPhone ?? '—'}</dd>
            <dt className="muted">Department</dt><dd>{t.department ?? '—'}</dd>
            <dt className="muted">Created</dt><dd>{t.createdAt.toLocaleString()}</dd>
            {t.resolvedAt && <><dt className="muted">Resolved</dt><dd>{t.resolvedAt.toLocaleString()}</dd></>}
          </dl>
        </Card>
        <TicketActions
          id={t.id}
          currentStatus={t.status}
          currentAssigneeId={t.assigneeId}
          currentNote={t.internalNote}
          staff={staff}
          locale={locale}
        />
      </div>
    </AdminLayout>
  );
}
