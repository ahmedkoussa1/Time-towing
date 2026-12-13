import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { updateQuoteStatus, deleteQuote } from '@/lib/actions/quotes';

const statusConfig: Record<string, { label: string; color: string }> = {
  PENDING: { label: 'قيد الانتظار', color: 'border-accent/20 bg-accent/10 text-accent' },
  ACCEPTED: { label: 'مقبول', color: 'border-blue-500/20 bg-blue-500/10 text-blue-500' },
  REJECTED: { label: 'مرفوض', color: 'border-danger/20 bg-danger/10 text-danger' },
  COMPLETED: { label: 'مكتمل', color: 'border-success/20 bg-success/10 text-success' },
  CANCELLED: { label: 'ملغي', color: 'border-muted/20 bg-muted/10 text-muted' },
};

export function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.PENDING;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-semibold ${cfg.color}`}>
      {status === 'COMPLETED' ? <CheckCircle2 size={12} strokeWidth={2} /> : status === 'PENDING' ? <Clock size={12} strokeWidth={2} /> : <XCircle size={12} strokeWidth={2} />}
      {cfg.label}
    </span>
  );
}

interface QuoteRow {
  id: string;
  customerName: string;
  customerPhone: string;
  vehicleYear?: number | null;
  vehicleMake: string;
  vehicleModel: string;
  serviceName?: string | null;
  estimatedPrice: number;
  status: string;
  createdAt: Date;
}

interface QuoteTableProps {
  quotes: QuoteRow[];
  onStatusChange?: (id: string, status: string) => void;
}

export function QuoteTable({ quotes }: QuoteTableProps) {
  return (
    <div className="rounded-lg border border-line bg-card overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-line bg-card/50">
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">العميل</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">المركبة</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الخدمة</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">السعر التقديري</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الحالة</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">التاريخ</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3 text-right">الإجراءات</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-line">
          {quotes.map((q) => (
            <tr key={q.id} className="hover:bg-card/50 transition">
              <td className="px-4 py-3 text-ink">
                <div className="font-medium">{q.customerName}</div>
                <div className="text-xs text-muted">{q.customerPhone}</div>
              </td>
              <td className="px-4 py-3 text-ink">
                {q.vehicleYear} {q.vehicleMake} {q.vehicleModel}
              </td>
              <td className="px-4 py-3 text-ink text-muted">{q.serviceName || '—'}</td>
              <td className="px-4 py-3 text-ink">${Number(q.estimatedPrice || 0).toLocaleString()}</td>
              <td className="px-4 py-3">
                <StatusBadge status={q.status} />
              </td>
              <td className="px-4 py-3 text-ink text-muted">{new Date(q.createdAt).toLocaleDateString('ar-SA')}</td>
              <td className="px-4 py-3 text-right">
                <form action={async (fd: FormData) => { await updateQuoteStatus(fd); }} className="flex w-full gap-1">
                  <input type="hidden" name="id" value={q.id} />
                  <select name="status" className="flex-1 rounded border border-line px-2 py-1 text-xs text-ink bg-card focus:border-primary">
                    {['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED'].map((s) => (
                      <option key={s} value={s} selected={s === q.status}>
                        {statusConfig[s].label}
                      </option>
                    ))}
                  </select>
                  <button type="submit" className="rounded px-2 py-1 text-xs text-muted hover:text-ink transition">تحديث</button>
                </form>
                <form action={async (fd: FormData) => { await deleteQuote(fd); }} className="mt-1 w-full" onSubmit={(e) => { if (!confirm('تأكيد حذف الطلب؟')) e.preventDefault(); }}>
                  <input type="hidden" name="id" value={q.id} />
                  <button type="submit" className="w-full rounded border border-danger/50 px-2 py-1 text-xs text-danger hover:bg-danger/10 transition">حذف</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
