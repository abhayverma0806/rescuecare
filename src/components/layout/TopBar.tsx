import React, { useState } from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import { mockUser, mockNotifications } from '../../mockData';
import { useTheme } from '../../contexts/ThemeContext';
import { NotificationPanel } from '../notifications/NotificationPanel';

export function TopBar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <header className="h-20 glass-card border-b border-slate-200 dark:border-white/10 px-8 flex items-center justify-between z-30 sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-xl transition-colors duration-300">
      {/* Search */}
      <div className="flex-1 max-w-md hidden md:block relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40 group-focus-within:text-primary-start transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search global tasks..." 
          className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full pl-12 pr-4 py-2.5 text-sm text-slate-800 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-primary-start focus:bg-slate-50 dark:focus:bg-white/10 transition-all duration-300"
        />
      </div>

      <div className="flex-1 md:hidden">
        <h1 className="text-xl font-bold text-gradient">RescueCore</h1>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-primary-start"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="relative">
          <button 
            id="tour-notifications"
            onClick={(e) => { e.stopPropagation(); setIsNotificationsOpen(!isNotificationsOpen); }}
            className="w-10 h-10 rounded-full glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-primary-start"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
          )}
        </div>

        <div className="w-10 h-10 rounded-full border-2 border-primary-start flex items-center justify-center overflow-hidden ml-2">
           <img 
             src={`https://ui-avatars.com/api/?name=${encodeURIComponent(mockUser.name)}&background=random&color=fff`} 
             alt="User Avatar" 
             className="w-full h-full object-cover"
           />
        </div>
      </div>
      
      <NotificationPanel 
        isOpen={isNotificationsOpen} 
        onClose={() => setIsNotificationsOpen(false)} 
      />
    </header>
  );
}
