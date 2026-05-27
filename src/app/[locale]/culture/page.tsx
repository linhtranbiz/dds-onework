import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Card } from '@/components/ui/Card';
import { getLocale } from 'next-intl/server';

const VALUES = [
  { vi: 'Chính trực',       en: 'Integrity',      descVi: 'Trung thực, minh bạch, tuân thủ.',         descEn: 'Honest, transparent, compliant.' },
  { vi: 'Hợp tác',          en: 'Collaboration',  descVi: 'Phối hợp giữa các phòng ban và đối tác.',  descEn: 'Cross-team and partner collaboration.' },
  { vi: 'Hiệu quả',         en: 'Effectiveness',  descVi: 'Tập trung kết quả, tối ưu hóa vận hành.',  descEn: 'Outcome-focused, operationally optimized.' },
  { vi: 'Phát triển bền vững', en: 'Sustainability', descVi: 'Đầu tư dài hạn, an toàn, có trách nhiệm.', descEn: 'Long-term, safe, responsible growth.' },
];

export default async function CulturePage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'DDS Culture' : 'Văn hóa DDS'}</h1>
      <p className="muted mt-1">{locale === 'en' ? 'Our four core values.' : 'Bốn giá trị cốt lõi.'}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {VALUES.map((v, i) => (
          <Card key={i}>
            <h3 className="font-semibold text-navy text-lg">{locale === 'en' ? v.en : v.vi}</h3>
            <p className="muted text-sm mt-1">{locale === 'en' ? v.descEn : v.descVi}</p>
          </Card>
        ))}
      </div>
    </EmployeeLayout>
  );
}
