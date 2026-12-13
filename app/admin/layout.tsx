import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/Sidebar';
import { AdminTopbar } from '@/components/admin/Topbar';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') {
    redirect('/login');
  }
  return (
    <div className="flex h-screen bg-bg">
      <AdminSidebar session={session} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminTopbar session={session} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-bg">{children}</main>
      </div>
    </div>
  );
}
