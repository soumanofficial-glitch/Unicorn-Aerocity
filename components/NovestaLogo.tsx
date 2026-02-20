import React from 'react';

interface NovestaLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const NovestaLogo: React.FC<NovestaLogoProps> = ({ className = '', variant = 'light' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-brand-900';
  const goldColor = 'bg-brand-gold';
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <span className={`font-serif text-3xl md:text-4xl tracking-wide font-bold leading-none ${textColor}`}>
        NOVESTA
      </span>
      <div className="flex items-center gap-2 w-full justify-between mt-1 px-1">
         {/* Left Triple Lines */}
         <div className="flex flex-col gap-[3px] w-full max-w-[40px] flex-grow">
            <div className={`h-[2px] w-full ${goldColor}`}></div>
            <div className={`h-[2px] w-full ${goldColor}`}></div>
            <div className={`h-[2px] w-full ${goldColor}`}></div>
         </div>
         
         {/* Group Text */}
         <span className={`font-sans text-[10px] md:text-xs font-bold tracking-[0.25em] ${textColor} uppercase px-2`}>
           GROUP
         </span>
         
         {/* Right Triple Lines */}
         <div className="flex flex-col gap-[3px] w-full max-w-[40px] flex-grow">
            <div className={`h-[2px] w-full ${goldColor}`}></div>
            <div className={`h-[2px] w-full ${goldColor}`}></div>
            <div className={`h-[2px] w-full ${goldColor}`}></div>
         </div>
      </div>
    </div>
  );
};