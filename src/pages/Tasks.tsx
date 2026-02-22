import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTaskContext } from '@/contexts/TaskContext';
import { TaskCard } from '@/components/TaskCard';
import { TaskDialog } from '@/components/TaskDialog';
import { TaskFilters } from '@/components/TaskFilters';
import { Task } from '@/types/task';

export default function Tasks() {
  const {
    tasks, search, setSearch,
    filterPriority, setFilterPriority,
    filterStatus, setFilterStatus,
    addTask, updateTask, deleteTask, team,
  } = useTaskContext();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  const handleEdit = (task: Task) => { setEditTask(task); setDialogOpen(true); };
  const handleClose = () => { setDialogOpen(false); setEditTask(null); };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Tasks</h1>
          <p className="text-sm text-muted-foreground mt-1">{tasks.length} task{tasks.length !== 1 ? 's' : ''} found</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-1.5" /> Add Task
        </Button>
      </div>

      <TaskFilters
        search={search} onSearchChange={setSearch}
        filterPriority={filterPriority} onPriorityChange={setFilterPriority}
        filterStatus={filterStatus} onStatusChange={setFilterStatus}
      />

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task, i) => (
            <TaskCard
              key={task.id} task={task} index={i}
              onDelete={deleteTask} onEdit={handleEdit}
              onStatusChange={(id, status) => updateTask(id, { status })}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center">
            <p className="text-muted-foreground">No tasks found</p>
            <Button variant="outline" size="sm" className="mt-3" onClick={() => setDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-1.5" /> Create one
            </Button>
          </motion.div>
        )}
      </div>

      <TaskDialog
        open={dialogOpen} onClose={handleClose}
        onSubmit={addTask} editTask={editTask} onUpdate={updateTask}
        teamMembers={team}
      />
    </div>
  );
}
