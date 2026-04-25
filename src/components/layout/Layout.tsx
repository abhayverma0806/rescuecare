import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ListTodo, CheckSquare, User, Shield } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const mobileNavItems = [
  { icon: Home, path: '/dashboard', label: 'Home' },
  { icon: ListTodo, path: '/tasks', label: 'Tasks' },
  { icon: CheckSquare, path: '/my-tasks', label: 'My Tasks' },
  { icon: User, path: '/profile', label: 'Profile' },
  { icon: Shield, path: '/admin', label: 'Admin' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#0F172A] transition-colors duration-300">
      {/* Sidebar - hidden on mobile, visible on md+ */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        <TopBar />
        
        {/* Main scrollable area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-24 md:pb-8 relative z-0">
          {children}
        </main>
        
        {/* Mobile Bottom Navigation Bar (Visible only on < md) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 flex justify-around items-center px-2 z-50 pb-safe transition-colors duration-300">
          {mobileNavItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-primary-start' : 'text-slate-400 dark:text-white/40 hover:text-slate-800 dark:hover:text-white/80'}`
              }
              aria-label={item.label}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}
