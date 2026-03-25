import React, { useRef, useEffect, useState } from 'react';

interface TextRevealProps {
  text: string;
  highlights?: string[];
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({ text, highlights = [], className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Adjust start/end to control when the animation happens relative to viewport
      const startY = windowHeight * 0.85; 
      const endY = windowHeight * 0.25;
      
      let progress = (startY - rect.top) / (startY - endY);
      progress = Math.max(0, Math.min(1, progress));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Split text into sentences for line breaking
  // Regex finds sentences ending in . ! or ?
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text];
  
  // Calculate total words for global progress
  // We use the same splitting logic inside the render to ensure indices match
  const allWordsCount = sentences.reduce((acc, sentence) => {
    return acc + sentence.trim().split(/\s+/).length;
  }, 0);

  let globalWordIndex = 0;

  return (
    <div ref={containerRef} className={`relative py-32 bg-dark ${className}`}>
      <div className="max-w-5xl mx-auto px-6">
         <div className="flex flex-col gap-6 md:gap-8 items-start text-left">
           {sentences.map((sentence, sIdx) => {
             const wordsInSentence = sentence.trim().split(/\s+/);
             
             return (
               <p key={sIdx} className="flex flex-wrap gap-x-[0.3em] gap-y-2 leading-tight">
                 {wordsInSentence.map((word, wIdx) => {
                   const currentGlobalIndex = globalWordIndex;
                   globalWordIndex++; // Increment for next word

                   const progressPoint = currentGlobalIndex / allWordsCount;
                   const isRevealed = scrollProgress > progressPoint;
                   
                   // Highlight logic
                   const cleanWord = word.replace(/[^a-zA-Z0-9]/g, "");
                   const isHighlight = highlights.some(h => cleanWord.toLowerCase() === h.toLowerCase());

                   return (
                     <span 
                       key={wIdx}
                       className={`
                         text-3xl md:text-5xl lg:text-6xl font-sans font-bold transition-all duration-500
                         ${isHighlight ? 'text-brand' : 'text-white'}
                       `}
                       style={{ 
                         opacity: isRevealed ? 1 : 0.1,
                         filter: isRevealed ? 'blur(0px)' : 'blur(2px)',
                         transform: isRevealed ? 'translateY(0)' : 'translateY(4px)',
                         transitionDelay: `${wIdx * 5}ms` // subtle stagger
                       }}
                     >
                       {word}
                     </span>
                   );
                 })}
               </p>
             );
           })}
         </div>
      </div>
    </div>
  );
};