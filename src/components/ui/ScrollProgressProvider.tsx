import { createContext, useContext, ReactNode } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

interface ScrollProgressContextValue {
  progress: number;
  velocity: number;
  direction: 'up' | 'down';
  scrollY: number;
}

const ScrollProgressContext = createContext<ScrollProgressContextValue | null>(null);

export function ScrollProgressProvider({ children }: { children: ReactNode }) {
  const scrollState = useScrollProgress();

  return (
    <ScrollProgressContext.Provider value={scrollState}>
      {children}
    </ScrollProgressContext.Provider>
  );
}

export function useScrollProgressContext(): ScrollProgressContextValue {
  const context = useContext(ScrollProgressContext);
  if (!context) {
    throw new Error('useScrollProgressContext must be used within ScrollProgressProvider');
  }
  return context;
}