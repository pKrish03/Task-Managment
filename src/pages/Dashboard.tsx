import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Activity, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTaskContext } from '@/contexts/TaskContext';
import { StatsOverview } from '@/components/StatsOverview';
import { TaskDialog } from '@/components/TaskDialog';

export default function Dashboard() {
  const { stats, recentActivities, allTasks } = useTaskContext();
  const [dialogOpen, setDialogOpen] = useState(false);
  const { addTask } = useTaskContext();

  const upcomingTasks = allTasks
    .filter(t => t.status !== 'done')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Overview of your team's productivity</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" /> Quick Add Task
        </Button>
      </div>

      <StatsOverview stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="rounded-xl border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="font-heading font-semibold text-sm text-card-foreground">Recent Activity</h3>
          </div>
          {recentActivities.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">No recent activities yet</p>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((a, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="font-medium text-card-foreground">{a.action}</span>{' '}
                    <span className="text-muted-foreground truncate">"{a.task}"</span>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-xl border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-accent" />
            <h3 className="font-heading font-semibold text-sm text-card-foreground">Upcoming Deadlines</h3>
          </div>
          {upcomingTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">All tasks are completed!</p>
          ) : (
            <div className="space-y-3">
              {upcomingTasks.map(t => {
                const isOverdue = new Date(t.deadline) < new Date();
                return (
                  <div key={t.id} className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`h-2 w-2 rounded-full shrink-0 ${t.priority === 'high' ? 'bg-priority-high' : t.priority === 'medium' ? 'bg-priority-medium' : 'bg-priority-low'}`} />
                      <span className="truncate text-card-foreground">{t.title}</span>
                    </div>
                    <span className={`text-xs shrink-0 ${isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
                      {isOverdue ? 'Overdue' : t.deadline}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>

      <TaskDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onSubmit={addTask} />
    </div>
  );
}
