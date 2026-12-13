import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { EmployeeSidebar } from '@/components/employee/Sidebar';
import { EmployeeTopbar } from '@/components/employee/Topbar';

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  return (
    <div className="flex h-screen bg-bg">
      <EmployeeSidebar session={session} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <EmployeeTopbar session={session} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-bg">{children}</main>
      </div>
    </div>
  );
}
