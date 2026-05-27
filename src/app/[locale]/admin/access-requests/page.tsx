import { AdminLayout } from '@/components/layout/AdminLayout';
import { AccessRequestsClient } from './AccessRequestsClient';
import { prisma } from '@/lib/prisma';
import { getLocale } from 'next-intl/server';

export default async function AdminAccessRequestsPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  const items = await prisma.accessRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Access Requests' : 'Yêu cầu cấp quyền'}</h1>
      <AccessRequestsClient locale={locale} items={items.map((r) => ({
        id: r.id, requestNumber: r.requestNumber, fullName: r.fullName, companyEmail: r.companyEmail,
        department: r.department, position: r.position, requestedSystem: r.requestedSystem,
        requestedModules: r.requestedModules, reason: r.reason, directManager: r.directManager,
        status: r.status, reviewerNote: r.reviewerNote, createdAt: r.createdAt,
      }))} />
    </AdminLayout>
  );
}
