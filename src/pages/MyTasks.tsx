import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import { CheckCircle, Clock, AlertCircle, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function MyTasks() {
  const { user, loading: authLoading } = useAuth();
  const { tasks, updateTaskStatus } = useTasks();
  const [activeTab, setActiveTab] = useState<'assigned' | 'created'>('assigned');

  // Show loading state while auth is loading
  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-white/60">Loading...</div>
      </div>
    );
  }

  // If no user is logged in, show message
  if (!user) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Please Login</h1>
        <p className="text-gray-500 dark:text-white/60">You need to be logged in to view your tasks.</p>
      </div>
    );
  }

  // Filter tasks assigned to current user
  const assignedTasks = tasks.filter(task => task.assignedTo === user.id);
  
  // Filter tasks created by current user
  const createdTasks = tasks.filter(task => task.createdBy === user.id);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Open';
      case 'assigned': return 'Assigned';
      case 'in_progress': return 'In Progress';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getNextStatus = (currentStatus: string): string | null => {
    switch (currentStatus) {
      case 'assigned': return 'in_progress';
      case 'in_progress': return 'completed';
      default: return null;
    }
  };

  const handleUpdateStatus = async (taskId: string, currentStatus: string) => {
    const nextStatus = getNextStatus(currentStatus);
    if (nextStatus) {
      await updateTaskStatus(taskId, nextStatus as any);
    }
  };

  const renderTaskCard = (task: any) => (
    <div key={task.id} className="p-4 rounded-xl bg-white shadow-sm dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10 hover:border-purple-500/30 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {getStatusIcon(task.status)}
          <span className="text-sm text-gray-500 dark:text-white/60">{getStatusText(task.status)}</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs border ${getUrgencyColor(task.urgencyLevel)}`}>
          {task.urgencyLevel.toUpperCase()}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{task.title}</h3>
      <p className="text-gray-500 dark:text-white/60 text-sm mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-white/60 text-xs">
            {task.skillRequired}
          </span>
        </div>
        
        {activeTab === 'assigned' && task.status !== 'completed' && getNextStatus(task.status) && (
          <button
            onClick={() => handleUpdateStatus(task.id, task.status)}
            className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-gray-900 dark:text-white text-sm hover:shadow-lg transition-all"
          >
            {task.status === 'assigned' ? 'Start Task' : 'Mark Complete'}
          </button>
        )}
        
        {activeTab === 'assigned' && task.status === 'completed' && (
          <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm">
            Completed ✓
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
        My Tasks
      </h1>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('assigned')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'assigned'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-gray-900 dark:text-white'
              : 'text-gray-500 dark:text-white/60 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/10'
          }`}
        >
          Assigned to Me ({assignedTasks.length})
        </button>
        <button
          onClick={() => setActiveTab('created')}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === 'created'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-gray-900 dark:text-white'
              : 'text-gray-500 dark:text-white/60 hover:text-gray-900 dark:text-white hover:bg-gray-100 dark:bg-white/10'
          }`}
        >
          Created by Me ({createdTasks.length})
        </button>
      </div>

      {/* Task List */}
      <div className="grid md:grid-cols-2 gap-4">
        {activeTab === 'assigned' && (
          assignedTasks.length > 0 ? (
            assignedTasks.map(renderTaskCard)
          ) : (
            <div className="col-span-2 text-center py-12 text-gray-400 dark:text-white/40">
              No tasks assigned to you yet.
            </div>
          )
        )}

        {activeTab === 'created' && (
          createdTasks.length > 0 ? (
            createdTasks.map(renderTaskCard)
          ) : (
            <div className="col-span-2 text-center py-12 text-gray-400 dark:text-white/40">
              You haven't created any tasks yet.
            </div>
          )
        )}
      </div>
    </div>
  );
}
