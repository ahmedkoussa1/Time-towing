'use client';

import { usePathname } from 'next/navigation';
import { updateTaskStatus } from '@/lib/actions/tasks';
import { CheckCircle2, Clock } from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; icon?: React.ReactNode }> = {
  OPEN: { label: 'مفتوحة', color: 'border-muted/20 bg-muted/10 text-muted' },
  IN_PROGRESS: { label: 'قيد التنفيذ', color: 'border-blue-500/20 bg-blue-500/10 text-blue-500', icon: <Clock size={12} strokeWidth={2} /> },
  COMPLETED: { label: 'مكتملة', color: 'border-success/20 bg-success/10 text-success', icon: <CheckCircle2 size={12} strokeWidth={2} /> },
  CANCELLED: { label: 'ملغاة', color: 'border-danger/20 bg-danger/10 text-danger' },
};

interface TaskRow {
  id: string;
  title: string;
  description?: string | null;
  quoteNumber?: string | null;
  status: string;
  priority: string;
  dueDate?: Date | null;
}

export function EmployeeTaskList({ tasks }: { tasks: TaskRow[] }) {
  const pathname = usePathname();

  return (
    <div className="space-y-3">
      {tasks.map((t) => {
        const cfg = statusConfig[t.status] || statusConfig.OPEN;
        return (
          <div key={t.id} className="rounded-lg border border-line bg-card p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-ink">{t.title}</h3>
              <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${cfg.color}`}>
                {cfg.icon} {cfg.label}
              </span>
            </div>
            {t.description && <p className="text-sm text-muted mb-3">{t.description}</p>}
            {t.quoteNumber && (
              <div className="text-xs text-muted mb-3">الطلب المرتبط: <span className="text-ink font-medium">{t.quoteNumber}</span></div>
            )}
            <form action={async (fd: FormData) => { await updateTaskStatus(fd); }} className="flex items-center gap-2">
              <input type="hidden" name="id" value={t.id} />
              <select name="status" className="flex-1 rounded border border-line px-2 py-1 text-xs text-ink bg-card focus:border-primary">
                {['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((s) => (
                  <option key={s} value={s} selected={s === t.status}>
                    {statusConfig[s].label}
                  </option>
                ))}
              </select>
              <button type="submit" className="rounded px-3 py-1 text-xs font-semibold bg-primary text-ink hover:bg-primary/90 transition">
                تحديث الحالة
              </button>
            </form>
          </div>
        );
      })}
      {!tasks.length && <div className="rounded-lg border border-line bg-card p-8 text-center text-muted">لا توجد مهام موكلة إليك.</div>}
    </div>
  );
}
