'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  FileText,
  Users,
  ClipboardList,
  MessageCircle,
  ShieldAlert,
  Settings,
  LogOut,
} from 'lucide-react';

interface Item {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface AdminSidebarProps {
  session: { fullName: string; role: string };
}

const ADMIN_ITEMS: Item[] = [
  { name: 'لوحة التحكم', href: '/admin', icon: LayoutDashboard },
  { name: 'طلبات العرض', href: '/admin/quotes', icon: FileText },
  { name: 'العملاء', href: '/admin/customers', icon: Users },
  { name: 'الموظفون', href: '/admin/employees', icon: Users },
  { name: 'المهام', href: '/admin/tasks', icon: ClipboardList },
  { name: 'الرسائل', href: '/admin/messages', icon: MessageCircle },
  { name: 'سجل العمليات', href: '/admin/audit-logs', icon: ShieldAlert },
  { name: 'الإعدادات', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar({ session }: AdminSidebarProps) {
  const pathname = usePathname();
  const IconMap: Record<string, React.ElementType> = {
    'لوحة التحكم': LayoutDashboard,
    'طلبات العرض': FileText,
    'العملاء': Users,
    'الموظفين': Users,
    'الموظفون': Users,
    'المهام': ClipboardList,
    'الرسائل': MessageCircle,
    'سجل العمليات': ShieldAlert,
    'الإعدادات': Settings,
  };

  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-line bg-card">
      <div className="px-6 py-6 border-b border-line">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-ink font-bold text-xs">T</div>
          <span className="font-bold text-ink text-sm">Time Towing</span>
        </div>
        <p className="mt-2 text-xs text-muted">لوحة الإدارة</p>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {ADMIN_ITEMS.map((item) => {
          const Icon = IconMap[item.name] || item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${active ? 'bg-primary text-ink' : 'text-muted hover:bg-card/50 hover:text-ink'}`}
            >
              <Icon size={18} strokeWidth={2} />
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
