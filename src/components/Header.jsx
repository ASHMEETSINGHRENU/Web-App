import { Plus, Menu, Calendar } from 'lucide-react';

export default function Header({ onAddTask, onOpenMobileMenu }) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
        {/* Left: Mobile menu button + Greeting */}
        <div className="flex items-start gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="mt-0.5 inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Good day!
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Manage your tasks and stay productive.
            </p>
            <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <time dateTime={new Date().toISOString().slice(0, 10)}>
                {formattedDate}
              </time>
            </div>
          </div>
        </div>

        {/* Right: Add Task CTA + User Avatar */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onAddTask}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" strokeWidth={2.25} />
            <span className="hidden sm:inline">Add New Task</span>
            <span className="sm:hidden">New Task</span>
          </button>

          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-semibold text-indigo-700 select-none"
            title="Alex Morgan (Workspace Owner)"
            aria-label="User profile: Alex Morgan"
          >
            AM
          </div>
        </div>
      </div>
    </header>
  );
}
