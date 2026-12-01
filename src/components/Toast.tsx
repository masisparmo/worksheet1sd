import { CheckCircle2 } from 'lucide-react';
import type { ToastState } from '../hooks/useToast';

interface ToastProps {
  toast: ToastState;
}

export function Toast({ toast }: ToastProps) {
  if (!toast.visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
    >
      <CheckCircle2
        className="h-4 w-4 shrink-0 text-emerald-400"
        aria-hidden="true"
      />
      <span>{toast.message}</span>
    </div>
  );
}
