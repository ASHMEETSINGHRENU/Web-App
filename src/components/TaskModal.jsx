import { useState, useEffect, useRef, useId } from 'react';
import { X, AlertCircle } from 'lucide-react';

const PRIORITIES = [
  {
    value: 'Low',
    label: 'Low',
    activeClass: 'border-emerald-500 bg-emerald-50 text-emerald-700',
  },
  {
    value: 'Medium',
    label: 'Medium',
    activeClass: 'border-orange-500 bg-orange-50 text-orange-700',
  },
  {
    value: 'High',
    label: 'High',
    activeClass: 'border-rose-500 bg-rose-50 text-rose-700',
  },
];

export default function TaskModal({ isOpen, task, onSave, onClose }) {
  const dialogRef = useRef(null);
  const titleInputRef = useRef(null);
  const titleId = useId();
  const titleFieldId = useId();
  const titleErrorId = useId();
  const descFieldId = useId();
  const dueDateFieldId = useId();

  const isEditing = Boolean(task);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [titleError, setTitleError] = useState('');
  const [touchedTitle, setTouchedTitle] = useState(false);

  // Sync form fields when modal opens or switches between create/edit
  useEffect(() => {
    if (isOpen) {
      setTitle(task?.title || '');
      setDescription(task?.description || '');
      setPriority(task?.priority || 'Medium');
      setDueDate(task?.dueDate || '');
      setTitleError('');
      setTouchedTitle(false);
    }
  }, [isOpen, task]);

  // Open / close native <dialog> via showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      // Focus the title input cleanly
      requestAnimationFrame(() => {
        titleInputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native closedby="any" support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const validateTitle = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Please enter a task title.';
    }
    if (trimmed.length > 120) {
      return 'Task title must be 120 characters or fewer.';
    }
    return '';
  };

  const handleTitleChange = (e) => {
    const nextValue = e.target.value;
    setTitle(nextValue);
    if (touchedTitle) {
      setTitleError(validateTitle(nextValue));
    }
  };

  const handleTitleBlur = () => {
    setTouchedTitle(true);
    setTitleError(validateTitle(title));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateTitle(title);
    if (error) {
      setTouchedTitle(true);
      setTitleError(error);
      titleInputRef.current?.focus();
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    });
  };

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    if (isOpen) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleDialogClose}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-slate-200/80 bg-white p-0 text-slate-900 shadow-2xl"
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <h1 id={titleId} className="text-base font-semibold text-slate-900">
          {isEditing ? 'Edit Task' : 'Create New Task'}
        </h1>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Modal Form */}
      <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
        {/* Task Title */}
        <div>
          <label
            htmlFor={titleFieldId}
            className="block text-sm font-medium text-slate-700"
          >
            Task Title <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input
            ref={titleInputRef}
            id={titleFieldId}
            type="text"
            value={title}
            onChange={handleTitleChange}
            onBlur={handleTitleBlur}
            maxLength={120}
            required
            autoFocus
            aria-invalid={titleError ? 'true' : 'false'}
            aria-describedby={titleError ? titleErrorId : undefined}
            placeholder="e.g., Prepare quarterly product roadmap"
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
              titleError
                ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-200 bg-white focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {titleError && (
            <p
              id={titleErrorId}
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{titleError}</span>
            </p>
          )}
        </div>

        {/* Task Description */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor={descFieldId}
              className="block text-sm font-medium text-slate-700"
            >
              Description{' '}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <span className="text-xs text-slate-400 tabular-nums">
              {description.length}/500
            </span>
          </div>
          <textarea
            id={descFieldId}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            placeholder="Add context, milestones, or notes..."
            className="mt-1.5 w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* Priority & Due Date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="block text-sm font-medium text-slate-700">
              Priority
            </span>
            <div
              className="mt-1.5 grid grid-cols-3 gap-2"
              role="radiogroup"
              aria-label="Task priority"
            >
              {PRIORITIES.map((option) => {
                const isSelected = priority === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setPriority(option.value)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isSelected
                        ? option.activeClass
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor={dueDateFieldId}
              className="block text-sm font-medium text-slate-700"
            >
              Due Date
            </label>
            <input
              id={dueDateFieldId}
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 active:bg-indigo-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            {isEditing ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
