import { PublicLayout } from '@/components/layout/PublicLayout';
import { useLocale } from 'next-intl';

export default function PrivacyPage() {
  // Using a client-safe locale read for static page
  return (
    <PublicLayout>
      <div className="container-app py-10 max-w-3xl prose-sm">
        <h1 className="text-2xl font-bold text-navy">Privacy / Chính sách riêng tư</h1>
        <p className="muted mt-2">DDS Group — Internal portal privacy summary.</p>
        <div className="card mt-5 space-y-3 text-sm">
          <p><strong>EN:</strong> DDS OneWork collects only the minimum data required to operate as an internal employee portal: corporate identity, authentication state, audit trails, and content you submit (tickets, requests, announcements). Data is processed for legitimate business operations and is not sold to third parties.</p>
          <p><strong>VI:</strong> DDS OneWork chỉ thu thập dữ liệu tối thiểu cần thiết để vận hành cổng nội bộ: thông tin định danh nhân viên, trạng thái xác thực, nhật ký audit, và nội dung bạn gửi (ticket, yêu cầu, thông báo). Dữ liệu được xử lý cho mục đích vận hành hợp pháp và không bán cho bên thứ ba.</p>
          <p>Contact / Liên hệ: <a href={`mailto:${process.env.NEXT_PUBLIC_HELPDESK_EMAIL || 'it.helpdesk@ddspetro.com'}`} className="text-petroleum hover:underline">{process.env.NEXT_PUBLIC_HELPDESK_EMAIL || 'it.helpdesk@ddspetro.com'}</a></p>
        </div>
      </div>
    </PublicLayout>
  );
}
