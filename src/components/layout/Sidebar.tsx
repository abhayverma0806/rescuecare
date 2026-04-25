import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, ListTodo, UserCircle, ShieldAlert, Activity, LogOut } from 'lucide-react';
import { mockUser } from '../../mockData';

const navItems = [
  { icon: LayoutDashboard, path: '/dashboard', label: 'Dashboard' },
  { icon: ListTodo, path: '/tasks', label: 'Tasks Board' },
  { icon: CheckSquare, path: '/my-tasks', label: 'My Tasks' },
  { icon: UserCircle, path: '/profile', label: 'Profile' },
  { icon: ShieldAlert, path: '/admin', label: 'Admin Panel' },
];

export function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear auth context/tokens here
    navigate('/');
  };

  return (
    <div className="w-64 h-full glass-card border-r border-slate-200 dark:border-white/10 flex flex-col z-40 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-xl transition-colors duration-300">
      {/* Logo Area */}
      <div className="h-20 flex items-center px-6 border-b border-slate-200 dark:border-white/10 transition-colors duration-300">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-start to-secondary-start flex items-center justify-center mr-3 shadow-[0_0_20px_rgba(99,102,241,0.4)]">
          <Activity size={24} className="text-white" />
        </div>
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-start to-secondary-start">
          RescueCore
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        <div className="text-xs font-bold text-slate-400 dark:text-white/40 uppercase tracking-wider mb-4 px-2 transition-colors duration-300">Navigation</div>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                ? 'bg-gradient-to-r from-primary-start/20 to-primary-start/5 border border-primary-start/30 text-slate-900 dark:text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]' 
                : 'text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={isActive ? 'text-primary-start' : 'text-slate-400 dark:text-white/40 group-hover:text-slate-600 dark:group-hover:text-white/80 transition-colors'} />
                <span className="font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* User Profile Area */}
      <div className="p-4 border-t border-slate-200 dark:border-white/10 transition-colors duration-300 space-y-2">
        <div className="flex items-center space-x-3 px-4 py-3 glass-card rounded-xl hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer border border-transparent dark:border-white/5 shadow-none">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-start to-secondary-start p-[2px]">
             <div className="w-full h-full rounded-full bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center text-sm font-bold text-slate-800 dark:text-white transition-colors duration-300">
               {mockUser.name.charAt(0)}
             </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate transition-colors duration-300">{mockUser.name}</h4>
            <p className="text-xs text-slate-500 dark:text-white/40 truncate transition-colors duration-300">{mockUser.role}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl 
                     text-red-500 dark:text-red-400 hover:bg-red-500/10 transition-all duration-300
                     hover:text-red-600 dark:hover:text-red-300 font-medium"
        >
          <LogOut size={20} />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}
