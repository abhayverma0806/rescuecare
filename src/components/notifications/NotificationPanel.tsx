import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RefreshCw, PlusCircle, AlertTriangle, UserPlus, Bell } from 'lucide-react';
import { mockNotifications } from '../../mockData';

export function NotificationPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Allow button click to propagate and toggle first before closing,
      // or handle the toggle logic directly
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch(type) {
      case 'assignment': return <CheckCircle className="text-green-500" size={20} />;
      case 'update': return <RefreshCw className="text-blue-500" size={20} />;
      case 'new_task': return <PlusCircle className="text-purple-500" size={20} />;
      case 'urgent': return <AlertTriangle className="text-red-500" size={20} />;
      case 'volunteer': return <UserPlus className="text-cyan-500" size={20} />;
      default: return <Bell className="text-slate-500 dark:text-white/60" size={20} />;
    }
  };

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <AnimatePresence>
      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="absolute top-[72px] right-4 md:right-8 w-[calc(100vw-2rem)] md:w-[380px] z-[100] glass-card border border-slate-200 dark:border-white/20 shadow-2xl overflow-hidden flex flex-col max-h-[480px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-200 dark:border-white/10 flex justify-between items-center bg-slate-50/80 dark:bg-[#0F172A]/80 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-gradient">Notifications</h3>
            {unreadCount > 0 && (
              <span className="bg-primary-start text-gray-900 dark:text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <button className="text-xs font-medium text-primary-start hover:text-primary-end transition-colors">
            Mark all as read
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide bg-white dark:bg-[#0F172A]">
          {mockNotifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-4 border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white shadow-sm dark:bg-white/5 transition-colors relative flex items-start space-x-3 group ${!notification.read ? 'bg-primary-start/5 dark:bg-primary-start/10' : ''}`}
            >
              {!notification.read && (
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary-start rounded-full shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              )}
              
              <div className="p-2 rounded-full bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 shadow-sm shrink-0">
                {getIcon(notification.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-0.5 truncate">{notification.title}</h4>
                <p className="text-xs text-slate-600 dark:text-white/60 mb-2 line-clamp-2 leading-relaxed">{notification.message}</p>
                
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] text-slate-400 dark:text-white/40 font-medium">{notification.timestamp}</span>
                  {(notification.actionUrl || notification.type === 'assignment') && (
                    <button className="text-[10px] font-bold text-primary-start uppercase tracking-wider hover:text-primary-end opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100">
                      View details
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
