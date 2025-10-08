import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  disabled = false,
  ...props 
}) => {
 
  return (
    <button onClick={onClick} disabled={disabled} {...props}>{children}</button>
  );
};

export default Button;