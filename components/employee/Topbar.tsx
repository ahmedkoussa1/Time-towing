import { LogOut } from 'lucide-react';
import { logoutAction } from '@/lib/actions/auth';
import { Button } from '@/components/ui/Form';
import type { SessionPayload } from '@/types';

interface EmployeeTopbarProps {
  session: SessionPayload;
}

export function EmployeeTopbar({ session }: EmployeeTopbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-card/90 backdrop-blur-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded bg-primary flex items-center justify-center text-ink font-bold text-xs">T</div>
          <h1 className="font-bold text-ink text-lg">Time Towing — العامل</h1>
        </div>
        <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">
            العامل: {session.fullName}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs border border-primary/20">
            {session.role}
          </span>
          <form action={logoutAction} className="ml-2">
            <Button variant="ghost" type="submit">
              <LogOut size={16} strokeWidth={2} className="mr-1" />
              خروج
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
