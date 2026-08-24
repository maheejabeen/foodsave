import React from 'react';
import { Icons } from './Icons';

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  color = 'emerald',
  className = '',
}) => {
  const colorMap = {
    primary: {
      bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      gradient: 'from-emerald-500 to-teal-600',
      bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      glow: 'shadow-emerald-500/20',
      ring: 'ring-emerald-500/20',
    },
    emerald: {
      bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      gradient: 'from-emerald-500 to-teal-600',
      bar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      glow: 'shadow-emerald-500/20',
      ring: 'ring-emerald-500/20',
    },
    blue: {
      bg: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      gradient: 'from-blue-500 to-cyan-600',
      bar: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      glow: 'shadow-blue-500/20',
      ring: 'ring-blue-500/20',
    },
    purple: {
      bg: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      gradient: 'from-purple-500 to-indigo-600',
      bar: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      glow: 'shadow-purple-500/20',
      ring: 'ring-purple-500/20',
    },
    orange: {
      bg: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
      gradient: 'from-amber-500 to-orange-600',
      bar: 'bg-gradient-to-r from-amber-500 to-orange-500',
      glow: 'shadow-amber-500/20',
      ring: 'ring-amber-500/20',
    },
    green: {
      bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      gradient: 'from-emerald-500 to-green-600',
      bar: 'bg-gradient-to-r from-emerald-500 to-green-500',
      glow: 'shadow-emerald-500/20',
      ring: 'ring-emerald-500/20',
    },
    rose: {
      bg: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
      gradient: 'from-rose-500 to-pink-600',
      bar: 'bg-gradient-to-r from-rose-500 to-pink-500',
      glow: 'shadow-rose-500/20',
      ring: 'ring-rose-500/20',
    },
  };

  const scheme = colorMap[color] || colorMap.emerald;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 group ${className}`}
    >
      {/* Subtle top gradient accent */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${scheme.gradient} opacity-60`} />

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 truncate">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight animate-count-up">
                {value}
              </h3>
            </div>

            {subtitle && (
              <p className="text-xs text-slate-500 mt-1 truncate">{subtitle}</p>
            )}

            {trend && trendValue && (
              <div className="flex items-center gap-1.5 mt-3">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                    trend === 'up'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {trend === 'up' ? (
                    <Icons.TrendingUp className="w-3 h-3" />
                  ) : (
                    <span className="text-xs">↓</span>
                  )}
                  {trendValue}
                </span>
              </div>
            )}
          </div>

          {icon && (
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-soft transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg flex-shrink-0 ${scheme.bg} ${scheme.ring} ring-1`}
            >
              {icon}
            </div>
          )}
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="h-1 w-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full ${scheme.bar} w-3/4 rounded-r-full progress-bar-animate group-hover:w-full`}
        />
      </div>
    </div>
  );
};

export default StatCard;
