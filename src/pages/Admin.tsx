import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Users, LayoutList, CheckCircle, Search, Edit2, Ban, Crown, Trash2, Download, Filter } from 'lucide-react';
import { mockTasks } from '../mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useTasks } from '../contexts/TaskContext';

// Mock Data for Charts
const areaData = [
  { name: 'Mon', created: 40, completed: 24 },
  { name: 'Tue', created: 30, completed: 13 },
  { name: 'Wed', created: 20, completed: 38 },
  { name: 'Thu', created: 27, completed: 39 },
  { name: 'Fri', created: 18, completed: 48 },
  { name: 'Sat', created: 23, completed: 38 },
  { name: 'Sun', created: 34, completed: 43 },
];

const urgencyData = [
  { name: 'Critical', value: 45, color: '#ef4444' },
  { name: 'High', value: 85, color: '#f97316' },
  { name: 'Medium', value: 120, color: '#eab308' },
  { name: 'Low', value: 50, color: '#3b82f6' },
];

const skillsData = [
  { name: 'Medical', value: 120 },
  { name: 'Rescue', value: 98 },
  { name: 'Logistics', value: 86 },
  { name: 'First Aid', value: 65 },
  { name: 'Comm', value: 45 },
];

// Mock Users
const mockUsers = [
  { id: 1, name: 'Alex Chen', email: 'alex@example.com', role: 'Admin', status: 'Active', tasks: 45 },
  { id: 2, name: 'Sarah Miller', email: 'sarah@example.com', role: 'Volunteer', status: 'Busy', tasks: 12 },
  { id: 3, name: 'James Wilson', email: 'james@example.com', role: 'Volunteer', status: 'Active', tasks: 8 },
  { id: 4, name: 'Elena Rodriguez', email: 'elena@example.com', role: 'Volunteer', status: 'Suspended', tasks: 0 },
  { id: 5, name: 'Michael Chang', email: 'mike@example.com', role: 'Moderator', status: 'Active', tasks: 89 },
];

export function Admin() {
  const { resetTasks } = useTasks();
  const [activeTab, setActiveTab] = useState('Overview');
  const [userSearch, setUserSearch] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [taskFilterStatus, setTaskFilterStatus] = useState('All');

  // Custom Tooltip for Charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-white/20 shadow-2xl z-50">
          <p className="font-bold text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex justify-between space-x-4 text-sm font-medium" style={{ color: entry.color || entry.payload.fill || '#fff' }}>
              <span className="capitalize">{entry.name}:</span>
              <span>{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) setSelectedUsers(mockUsers.map(u => u.id));
    else setSelectedUsers([]);
  };

  const handleSelectUser = (id: number) => {
    if (selectedUsers.includes(id)) setSelectedUsers(selectedUsers.filter(uid => uid !== id));
    else setSelectedUsers([...selectedUsers, id]);
  };

  const filteredUsers = mockUsers.filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase()));
  const filteredAdminTasks = mockTasks.filter(t => taskFilterStatus === 'All' || t.status === taskFilterStatus.toLowerCase());

  const exportCSV = (data: any[], filename: string) => {
    if (!data.length) return;
    const csvContent = "data:text/csv;charset=utf-8," + 
      Object.keys(data[0]).join(",") + "\n" +
      data.map(e => Object.values(e).join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full relative min-h-screen pb-24 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient mb-2">Admin Control Panel</h1>
        <p className="text-slate-500 dark:text-white/60">Manage platform operations, users, and global tasks.</p>
      </div>

      <div className="flex space-x-2 px-4 md:px-0 mb-8 overflow-x-auto scrollbar-hide">
        {['Overview', 'Users', 'Moderation'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === tab ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="admin-active-tab"
                className="absolute inset-0 bg-white/10 border border-white/20 rounded-xl"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'Overview' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-100 dark:bg-white/5 p-5 rounded-2xl border border-slate-200 dark:border-white/10 gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><LayoutList size={18} className="text-primary-start" /> Demo Data Controls</h3>
                  <p className="text-sm text-slate-500 dark:text-white/40 mt-1">Reset all tasks, assignments, and progress back to their original mock data state.</p>
                </div>
                <Button onClick={resetTasks} variant="glass" className="border-red-500/30 text-red-500 hover:bg-red-500/10 w-full md:w-auto">
                  Reset Demo Data
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center p-6 border-white/10 hover:border-primary-start/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-white/60 uppercase tracking-wider font-bold">Total Users</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white">247</h3>
                  </div>
                </Card>
                <Card className="flex items-center p-6 border-slate-200 dark:border-white/10 hover:border-orange-500/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <LayoutList size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-white/60 uppercase tracking-wider font-bold">Total Tasks</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white">856</h3>
                  </div>
                </Card>
                <Card className="flex items-center p-6 border-slate-200 dark:border-white/10 hover:border-green-500/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-white/60 uppercase tracking-wider font-bold">Completion Rate</p>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white">73%</h3>
                  </div>
                </Card>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <Card className="p-6 h-[400px]">
                  <h3 className="text-lg font-bold text-white mb-6">Tasks Over Time (7 Days)</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} />
                      <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }} />
                      <Area type="monotone" dataKey="created" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCreated)" />
                      <Area type="monotone" dataKey="completed" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>

                <div className="grid grid-rows-2 gap-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">Tasks by Urgency</h3>
                    <div className="h-[140px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={urgencyData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={60}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            animationBegin={200}
                            animationDuration={1000}
                          >
                            {urgencyData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer outline-none" />
                            ))}
                          </Pie>
                          <RechartsTooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                  
                  <Card className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">Top 5 Skills Required</h3>
                    <div className="h-[140px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={skillsData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.6)" axisLine={false} tickLine={false} />
                          <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                          <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} animationDuration={1000}>
                            {skillsData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={`url(#skillGrad-${index})`} />
                            ))}
                          </Bar>
                          <defs>
                            {skillsData.map((_, index) => (
                              <linearGradient key={`grad-${index}`} id={`skillGrad-${index}`} x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="#06b6d4" />
                              </linearGradient>
                            ))}
                          </defs>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Users' && (
            <Card className="overflow-hidden p-0 relative min-h-[400px]">
              <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0F172A]/50">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-800 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-primary-start"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                      <th className="p-4 w-12">
                        <input type="checkbox" onChange={handleSelectAll} checked={selectedUsers.length === mockUsers.length && mockUsers.length > 0} className="rounded border-white/20 bg-transparent text-primary-start focus:ring-primary-start" aria-label="Select all" />
                      </th>
                      <th className="p-4 cursor-pointer hover:text-white">User</th>
                      <th className="p-4 cursor-pointer hover:text-white">Role</th>
                      <th className="p-4 cursor-pointer hover:text-white">Status</th>
                      <th className="p-4 cursor-pointer hover:text-white text-right">Tasks</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {filteredUsers.map((user, i) => (
                      <motion.tr 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={user.id} 
                        className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                      >
                        <td className="p-4">
                          <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => handleSelectUser(user.id)} className="rounded border-white/20 bg-transparent text-primary-start focus:ring-primary-start" aria-label="Select row" />
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-slate-900 dark:text-white">{user.name}</div>
                          <div className="text-slate-500 dark:text-white/40 text-xs">{user.email}</div>
                        </td>
                        <td className="p-4"><span className="px-2 py-1 rounded bg-white/10 text-white/80 text-xs">{user.role}</span></td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border ${user.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/30' : user.status === 'Busy' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-4 text-right font-medium">{user.tasks}</td>
                        <td className="p-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-white/40 hover:text-white transition-colors" title="Edit" aria-label="Edit user"><Edit2 size={16} /></button>
                          <button className="p-1.5 text-white/40 hover:text-yellow-400 transition-colors" title="Make Admin" aria-label="Make Admin"><Crown size={16} /></button>
                          <button className="p-1.5 text-white/40 hover:text-red-400 transition-colors" title="Suspend" aria-label="Suspend"><Ban size={16} /></button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <AnimatePresence>
                {selectedUsers.length > 0 && (
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 glass-card border border-white/20 px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-6 z-50"
                  >
                    <span className="font-bold text-white">{selectedUsers.length} selected</span>
                    <div className="h-6 w-px bg-white/20"></div>
                    <button onClick={() => exportCSV(mockUsers, 'users.csv')} className="text-sm font-medium text-white/60 hover:text-white flex items-center"><Download size={16} className="mr-2" /> Export</button>
                    <button className="text-sm font-medium text-red-400 hover:text-red-300 flex items-center"><Trash2 size={16} className="mr-2" /> Delete</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          )}

          {activeTab === 'Moderation' && (
            <Card className="overflow-hidden p-0 min-h-[400px]">
              <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0F172A]/50">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <select
                    value={taskFilterStatus}
                    onChange={(e) => setTaskFilterStatus(e.target.value)}
                    className="glass-input pl-10 pr-8 py-2 text-sm appearance-none bg-[#0F172A] w-full sm:w-auto"
                    aria-label="Filter tasks"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <Button variant="glass" onClick={() => exportCSV(filteredAdminTasks, 'tasks_export.csv')} className="flex items-center space-x-2 py-2 w-full sm:w-auto justify-center">
                  <Download size={16} /> <span>Export CSV</span>
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                      <th className="p-4">ID</th>
                      <th className="p-4">Title</th>
                      <th className="p-4">Urgency</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {filteredAdminTasks.map((task, i) => (
                      <motion.tr 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={task.id} 
                        className="border-b border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <td className="p-4 text-slate-500 dark:text-white/40 font-mono">#{task.id}</td>
                        <td className="p-4 font-bold text-slate-900 dark:text-white">{task.title}</td>
                        <td className="p-4 capitalize text-slate-700 dark:text-white/80">{task.urgency}</td>
                        <td className="p-4 capitalize text-white/80">
                          <span className={`px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-wider ${
                             task.status === 'completed' ? 'text-green-400' :
                             task.status === 'in_progress' ? 'text-orange-400' :
                             task.status === 'assigned' ? 'text-blue-400' : 'text-red-400'
                          }`}>
                            {task.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button className="text-primary-start hover:text-primary-end text-xs font-bold uppercase tracking-wider transition-colors">Manage</button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
