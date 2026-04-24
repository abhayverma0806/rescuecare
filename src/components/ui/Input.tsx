import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, className = '', id, ...props }: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className={`flex flex-col space-y-2 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-white/90 ml-1">
        {label}
      </label>
      <input
        id={inputId}
        className="glass-input"
        {...props}
      />
    </div>
  );
}
