import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseClasses = "relative px-6 py-3 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0F172A] disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-primary-start to-primary-end text-gray-900 dark:text-white shadow-lg hover:shadow-primary-start/25",
    secondary: "bg-gradient-to-r from-secondary-start to-secondary-end text-gray-900 dark:text-white shadow-lg hover:shadow-secondary-start/25",
    glass: "glass-card hover:bg-slate-100 dark:hover:bg-gray-100 dark:bg-white/10 text-slate-800 dark:text-white"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props as any}
    >
      {children}
    </motion.button>
  );
}
