import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'react-hot-toast';
import { mockTasks, mockUser } from '../mockData';

export interface Task {
  id: number;
  title: string;
  description: string;
  urgency: string;
  status: string;
  skill: string;
  distance: string;
  lat: number;
  lng: number;
  progress: number;
  assignedTo?: string;
  createdBy?: string;
  assignedBy?: string;
  assignedAt?: string;
  timeline?: { status: string; time: string }[];
}

interface TaskContextType {
  tasks: Task[];
  currentUser: typeof mockUser;
  assignTask: (taskId: number) => void;
  updateTaskStatus: (taskId: number, newStatus: string, newProgress: number, note?: string) => void;
  createTask: (task: Omit<Task, 'id' | 'status' | 'progress' | 'timeline'>) => void;
  resetTasks: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const currentUser = mockUser;

  const assignTask = (taskId: number) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          status: 'assigned',
          assignedTo: currentUser.id,
          assignedBy: currentUser.id,
          assignedAt: new Date().toISOString(),
          progress: 25,
          timeline: [...(task.timeline || []), { status: 'assigned', time: 'Just now' }]
        };
      }
      return task;
    }));
    toast.success('Task assigned to you!');
  };

  const updateTaskStatus = (taskId: number, newStatus: string, newProgress: number, note?: string) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          status: newStatus,
          progress: newProgress,
          timeline: [...(task.timeline || []), { status: newStatus, time: 'Just now' }]
        };
      }
      return task;
    }));
    toast.success(`Task status updated to ${newStatus.replace('_', ' ')}!`);
  };

  const createTask = (taskData: Omit<Task, 'id' | 'status' | 'progress' | 'timeline'>) => {
    const newTask: Task = {
      ...taskData,
      id: Math.max(...tasks.map(t => t.id)) + 1,
      status: 'open',
      progress: 0,
      createdBy: currentUser.id,
      timeline: [{ status: 'created', time: 'Just now' }]
    };
    setTasks([newTask, ...tasks]);
    toast.success('New task created successfully!');
  };

  const resetTasks = () => {
    setTasks(mockTasks);
    toast.success('Demo data restored successfully!');
  };

  return (
    <TaskContext.Provider value={{ tasks, currentUser, assignTask, updateTaskStatus, createTask, resetTasks }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
