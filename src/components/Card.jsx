const Card = ({ 
  children, 
  className = '', 
  hover = false,
  padding = true,
  ...props 
}) => {
  return (
    <div
      className={`bg-surface rounded-xl shadow-soft border border-border ${
        hover ? 'hover:shadow-medium transition-all duration-200 cursor-pointer' : ''
      } ${padding ? 'p-6' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
