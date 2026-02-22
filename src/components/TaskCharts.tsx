import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Task } from '@/types/task';
import { useMemo } from 'react';

interface TaskChartsProps {
  tasks: Task[];
}

const STATUS_COLORS = ['hsl(30, 12%, 70%)', 'hsl(12, 76%, 58%)', 'hsl(152, 60%, 42%)'];
const PRIORITY_COLORS = ['hsl(0, 72%, 56%)', 'hsl(38, 92%, 50%)', 'hsl(152, 60%, 42%)'];

export function TaskCharts({ tasks }: TaskChartsProps) {
  const statusData = useMemo(() => [
    { name: 'To Do', value: tasks.filter(t => t.status === 'todo').length },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'in_progress').length },
    { name: 'Done', value: tasks.filter(t => t.status === 'done').length },
  ], [tasks]);

  const priorityData = useMemo(() => [
    { name: 'High', value: tasks.filter(t => t.priority === 'high').length },
    { name: 'Medium', value: tasks.filter(t => t.priority === 'medium').length },
    { name: 'Low', value: tasks.filter(t => t.priority === 'low').length },
  ], [tasks]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-xl border bg-card p-5 shadow-card">
        <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">By Status</h3>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie data={statusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={2} stroke="hsl(var(--card))">
              {statusData.map((_, i) => <Cell key={i} fill={STATUS_COLORS[i]} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px' }} />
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
      </div>

      <div className="rounded-xl border bg-card p-5 shadow-card">
        <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">By Priority</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={priorityData} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', fontSize: '13px' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {priorityData.map((_, i) => <Cell key={i} fill={PRIORITY_COLORS[i]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
