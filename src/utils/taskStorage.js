const STORAGE_KEY = 'taskflow_tasks_v1';
const VALID_PRIORITIES = new Set(['Low', 'Medium', 'High']);

/**
 * Generates a unique ID for each task using crypto.randomUUID with a safe fallback.
 */
export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Validates and normalizes a raw task object loaded from Local Storage.
 */
function sanitizeTask(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!title) return null;

  const priority = VALID_PRIORITIES.has(raw.priority) ? raw.priority : 'Medium';
  const dueDate =
    typeof raw.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.dueDate)
      ? raw.dueDate
      : '';

  const createdAt =
    typeof raw.createdAt === 'string' && !Number.isNaN(Date.parse(raw.createdAt))
      ? raw.createdAt
      : new Date().toISOString();

  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id : generateTaskId(),
    title,
    description: typeof raw.description === 'string' ? raw.description.trim() : '',
    priority,
    dueDate,
    completed: Boolean(raw.completed),
    createdAt,
  };
}

/**
 * Safely loads tasks from Local Storage.
 * Returns an empty array if storage is unavailable, empty, or contains invalid JSON.
 */
export function loadTasks() {
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) return [];

    const parsed = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return [];

    return parsed.map(sanitizeTask).filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * Safely persists tasks to Local Storage.
 */
export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

/**
 * Formats an ISO timestamp into a readable date string (e.g., "Dec 20, 2026").
 */
export function formatCreatedDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/**
 * Formats a YYYY-MM-DD due date string without timezone drift.
 */
export function formatDueDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/**
 * Determines whether a pending task's due date is overdue or due today.
 */
export function getDueDateStatus(dateStr, completed) {
  if (!dateStr || completed || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return 'normal';
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const due = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (due.getTime() < today.getTime()) return 'overdue';
  if (due.getTime() === today.getTime()) return 'today';
  return 'normal';
}
