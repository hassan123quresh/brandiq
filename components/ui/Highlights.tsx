import React from 'react';

interface HighlightProps {
  children: React.ReactNode;
  type?: 'underline' | 'circle' | 'paper';
  className?: string;
  color?: string;
}

export const Highlight: React.FC<HighlightProps> = ({ children, type = 'underline', className = "", color = "#f2572b" }) => {
  if (type === 'paper') {
    return (
      <span 
        className={`relative inline-block px-2 py-1 mx-1 rounded-md transform -rotate-2 ${className}`}
        style={{ backgroundColor: color }}
      >
        <span className="relative z-10 text-white font-bold">{children}</span>
      </span>
    );
  }

  return (
    <span className={`relative inline-block px-1 ${className}`}>
      <span className="relative z-10">{children}</span>
      {type === 'underline' && (
        <svg 
          className="absolute left-0 w-full h-[0.4em] -bottom-1 pointer-events-none select-none text-brand"
          viewBox="0 0 300 15" 
          preserveAspectRatio="none"
        >
          <path 
            d="M6.35355 12.3536C65.8036 3.90355 197.804 -4.09645 293.354 7.85355" 
            stroke="currentColor" 
            strokeWidth="5" 
            strokeLinecap="round" 
            fill="none"
          />
        </svg>
      )}
      {type === 'circle' && (
        <svg 
          className="absolute -left-[4%] -top-[12%] w-[108%] h-[125%] pointer-events-none select-none text-brand"
          viewBox="0 0 236 78" 
          fill="none" 
          preserveAspectRatio="none"
        >
          <path 
            d="M225.467 29.3562C219.06 14.7323 189.559 5.86241 126.91 3.42173C64.2612 0.981057 15.6599 10.1583 6.95381 27.2762C-1.75232 44.3942 32.548 63.3056 94.4627 70.8126C156.377 78.3196 211.597 73.1326 226.745 57.0622C230.147 53.4542 231.291 50.1706 230.198 47.4562" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
};