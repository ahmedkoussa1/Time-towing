import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'info' | 'success' | 'warning' | 'danger';

interface AlertProps {
  variant?: Variant;
  title?: string;
  className?: string;
  children?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  info: 'border-blue-500/30 bg-blue-500/10 text-blue-100',
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-accent/30 bg-accent/10 text-accent',
  danger: 'border-danger/30 bg-danger/10 text-danger',
};

const variantIcons: Record<Variant, ReactNode> = {
  info: <Info size={18} strokeWidth={2} />,
  success: <CheckCircle size={18} strokeWidth={2} />,
  warning: <AlertTriangle size={18} strokeWidth={2} />,
  danger: <AlertCircle size={18} strokeWidth={2} />,
};

export function Alert({ variant = 'info', title, className, children }: AlertProps) {
  return (
    <div className={`flex items-start gap-3 rounded-lg border px-4 py-3 ${variantClasses[variant]} ${className || ''}`}>
      {variantIcons[variant]}
      <div className="text-sm leading-relaxed">
        {title ? <div className="font-semibold mb-1">{title}</div> : null}
        {children}
      </div>
    </div>
  );
}
