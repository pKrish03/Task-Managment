import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { Task, Priority, TaskStatus, TeamMember } from '@/types/task';
import { useAuth } from './AuthContext';

const TASKS_KEY = 'wappzo-tasks';
const TEAM_KEY = 'wappzo-team';

const DEFAULT_TEAM: TeamMember[] = [
  { id: '1', name: 'Hirav Patel', email: 'hirav@wappzo.com', role: 'admin' },
  { id: '2', name: 'Krish Patel', email: 'krish@wappzo.com', role: 'member' },
  { id: '3', name: 'Riya Shah', email: 'riya@wappzo.com', role: 'member' },
  { id: '4', name: 'Arjun Mehta', email: 'arjun@wappzo.com', role: 'member' },
  { id: '5', name: 'Neha Desai', email: 'neha@wappzo.com', role: 'member' },
];

const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Design system architecture', description: 'Create component library with consistent tokens', priority: 'high', status: 'done', deadline: '2026-02-20', createdAt: '2026-02-15', assignedTo: '2' },
  { id: '2', title: 'Implement authentication flow', description: 'Set up login, signup and session management', priority: 'high', status: 'in_progress', deadline: '2026-02-25', createdAt: '2026-02-16', assignedTo: '2' },
  { id: '3', title: 'Build dashboard analytics', description: 'Charts and progress tracking for team metrics', priority: 'medium', status: 'todo', deadline: '2026-02-28', createdAt: '2026-02-17', assignedTo: '3' },
  { id: '4', title: 'Write unit tests', description: 'Add test coverage for core business logic', priority: 'low', status: 'todo', deadline: '2026-03-05', createdAt: '2026-02-18', assignedTo: '4' },
  { id: '5', title: 'API integration layer', description: 'Connect frontend to backend endpoints', priority: 'medium', status: 'in_progress', deadline: '2026-02-27', createdAt: '2026-02-17', assignedTo: '1' },
  { id: '6', title: 'Mobile responsive polish', description: 'Ensure all views work on mobile devices', priority: 'low', status: 'todo', deadline: '2026-03-10', createdAt: '2026-02-19', assignedTo: '5' },
  { id: '7', title: 'Client presentation deck', description: 'Prepare slides for project showcase', priority: 'high', status: 'todo', deadline: '2026-02-24', createdAt: '2026-02-20', assignedTo: '3' },
  { id: '8', title: 'Database optimization', description: 'Improve query performance for reports', priority: 'medium', status: 'done', deadline: '2026-02-18', createdAt: '2026-02-10', assignedTo: '1' },
];

interface TaskContextType {
  tasks: Task[];
  allTasks: Task[];
  team: TeamMember[];
  stats: {
    total: number; done: number; inProgress: number; todo: number;
    high: number; medium: number; low: number; overdue: number; progress: number;
  };
  search: string; setSearch: (v: string) => void;
  filterPriority: Priority | 'all'; setFilterPriority: (v: Priority | 'all') => void;
  filterStatus: TaskStatus | 'all'; setFilterStatus: (v: TaskStatus | 'all') => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  recentActivities: { action: string; task: string; time: string }[];
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(TASKS_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });
  const [team] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem(TEAM_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_TEAM;
  });
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [activities, setActivities] = useState<{ action: string; task: string; time: string }[]>([]);

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask = { ...task, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0] };
    setTasks(prev => [...prev, newTask]);
    setActivities(prev => [{ action: 'Created', task: task.title, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    const taskName = tasks.find(t => t.id === id)?.title || '';
    setActivities(prev => [{ action: 'Updated', task: taskName, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  }, [tasks]);

  const deleteTask = useCallback((id: string) => {
    const taskName = tasks.find(t => t.id === id)?.title || '';
    setTasks(prev => prev.filter(t => t.id !== id));
    setActivities(prev => [{ action: 'Deleted', task: taskName, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  }, [tasks]);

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

  return (
    <TaskContext.Provider value={{
      tasks: filteredTasks, allTasks: tasks, team, stats,
      search, setSearch, filterPriority, setFilterPriority,
      filterStatus, setFilterStatus,
      addTask, updateTask, deleteTask,
      recentActivities: activities,
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
