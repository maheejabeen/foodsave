import React from 'react';

const Loading = ({ size = 'md', fullScreen = false, text = 'Loading data...' }) => {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-9 h-9 border-[3px]',
    lg: 'w-14 h-14 border-4',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3.5 p-6 animate-fade-in">
      <div className="relative">
        <div
          className={`${sizes[size]} border-emerald-200 border-t-emerald-600 rounded-full animate-spin`}
        />
        <div className="absolute inset-0 flex items-center justify-center text-[10px]">
          🍃
        </div>
      </div>
      {text && (
        <p className="text-xs font-semibold tracking-wide text-slate-500 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in">
        <div className="bg-white/90 p-8 rounded-2xl shadow-2xl border border-slate-200/80">
          {spinner}
        </div>
      </div>
    );
  }

  return spinner;
};

export default Loading;
