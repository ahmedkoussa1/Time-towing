import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { StatusBadge } from '@/components/admin/QuoteTable';

export default async function AdminCustomers() {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') redirect('/login');

  const customers = await db.customer.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { quotes: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">العملاء</h1>
          <p className="text-muted text-sm">إدارة قائمة عملاء السحب والنقل.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة العملاء</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-line bg-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-card/50">
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الاسم</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الهاتف</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">البريد الإلكتروني</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">الموقع</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">عدد الطلبات</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">تاريخ الإضافة</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-line">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-card/50 transition">
                    <td className="px-4 py-3 text-ink font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-ink text-muted">{c.phone}</td>
                    <td className="px-4 py-3 text-ink text-muted">{c.email || '—'}</td>
                    <td className="px-4 py-3 text-ink text-muted">{c.address ? `${c.address}, ${c.city}` : c.city}</td>
                    <td className="px-4 py-3 text-ink">{c._count.quotes}</td>
                    <td className="px-4 py-3 text-ink text-muted">{new Date(c.createdAt).toLocaleDateString('ar-SA')}</td>
                  </tr>
                ))}
                {!customers.length && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted">لا توجد عملاء.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
