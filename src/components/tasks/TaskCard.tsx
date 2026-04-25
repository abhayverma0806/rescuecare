import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Cross, ShieldAlert, Navigation, Activity } from 'lucide-react';
import { Button } from '../ui/Button';

// helper to get skill icon
const getSkillIcon = (skill: string) => {
  switch(skill) {
    case 'Medical':
    case 'First Aid': return <Cross size={14} />;
    case 'Rescue': return <ShieldAlert size={14} />;
    case 'Logistics': return <Navigation size={14} />;
    default: return <Activity size={14} />;
  }
}

const getUrgencyColors = (urgency: string) => {
  switch(urgency) {
    case 'critical': return { dot: 'bg-red-500', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.2)]', borderHover: 'hover:border-red-500/50' };
    case 'high': return { dot: 'bg-orange-500', glow: 'shadow-[0_0_15px_rgba(249,115,22,0.2)]', borderHover: 'hover:border-orange-500/50' };
    case 'medium': return { dot: 'bg-yellow-500', glow: 'shadow-[0_0_15px_rgba(234,179,8,0.2)]', borderHover: 'hover:border-yellow-500/50' };
    case 'low': return { dot: 'bg-blue-500', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.2)]', borderHover: 'hover:border-blue-500/50' };
    default: return { dot: 'bg-white', glow: '', borderHover: '' };
  }
}

const getStatusColors = (status: string) => {
  switch(status) {
    case 'open': return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'assigned': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'in_progress': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'completed': return 'bg-gray-500/20 text-gray-500 dark:text-gray-400 border-gray-500/30';
    default: return 'bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white border-slate-200 dark:border-white/20';
  }
}

export function TaskCard({ task, onAssign, onViewDetails }: any) {
  const colors = getUrgencyColors(task.urgency);
  
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={`glass-card p-6 relative group border border-slate-200 dark:border-white/10 transition-all duration-300 ${colors.glow} ${colors.borderHover} flex flex-col h-full`}
    >
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-start/0 to-secondary-start/0 group-hover:from-primary-start/10 group-hover:to-secondary-start/10 transition-colors duration-500 pointer-events-none"></div>

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${colors.dot} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${colors.dot}`}></span>
          </span>
          <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-white/60 font-semibold">{task.urgency}</span>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColors(task.status)} uppercase tracking-wider font-bold`}>
          {task.status.replace('_', ' ')}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 relative z-10">{task.title}</h3>
      <p className="text-slate-600 dark:text-white/60 text-sm mb-4 line-clamp-2 flex-grow relative z-10">{task.description}</p>

      <div className="flex items-center space-x-3 mb-6 relative z-10">
        <div className="flex items-center space-x-1 glass-card px-2 py-1 rounded-full text-xs text-gray-700 dark:text-white/80 border-white/5">
          {getSkillIcon(task.skill)}
          <span>{task.skill}</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-500 dark:text-white/60 text-xs font-medium">
          <MapPin size={14} />
          <span>{task.distance}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-white/5 relative z-10">
        <button onClick={() => onViewDetails(task)} className="text-sm text-primary-start hover:text-primary-end font-medium flex items-center space-x-1 group/link transition-colors">
          <span>View Details</span>
          <ArrowRight size={16} className="transform group-hover/link:translate-x-1 transition-transform" />
        </button>
        
        {task.status === 'open' && (
          <Button onClick={() => onAssign(task.id)} variant="primary" className="py-1.5 px-4 text-sm shadow-primary-start/20">
            Assign to Me
          </Button>
        )}
      </div>
    </motion.div>
  );
}
