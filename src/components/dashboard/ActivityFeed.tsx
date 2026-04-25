import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';
import { mockActivities } from '../../mockData';

export function ActivityFeed() {
  const [activities, setActivities] = useState(mockActivities);

  // Simulate incoming new activity
  useEffect(() => {
    const timer = setTimeout(() => {
      setActivities(prev => [
        { id: Date.now(), user: "System", action: "Matching optimized by AI", time: "Just now", avatar: "🤖" },
        ...prev.slice(0, 4)
      ]);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="h-full flex flex-col border border-slate-200 dark:border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white/90">Live Activity</h3>
        <div className="flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-xs text-slate-500 dark:text-white/60 uppercase tracking-wider">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-hide">
        <AnimatePresence initial={false}>
          {activities.map((activity) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              className="flex space-x-4 p-3 rounded-xl hover:bg-white shadow-sm dark:bg-white/5 transition-colors border border-transparent hover:border-gray-200 dark:border-white/10"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-start to-secondary-start p-[1px] flex-shrink-0">
                <div className="w-full h-full rounded-full bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center text-sm font-bold text-slate-900 dark:text-white">
                  {activity.avatar}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-700 dark:text-white/80">
                  <span className="font-semibold text-slate-900 dark:text-white">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-slate-500 dark:text-white/40 mt-1">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Card>
  );
}
