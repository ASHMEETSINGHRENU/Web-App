import { CheckCircle2, Info, Trash2, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    container: 'border-emerald-200/90 bg-white text-slate-800',
    icon: 'text-emerald-600',
    IconComponent: CheckCircle2,
  },
  danger: {
    container: 'border-rose-200/90 bg-white text-slate-800',
    icon: 'text-rose-600',
    IconComponent: Trash2,
  },
  info: {
    container: 'border-indigo-200/90 bg-white text-slate-800',
    icon: 'text-indigo-600',
    IconComponent: Info,
  },
};

export default function Toast({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)]"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const variant = VARIANT_STYLES[toast.type] || VARIANT_STYLES.success;
        const Icon = variant.IconComponent;

        return (
          <div
            key={toast.id}
            role="status"
            className={`toast-enter pointer-events-auto flex items-center justify-between gap-3 rounded-xl border px-4 py-3 shadow-lg ${variant.container}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon className={`h-4.5 w-4.5 shrink-0 ${variant.icon}`} aria-hidden="true" />
              <p className="text-sm font-medium truncate">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
