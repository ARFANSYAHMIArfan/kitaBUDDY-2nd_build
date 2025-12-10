import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyle = "font-hand text-xl px-8 py-3 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)] transition-all active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] border-2 border-coffee transform hover:-rotate-1";
  
  const variants = {
    primary: "bg-school-yellow text-coffee",
    secondary: "bg-white text-coffee",
    danger: "bg-red-500 text-white border-red-800"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
