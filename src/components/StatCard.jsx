import Card from './Card';

const StatCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-600 border-primary-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    green: 'bg-green-50 text-green-600 border-green-100',
  };

  return (
    <Card hover padding={false} className="overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-text-secondary mb-2">{title}</p>
            <p className="text-3xl font-bold text-text-primary mb-2">{value}</p>
            {trend && trendValue && (
              <div className={`inline-flex items-center gap-1 text-sm font-medium ${
                trend === 'up' ? 'text-success' : 'text-error'
              }`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  {trend === 'up' ? (
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  ) : (
                    <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  )}
                </svg>
                <span>{trendValue}</span>
              </div>
            )}
          </div>
          {icon && (
            <div className={`p-3 rounded-xl border ${colorClasses[color]} shadow-soft`}>
              {icon}
            </div>
          )}
        </div>
      </div>
      <div className={`h-1 ${color === 'primary' ? 'bg-primary-100' : color === 'blue' ? 'bg-blue-100' : color === 'purple' ? 'bg-purple-100' : color === 'orange' ? 'bg-orange-100' : 'bg-green-100'}`}></div>
    </Card>
  );
};

export default StatCard;
