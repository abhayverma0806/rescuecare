import React from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { StatCard } from '../components/ui/StatCard';
import { DashboardMap } from '../components/dashboard/DashboardMap';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { RecommendedTasks } from '../components/dashboard/RecommendedTasks';
import { Leaderboard } from '../components/dashboard/Leaderboard';
import { useAuth } from '../contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', month: 'long', day: 'numeric' 
  });

  return (
    <div className="flex flex-col space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-3">
            <span className="text-gradient">Welcome back, {user?.name || 'User'}</span>
            <motion.div
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 5 }}
              className="origin-bottom-right"
            >
              👋
            </motion.div>
          </h1>
          <p className="text-slate-500 dark:text-white/60 mt-1">Here's what's happening in your area today.</p>
        </div>
        <div className="mt-4 md:mt-0 glass-card px-4 py-2 rounded-full text-sm font-medium text-slate-700 dark:text-white/80 border border-slate-200 dark:border-white/10">
          {currentDate}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Available Volunteers"
          value={47}
          icon={<Users className="text-slate-600 dark:text-white" />}
          iconGradient="from-green-400 to-emerald-600"
          tooltipText="Volunteers ready for dispatch"
          trend={<span className="text-xs text-green-400 flex items-center font-bold">↑ 12%</span>}
        />
        <StatCard
          title="Active Tasks"
          value={23}
          icon={<AlertTriangle className="text-slate-600 dark:text-white" />}
          iconGradient="from-orange-400 to-red-600"
          tooltipText="Tasks currently in progress"
          trend={<span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded uppercase tracking-wide font-bold">Critical</span>}
        />
        <StatCard
          title="Completion Rate"
          value={78}
          suffix="%"
          icon={<CheckCircle className="text-slate-600 dark:text-white" />}
          iconGradient="from-blue-400 to-indigo-600"
          tooltipText="Tasks resolved within 24h"
          trend={
            <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
              <path className="text-slate-200 dark:text-white/10" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-blue-400" strokeDasharray="78, 100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
          }
        />
        <StatCard
          title="Response Time"
          value={12}
          suffix="m"
          icon={<Clock className="text-slate-600 dark:text-white" />}
          iconGradient="from-purple-400 to-pink-600"
          tooltipText="Average dispatch time"
          trend={
            <svg className="w-12 h-6" viewBox="0 0 50 20">
              <polyline fill="none" stroke="rgba(192, 132, 252, 0.8)" strokeWidth="2" points="0,15 10,12 20,18 30,8 40,10 50,2" />
            </svg>
          }
        />
      </div>

      {/* Main Content Area: Map & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div id="tour-dashboard-map" className="lg:col-span-2 relative z-0">
          <DashboardMap />
        </div>
        <div className="h-[500px]">
          <ActivityFeed />
        </div>
      </div>

      {/* Bottom Row: AI Recommendations & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 flex">
          <RecommendedTasks />
        </div>
        <div className="h-full">
          <Leaderboard />
        </div>
      </div>
    </div>
  );
}
