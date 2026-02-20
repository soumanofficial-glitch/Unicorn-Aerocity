import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'dark' | 'darker' | 'light';
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id, variant = 'dark' }) => {
  const bgColors = {
    dark: 'bg-brand-900',   // Deep Slate
    darker: 'bg-[#0a0f1c]', // Near Black
    light: 'bg-white',      // High Contrast
  };

  return (
    <section 
      id={id} 
      className={`py-20 md:py-28 px-4 sm:px-6 lg:px-8 ${bgColors[variant]} ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};