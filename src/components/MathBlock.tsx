import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, displayMode = true }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      katex.render(latex, ref.current, {
        displayMode,
        throwOnError: false,
      });
    }
  }, [latex, displayMode]);

  return <div ref={ref} className="math-block" />;
};
