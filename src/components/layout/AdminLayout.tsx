import { Header } from './Header';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="admin" />
      <div className="flex flex-1">
        <Sidebar variant="admin" />
        <main className="flex-1 container-app py-6">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
