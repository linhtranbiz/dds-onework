import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { getLocale } from 'next-intl/server';

const tiles = [
  { href: '/hr/leave',       vi: 'Đăng ký nghỉ phép',  en: 'Leave Request' },
  { href: '/hr/attendance',  vi: 'Chấm công',           en: 'Attendance' },
  { href: '/hr/policies',    vi: 'Chính sách nội bộ',   en: 'Policies' },
  { href: '/hr/handbook',    vi: 'Sổ tay nhân viên',    en: 'Employee Handbook' },
  { href: '/hr/support',     vi: 'Hỗ trợ HR',           en: 'HR Support' },
  { href: '/training',       vi: 'Đào tạo',             en: 'Training' },
  { href: '/announcements',  vi: 'Thông báo HR',        en: 'HR Announcements' },
];

export default async function HrHomePage() {
  const locale = (await getLocale()) as 'vi' | 'en';
  return (
    <EmployeeLayout>
      <h1 className="text-2xl font-bold text-navy">{locale === 'en' ? 'HR & Admin Self-Service' : 'Tự phục vụ Nhân sự & Hành chính'}</h1>
      <p className="muted mt-1">{locale === 'en' ? 'Common HR actions and resources.' : 'Tác vụ và tài nguyên HR thường dùng.'}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href as any} className="card card-hover">
            <Badge tone="info">HR</Badge>
            <h3 className="mt-2 font-semibold text-navy">{locale === 'en' ? t.en : t.vi}</h3>
          </Link>
        ))}
      </div>
    </EmployeeLayout>
  );
}
