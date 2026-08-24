import React from 'react';

const Card = ({
  children,
  className = '',
  hover = false,
  glass = true,
  padding = true,
  gradientBorder = false,
  ...props
}) => {
  return (
    <div
      className={`relative rounded-2xl transition-all duration-300 ${
        glass
          ? 'bg-white/92 backdrop-blur-sm border border-slate-200/80 shadow-card'
          : 'bg-white border border-slate-200 shadow-soft'
      } ${
        hover
          ? 'hover:-translate-y-0.5 hover:shadow-card-hover hover:border-emerald-300/50 cursor-pointer'
          : ''
      } ${
        gradientBorder
          ? 'before:absolute before:-inset-px before:rounded-2xl before:bg-gradient-to-r before:from-emerald-500/20 before:to-teal-500/20 before:-z-10'
          : ''
      } ${padding ? 'p-5 sm:p-6' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
