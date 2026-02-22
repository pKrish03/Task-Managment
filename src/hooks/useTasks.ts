import { useState, useMemo, useCallback } from 'react';
import { Task, Priority, TaskStatus } from '@/types/task';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design system architecture',
    description: 'Create component library with consistent tokens',
    priority: 'high',
    status: 'done',
    deadline: '2026-02-20',
    createdAt: '2026-02-15',
  },
  {
    id: '2',
    title: 'Implement authentication flow',
    description: 'Set up login, signup and session management',
    priority: 'high',
    status: 'in_progress',
    deadline: '2026-02-25',
    createdAt: '2026-02-16',
  },
  {
    id: '3',
    title: 'Build dashboard analytics',
    description: 'Charts and progress tracking for team metrics',
    priority: 'medium',
    status: 'todo',
    deadline: '2026-02-28',
    createdAt: '2026-02-17',
  },
  {
    id: '4',
    title: 'Write unit tests',
    description: 'Add test coverage for core business logic',
    priority: 'low',
    status: 'todo',
    deadline: '2026-03-05',
    createdAt: '2026-02-18',
  },
  {
    id: '5',
    title: 'API integration layer',
    description: 'Connect frontend to backend endpoints',
    priority: 'medium',
    status: 'in_progress',
    deadline: '2026-02-27',
    createdAt: '2026-02-17',
  },
  {
    id: '6',
    title: 'Mobile responsive polish',
    description: 'Ensure all views work on mobile devices',
    priority: 'low',
    status: 'todo',
    deadline: '2026-03-10',
    createdAt: '2026-02-19',
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt'>) => {
    setTasks(prev => [...prev, { ...task, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0] }]);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
      const matchPriority = filterPriority === 'all' || t.priority === filterPriority;
      const matchStatus = filterStatus === 'all' || t.status === filterStatus;
      return matchSearch && matchPriority && matchStatus;
    });
  }, [tasks, search, filterPriority, filterStatus]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;
    const todo = tasks.filter(t => t.status === 'todo').length;
    const high = tasks.filter(t => t.priority === 'high').length;
    const medium = tasks.filter(t => t.priority === 'medium').length;
    const low = tasks.filter(t => t.priority === 'low').length;
    const overdue = tasks.filter(t => t.status !== 'done' && new Date(t.deadline) < new Date()).length;
    const progress = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, inProgress, todo, high, medium, low, overdue, progress };
  }, [tasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    stats,
    search, setSearch,
    filterPriority, setFilterPriority,
    filterStatus, setFilterStatus,
    addTask, updateTask, deleteTask,
  };
}
