import { useSyncExternalStore } from 'react';

interface ScrollState {
  progress: number;
  velocity: number;
  direction: 'up' | 'down';
  scrollY: number;
}

function createScrollStore() {
  let state: ScrollState = {
    progress: 0,
    velocity: 0,
    direction: 'down',
    scrollY: 0,
  };
  let lastScrollY = 0;
  let lastTime = performance.now();
  const subscribers = new Set<() => void>();
  let rafId: number | null = null;
  let isScrolling = false;

  function update() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
    const now = performance.now();
    const deltaTime = now - lastTime;
    const velocity = deltaTime > 0 ? (scrollY - lastScrollY) / deltaTime : 0;
    const direction = scrollY > lastScrollY ? 'down' : 'up';

    state = { progress, velocity, direction, scrollY };
    lastScrollY = scrollY;
    lastTime = now;
    subscribers.forEach((cb) => cb());
  }

  function onScroll() {
    if (!isScrolling) {
      isScrolling = true;
      rafId = requestAnimationFrame(() => {
        update();
        isScrolling = false;
      });
    }
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  return {
    getState: () => state,
    subscribe: (cb: () => void) => {
      subscribers.add(cb);
      return () => subscribers.delete(cb);
    },
    destroy: () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
      if (rafId) cancelAnimationFrame(rafId);
    },
  };
}

const scrollStore = typeof window !== 'undefined' ? createScrollStore() : null;

export function useScrollProgress(): ScrollState {
  if (!scrollStore) {
    return { progress: 0, velocity: 0, direction: 'down', scrollY: 0 };
  }
  return useSyncExternalStore(
    scrollStore.subscribe,
    scrollStore.getState,
    () => ({ progress: 0, velocity: 0, direction: 'down', scrollY: 0 })
  );
}

export function useScrollProgressSelector<T>(selector: (state: ScrollState) => T): T {
  if (!scrollStore) {
    return selector({ progress: 0, velocity: 0, direction: 'down', scrollY: 0 });
  }
  return useSyncExternalStore(
    scrollStore.subscribe,
    () => selector(scrollStore.getState()),
    () => selector({ progress: 0, velocity: 0, direction: 'down', scrollY: 0 })
  );
}