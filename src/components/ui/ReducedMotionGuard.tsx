import { ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ReducedMotionGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function ReducedMotionGuard({ children, fallback = null }: ReducedMotionGuardProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export function useReducedMotionGuard() {
  const reducedMotion = useReducedMotion();
  return reducedMotion;
}