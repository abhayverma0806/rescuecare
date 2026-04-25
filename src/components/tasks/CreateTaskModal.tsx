import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function CreateTaskModal({ isOpen, onClose, onSubmit }: any) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit(); // Call parent to update state and show toast
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 dark:bg-[#0F172A]/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 border border-slate-200 dark:border-white/20 shadow-2xl"
        >
          <div className="sticky top-0 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 p-6 flex justify-between items-center z-20">
            <h2 className="text-2xl font-bold text-gradient">Create New Task</h2>
            <button type="button" onClick={onClose} className="p-2 glass-card hover:bg-slate-100 dark:hover:bg-gray-100 dark:bg-white/10 rounded-full text-slate-500 dark:text-white/60 hover:text-slate-800 dark:hover:text-gray-900 dark:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <Input label="Task Title" placeholder="Enter an urgent title..." required maxLength={100} />
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800 dark:text-white/90 ml-1">Description</label>
              <textarea 
                className="glass-input w-full min-h-[100px] resize-y" 
                placeholder="Detailed description of the situation..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-800 dark:text-white/90 ml-1">Urgency Level</label>
                <div className="grid grid-cols-2 gap-2">
                  {['critical', 'high', 'medium', 'low'].map(u => (
                    <button key={u} type="button" className={`py-2 px-3 rounded-lg text-sm font-medium capitalize border border-slate-200 dark:border-white/10 ${u === 'critical' ? 'bg-red-500/20 text-red-500 dark:text-red-400 border-red-500/50' : 'glass-card text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-gray-900 dark:text-white hover:bg-slate-100 dark:hover:bg-gray-100 dark:bg-white/10'}`}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-800 dark:text-white/90 ml-1">Required Skill</label>
                <select className="glass-input w-full appearance-none bg-white dark:bg-[#0F172A]">
                  <option>Medical</option>
                  <option>Rescue</option>
                  <option>Logistics</option>
                  <option>First Aid</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800 dark:text-white/90 ml-1">Location</label>
              <div className="flex space-x-2">
                <Input label="" placeholder="e.g. 123 Main St..." className="flex-1 -mt-2" />
                <Button type="button" variant="glass" className="px-3" title="Pick on map">
                  <MapPin size={20} className="text-secondary-start" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800 dark:text-white/90 ml-1">Attach Image (Optional)</label>
              <div className="border-2 border-dashed border-slate-300 dark:border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary-start/50 transition-colors cursor-pointer bg-slate-50 dark:bg-white/5">
                <Upload size={32} className="text-slate-400 dark:text-white/40 mb-3" />
                <p className="text-sm text-slate-700 dark:text-white/80 font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-500 dark:text-white/40 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-4">
              <Button type="button" variant="glass" onClick={onClose}>Cancel</Button>
              <Button type="submit" variant="primary" disabled={isSubmitting} className="min-w-[120px]">
                {isSubmitting ? <span className="animate-pulse">Creating...</span> : 'Create Task'}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
