import React from 'react';

/**
 * Reusable Button component for DevFlow
 * Supports primary, secondary, outline variants with accessible focus indicators
 */
export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-500 active:bg-indigo-700 shadow-lg shadow-indigo-600/25 border border-indigo-500/30',
    secondary: 'bg-slate-800/90 text-slate-200 hover:bg-slate-700 active:bg-slate-800 border border-slate-700/80',
    outline: 'bg-transparent text-slate-300 hover:bg-slate-800/60 active:bg-slate-800 border border-slate-700/60',
    ghost: 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 rounded-md gap-1.5',
    md: 'text-sm px-4 py-2 rounded-lg gap-2',
    lg: 'text-base px-5 py-2.5 rounded-xl gap-2.5',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
