import { PublicLayout } from '@/components/layout/PublicLayout';

export default function TermsPage() {
  return (
    <PublicLayout>
      <div className="container-app py-10 max-w-3xl">
        <h1 className="text-2xl font-bold text-navy">Terms / Điều khoản sử dụng</h1>
        <div className="card mt-5 space-y-3 text-sm">
          <p><strong>EN:</strong> DDS OneWork is provided for authorized DDS Group employees and approved external users. By signing in you agree to follow DDS Group&apos;s information security policy, acceptable-use rules, and applicable law. Misuse, unauthorized access, credential sharing, or data extraction is prohibited and may result in disciplinary or legal action.</p>
          <p><strong>VI:</strong> DDS OneWork chỉ dành cho nhân sự DDS Group và người dùng được phê duyệt. Khi đăng nhập, bạn đồng ý tuân thủ chính sách an ninh thông tin, quy định sử dụng và pháp luật hiện hành. Hành vi sử dụng sai mục đích, truy cập trái phép, chia sẻ tài khoản hoặc trích xuất dữ liệu là bị nghiêm cấm và có thể bị xử lý kỷ luật hoặc pháp lý.</p>
        </div>
      </div>
    </PublicLayout>
  );
}
