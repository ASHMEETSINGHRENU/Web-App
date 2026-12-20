export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'indigo',
  onClick,
}) {
  const accentStyles = {
    indigo: {
      iconBg: 'bg-indigo-50 text-indigo-600',
      ring: 'hover:border-indigo-200',
    },
    emerald: {
      iconBg: 'bg-emerald-50 text-emerald-600',
      ring: 'hover:border-emerald-200',
    },
    amber: {
      iconBg: 'bg-amber-50 text-amber-600',
      ring: 'hover:border-amber-200',
    },
    rose: {
      iconBg: 'bg-rose-50 text-rose-600',
      ring: 'hover:border-rose-200',
    },
  };

  const styles = accentStyles[accent] || accentStyles.indigo;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 text-left shadow-2xs transition-all duration-150 hover:shadow-sm ${styles.ring} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${styles.iconBg}`}
        >
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-3">
        <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {value}
        </p>
        {subtext && (
          <p className="mt-1 text-xs text-slate-400 truncate">{subtext}</p>
        )}
      </div>
    </button>
  );
}
