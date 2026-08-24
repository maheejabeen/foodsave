import React from 'react';
import Button from './Button';

const EmptyState = ({
  icon = '🍱',
  title = 'No items found',
  description = 'Get started by creating your first entry or adjust your filters.',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-14 px-4 text-center ${className}`}>
      <div className="w-20 h-20 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-3xl flex items-center justify-center mb-5 shadow-soft animate-float text-4xl">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
