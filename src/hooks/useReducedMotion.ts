import { useSyncExternalStore } from 'react';

function createReducedMotionStore() {
  let reducedMotion = false;
  const subscribers = new Set<() => void>();
  let mediaQuery: MediaQueryList | null = null;

  if (typeof window !== 'undefined') {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mediaQuery.matches;

    const handler = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      subscribers.forEach((cb) => cb());
    };

    mediaQuery.addEventListener('change', handler);

    return {
      getState: () => reducedMotion,
      subscribe: (cb: () => void) => {
        subscribers.add(cb);
        return () => subscribers.delete(cb);
      },
      destroy: () => {
        mediaQuery?.removeEventListener('change', handler);
      },
    };
  }

  return {
    getState: () => false,
    subscribe: (cb: () => void) => {
      subscribers.add(cb);
      return () => subscribers.delete(cb);
    },
    destroy: () => {},
  };
}

const reducedMotionStore = typeof window !== 'undefined' ? createReducedMotionStore() : null;

export function useReducedMotion(): boolean {
  if (!reducedMotionStore) return false;
  return useSyncExternalStore(
    reducedMotionStore.subscribe,
    reducedMotionStore.getState,
    () => false
  );
}