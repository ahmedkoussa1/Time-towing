'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  User,
  LogOut,
} from 'lucide-react';

interface Item {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface EmployeeSidebarProps {
  session: { fullName: string; role: string };
}

const EMPLOYEE_ITEMS: Item[] = [
  { name: 'لوحة المعلومات', href: '/employee', icon: LayoutDashboard },
  { name: 'طلبات العرض', href: '/employee/quotes', icon: FileText },
  { name: 'مهامي', href: '/employee/tasks', icon: ClipboardList },
];

export function EmployeeSidebar({ session }: EmployeeSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-line bg-card">
      <div className="px-6 py-6 border-b border-line">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-ink font-bold text-xs">T</div>
          <span className="font-bold text-ink text-sm">Time Towing</span>
        </div>
        <p className="mt-2 text-xs text-muted">لوحة العامل</p>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {EMPLOYEE_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${active ? 'bg-primary text-ink' : 'text-muted hover:bg-card/50 hover:text-ink'}`}
            >
              <item.icon size={18} strokeWidth={2} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-4 border-t border-line">
        <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
          {session.fullName}
        </div>
        <div className="text-xs text-muted">{session.role}</div>
      </div>
    </aside>
  );
}
