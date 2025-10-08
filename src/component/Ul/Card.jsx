import React from 'react';

const Card = ({ 
  children, 
  bgColor = 'bg-white', 
  className = '',
  padding = 'p-6',
  rounded = 'rounded-2xl',
  shadow = 'shadow-sm',
  ...props 
}) => {
  return (
    <div 
      className={`${bgColor} ${rounded} ${padding} ${shadow} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;