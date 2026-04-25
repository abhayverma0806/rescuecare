import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

interface Task {
  id: string;
  title: string;
  description: string;
  skillRequired: string;
  latitude: number;
  longitude: number;
  locationAddress: string;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'assigned' | 'in_progress' | 'completed';
  assignedTo: string | null;
  createdBy: string;
  createdAt: string;
}

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  assignTask: (taskId: string, volunteerId: string) => Promise<void>;
  updateTaskStatus: (taskId: string, status: Task['status']) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Mock tasks data
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Medical Supply Distribution',
    description: 'Deliver urgent medical supplies to downtown triage center. Includes PPE, masks, gloves, and first aid kits.',
    skillRequired: 'Medical',
    latitude: 40.7128,
    longitude: -74.0060,
    locationAddress: 'Downtown Medical Center, 123 Main St',
    urgencyLevel: 'critical',
    status: 'in_progress',
    assignedTo: 'user-1',  // Assigned to current user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Food Distribution',
    description: 'Help distribute MREs, water bottles, and emergency food supplies to displaced residents at community center.',
    skillRequired: 'Logistics',
    latitude: 40.7150,
    longitude: -74.0100,
    locationAddress: 'Community Center, 456 Oak Ave',
    urgencyLevel: 'high',
    status: 'assigned',
    assignedTo: 'user-1',  // Assigned to current user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Search & Rescue Area 4',
    description: 'Join search party sweeping collapsed structures in Sector 4. Need experienced rescue personnel.',
    skillRequired: 'Search & Rescue',
    latitude: 40.7180,
    longitude: -74.0080,
    locationAddress: 'Zone A, Sector 4',
    urgencyLevel: 'critical',
    status: 'assigned',
    assignedTo: 'user-2',  // Assigned to other user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Traffic Coordination',
    description: 'Direct emergency vehicles through blocked intersections on 5th Ave. Manage traffic flow and clear routes.',
    skillRequired: 'Communication',
    latitude: 40.7200,
    longitude: -74.0120,
    locationAddress: '5th Ave & Main St',
    urgencyLevel: 'high',
    status: 'open',
    assignedTo: null,
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'First Aid Station Setup',
    description: 'Assist in setting up tents, cots, and medical equipment for temporary first aid station near evacuation center.',
    skillRequired: 'First Aid',
    latitude: 40.7080,
    longitude: -74.0040,
    locationAddress: 'Evacuation Center, 789 Pine St',
    urgencyLevel: 'medium',
    status: 'assigned',
    assignedTo: 'user-1',  // Assigned to current user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Debris Clearing',
    description: 'Clear fallen trees, debris, and damaged structures from main access roads to allow emergency vehicle passage.',
    skillRequired: 'Fire Fighting',
    latitude: 40.7220,
    longitude: -74.0150,
    locationAddress: 'Highway 101, Mile marker 42',
    urgencyLevel: 'high',
    status: 'completed',
    assignedTo: 'user-1',  // Assigned to current user (completed)
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Emergency Shelter Management',
    description: 'Help organize shelter operations, register displaced families, and distribute blankets and hygiene kits.',
    skillRequired: 'Logistics',
    latitude: 40.7100,
    longitude: -74.0020,
    locationAddress: 'Red Cross Shelter, 321 Elm St',
    urgencyLevel: 'medium',
    status: 'open',
    assignedTo: null,
    createdBy: 'user-1',  // Created by current user
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Water Purification Unit',
    description: 'Set up and monitor water purification systems to provide clean drinking water to affected areas.',
    skillRequired: 'Medical',
    latitude: 40.7250,
    longitude: -74.0180,
    locationAddress: 'Water Treatment Facility',
    urgencyLevel: 'critical',
    status: 'open',
    assignedTo: null,
    createdBy: 'user-1',  // Created by current user
    createdAt: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'Damage Assessment',
    description: 'Conduct rapid damage assessment of buildings and infrastructure. Report findings to command center.',
    skillRequired: 'Search & Rescue',
    latitude: 40.7140,
    longitude: -74.0090,
    locationAddress: 'Zone B',
    urgencyLevel: 'high',
    status: 'assigned',
    assignedTo: 'user-1',  // Assigned to current user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '10',
    title: 'Pet Rescue Operations',
    description: 'Help locate, rescue, and transport displaced pets to temporary animal shelter.',
    skillRequired: 'Search & Rescue',
    latitude: 40.7160,
    longitude: -74.0070,
    locationAddress: 'Residential Area C',
    urgencyLevel: 'medium',
    status: 'open',
    assignedTo: null,
    createdBy: 'user-3',
    createdAt: new Date().toISOString(),
  },
  {
    id: '11',
    title: 'Communication Relay Setup',
    description: 'Set up emergency communication relays and ham radio stations for areas with cellular outages.',
    skillRequired: 'Communication',
    latitude: 40.7300,
    longitude: -74.0200,
    locationAddress: 'Hilltop Radio Tower',
    urgencyLevel: 'high',
    status: 'open',
    assignedTo: null,
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '12',
    title: 'Mental Health Support',
    description: 'Provide psychological first aid and emotional support to affected families and children.',
    skillRequired: 'First Aid',
    latitude: 40.7130,
    longitude: -74.0050,
    locationAddress: 'Counseling Center',
    urgencyLevel: 'medium',
    status: 'assigned',
    assignedTo: 'user-1',  // Assigned to current user
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
  },
];

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [loading, setLoading] = useState(false);

  const createTask = async (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
    toast.success('Task created successfully!');
  };

  const assignTask = async (taskId: string, volunteerId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: 'assigned', assignedTo: volunteerId }
        : task
    ));
    toast.success('Task assigned successfully!');
  };

  const updateTaskStatus = async (taskId: string, status: Task['status']) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: status } : task
    ));
    toast.success(`Task status updated to ${status}`);
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      loading,
      createTask,
      assignTask,
      updateTaskStatus,
    }}>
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
