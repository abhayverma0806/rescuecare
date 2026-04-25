import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';

export function TaskDetailModal({ task, isOpen, onClose, onAssign }: any) {
  if (!isOpen || !task) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex justify-end">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 dark:bg-[#0F172A]/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md h-full bg-slate-50 dark:bg-[#0F172A] border-l border-slate-200 dark:border-white/10 shadow-2xl relative z-10 flex flex-col"
        >
          <div className="p-6 border-b border-slate-200 dark:border-white/10 flex justify-between items-start">
            <div>
              <span className="px-2 py-1 text-xs rounded-full border bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white border-slate-200 dark:border-white/20 uppercase tracking-wider font-bold mb-2 inline-block">
                {task.status.replace('_', ' ')}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{task.title}</h2>
            </div>
            <button onClick={onClose} className="p-2 glass-card hover:bg-slate-100 dark:hover:bg-gray-100 dark:bg-white/10 rounded-full text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-gray-900 dark:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            <div>
              <h4 className="text-sm font-medium text-slate-500 dark:text-white/40 uppercase tracking-wider mb-2">Description</h4>
              <p className="text-slate-800 dark:text-white/80 leading-relaxed">{task.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-xl">
                <h4 className="text-xs font-medium text-slate-500 dark:text-white/40 uppercase tracking-wider mb-1">Urgency</h4>
                <p className="text-slate-900 dark:text-white font-semibold capitalize">{task.urgency}</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <h4 className="text-xs font-medium text-slate-500 dark:text-white/40 uppercase tracking-wider mb-1">Skill Required</h4>
                <p className="text-slate-900 dark:text-white font-semibold">{task.skill}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-500 dark:text-white/40 uppercase tracking-wider mb-2">Location Preview</h4>
              <div className="w-full h-48 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center relative overflow-hidden">
                {/* Fallback to simple styled div if Leaflet is not rendering here */}
                <div className="absolute inset-0 opacity-30 bg-slate-50 dark:bg-[#0F172A] bg-[url('https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/13/2411/3080.png')] bg-cover bg-center"></div>
                <div className="relative z-10 p-3 rounded-full bg-primary-start/20 text-primary-start shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                   <MapPin size={24} />
                </div>
              </div>
              <p className="text-sm text-slate-500 dark:text-white/60 mt-2 flex items-center"><MapPin size={14} className="mr-1"/> {task.distance} away from your location</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-500 dark:text-white/40 uppercase tracking-wider mb-4">Activity Timeline</h4>
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-white/10 before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full border border-slate-300 dark:border-white/50 bg-white dark:bg-[#0F172A] text-slate-400 dark:text-white/50 group-[.is-active]:border-primary-start group-[.is-active]:bg-primary-start group-[.is-active]:text-gray-900 dark:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  </div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 shadow">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold text-slate-900 dark:text-white text-sm">Task Created</div>
                      <time className="text-xs font-medium text-slate-400 dark:text-white/40">2h ago</time>
                    </div>
                    <div className="text-slate-500 dark:text-white/60 text-xs">System automatically routed task based on 911 dispatch.</div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="p-6 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0F172A]">
            {task.status === 'open' ? (
              <Button onClick={() => { onAssign(task.id); onClose(); }} variant="primary" className="w-full">
                Assign to Me
              </Button>
            ) : (
               <Button variant="glass" className="w-full" disabled>
                 Already Assigned
               </Button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
