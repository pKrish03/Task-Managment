import { motion } from 'framer-motion';
import { useTaskContext } from '@/contexts/TaskContext';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Users, CheckCircle2, ListTodo } from 'lucide-react';

export default function Team() {
  const { team, allTasks } = useTaskContext();

  const memberStats = team.map(member => {
    const assigned = allTasks.filter(t => t.assignedTo === member.id);
    const completed = assigned.filter(t => t.status === 'done').length;
    const total = assigned.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { ...member, assigned: total, completed, percentage };
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Team</h1>
          <p className="text-sm text-muted-foreground mt-1">{team.length} team members</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {memberStats.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border bg-card p-5 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-lg">
                {member.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-card-foreground truncate">{member.name}</h3>
                <p className="text-xs text-muted-foreground truncate">{member.email}</p>
              </div>
              <Badge variant="outline" className={member.role === 'admin' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-muted text-muted-foreground'}>
                {member.role}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <ListTodo className="h-3.5 w-3.5" />
                  <span>Tasks assigned</span>
                </div>
                <span className="font-medium text-card-foreground">{member.assigned}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Completed</span>
                </div>
                <span className="font-medium text-priority-low">{member.completed}</span>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Completion rate</span>
                  <span className="font-medium text-card-foreground">{member.percentage}%</span>
                </div>
                <Progress value={member.percentage} className="h-2" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
