import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ 
  children, 
  className = "", 
  containerClassName = "",
  ...props 
}) => {
  return (
    <div className={`relative z-0 overflow-hidden p-[2px] flex items-center justify-center rounded-full hover:scale-105 transition-all duration-300 active:scale-95 group shadow-[0_0_30px_rgba(238,110,77,0.3)] bg-white/10 ${containerClassName}`}>
        <div className="absolute inset-0 z-[-1] animate-rotate" style={{
            left: '-50%',
            top: '-50%',
            width: '200%',
            height: '200%',
            backgroundPosition: '100% 50%',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '50% 50%',
            backgroundImage: 'linear-gradient(#f2572b, #f2572b)',
            filter: 'blur(6px)',
        }}></div>
        <button 
            className={`relative z-10 w-full h-full px-8 py-3 bg-[#20201F]/90 text-white rounded-full font-semibold flex items-center justify-center gap-2 backdrop-blur-xl hover:bg-[#2a2a29] transition-colors ${className}`}
            {...props}
        >
            {children}
        </button>
    </div>
  );
};