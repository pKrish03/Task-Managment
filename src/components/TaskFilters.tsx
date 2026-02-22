import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Priority, TaskStatus } from '@/types/task';

interface TaskFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  filterPriority: Priority | 'all';
  onPriorityChange: (v: Priority | 'all') => void;
  filterStatus: TaskStatus | 'all';
  onStatusChange: (v: TaskStatus | 'all') => void;
}

export function TaskFilters({ search, onSearchChange, filterPriority, onPriorityChange, filterStatus, onStatusChange }: TaskFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="pl-10"
        />
      </div>
      <div className="flex gap-2">
        <Select value={filterPriority} onValueChange={v => onPriorityChange(v as Priority | 'all')}>
          <SelectTrigger className="w-[130px]">
            <SlidersHorizontal className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="high">🔴 High</SelectItem>
            <SelectItem value="medium">🟡 Medium</SelectItem>
            <SelectItem value="low">🟢 Low</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={v => onStatusChange(v as TaskStatus | 'all')}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="todo">To Do</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="done">Done</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
