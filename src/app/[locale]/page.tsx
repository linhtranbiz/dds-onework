import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { OdooAccessButton } from '@/components/common/OdooAccessButton';
import { SectionHeading, DdsWave } from '@/components/ui/SectionHeading';
import { HeroSlider, type Slide } from '@/components/landing/HeroSlider';
import {
  ArrowRight, ArrowUpRight, Briefcase, KeyRound, LifeBuoy, ShieldCheck,
  Megaphone, Wrench, LogIn, Building2, Truck, Ship, Factory, Fuel, PlayCircle,
} from 'lucide-react';

const FEATURES = [
  { icon: Briefcase, key: '1' },
  { icon: Wrench,    key: '2' },
  { icon: KeyRound,  key: '3' },
  { icon: Megaphone, key: '4' },
];

const BUSINESS_TAGS_VI = ['Nhập khẩu xăng dầu','Trading','Phân phối','Tạm nhập tái xuất','Vận tải','Kho cảng','Đại lý','Tài chính','Logistics','Quản trị'];
const BUSINESS_TAGS_EN = ['Petroleum Import','Trading','Distribution','Temporary Import/Export','Transportation','Warehouse & Port','Dealer Network','Finance','Logistics','Governance'];

const PILLARS_VI = [
  { icon: Fuel,    title: 'Nhập khẩu & Trading',  desc: 'Cargo, hợp đồng nhà cung cấp, LC, lịch tàu, giá tham chiếu.' },
  { icon: Ship,    title: 'Kho cảng & Logistics', desc: 'Tồn kho, dịch chuyển kho, lịch xe & sà lan, HSE checklist.' },
  { icon: Truck,   title: 'Phân phối & Đại lý',   desc: 'Đơn khách hàng, hợp đồng bán, mạng lưới đại lý.' },
  { icon: Factory, title: 'Hạ tầng & Vận hành',   desc: 'Cảng, kho, hệ thống ERP và chuyển đổi số.' },
];
const PILLARS_EN = [
  { icon: Fuel,    title: 'Import & Trading',       desc: 'Cargo, supplier contracts, LCs, shipping schedules, MOPS pricing.' },
  { icon: Ship,    title: 'Warehouse & Logistics',  desc: 'Inventory, transfers, truck/barge schedules, HSE checklists.' },
  { icon: Truck,   title: 'Distribution & Dealers', desc: 'Customer orders, sales contracts, dealer network.' },
  { icon: Factory, title: 'Infrastructure & Ops',   desc: 'Ports, warehouses, ERP and digital transformation.' },
];

function buildSlides(locale: 'vi' | 'en', heroSubtitle: string): Slide[] {
  const T = locale === 'en'
    ? {
        ship1:      { eyebrow: 'Maritime · Tankers',          title: 'From cargo at sea',              caption: 'DDS Petro moves fuel from international suppliers to Vietnamese ports — every cargo, every voyage.' },
        ship2:      { eyebrow: 'Maritime · Logistics',        title: 'Every voyage delivered',         caption: 'A fleet purpose-built for petroleum logistics — safe, traceable, on schedule.' },
        warehouse1: { eyebrow: 'Ports & Terminals',           title: 'Through national warehousing',   caption: 'Strategic depots, terminals, and barge operations across Vietnam keep the supply chain flowing.' },
        warehouse2: { eyebrow: 'Hoa Phu · Depot',             title: 'Built for petroleum scale',      caption: 'Bulk storage, transfer, and dispatch infrastructure engineered for safety and uptime.' },
        retail1:    { eyebrow: 'Retail · Distribution',       title: 'Down to every station',          caption: 'Over a hundred branded retail stations and dealer outlets serve communities every day.' },
        retail2:    { eyebrow: 'Dealer Network · Kien Giang', title: 'Powering work across Vietnam.',  caption: heroSubtitle },
      }
    : {
        ship1:      { eyebrow: 'Hàng hải · Tàu chở dầu',      title: 'Từ cargo trên biển',             caption: 'DDS Petro vận chuyển nhiên liệu từ nhà cung cấp quốc tế về cảng Việt Nam — mỗi chuyến tàu, mỗi cargo.' },
        ship2:      { eyebrow: 'Hàng hải · Logistics',        title: 'Mỗi chuyến tàu đều đến đích',    caption: 'Đội tàu chuyên dụng cho logistics xăng dầu — an toàn, truy xuất rõ ràng, đúng lịch.' },
        warehouse1: { eyebrow: 'Cảng & Kho đầu nguồn',        title: 'Qua hệ thống kho cảng quốc gia', caption: 'Kho đầu nguồn, cảng và đội sà lan chiến lược khắp Việt Nam giữ chuỗi cung ứng vận hành.' },
        warehouse2: { eyebrow: 'Hòa Phú · Kho đầu nguồn',     title: 'Hạ tầng cho quy mô lớn',         caption: 'Hệ thống bồn chứa, trung chuyển và xuất hàng — thiết kế cho an toàn và độ sẵn sàng cao.' },
        retail1:    { eyebrow: 'Bán lẻ · Phân phối',          title: 'Tới từng cửa hàng',              caption: 'Hệ thống hơn trăm cửa hàng bán lẻ và đại lý phục vụ cộng đồng mỗi ngày.' },
        retail2:    { eyebrow: 'Đại lý · Kiên Giang',         title: 'Cung cấp năng lượng cho cả nước.', caption: heroSubtitle },
      };
  return [
    { src: '/hero/ship-1.jpg',      alt: 'DDS Petro tanker',           ...T.ship1 },
    { src: '/hero/warehouse-1.jpg', alt: 'Hoa Phu warehouse exterior', ...T.warehouse1 },
    { src: '/hero/retail-1.jpg',    alt: 'Petrol Life retail station', ...T.retail1 },
    { src: '/hero/ship-2.jpg',      alt: 'DDS Petro tanker at sea',    ...T.ship2 },
    { src: '/hero/warehouse-2.jpg', alt: 'Hoa Phu petroleum depot',    ...T.warehouse2 },
    { src: '/hero/retail-2.jpg',    alt: 'Kien Giang dealer station',  ...T.retail2 },
  ];
}

export default async function LandingPage() {
  const t = await getTranslations('landing');
  const locale = (await getLocale()) as 'vi' | 'en';
  const tags = locale === 'en' ? BUSINESS_TAGS_EN : BUSINESS_TAGS_VI;
  const pillars = locale === 'en' ? PILLARS_EN : PILLARS_VI;
  const slides = buildSlides(locale, t('heroSubtitle'));

  return (
    <PublicLayout>
      {/* ───── HERO SLIDER ──────────────────────────────────────── */}
      <section>
        <HeroSlider slides={slides}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/login">
              <Button size="lg" variant="red" shape="sharp" className="gap-2">
                <LogIn size={16} /> {t('ctaLogin')}
              </Button>
            </Link>
            <OdooAccessButton size="lg" variant="outline-light" label={t('ctaErp')} />
            <Link href="/request-access" className="inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-white hover:text-energy">
              {t('ctaRequest')} <ArrowUpRight size={14} />
            </Link>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-white/70">
            <ShieldCheck size={13} className="text-energy" /> {t('securityNote')}
          </p>
        </HeroSlider>

        {/* Stat strip — pinned to bottom of hero region */}
        <div className="bg-navy text-white border-t border-white/10">
          <div className="container-app grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {[
              { value: '12+', label: locale === 'en' ? 'Odoo modules' : 'Module Odoo' },
              { value: '8',   label: locale === 'en' ? 'Departments'  : 'Phòng ban' },
              { value: '7',   label: locale === 'en' ? 'Role tiers'   : 'Cấp vai trò' },
              { value: 'VI/EN', label: locale === 'en' ? 'Languages'  : 'Ngôn ngữ' },
            ].map((s) => (
              <div key={s.label} className="px-5 py-5 lg:py-6">
                <p className="text-3xl lg:text-4xl font-display font-bold tabular-nums tracking-supertight text-white">{s.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-white/65 font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <DdsWave className="block w-full text-surface" />
      </section>
{/* end hero */}

      {/* ───── OUR STORY (YouTube embed) ─────────────────────────── */}
      <section className="container-app py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow-accent">{locale === 'en' ? 'Our Story' : 'Câu chuyện DDS'}</p>
            <h2 className="mt-3 text-display-md font-display text-navy tracking-supertight">
              {locale === 'en'
                ? 'Three decades powering Vietnam — in motion.'
                : 'Ba thập kỷ tiếp sức cho Việt Nam — luôn chuyển động.'}
            </h2>
            <p className="mt-4 text-ink-muted leading-relaxed">
              {locale === 'en'
                ? 'Watch the DDS Group story — from petroleum import and trading to nationwide distribution, infrastructure, and our digital transformation with Odoo ERP.'
                : 'Xem câu chuyện DDS Group — từ nhập khẩu, kinh doanh xăng dầu tới phân phối toàn quốc, hạ tầng và hành trình chuyển đổi số với Odoo ERP.'}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a href="https://www.youtube.com/watch?v=9aIg6ZjlEP0&t=76s" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="red" shape="sharp" className="gap-2"><PlayCircle size={16} /> {locale === 'en' ? 'Watch on YouTube' : 'Xem trên YouTube'}</Button>
              </a>
              <a href={process.env.NEXT_PUBLIC_COMPANY_SITE || 'https://duongdong.com.vn'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-petroleum hover:text-navy">
                <Building2 size={15} /> duongdong.com.vn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-sm overflow-hidden ring-1 ring-navy-100 shadow-elevated bg-navy">
              <div className="aspect-video">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/9aIg6ZjlEP0?start=76&rel=0&modestbranding=1"
                  title="DDS Group · Our Story"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-3 bg-navy text-white flex items-center justify-between border-t border-white/10">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/65 font-semibold">YouTube · DDS Group</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-energy">
                  <span className="dot bg-energy animate-pulse" /> {locale === 'en' ? 'Featured' : 'Tiêu điểm'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── BUSINESS PILLARS ─────────────────────────────────── */}
      <section className="bg-white border-y border-navy-100">
        <div className="container-app py-20 lg:py-24">
          <SectionHeading
            eyebrow={locale === 'en' ? 'DDS Group · Business' : 'DDS Group · Vận hành'}
            title={t('businessTitle')}
            subtitle={t('businessDesc')}
            action={
              <a href={process.env.NEXT_PUBLIC_COMPANY_SITE || 'https://duongdong.com.vn'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-petroleum hover:text-navy">
                <Building2 size={15} /> duongdong.com.vn <ArrowUpRight size={13} />
              </a>
            }
          />

          <div className="mt-10 grid gap-px bg-navy-100 rounded-sm overflow-hidden ring-1 ring-navy-100 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="group relative bg-white p-6 lg:p-7 transition-colors hover:bg-navy-50">
                <div className="h-11 w-11 inline-flex items-center justify-center rounded-sm bg-navy text-white">
                  <Icon size={18} />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">{title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{desc}</p>
                <div className="mt-5 h-[2px] w-8 bg-ddsRed transition-all group-hover:w-12" />
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-navy-100 px-3 py-1.5 text-xs font-medium text-navy">
                <span className={[
                  'h-1.5 w-1.5 rounded-full',
                  i % 3 === 0 ? 'bg-ddsBlue' : i % 3 === 1 ? 'bg-ddsGreen' : 'bg-ddsRed',
                ].join(' ')} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURE TILES ────────────────────────────────────── */}
      <section className="container-app py-20 lg:py-24">
        <SectionHeading
          eyebrow={locale === 'en' ? 'Platform' : 'Nền tảng'}
          title={t('featuresTitle')}
          action={
            <Link href="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-petroleum hover:text-navy">
              {locale === 'en' ? 'Sign in to explore' : 'Đăng nhập để khám phá'} <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="mt-10 grid gap-px bg-navy-100 rounded-sm overflow-hidden ring-1 ring-navy-100 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, key }) => (
            <div key={key} className="group bg-white p-6 lg:p-7 transition-colors hover:bg-surface">
              <div className="h-11 w-11 inline-flex items-center justify-center rounded-sm bg-navy text-white">
                <Icon size={18} />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">{t(`feature${key}Title`)}</h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{t(`feature${key}Desc`)}</p>
              <div className="mt-5 h-[2px] w-8 bg-ddsRed transition-all group-hover:w-12" />
            </div>
          ))}
        </div>
      </section>

      {/* ───── ODOO SPOTLIGHT ─────────────────────────────────────── */}
      <section className="bg-white border-y border-navy-100">
        <div className="container-app py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <p className="eyebrow-accent">Odoo ERP</p>
              <h2 className="mt-3 text-display-md font-display text-navy tracking-supertight">
                {locale === 'en'
                  ? 'Built on Odoo. Accessed through one secure portal.'
                  : 'Xây dựng trên Odoo. Truy cập qua một cổng bảo mật duy nhất.'}
              </h2>
              <p className="mt-4 text-ink-muted leading-relaxed">
                {locale === 'en'
                  ? 'DDS OneWork is the front layer to Odoo ERP — sign in once, then jump into the modules you need, scoped to your role and department.'
                  : 'DDS OneWork là lớp giao tiếp phía trước của Odoo ERP — đăng nhập một lần và truy cập các module phù hợp vai trò, phòng ban của bạn.'}
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-y-2 text-sm text-ink">
                {['Accounting','Sales','Purchase','Inventory','HR','Documents','Approvals','CRM','Fleet','Reporting'].map((m) => (
                  <li key={m} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-ddsRed" />
                    <span className="font-medium">{m}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <OdooAccessButton size="lg" variant="red" />
                <Link href="/erp"><Button size="lg" variant="outline-dark" shape="sharp">{locale === 'en' ? 'ERP Access Center' : 'Trung tâm ERP'}</Button></Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative rounded-sm overflow-hidden ring-1 ring-navy-100">
                <div className="aspect-[16/10] bg-gradient-to-br from-navy via-petroleum to-navy-700 relative">
                  <div className="absolute inset-0 bg-dot-grid opacity-25" />
                  <div className="absolute inset-0 p-6 lg:p-10 grid grid-cols-3 gap-3 content-center">
                    {['Accounting','Sales','Purchase','Inventory','HR','Documents','Approvals','CRM','Reporting'].map((m, i) => (
                      <div key={m} className="rounded-sm bg-white/[0.06] backdrop-blur ring-1 ring-white/10 p-3 text-white">
                        <div className={[
                          'h-1 w-6 mb-2',
                          i % 3 === 0 ? 'bg-ddsBlue' : i % 3 === 1 ? 'bg-ddsGreen' : 'bg-ddsRed',
                        ].join(' ')} />
                        <p className="text-[12px] font-semibold">{m}</p>
                        <p className="text-[10px] uppercase tracking-wider text-white/55">Odoo</p>
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 px-6 lg:px-10 py-4 bg-navy-900/80 backdrop-blur border-t border-white/10 flex items-center justify-between text-white">
                    <span className="text-[11px] uppercase tracking-[0.15em] text-white/65">odoo19.ddspetro.com</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-energy"><span className="dot bg-energy animate-pulse" /> Live</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── CTA STRIP ─────────────────────────────────────────── */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 -z-0 bg-dds-radial opacity-60" />
        <div className="container-app relative py-16 lg:py-20 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow-accent !text-white before:bg-energy">{locale === 'en' ? 'Get started' : 'Bắt đầu'}</p>
            <h2 className="mt-3 text-display-md font-display text-white tracking-supertight">
              {locale === 'en' ? 'One secure gateway to the entire DDS workplace.' : 'Một cổng truy cập bảo mật cho toàn bộ DDS.'}
            </h2>
            <p className="mt-3 max-w-2xl text-white/75">
              {locale === 'en'
                ? 'Sign in to access Odoo ERP, department tools, announcements, and DDS culture.'
                : 'Đăng nhập để truy cập Odoo ERP, công cụ phòng ban, thông báo và văn hóa DDS.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link href="/login"><Button size="lg" variant="red" shape="sharp" className="gap-2"><LogIn size={16} />{t('ctaLogin')}</Button></Link>
            <OdooAccessButton size="lg" variant="outline-light" label={t('ctaErp')} />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
