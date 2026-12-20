import {
  LayoutDashboard,
  ListTodo,
  Clock,
  CheckCircle2,
  Flag,
  X,
  CheckSquare,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, filter: 'all' },
  { id: 'all', label: 'All Tasks', icon: ListTodo, filter: 'all' },
  { id: 'pending', label: 'Pending Tasks', icon: Clock, filter: 'pending' },
  { id: 'completed', label: 'Completed Tasks', icon: CheckCircle2, filter: 'completed' },
  { id: 'priority', label: 'Priority Tasks', icon: Flag, filter: 'high' },
];

export default function Sidebar({
  activeNav,
  onSelectNav,
  stats,
  isMobileOpen,
  onCloseMobile,
}) {
  const getCount = (id) => {
    switch (id) {
      case 'all':
        return stats.total;
      case 'pending':
        return stats.pending;
      case 'completed':
        return stats.completed;
      case 'priority':
        return stats.highPriority;
      default:
        return null;
    }
  };

  const completionPct =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200/80">
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
            <CheckSquare className="h-4.5 w-4.5" strokeWidth={2.25} />
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">
            TaskFlow
          </span>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          const count = getCount(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNav(item.id, item.filter);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isActive
                  ? 'bg-indigo-50/90 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-indigo-600'
                      : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                />
                <span>{item.label}</span>
              </span>

              {count !== null && (
                <span
                  className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-medium tabular-nums ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/70'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Productivity progress card */}
      <div className="p-4 border-t border-slate-100">
        <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200/70">
          <div className="flex items-center justify-between text-xs font-medium mb-2">
            <span className="text-slate-600">Completion rate</span>
            <span className="text-slate-900 tabular-nums font-semibold">
              {completionPct}%
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={completionPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall task completion progress"
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            {stats.total === 0
              ? 'Add your first task to start tracking.'
              : `${stats.completed} of ${stats.total} task${stats.total === 1 ? '' : 's'} completed`}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile drawer overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
