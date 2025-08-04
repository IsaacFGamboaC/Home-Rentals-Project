import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md',
  ...props 
}) => {
  const baseClasses = 'bg-white rounded-lg shadow border border-gray-200';
  const hoverClasses = hover ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer' : '';
  
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8'
  };

  const classes = `${baseClasses} ${hoverClasses} ${paddings[padding]} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
