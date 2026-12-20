import { useState, useCallback, useRef } from 'react';
import {
  ListTodo,
  CheckCircle2,
  Clock,
  Flag,
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { useTasks } from './hooks/useTasks';

const NAV_TITLES = {
  dashboard: 'Tasks Overview',
  all: 'All Tasks',
  pending: 'Pending Tasks',
  completed: 'Completed Tasks',
  priority: 'High Priority Tasks',
};

export default function App() {
  const {
    tasks,
    filteredTasks,
    stats,
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    sortBy,
    setSortBy,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
  } = useTasks();

  const [activeNav, setActiveNav] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modal state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Delete confirmation dialog state
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Toast notifications state
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = toastTimersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      const timer = setTimeout(() => {
        dismissToast(id);
      }, 3500);
      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const handleSelectNav = useCallback(
    (navId, filterId) => {
      setActiveNav(navId);
      setActiveFilter(filterId);
    },
    [setActiveFilter]
  );

  const handleFilterChange = useCallback(
    (filterId) => {
      setActiveFilter(filterId);
      if (filterId === 'pending') setActiveNav('pending');
      else if (filterId === 'completed') setActiveNav('completed');
      else if (filterId === 'high') setActiveNav('priority');
      else if (activeNav !== 'dashboard') setActiveNav('all');
    },
    [activeNav, setActiveFilter]
  );

  const handleOpenCreateModal = useCallback(() => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  }, []);

  const handleCloseTaskModal = useCallback(() => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  }, []);

  const handleSaveTask = useCallback(
    (taskData) => {
      if (editingTask) {
        updateTask(editingTask.id, taskData);
        showToast('Task updated successfully.', 'success');
      } else {
        addTask(taskData);
        showToast('Task created successfully.', 'success');
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
    },
    [editingTask, updateTask, addTask, showToast]
  );

  const handleToggleComplete = useCallback(
    (id) => {
      const target = tasks.find((t) => t.id === id);
      toggleTaskCompletion(id);
      if (target) {
        showToast(
          target.completed ? 'Task moved back to pending.' : 'Task marked as completed.',
          target.completed ? 'info' : 'success'
        );
      }
    },
    [tasks, toggleTaskCompletion, showToast]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!taskToDelete) return;
    deleteTask(taskToDelete.id);
    setTaskToDelete(null);
    showToast('Task deleted.', 'danger');
  }, [taskToDelete, deleteTask, showToast]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('all');
    setActiveNav('dashboard');
  }, [setSearchQuery, setActiveFilter]);

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        stats={stats}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 flex min-h-screen flex-col">
        <Header
          onAddTask={handleOpenCreateModal}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 space-y-6">
          {/* Statistics Dashboard */}
          <section aria-label="Task statistics">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total Tasks"
                value={stats.total}
                subtext={
                  stats.total === 0
                    ? 'No tasks created yet'
                    : `${completionRate}% overall completion`
                }
                icon={ListTodo}
                accent="indigo"
                onClick={() => handleSelectNav('all', 'all')}
              />
              <StatCard
                label="Completed Tasks"
                value={stats.completed}
                subtext={
                  stats.completed === 0
                    ? 'No tasks completed yet'
                    : 'Finished and archived'
                }
                icon={CheckCircle2}
                accent="emerald"
                onClick={() => handleSelectNav('completed', 'completed')}
              />
              <StatCard
                label="Pending Tasks"
                value={stats.pending}
                subtext={
                  stats.pending === 0
                    ? 'All caught up!'
                    : 'In progress or scheduled'
                }
                icon={Clock}
                accent="amber"
                onClick={() => handleSelectNav('pending', 'pending')}
              />
              <StatCard
                label="High Priority Tasks"
                value={stats.highPriority}
                subtext={
                  stats.highPriority === 0
                    ? 'No urgent tasks right now'
                    : 'Requires prompt attention'
                }
                icon={Flag}
                accent="rose"
                onClick={() => handleSelectNav('priority', 'high')}
              />
            </div>
          </section>

          {/* Task Management Section */}
          <section aria-label="Task management" className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold text-slate-900">
                  {NAV_TITLES[activeNav] || 'Tasks'}
                </h2>
                <span className="inline-flex items-center rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
                  {filteredTasks.length}
                </span>
              </div>

              <div className="w-full sm:max-w-xs md:max-w-sm">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
            </div>

            <FilterBar
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            <TaskList
              tasks={filteredTasks}
              totalTaskCount={tasks.length}
              hasActiveFilters={Boolean(searchQuery.trim() || activeFilter !== 'all')}
              onToggleComplete={handleToggleComplete}
              onEdit={handleOpenEditModal}
              onDelete={setTaskToDelete}
              onAddTask={handleOpenCreateModal}
              onClearFilters={handleClearFilters}
            />
          </section>
        </main>
      </div>

      {/* Create / Edit Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        task={editingTask}
        onSave={handleSaveTask}
        onClose={handleCloseTaskModal}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={
          taskToDelete
            ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Task"
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
