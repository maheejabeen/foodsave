import React from 'react';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const variants = {
    default: 'bg-slate-100/90 text-slate-700 border-slate-200/80',
    primary: 'bg-emerald-50 text-emerald-700 border-emerald-200/90',
    success: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 font-semibold',
    warning: 'bg-amber-500/10 text-amber-800 border-amber-500/20 font-semibold',
    error: 'bg-rose-500/10 text-rose-700 border-rose-500/20 font-semibold',
    info: 'bg-sky-500/10 text-sky-700 border-sky-500/20 font-semibold',
    purple: 'bg-purple-500/10 text-purple-700 border-purple-500/20 font-semibold',
  };

  const dotColors = {
    default: 'bg-slate-400',
    primary: 'bg-emerald-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500 animate-pulse',
    error: 'bg-rose-500',
    info: 'bg-sky-500',
    purple: 'bg-purple-500',
  };

  const sizes = {
    xs: 'px-2 py-0.5 text-[10px] gap-1',
    sm: 'px-2.5 py-0.5 text-xs gap-1.5',
    md: 'px-3 py-1 text-xs font-semibold gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm font-semibold gap-2',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-sm ${
        variants[variant] || variants.default
      } ${sizes[size] || sizes.md} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            dotColors[variant] || dotColors.default
          }`}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;
