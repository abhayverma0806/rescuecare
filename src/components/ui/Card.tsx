import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function Card({ children, className = '', hoverLift = false }: CardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -5, scale: 1.02 } : {}}
      className={`glass-card p-6 ${hoverLift ? 'hover:shadow-2xl hover:shadow-primary-start/20 transition-all duration-300' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
