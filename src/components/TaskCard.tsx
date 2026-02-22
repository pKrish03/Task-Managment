import { motion } from 'framer-motion';
import { Task } from '@/types/task';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Trash2, Edit2, Clock, ArrowRight } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
  index: number;
}

const priorityConfig = {
  high: { label: 'High', className: 'bg-priority-high/10 text-priority-high border-priority-high/20' },
  medium: { label: 'Medium', className: 'bg-priority-medium/10 text-priority-medium border-priority-medium/20' },
  low: { label: 'Low', className: 'bg-priority-low/10 text-priority-low border-priority-low/20' },
};

const statusConfig = {
  todo: { label: 'To Do', className: 'bg-muted text-muted-foreground' },
  in_progress: { label: 'In Progress', className: 'bg-primary/10 text-primary' },
  done: { label: 'Done', className: 'bg-priority-low/10 text-priority-low' },
};

const nextStatus: Record<Task['status'], Task['status']> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: 'todo',
};

export function TaskCard({ task, onDelete, onEdit, onStatusChange, index }: TaskCardProps) {
  const deadline = new Date(task.deadline);
  const isOverdue = isPast(deadline) && task.status !== 'done';
  const isDueToday = isToday(deadline);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`group relative rounded-xl border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover ${task.status === 'done' ? 'opacity-70' : ''}`}
    >
      {/* Priority indicator bar */}
      <div className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full ${
        task.priority === 'high' ? 'bg-priority-high' : task.priority === 'medium' ? 'bg-priority-medium' : 'bg-priority-low'
      }`} />

      <div className="ml-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className={`font-heading font-semibold text-card-foreground leading-tight ${task.status === 'done' ? 'line-through' : ''}`}>
              {task.title}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{task.description}</p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => onEdit(task)}>
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onDelete(task.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className={priorityConfig[task.priority].className}>
            {priorityConfig[task.priority].label}
          </Badge>
          <button onClick={() => onStatusChange(task.id, nextStatus[task.status])} className="inline-flex">
            <Badge variant="outline" className={`${statusConfig[task.status].className} cursor-pointer hover:opacity-80 transition-opacity`}>
              {statusConfig[task.status].label}
              <ArrowRight className="ml-1 h-3 w-3" />
            </Badge>
          </button>
          <div className={`flex items-center gap-1 text-xs ml-auto ${isOverdue ? 'text-destructive font-medium' : isDueToday ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
            {isOverdue ? <Clock className="h-3 w-3" /> : <Calendar className="h-3 w-3" />}
            {isOverdue ? 'Overdue' : isDueToday ? 'Due today' : format(deadline, 'MMM d')}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
