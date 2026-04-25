import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTour } from '../../contexts/TourContext';
import { Button } from '../ui/Button';
import { useNavigate, useLocation } from 'react-router-dom';
import { X, ChevronRight, Check } from 'lucide-react';

const TOUR_STEPS = [
  {
    targetId: 'tour-dashboard-map',
    route: '/dashboard',
    title: 'Real-time Operations Map',
    content: 'Monitor live disasters, volunteer locations, and active tasks on the interactive map.',
    placement: 'bottom'
  },
  {
    targetId: 'tour-assign-task',
    route: '/tasks',
    title: 'Task Assignment',
    content: 'Browse the open task board and click Assign to Me to claim a responsibility based on your skills.',
    placement: 'bottom'
  },
  {
    targetId: 'tour-update-progress',
    route: '/my-tasks',
    title: 'Track Progress',
    content: 'Update the status of your assigned tasks. Move them to In Progress or Completed.',
    placement: 'top'
  },
  {
    targetId: 'tour-notifications',
    route: '/my-tasks',
    title: 'Live Notifications',
    content: 'Stay alerted to critical updates, new assignments, and urgent requests through the notification bell.',
    placement: 'bottom'
  }
];

export function TourGuide() {
  const { isTourActive, currentStep, nextStep, stopTour } = useTour();
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  const step = TOUR_STEPS[currentStep];

  useEffect(() => {
    if (!isTourActive || !step) {
      setTargetRect(null);
      return;
    }

    if (location.pathname !== step.route) {
      navigate(step.route);
      return;
    }

    const findTarget = () => {
      const el = document.getElementById(step.targetId);
      if (el) {
        setTargetRect(el.getBoundingClientRect());
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        setTimeout(() => {
          const retryEl = document.getElementById(step.targetId);
          if (retryEl) {
            setTargetRect(retryEl.getBoundingClientRect());
            retryEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 500);
      }
    };

    const timeout = setTimeout(findTarget, 600);
    window.addEventListener('resize', findTarget);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', findTarget);
    };
  }, [isTourActive, currentStep, step, location.pathname, navigate]);

  if (!isTourActive || !step) return null;

  const isLastStep = currentStep === TOUR_STEPS.length - 1;
  const padding = 12;
  let top = 0;
  let left = 0;

  if (targetRect) {
    if (step.placement === 'bottom') {
      top = targetRect.bottom + padding;
      left = targetRect.left + (targetRect.width / 2) - 150;
    } else {
      top = targetRect.top - padding - 200;
      left = targetRect.left + (targetRect.width / 2) - 150;
    }
    
    if (left < 10) left = 10;
    if (left + 300 > window.innerWidth) left = window.innerWidth - 310;
    if (top < 10) top = targetRect.bottom + padding;
    if (top + 200 > window.innerHeight) top = targetRect.top - padding - 200;
  } else {
    top = window.innerHeight / 2 - 100;
    left = window.innerWidth / 2 - 150;
  }

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      {targetRect ? (
        <div 
          className="absolute rounded-xl pointer-events-none transition-all duration-500"
          style={{
            top: targetRect.top - 8,
            left: targetRect.left - 8,
            width: targetRect.width + 16,
            height: targetRect.height + 16,
            boxShadow: '0 0 0 9999px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(99,102,241,0.5)'
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-black/60 pointer-events-auto" />
      )}

      {/* Invisible overlay to block interaction behind the tour tooltip but allow clicking next */}
      <div className="absolute inset-0 pointer-events-auto" style={{ zIndex: -1 }} onClick={stopTour} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="absolute w-[300px] glass-card border border-slate-200 dark:border-white/20 p-5 rounded-2xl shadow-2xl pointer-events-auto bg-slate-50 dark:bg-[#1E293B]"
          style={{ top, left, transition: 'top 0.5s, left 0.5s' }}
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{step.title}</h3>
            <button onClick={stopTour} className="text-slate-400 hover:text-slate-900 dark:hover:text-gray-900 dark:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
          <p className="text-sm text-slate-600 dark:text-white/70 mb-6">{step.content}</p>
          
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 dark:text-white/40">Step {currentStep + 1} of {TOUR_STEPS.length}</span>
            {isLastStep ? (
              <Button onClick={stopTour} variant="primary" className="py-1.5 px-4 text-sm flex items-center">
                <Check size={16} className="mr-1" /> Finish
              </Button>
            ) : (
              <Button onClick={nextStep} variant="primary" className="py-1.5 px-4 text-sm flex items-center">
                Next <ChevronRight size={16} className="ml-1" />
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
