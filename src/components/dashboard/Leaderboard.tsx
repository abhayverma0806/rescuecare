import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Clock, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';

const mockLeaderboard = [
  { id: 1, name: 'Jordan Lee', tasks: 24, hours: 45, badge: '🔥 Firefighter', avatarColor: 'from-orange-400 to-red-500' },
  { id: 2, name: 'Sarah Chen', tasks: 18, hours: 32, badge: '🏥 Medical Hero', avatarColor: 'from-blue-400 to-cyan-500' },
  { id: 3, name: 'Mike Ross', tasks: 15, hours: 28, badge: '📦 Logistics Master', avatarColor: 'from-purple-400 to-indigo-500' },
  { id: 4, name: 'Emma Wilson', tasks: 12, hours: 22, badge: '🤝 Community Hero', avatarColor: 'from-green-400 to-emerald-500' },
  { id: 5, name: 'David Kim', tasks: 10, hours: 18, badge: '⚡ Quick Responder', avatarColor: 'from-yellow-400 to-orange-500' },
];

export function Leaderboard() {
  const [activeTab, setActiveTab] = useState('This Month');

  return (
    <div className="w-full flex flex-col h-full">
      <div className="flex items-center space-x-2 mb-4 px-2">
        <Trophy className="text-yellow-400" size={20} />
        <h3 className="text-xl font-bold text-slate-900 dark:text-white/90">Top Volunteers</h3>
      </div>
      
      <Card className="flex-1 flex flex-col p-4">
        {/* Tabs */}
        <div className="flex space-x-2 bg-slate-100 dark:bg-white/5 p-1 rounded-xl mb-6">
          {['This Month', 'All Time'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 relative py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === tab ? 'text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-white/40 hover:text-slate-800 dark:hover:text-gray-700 dark:text-white/80'
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="leaderboard-tab"
                  className="absolute inset-0 bg-white dark:bg-white/10 rounded-lg shadow-sm border border-slate-200 dark:border-white/5"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {mockLeaderboard.slice(0, activeTab === 'This Month' ? 3 : 5).map((user, index) => {
                const isFirst = index === 0;
                const isSecond = index === 1;
                const isThird = index === 2;
                
                let highlightClass = "border-transparent";
                let rankIcon = <span className="text-sm font-bold text-slate-400 dark:text-white/30 w-6 text-center">{index + 1}</span>;
                
                if (isFirst) {
                  highlightClass = "border-yellow-400/50 bg-gradient-to-r from-yellow-400/10 to-transparent";
                  rankIcon = <span className="text-lg w-6 text-center" title="1st Place">🥇</span>;
                } else if (isSecond) {
                  highlightClass = "border-slate-300 dark:border-slate-400/50 bg-gradient-to-r from-slate-400/10 to-transparent";
                  rankIcon = <span className="text-lg w-6 text-center" title="2nd Place">🥈</span>;
                } else if (isThird) {
                  highlightClass = "border-amber-600/50 bg-gradient-to-r from-amber-600/10 to-transparent";
                  rankIcon = <span className="text-lg w-6 text-center" title="3rd Place">🥉</span>;
                }

                return (
                  <div 
                    key={user.id} 
                    className={`flex items-center p-3 rounded-xl border transition-colors hover:bg-slate-50 dark:hover:bg-white shadow-sm dark:bg-white/5 ${highlightClass} ${!isFirst && !isSecond && !isThird ? 'bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/5' : ''}`}
                  >
                    <div className="flex-shrink-0 mr-3 flex items-center">
                      {rankIcon}
                    </div>
                    
                    <div className="relative mr-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${user.avatarColor} p-[2px]`}>
                         <div className="w-full h-full rounded-full bg-white dark:bg-[#0F172A] flex items-center justify-center text-sm font-bold text-slate-800 dark:text-white">
                           {user.name.charAt(0)}
                         </div>
                      </div>
                      {isFirst && <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white dark:border-[#0F172A]" />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-white/60 truncate">{user.badge}</p>
                    </div>
                    
                    <div className="flex flex-col items-end flex-shrink-0 ml-2">
                      <div className="flex items-center text-xs font-bold text-primary-start mb-1">
                        <CheckCircle2 size={12} className="mr-1" />
                        {user.tasks} tasks
                      </div>
                      <div className="flex items-center text-[10px] font-medium text-slate-400 dark:text-white/40">
                        <Clock size={10} className="mr-1" />
                        {user.hours} hrs
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
}
