'use client';

import { useEffect, useCallback } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  className?: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, className, children }: ModalProps) {
  if (!open) return null;

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" aria-hidden="true">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-lg border border-line bg-card p-6 shadow-2xl {className || ''}">
        {title && (
          <div className="flex items-center gap-2 mb-5">
            <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-ink">
              M
            </div>
            <h2 className="text-lg font-semibold text-ink">{title}</h2>
          </div>
        )}
        <div className="text-ink">{children}</div>
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-md p-2 text-muted hover:text-ink transition"
          aria-label="إغلاق"
        >
          <X size={20} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
