import { useEffect, useRef, useState, useCallback } from 'react';

interface UseScrollLockOptions {
  /** Element to watch for intersection */
  targetId: string;
  /** Duration to lock scroll (ms) */
  lockDuration?: number;
  /** Root margin for intersection observer */
  rootMargin?: string;
  /** Threshold for intersection */
  threshold?: number;
  /** Callback when lock starts */
  onLock?: () => void;
  /** Callback when lock ends */
  onUnlock?: () => void;
  /** Only trigger once */
  once?: boolean;
}

export function useScrollLock({
  targetId,
  lockDuration = 2000,
  rootMargin = '0px 0px -50% 0px',
  threshold = 0.1,
  onLock,
  onUnlock,
  once = true,
}: UseScrollLockOptions) {
  const [isLocked, setIsLocked] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const lockTimeoutRef = useRef<number | null>(null);
  const scrollPositionRef = useRef(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isLockingRef = useRef(false);

  const unlock = useCallback(() => {
    if (lockTimeoutRef.current) {
      clearTimeout(lockTimeoutRef.current);
      lockTimeoutRef.current = null;
    }
    setIsLocked(false);
    isLockingRef.current = false;
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.top = '';
    window.scrollTo(0, scrollPositionRef.current);
    onUnlock?.();
  }, [onUnlock]);

  const lock = useCallback(() => {
    if (isLockingRef.current) return;
    isLockingRef.current = true;
    scrollPositionRef.current = window.scrollY;
    setIsLocked(true);
    onLock?.();

    // Prevent scrolling smoothly
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.top = `-${scrollPositionRef.current}px`;

    lockTimeoutRef.current = window.setTimeout(unlock, lockDuration);
  }, [lockDuration, onLock, unlock]);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasTriggered || !once) {
            if (!isLocked && !isLockingRef.current) {
              setHasTriggered(true);
              lock();
            }
          }
        } else if (!once && hasTriggered && isLocked) {
          // If not once, unlock when leaving
          unlock();
        }
      },
      { rootMargin, threshold }
    );

    observerRef.current.observe(target);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      if (lockTimeoutRef.current) {
        clearTimeout(lockTimeoutRef.current);
      }
      // Cleanup styles on unmount
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
    };
  }, [targetId, rootMargin, threshold, once, hasTriggered, isLocked, lock, unlock]);

  return { isLocked, hasTriggered };
}