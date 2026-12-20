import {
  Check,
  Calendar,
  Clock,
  Pencil,
  Trash2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  formatCreatedDate,
  formatDueDate,
  getDueDateStatus,
} from '../utils/taskStorage';

const PRIORITY_STYLES = {
  High: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200/80',
    dot: 'bg-rose-500',
  },
  Medium: {
    badge: 'bg-orange-50 text-orange-700 border-orange-200/80',
    dot: 'bg-orange-500',
  },
  Low: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
};

export default function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
  const dueStatus = getDueDateStatus(task.dueDate, task.completed);
  const formattedDue = formatDueDate(task.dueDate);
  const formattedCreated = formatCreatedDate(task.createdAt);

  return (
    <article
      className={`group rounded-xl border bg-white p-4 sm:p-5 transition-all duration-150 ${
        task.completed
          ? 'border-slate-200/70 bg-slate-50/50'
          : 'border-slate-200/80 shadow-2xs hover:border-slate-300/90 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Completion Checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          aria-pressed={task.completed}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
            task.completed
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 hover:border-emerald-700'
              : 'border-slate-300 bg-white hover:border-indigo-500 hover:bg-indigo-50/50'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </button>

        {/* Task Content */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3
              className={`text-[15px] font-semibold leading-snug break-words ${
                task.completed
                  ? 'text-slate-400 line-through decoration-slate-400'
                  : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>

            {/* Status & Priority Badges */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${priorityStyle.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
                {task.priority}
              </span>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  task.completed
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                    : 'bg-slate-100 text-slate-600 border border-slate-200/80'
                }`}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>

          {task.description && (
            <p
              className={`mt-1.5 text-sm leading-relaxed break-words whitespace-pre-line ${
                task.completed ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Metadata & Actions Row */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
              {/* Due Date */}
              {formattedDue ? (
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    dueStatus === 'overdue'
                      ? 'text-rose-600'
                      : dueStatus === 'today'
                      ? 'text-amber-600'
                      : 'text-slate-500'
                  }`}
                >
                  {dueStatus === 'overdue' ? (
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    Due {formattedDue}
                    {dueStatus === 'overdue' && ' (Overdue)'}
                    {dueStatus === 'today' && ' (Today)'}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>No due date</span>
                </span>
              )}

              {/* Creation Date */}
              {formattedCreated && (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Created {formattedCreated}</span>
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onToggleComplete(task.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  task.completed
                    ? 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                    : 'text-emerald-700 bg-emerald-50/70 hover:bg-emerald-100/80'
                }`}
              >
                {task.completed ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mark Pending</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mark Complete</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Edit "${task.title}"`}
                title="Edit task"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Pencil className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onDelete(task)}
                aria-label={`Delete "${task.title}"`}
                title="Delete task"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
