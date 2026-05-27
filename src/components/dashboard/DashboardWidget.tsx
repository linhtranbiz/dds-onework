import { cn } from '@/lib/utils/cn';

export function DashboardWidget({ title, action, children, className }: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('card', className)}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="section-title">{title}</h3>
        {action}
      </div>
      <div>{children}</div>
    </section>
  );
}
