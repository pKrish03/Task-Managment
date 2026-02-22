import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, Legend } from 'recharts';
import { useTaskContext } from '@/contexts/TaskContext';

const STATUS_COLORS = ['hsl(30, 12%, 70%)', 'hsl(12, 76%, 58%)', 'hsl(152, 60%, 42%)'];
const PRIORITY_COLORS = ['hsl(0, 72%, 56%)', 'hsl(38, 92%, 50%)', 'hsl(152, 60%, 42%)'];

export default function Analytics() {
  const { allTasks } = useTaskContext();

  const statusData = useMemo(() => [
    { name: 'To Do', value: allTasks.filter(t => t.status === 'todo').length },
    { name: 'In Progress', value: allTasks.filter(t => t.status === 'in_progress').length },
    { name: 'Completed', value: allTasks.filter(t => t.status === 'done').length },
  ], [allTasks]);

  const priorityData = useMemo(() => [
    { name: 'High', value: allTasks.filter(t => t.priority === 'high').length },
    { name: 'Medium', value: allTasks.filter(t => t.priority === 'medium').length },
    { name: 'Low', value: allTasks.filter(t => t.priority === 'low').length },
  ], [allTasks]);

  const weeklyData = useMemo(() => [
    { day: 'Mon', completed: 3, created: 5 },
    { day: 'Tue', completed: 5, created: 4 },
    { day: 'Wed', completed: 2, created: 6 },
    { day: 'Thu', completed: 7, created: 3 },
    { day: 'Fri', completed: 4, created: 5 },
    { day: 'Sat', completed: 1, created: 1 },
    { day: 'Sun', completed: 0, created: 2 },
  ], []);

  const monthlyData = useMemo(() => [
    { month: 'Sep', productivity: 65 },
    { month: 'Oct', productivity: 72 },
    { month: 'Nov', productivity: 68 },
    { month: 'Dec', productivity: 78 },
    { month: 'Jan', productivity: 85 },
    { month: 'Feb', productivity: 82 },
  ], []);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Team performance insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie - Task Distribution */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border bg-card p-5 shadow-card">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Task Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={2} stroke="hsl(var(--card))">
                {statusData.map((_, i) => <Cell key={i} fill={STATUS_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px', background: 'hsl(var(--card))' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {statusData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[i] }} />
                {d.name} ({d.value})
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bar - Priority */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl border bg-card p-5 shadow-card">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">By Priority</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={priorityData} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px', background: 'hsl(var(--card))' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {priorityData.map((_, i) => <Cell key={i} fill={PRIORITY_COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar - Weekly Productivity */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-xl border bg-card p-5 shadow-card">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Weekly Productivity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px', background: 'hsl(var(--card))' }} />
              <Legend />
              <Bar dataKey="completed" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="created" fill="hsl(12, 76%, 58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Line - Monthly Performance */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-xl border bg-card p-5 shadow-card">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Monthly Performance Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px', background: 'hsl(var(--card))' }} />
              <Line type="monotone" dataKey="productivity" stroke="hsl(12, 76%, 58%)" strokeWidth={2.5} dot={{ fill: 'hsl(12, 76%, 58%)', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
