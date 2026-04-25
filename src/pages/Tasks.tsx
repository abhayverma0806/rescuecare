import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { TaskCard } from '../components/tasks/TaskCard';
import { CreateTaskModal } from '../components/tasks/CreateTaskModal';
import { TaskDetailModal } from '../components/tasks/TaskDetailModal';
import { useTasks } from '../contexts/TaskContext';

export function Tasks() {
  const { tasks, assignTask, createTask } = useTasks();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesFilter = filter === 'All' || task.status === filter.toLowerCase();
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || task.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, searchQuery]);

  const handleAssign = (taskId: number) => {
    assignTask(taskId);
  };

  const handleCreateTask = (newTask: any) => {
    createTask(newTask);
    setCreateModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full relative min-h-screen pb-24 animate-in fade-in duration-500">
      
      {/* Premium Filter Bar */}
      <div className="glass-card p-4 rounded-2xl mb-6 sticky top-4 z-30 flex flex-col lg:flex-row gap-4 justify-between items-center shadow-lg border-slate-200 dark:border-white/10">
        <div className="relative w-full lg:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40 group-focus-within:text-primary-start transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search tasks by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-slate-900 dark:text-white/90 placeholder-slate-400 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-start focus:border-transparent transition-all duration-300 shadow-inner"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
          {['All', 'Open', 'Assigned', 'Completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                filter === f 
                ? 'bg-gradient-to-r from-primary-start to-primary-end text-gray-900 dark:text-white shadow-lg' 
                : 'glass-card text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-gray-900 dark:text-white hover:bg-slate-100 dark:hover:bg-gray-100 dark:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
          
          <div className="h-8 w-px bg-slate-200 dark:bg-white/10 mx-2 hidden lg:block"></div>
          
          <select className="glass-input appearance-none bg-white dark:bg-[#0F172A]/80 text-sm py-2 px-4 !pr-8 min-w-[140px] cursor-pointer">
            <option value="newest">Sort: Newest</option>
            <option value="urgent">Sort: Most Urgent</option>
            <option value="nearest">Sort: Nearest</option>
          </select>
        </div>
      </div>

      {/* Task Grid */}
      <div id="tour-assign-task" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onAssign={handleAssign}
              onViewDetails={(t: any) => setSelectedTask(t)}
            />
          ))
        ) : (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
             <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-4 border border-slate-200 dark:border-white/10">
               <Search className="text-slate-300 dark:text-white/20" size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-800 dark:text-white/80">No tasks found</h3>
             <p className="text-slate-500 dark:text-white/40 mt-2">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setCreateModalOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-primary-start to-secondary-start rounded-full flex items-center justify-center text-gray-900 dark:text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:shadow-[0_0_50px_rgba(99,102,241,0.8)] transition-shadow z-40 group"
      >
        <span className="absolute inset-0 rounded-full animate-ping bg-primary-start opacity-40"></span>
        <Plus size={24} className="relative z-10 group-hover:rotate-90 transition-transform duration-300" />
      </motion.button>

      {/* Modals */}
      {isCreateModalOpen && (
        <CreateTaskModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setCreateModalOpen(false)} 
          onSubmit={handleCreateTask} 
        />
      )}
      
      {selectedTask && (
        <TaskDetailModal 
          task={selectedTask}
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          onAssign={handleAssign}
        />
      )}
    </div>
  );
}
