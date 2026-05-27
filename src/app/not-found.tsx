import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="vi">
      <body className="min-h-screen flex items-center justify-center bg-surface text-ink">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-navy">404</h1>
          <p className="mt-2 text-ink-muted">Page not found / Không tìm thấy trang</p>
          <Link href="/vi" className="mt-4 inline-block text-petroleum hover:underline">← Home</Link>
        </div>
      </body>
    </html>
  );
}
