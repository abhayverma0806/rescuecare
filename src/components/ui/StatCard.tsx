import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Card } from './Card';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  iconGradient: string;
  trend?: React.ReactNode;
  tooltipText: string;
}

export function StatCard({ title, value, suffix = '', icon, iconGradient, trend, tooltipText }: StatCardProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    const unsubscribe = rounded.on("change", (latest) => setDisplayValue(latest));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value]);

  return (
    <Card className="relative group overflow-hidden border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-gray-300 dark:border-white/20 transition-all duration-300">
      {/* Tooltip */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:-top-8 transition-all duration-300 z-10 pointer-events-none">
        <div className="bg-white dark:bg-white/10 backdrop-blur-xl text-slate-800 dark:text-white text-xs py-1 px-3 rounded-full whitespace-nowrap border border-slate-200 dark:border-white/20 shadow-xl">
          {tooltipText}
        </div>
      </div>

      {/* Glow Effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${iconGradient} opacity-0 group-hover:opacity-20 blur transition duration-500`}></div>

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-slate-500 dark:text-white/60 text-sm font-medium mb-1">{title}</p>
          <div className="flex items-baseline space-x-2">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
              {displayValue}{suffix}
            </h3>
            {trend}
          </div>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${iconGradient} shadow-lg`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
