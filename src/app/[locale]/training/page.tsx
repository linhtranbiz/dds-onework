import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getLocale } from 'next-intl/server';

const TRAINING = [
  { vi: 'An ninh thông tin căn bản', en: 'Basic Information Security', duration: 30, mandatory: true },
  { vi: 'Văn hóa DDS', en: 'DDS Culture', duration: 20, mandatory: true },
  { vi: 'Quy trình HSE', en: 'HSE Procedures', duration: 45, mandatory: true },
  { vi: 'Sử dụng Odoo ERP', en: 'Using Odoo ERP', duration: 60, mandatory: false },
];

export default async function TrainingPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Training Center' : 'Trung tâm đào tạo'}</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {TRAINING.map((t, i) => (
          <Card key={i}>
            <div className="flex items-center gap-2 mb-1">
              {t.mandatory && <Badge tone="danger">{locale === 'en' ? 'Mandatory' : 'Bắt buộc'}</Badge>}
              <Badge tone="info">{t.duration} min</Badge>
            </div>
            <h3 className="font-semibold text-navy">{locale === 'en' ? t.en : t.vi}</h3>
          </Card>
        ))}
      </div>
    </EmployeeLayout>
  );
}
