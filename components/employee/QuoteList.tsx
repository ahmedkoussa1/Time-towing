import { StatusBadge } from '@/components/admin/QuoteTable';

interface QuoteRow {
  id: string;
  customerName: string;
  vehicleYear?: number | null;
  vehicleMake: string;
  vehicleModel: string;
  estimatedPrice: number;
  status: string;
  createdAt: Date;
}

export function EmployeeQuoteList({ quotes }: { quotes: QuoteRow[] }) {
  return (
    <div className="rounded-lg border border-line bg-card overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-line bg-card/50">
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">العميل</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">المركبة</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">السعر التقديري</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الحالة</th>
            <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">التاريخ</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-line">
          {quotes.map((q) => (
            <tr key={q.id} className="hover:bg-card/50 transition">
              <td className="px-4 py-3 text-ink font-medium">{q.customerName}</td>
              <td className="px-4 py-3 text-ink text-muted">{q.vehicleYear} {q.vehicleMake} {q.vehicleModel}</td>
              <td className="px-4 py-3 text-ink">${Number(q.estimatedPrice || 0).toLocaleString()}</td>
              <td className="px-4 py-3"><StatusBadge status={q.status} /></td>
              <td className="px-4 py-3 text-ink text-muted">{new Date(q.createdAt).toLocaleDateString('ar-SA')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!quotes.length && (
        <div className="rounded-lg border border-line bg-card p-8 text-center text-muted">لا توجد طلبات عرض موكلة إليك.</div>
      )}
    </div>
  );
}
