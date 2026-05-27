import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Card } from '@/components/ui/Card';
import { getLocale } from 'next-intl/server';

const POLICIES = [
  { vi: 'Bộ quy tắc ứng xử', en: 'Code of Conduct' },
  { vi: 'Chính sách an ninh thông tin', en: 'Information Security Policy' },
  { vi: 'Chính sách bảo mật dữ liệu', en: 'Data Privacy Policy' },
  { vi: 'Quy định sử dụng tài sản công ty', en: 'Acceptable Use Policy' },
  { vi: 'Chính sách phòng chống tham nhũng', en: 'Anti-corruption Policy' },
  { vi: 'Chính sách HSE', en: 'HSE Policy' },
];

export default async function PoliciesPage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'Internal Policies' : 'Chính sách nội bộ'}</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {POLICIES.map((p, i) => (
          <Card key={i}>
            <h3 className="font-semibold text-navy">{locale === 'en' ? p.en : p.vi}</h3>
            <p className="muted text-xs mt-1">{locale === 'en' ? 'Placeholder — link from admin once published.' : 'Placeholder — admin liên kết khi phát hành.'}</p>
          </Card>
        ))}
      </div>
    </EmployeeLayout>
  );
}
