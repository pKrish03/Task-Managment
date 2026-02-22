import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, LayoutDashboard, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTasks } from '@/hooks/useTasks';
import { TaskCard } from '@/components/TaskCard';
import { TaskDialog } from '@/components/TaskDialog';
import { TaskCharts } from '@/components/TaskCharts';
import { StatsOverview } from '@/components/StatsOverview';
import { TaskFilters } from '@/components/TaskFilters';
import { Task } from '@/types/task';

const Index = () => {
  const {
    tasks, allTasks, stats,
    search, setSearch,
    filterPriority, setFilterPriority,
    filterStatus, setFilterStatus,
    addTask, updateTask, deleteTask,
  } = useTasks();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [showCharts, setShowCharts] = useState(false);

  const handleEdit = (task: Task) => {
    setEditTask(task);
    setDialogOpen(true);
  };

  const handleClose = () => {
    setDialogOpen(false);
    setEditTask(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-heading text-lg font-bold text-foreground leading-none">TaskFlow</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Smart Task Management</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCharts(!showCharts)}
              className="hidden sm:flex"
            >
              <BarChart3 className="h-4 w-4 mr-1.5" />
              {showCharts ? 'Hide' : 'Show'} Analytics
            </Button>
            <Button size="sm" onClick={() => setDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-1.5" />
              New Task
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-8">
        <StatsOverview stats={stats} />

        <AnimatePresence>
          {showCharts && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TaskCharts tasks={allTasks} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold text-foreground">Tasks</h2>
            <span className="text-sm text-muted-foreground">{tasks.length} result{tasks.length !== 1 ? 's' : ''}</span>
          </div>

          <TaskFilters
            search={search}
            onSearchChange={setSearch}
            filterPriority={filterPriority}
            onPriorityChange={setFilterPriority}
            filterStatus={filterStatus}
            onStatusChange={setFilterStatus}
          />

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {tasks.map((task, i) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={i}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                  onStatusChange={(id, status) => updateTask(id, { status })}
                />
              ))}
            </AnimatePresence>

            {tasks.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center"
              >
                <p className="text-muted-foreground">No tasks found</p>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => setDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-1.5" /> Create one
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <TaskDialog
        open={dialogOpen}
        onClose={handleClose}
        onSubmit={addTask}
        editTask={editTask}
        onUpdate={updateTask}
      />
    </div>
  );
};

export default Index;
