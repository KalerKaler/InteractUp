import { useEffect, useRef, useState, useCallback } from 'react';

interface IntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

export function useIntersectionObserver(
  options: IntersectionObserverOptions = {}
): [(el: HTMLElement | null) => void, boolean] {
  const { freezeOnceVisible = false, ...observerOptions } = options;
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const frozenRef = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Create ref callback that sets the element state - memoized to prevent ref callback changes
  const refCallback = useCallback((el: HTMLElement | null) => {
    setElement(el);
  }, []);

  useEffect(() => {
    if (!element || frozenRef.current) return;

    observerRef.current = new IntersectionObserver(([entry]) => {
      const intersecting = entry.isIntersecting;
      setIsIntersecting(intersecting);
      if (intersecting && freezeOnceVisible) {
        frozenRef.current = true;
        observerRef.current?.disconnect();
      }
    }, observerOptions);

    observerRef.current.observe(element);
    return () => observerRef.current?.disconnect();
  }, [element, freezeOnceVisible, observerOptions.root, observerOptions.rootMargin, observerOptions.threshold]);

  return [refCallback, isIntersecting];
}

export function useIntersectionObservers(
  elements: (HTMLElement | null)[],
  options: IntersectionObserverInit = {}
): boolean[] {
  const [entries, setEntries] = useState<IntersectionObserverEntry[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((newEntries) => {
      setEntries((prev) => {
        const updated = [...prev];
        newEntries.forEach((entry) => {
          const index = elements.findIndex((el) => el === entry.target);
          if (index !== -1) {
            updated[index] = entry;
          }
        });
        return updated;
      });
    }, options);

    elements.forEach((el) => {
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [elements, options.root, options.rootMargin, options.threshold]);

  return entries.map((entry) => entry?.isIntersecting ?? false);
}