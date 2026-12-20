import { useState, useEffect, useMemo, useCallback } from 'react';
import { loadTasks, saveTasks, generateTaskId } from '../utils/taskStorage';

const PRIORITY_RANK = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/**
 * Custom hook encapsulating all task CRUD operations, Local Storage persistence,
 * statistics calculation, and combined search / filter / sort logic.
 */
export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Persist tasks to Local Storage whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback(({ title, description, priority, dueDate }) => {
    const newTask = {
      id: generateTaskId(),
      title: title.trim(),
      description: (description || '').trim(),
      priority: priority || 'Medium',
      dueDate: dueDate || '',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: updates.title.trim(),
              description: (updates.description || '').trim(),
              priority: updates.priority,
              dueDate: updates.dueDate || '',
            }
          : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTaskCompletion = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const stats = useMemo(() => {
    let completed = 0;
    let pending = 0;
    let highPriority = 0;
    let mediumPriority = 0;
    let lowPriority = 0;

    for (const task of tasks) {
      if (task.completed) {
        completed += 1;
      } else {
        pending += 1;
      }
      if (task.priority === 'High') highPriority += 1;
      else if (task.priority === 'Medium') mediumPriority += 1;
      else if (task.priority === 'Low') lowPriority += 1;
    }

    return {
      total: tasks.length,
      completed,
      pending,
      highPriority,
      mediumPriority,
      lowPriority,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      // Apply category / status / priority filter
      switch (activeFilter) {
        case 'pending':
          if (task.completed) return false;
          break;
        case 'completed':
          if (!task.completed) return false;
          break;
        case 'high':
          if (task.priority !== 'High') return false;
          break;
        case 'medium':
          if (task.priority !== 'Medium') return false;
          break;
        case 'low':
          if (task.priority !== 'Low') return false;
          break;
        case 'all':
        default:
          break;
      }

      // Apply search query across title and description
      if (query) {
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDescription = task.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDescription) return false;
      }

      return true;
    });

    // Apply sorting without mutating original array
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

        case 'dueDate': {
          // Tasks with due dates come first, sorted earliest to latest
          if (a.dueDate && b.dueDate) {
            const diff = a.dueDate.localeCompare(b.dueDate);
            if (diff !== 0) return diff;
          } else if (a.dueDate) {
            return -1;
          } else if (b.dueDate) {
            return 1;
          }
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }

        case 'priority': {
          const rankDiff = (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
          if (rankDiff !== 0) return rankDiff;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }

        case 'newest':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [tasks, searchQuery, activeFilter, sortBy]);

  return {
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
  };
}
