import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import { 
  Shield, Users, ClipboardList, BarChart3, 
  TrendingUp, Clock, CheckCircle, AlertTriangle,
  UserPlus, Activity, Download, RefreshCw, Eye,
  Star, Award, Target, Bell
} from 'lucide-react';
import { useState } from 'react';

export function Admin() {
  const { user } = useAuth();
  const { tasks } = useTasks();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  if (!user?.isAdmin) {
    return (
      <div className="text-center py-20">
        <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h1>
        <p className="text-gray-500 dark:text-white/60">You don't have permission to access this page.</p>
      </div>
    );
  }

  const stats = {
    totalUsers: 156,
    newUsersThisWeek: 12,
    activeVolunteers: 89,
    totalTasks: 342,
    tasksCompleted: 267,
    completionRate: 78,
    avgResponseTime: 12.4,
    criticalTasks: 8,
    highUrgencyTasks: 23,
    skillsDemand: [
      { skill: 'First Aid', count: 45, change: '+12%' },
      { skill: 'Medical', count: 38, change: '+8%' },
      { skill: 'Search & Rescue', count: 32, change: '+15%' },
      { skill: 'Logistics', count: 28, change: '+5%' },
      { skill: 'Communication', count: 24, change: '+10%' },
    ],
    topPerformers: [
      { name: 'Sarah Chen', tasks: 47, hours: 156, rating: 4.9 },
      { name: 'Michael Rodriguez', tasks: 38, hours: 124, rating: 4.8 },
      { name: 'Emma Watson', tasks: 35, hours: 112, rating: 4.9 },
      { name: 'James Wilson', tasks: 29, hours: 98, rating: 4.7 },
    ],
    recentActivities: [
      { id: 1, action: 'New user registered: John Doe', time: '5 minutes ago', type: 'user' },
      { id: 2, action: 'Task completed: Medical Supply Distribution', time: '15 minutes ago', type: 'task' },
      { id: 3, action: 'New task created: Emergency Shelter Setup', time: '1 hour ago', type: 'task' },
      { id: 4, action: 'Volunteer Sarah Chen reached 50 tasks', time: '3 hours ago', type: 'achievement' },
      { id: 5, action: 'System backup completed', time: '5 hours ago', type: 'system' },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 dark:text-white/60 mt-1">Monitor and manage disaster response operations</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white/80 hover:bg-gray-200 dark:hover:bg-white/20 transition-all flex items-center gap-2">
            <Download size={18} />
            Export Report
          </button>
          <button className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white/80 hover:bg-gray-200 dark:hover:bg-white/20 transition-all flex items-center gap-2">
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2 bg-gray-100 dark:bg-white/5 rounded-xl p-1 w-fit">
        {(['week', 'month', 'year'] as const).map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg capitalize transition-all ${
              timeRange === range
                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                : 'text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <Users className="w-8 h-8 text-purple-400" />
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</div>
            <div className="text-gray-500 dark:text-white/60 text-sm">Total Volunteers</div>
            <div className="mt-2 text-green-400 text-sm">+{stats.newUsersThisWeek} this week</div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <ClipboardList className="w-8 h-8 text-blue-400" />
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.activeVolunteers}</div>
            <div className="text-gray-500 dark:text-white/60 text-sm">Active Volunteers</div>
            <div className="mt-2 text-gray-500 dark:text-white/40 text-sm">Currently on duty</div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <CheckCircle className="w-8 h-8 text-green-400" />
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.completionRate}%</div>
            <div className="text-gray-500 dark:text-white/60 text-sm">Completion Rate</div>
            <div className="mt-2 text-green-400 text-sm">{stats.tasksCompleted}/{stats.totalTasks} tasks done</div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <Clock className="w-8 h-8 text-orange-400" />
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.avgResponseTime}m</div>
            <div className="text-gray-500 dark:text-white/60 text-sm">Avg Response Time</div>
            <div className="mt-2 text-green-400 text-sm">↓ 2.3m from last week</div>
          </div>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <div className="text-3xl font-bold text-red-400 mt-3">{stats.criticalTasks}</div>
          <p className="text-gray-500 dark:text-white/40 text-sm">Critical Tasks</p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
          <Activity className="w-6 h-6 text-yellow-400" />
          <div className="text-3xl font-bold text-yellow-400 mt-3">{stats.highUrgencyTasks}</div>
          <p className="text-gray-500 dark:text-white/40 text-sm">High Urgency Tasks</p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
          <Target className="w-6 h-6 text-purple-400" />
          <div className="text-3xl font-bold text-purple-400 mt-3">94%</div>
          <p className="text-gray-500 dark:text-white/40 text-sm">Task Efficiency</p>
        </div>
      </div>

      {/* Skills Demand */}
      <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Skills in Demand</h2>
          <BarChart3 className="w-5 h-5 text-purple-400" />
        </div>
        <div className="space-y-4">
          {stats.skillsDemand.map((skill) => (
            <div key={skill.skill}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700 dark:text-white/80">{skill.skill}</span>
                <span className="text-gray-500 dark:text-white/60">{skill.count} needed {skill.change}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full"
                  style={{ width: `${(skill.count / 45) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Top Performers</h2>
            <Award className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="space-y-4">
            {stats.topPerformers.map((volunteer, idx) => (
              <div key={volunteer.name} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    idx === 0 ? 'bg-yellow-500 text-yellow-900' :
                    idx === 1 ? 'bg-gray-400 text-gray-900' :
                    idx === 2 ? 'bg-orange-600 text-orange-900' :
                    'bg-purple-500 text-white'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{volunteer.name}</p>
                    <p className="text-xs text-gray-500 dark:text-white/40">{volunteer.hours} hours volunteered</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{volunteer.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-white/40">{volunteer.tasks} tasks</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
            <Eye className="w-5 h-5 text-purple-400" />
          </div>
          <div className="space-y-3">
            {stats.recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'user' ? 'bg-green-500' :
                  activity.type === 'task' ? 'bg-blue-500' :
                  activity.type === 'achievement' ? 'bg-yellow-500' : 'bg-gray-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-700 dark:text-white/80">{activity.action}</p>
                  <p className="text-xs text-gray-500 dark:text-white/40 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6 rounded-2xl bg-white dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-white/10">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button className="p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30 text-center hover:scale-105 transition-all">
            <UserPlus className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-white">Add Volunteer</p>
          </button>
          <button className="p-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 text-center hover:scale-105 transition-all">
            <Download className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-white">Export Data</p>
          </button>
          <button className="p-4 rounded-xl bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-center hover:scale-105 transition-all">
            <Bell className="w-6 h-6 text-orange-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-white">Broadcast</p>
          </button>
          <button className="p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-center hover:scale-105 transition-all">
            <RefreshCw className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-white">Sync Data</p>
          </button>
        </div>
      </div>
    </div>
  );
}
