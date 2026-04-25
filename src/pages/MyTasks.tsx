import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, List, Calendar, Image as ImageIcon, Check, ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useTasks } from '../contexts/TaskContext';

const getStatusColor = (status: string) => {
  switch(status) {
    case 'open': return 'bg-red-500';
    case 'assigned': return 'bg-blue-500';
    case 'in_progress': return 'bg-orange-500';
    case 'completed': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
}

export function MyTasks() {
  const { tasks, currentUser, updateTaskStatus } = useTasks();
  const [activeTab, setActiveTab] = useState('Assigned');
  const [viewMode, setViewMode] = useState('grid');
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const assignedTasks = tasks.filter(t => t.assignedTo === currentUser.id);
  const createdTasks = tasks.filter(t => t.createdBy === currentUser.id);

  const currentList = activeTab === 'Assigned' ? assignedTasks : createdTasks;

  const handleUpdateStatus = (task: any) => {
    setSelectedTask(task);
    setStatusModalOpen(true);
  };

  const submitStatusUpdate = (newStatus: string, newProgress: number) => {
    updateTaskStatus(selectedTask.id, newStatus, newProgress);
    setStatusModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full relative min-h-screen pb-24 animate-in fade-in duration-500">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide pb-2 md:pb-0">
          {['Assigned', 'Created'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center space-x-2 ${activeTab === tab ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="mytasks-active-tab"
                  className="absolute inset-0 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-xl shadow-sm dark:shadow-none"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab} to Me</span>
              <span className="relative z-10 bg-slate-100 dark:bg-black/40 px-2 py-0.5 rounded-full text-xs text-slate-700 dark:text-white/80">
                {tab === 'Assigned' ? assignedTasks.length : createdTasks.length}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 glass-card p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary-start text-white shadow-sm' : 'text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-white'}`}
          >
            <List size={18} />
          </button>
          <button 
            onClick={() => setViewMode('timeline')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'timeline' ? 'bg-primary-start text-white shadow-sm' : 'text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-white'}`}
          >
            <Calendar size={18} />
          </button>
        </div>
      </div>

      {/* Empty State */}
      {currentList.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
          <div className="w-24 h-24 mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-start to-secondary-start rounded-full blur-xl opacity-20"></div>
            <div className="glass-card w-full h-full rounded-full flex items-center justify-center border-slate-200 dark:border-white/20">
              <CheckCircle2 size={40} className="text-slate-300 dark:text-white/40" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">No tasks {activeTab.toLowerCase()}</h2>
          <p className="text-slate-500 dark:text-white/60 mb-8 max-w-md">You currently have no tasks in this list. Head over to the Tasks board to find ways to help.</p>
          <Button variant="primary">Browse Tasks</Button>
        </div>
      )}

      {/* Grid View */}
      {currentList.length > 0 && viewMode === 'grid' && (
        <div id="tour-update-progress" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {currentList.map(task => (
            <Card key={task.id} className="flex flex-col relative overflow-hidden group">
              {/* Progress Background Hint */}
              <div 
                className={`absolute top-0 left-0 h-1 transition-all duration-1000 ${task.status === 'completed' ? 'bg-green-500' : 'bg-gradient-to-r from-primary-start to-secondary-start'}`}
                style={{ width: `${task.progress || 0}%` }}
              ></div>

              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 text-[10px] uppercase tracking-wider rounded-full border font-bold ${
                  task.status === 'completed' ? 'border-green-500/30 text-green-400 bg-green-500/10' :
                  task.status === 'in_progress' ? 'border-orange-500/30 text-orange-400 bg-orange-500/10' :
                  'border-blue-500/30 text-blue-400 bg-blue-500/10'
                }`}>
                  {task.status.replace('_', ' ')}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-white/40 flex items-center"><Clock size={12} className="mr-1"/> {task.status === 'completed' ? 'Done' : '2h remaining'}</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{task.title}</h3>
              
              <div className="mt-auto pt-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600 dark:text-white/60 font-medium">
                    <span>Progress</span>
                    <span>{task.progress || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${task.progress || 0}%` }}
                      transition={{ duration: 1 }}
                      className={`h-full ${getStatusColor(task.status)}`}
                    />
                  </div>
                </div>

                {activeTab === 'Assigned' && task.status !== 'completed' && (
                  <div className="grid grid-cols-2 gap-2">
                    {task.status === 'assigned' && task.assignedTo === currentUser.id && (
                      <Button onClick={() => updateTaskStatus(task.id, 'in_progress', 75)} variant="primary" className="py-2 text-sm">Start Task</Button>
                    )}
                    {task.status === 'in_progress' && task.assignedTo === currentUser.id && (
                      <Button onClick={() => {
                        if (window.confirm("Are you sure you want to mark this task as completed?")) {
                          updateTaskStatus(task.id, 'completed', 100);
                        }
                      }} variant="primary" className="py-2 text-sm bg-green-500 hover:bg-green-600 shadow-green-500/20">Mark Complete</Button>
                    )}
                    <Button variant="glass" className="py-2 text-sm">Add Note</Button>
                  </div>
                )}
                
                {activeTab === 'Created' && (
                  <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/5 pt-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-xs text-slate-600 dark:text-white/60 font-bold border border-slate-200 dark:border-white/20">
                        {task.assignedTo ? task.assignedTo.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <span className="text-xs text-slate-600 dark:text-white/60">{task.assignedTo ? 'Assigned' : 'Unassigned'}</span>
                    </div>
                    <Button variant="glass" className="py-1 px-3 text-xs">Manage</Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Timeline View */}
      {currentList.length > 0 && viewMode === 'timeline' && (
        <div className="max-w-3xl mx-auto w-full py-8">
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary-start/50 before:to-transparent">
            {currentList.map((task) => (
              <div key={task.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-[#0F172A] ${getStatusColor(task.status)} text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10`}>
                  {task.status === 'completed' ? <Check size={16} /> : <Clock size={16} />}
                </div>
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      task.status === 'completed' ? 'text-green-400' :
                      task.status === 'in_progress' ? 'text-orange-400' :
                      'text-blue-400'
                    }`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-white/40">Today</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{task.title}</h3>
                  <div className="w-full bg-slate-200 dark:bg-white/10 rounded-full h-1 mt-3 overflow-hidden">
                    <div className={`h-full ${getStatusColor(task.status)}`} style={{ width: `${task.progress || 0}%` }}></div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Status Update Modal */}
      <AnimatePresence>
        {statusModalOpen && selectedTask && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setStatusModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 dark:bg-[#0F172A]/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card w-full max-w-md relative z-10 border border-slate-200 dark:border-white/20 shadow-2xl p-6"
            >
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Update Status</h2>
              <p className="text-slate-600 dark:text-white/60 text-sm mb-6">{selectedTask.title}</p>

              <div className="space-y-3 mb-6">
                {selectedTask.status === 'assigned' && (
                  <Button onClick={() => submitStatusUpdate('in_progress', 75)} variant="primary" className="w-full flex justify-between items-center py-3">
                    <span>Start Task</span> <ArrowRight size={18} />
                  </Button>
                )}
                {selectedTask.status === 'in_progress' && (
                  <>
                    <Button onClick={() => submitStatusUpdate('in_progress', 50)} variant="glass" className="w-full flex justify-between items-center py-3 hover:bg-white/10 hidden">
                      <span>Mark 50% Complete</span> <ArrowRight size={18} />
                    </Button>
                    <Button onClick={() => {
                        if (window.confirm("Are you sure you want to mark this task as completed?")) {
                          submitStatusUpdate('completed', 100);
                        }
                      }} variant="primary" className="w-full flex justify-between items-center py-3 bg-green-500 hover:bg-green-600 shadow-green-500/20">
                      <span>Mark Completed</span> <CheckCircle2 size={18} />
                    </Button>
                  </>
                )}
              </div>

              <div className="space-y-4">
                <textarea 
                  className="glass-input w-full min-h-[80px] resize-none text-sm placeholder-slate-400 dark:placeholder-white/30 outline-none"
                  placeholder="Add a progress note... (optional)"
                />
                <Button variant="glass" className="w-full border-dashed border-slate-300 dark:border-white/20 text-slate-600 dark:text-white/60 flex items-center justify-center space-x-2">
                  <ImageIcon size={18} />
                  <span>Attach Photo</span>
                </Button>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <Button variant="glass" onClick={() => setStatusModalOpen(false)}>Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
