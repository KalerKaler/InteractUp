import { useRef, useEffect, useState } from 'react';
import { PhotoRingCanvas } from './PhotoRingCanvas';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import type { ImpactStory } from '@/data/impactStories';

interface PhotoRingProps {
  items: ImpactStory[];
  radius?: number;
  orbitDuration?: number;
  entryDuration?: number;
  className?: string;
  ariaLabel?: string;
}

export function PhotoRing({
  items,
  radius = 0.35,
  orbitDuration = 30000,
  entryDuration = 1500,
  className = '',
  ariaLabel = 'Student impact stories orbiting in a ring',
}: PhotoRingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [entryProgress, setEntryProgress] = useState(0);

  // Intersection observer to trigger animation when visible
  const [elementRefCallback, intersecting] = useIntersectionObserver({
    rootMargin: '0px 0px -20% 0px',
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  useEffect(() => {
    if (intersecting && !isVisible) {
      setIsVisible(true);
    }
  }, [intersecting, isVisible]);

  // Animate entry progress when visible
  useEffect(() => {
    if (!isVisible) {
      setEntryProgress(0);
      return;
    }

    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(1, elapsed / entryDuration);
      setEntryProgress(progress);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }, [isVisible, entryDuration]);

  // Combine wrapperRef and elementRef into a single ref callback
  const combinedRef = (el: HTMLDivElement | null) => {
    wrapperRef.current = el;
    if (el) {
      elementRefCallback(el);
    }
  };

  return (
    <div
      ref={combinedRef}
      className={`photo-ring-wrapper ${className}`}
      role="region"
      aria-label={ariaLabel}
      style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', maxWidth: '500px', minWidth: '300px' }}
    >
      <PhotoRingCanvas
        items={items}
        radius={radius}
        orbitDuration={orbitDuration}
        entryDuration={entryDuration}
        entryProgress={entryProgress}
        ariaLabel={ariaLabel}
      />
      {/* Accessibility description */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-live="polite">
        {items.length} photos orbiting in a ring. {items.slice(0, 3).map((item) => `${item.name}, ${item.role}`).join('; ')}{items.length > 3 ? ' and more' : ''}.
      </div>
    </div>
  );
}