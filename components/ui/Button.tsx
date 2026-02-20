import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 uppercase tracking-wide text-sm";
  
  const variants = {
    primary: "bg-brand-gold hover:bg-amber-500 text-black shadow-amber-500/20 hover:shadow-amber-500/40 border border-transparent",
    secondary: "bg-brand-800 hover:bg-brand-700 text-white shadow-brand-900/20 border border-brand-700",
    outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black",
    white: "bg-white text-brand-900 hover:bg-gray-100 shadow-white/10"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};