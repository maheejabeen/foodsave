import React from 'react';

const Input = ({
  label,
  error,
  helperText,
  icon,
  rightElement,
  className = '',
  required = false,
  ...props
}) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="flex items-center justify-between text-xs font-bold text-slate-700 tracking-wide">
          <span>
            {label}
            {required && <span className="text-rose-500 ml-1 font-bold">*</span>}
          </span>
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center">
            {icon}
          </div>
        )}
        <input
          className={`w-full px-4 py-2.5 bg-white/90 backdrop-blur-sm border rounded-xl text-slate-800 text-sm placeholder-slate-400 transition-all duration-200 focus-ring shadow-soft ${
            icon ? 'pl-10' : ''
          } ${rightElement ? 'pr-11' : ''} ${
            error
              ? 'border-red-400 bg-red-50/20 focus:ring-red-400/40 text-red-900'
              : 'border-slate-300/80 hover:border-slate-400 focus:border-emerald-500 focus:bg-white'
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 flex items-center">{rightElement}</div>
        )}
      </div>
      {error && (
        <p className="text-xs text-rose-600 font-medium flex items-center gap-1 mt-1 animate-fade-in">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </p>
      )}
      {helperText && !error && (
        <p className="text-xs text-slate-500 mt-1">{helperText}</p>
      )}
    </div>
  );
};

export default Input;
