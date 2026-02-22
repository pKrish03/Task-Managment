import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ListTodo, AlertTriangle, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface StatsProps {
  stats: {
    total: number;
    done: number;
    inProgress: number;
    todo: number;
    overdue: number;
    progress: number;
  };
}

export function StatsOverview({ stats }: StatsProps) {
  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: ListTodo, color: 'text-foreground' },
    { label: 'Completed', value: stats.done, icon: CheckCircle2, color: 'text-priority-low' },
    { label: 'In Progress', value: stats.inProgress, icon: Clock, color: 'text-primary' },
    { label: 'Overdue', value: stats.overdue, icon: AlertTriangle, color: 'text-destructive' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="rounded-xl border bg-card p-4 shadow-card"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{card.label}</span>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
            <p className="mt-2 font-heading text-2xl font-bold text-card-foreground">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.35 }}
        className="rounded-xl border bg-card p-5 shadow-card"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="font-heading font-semibold text-sm text-card-foreground">Overall Progress</span>
          </div>
          <span className="text-sm font-semibold text-primary">{stats.progress}%</span>
        </div>
        <Progress value={stats.progress} className="h-2.5" />
      </motion.div>
    </div>
  );
}
