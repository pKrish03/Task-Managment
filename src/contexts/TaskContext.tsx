import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { Task, Priority, TaskStatus, TeamMember } from '@/types/task';
import { useAuth } from './AuthContext';
import { ref, set, onValue, push, update, remove, get } from 'firebase/database';
import { db } from '@/lib/firebase';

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
  const { user } = useAuth();
  
  const [tasks, setTasks] = useState<Task[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [activities, setActivities] = useState<{ action: string; task: string; time: string }[]>([]);

  // Firebase real-time listener for team members
  useEffect(() => {
    const usersRef = ref(db, 'users');
    const unsubscribeTeam = onValue(usersRef, (snapshot) => {
      const fetched: TeamMember[] = [];
      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();
        fetched.push({
          id: childSnapshot.key as string,
          name: data.name,
          email: data.email,
          role: data.role
        });
      });
      setTeam(fetched);
    });

    return () => unsubscribeTeam();
  }, []);

  // Firebase real-time listener for tasks
  useEffect(() => {
    const tasksRef = ref(db, 'tasks');
    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const fetched: Task[] = [];
      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();
        // If user is admin, show all tasks. Otherwise show only own tasks
        if (user?.role === 'admin' || data.userId === user?.id) {
          fetched.push({ id: childSnapshot.key as string, ...data });
        }
      });
      setTasks(fetched);
    });

    return () => unsubscribe();
  }, [user]);

  const addTask = useCallback(async (task: Omit<Task, 'id' | 'createdAt'>) => {
    if (!user) return;
    const tasksRef = ref(db, 'tasks');
    const newTaskRef = push(tasksRef);
    // Filter out undefined values for Firebase
    const taskData = { ...task };
    if (!taskData.assignedTo) delete taskData.assignedTo;
    await set(newTaskRef, { ...taskData, userId: user.id, createdAt: new Date().toISOString().split('T')[0] });
    setActivities(prev => [{ action: 'Created', task: task.title, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  }, [user]);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    await update(ref(db, 'tasks/' + id), updates);
    const taskName = tasks.find(t => t.id === id)?.title || '';
    setActivities(prev => [{ action: 'Updated', task: taskName, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
  }, [tasks]);

  const deleteTask = useCallback(async (id: string) => {
    const taskName = tasks.find(t => t.id === id)?.title || '';
    await remove(ref(db, 'tasks/' + id));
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

