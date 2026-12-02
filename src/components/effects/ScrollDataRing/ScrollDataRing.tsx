import { useRef, useEffect, useState } from 'react';
import { ScrollDataRingSVG } from './ScrollDataRingSVG';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { CourseModule } from '@/data/courseModules';

interface ScrollDataRingProps {
  modules: CourseModule[];
  size?: number;
  strokeWidth?: number;
  gap?: number;
  className?: string;
  ariaLabel?: string;
  /** External trigger to start animation (e.g., from scroll lock) */
  shouldAnimate?: boolean;
}

export function ScrollDataRing({
  modules,
  size = 400,
  strokeWidth = 12,
  gap = 16,
  className = '',
  ariaLabel = 'Course progress rings growing and rotating on scroll',
  shouldAnimate: externalShouldAnimate,
}: ScrollDataRingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  // Intersection observer to trigger animation (fallback if no external trigger)
  const [elementRefCallback, intersecting] = useIntersectionObserver({
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  useEffect(() => {
    if (intersecting && !isVisible) {
      setIsVisible(true);
    }
  }, [intersecting, isVisible]);

  // Determine if we should animate - external trigger takes precedence
  const shouldAnimate = externalShouldAnimate ?? isVisible;

  // Animate rings when shouldAnimate becomes true - GROW + ROTATE
  useEffect(() => {
    if (!shouldAnimate || reducedMotion) {
      setAnimationProgress(1);
      return;
    }

    const start = Date.now();
    // Longer duration for grow+rotate: 2.5 seconds
    const duration = 2500;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out expo for smooth grow, then linear for rotation
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setAnimationProgress(easedProgress);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }, [shouldAnimate, reducedMotion]);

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
      className={`scroll-data-ring-wrapper ${className}`}
      role="region"
      aria-label={ariaLabel}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1 / 1',
        maxWidth: `${size}px`,
        minWidth: '300px',
        '--ring-count': modules.length,
        ...Object.fromEntries(
          modules.map((_, i) => [`--ring-${i}-start`, '0%'])
        ),
      } as React.CSSProperties}
    >
      <ScrollDataRingSVG
        modules={modules}
        size={size}
        strokeWidth={strokeWidth}
        gap={gap}
        isVisible={shouldAnimate}
        animationProgress={animationProgress}
        reducedMotion={reducedMotion}
      />

      {/* Accessibility description */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-live="polite">
        {modules.length} progress rings. {modules.map((m) => `${m.name}: ${Math.round(m.progress * 100)}%`).join(', ')}.
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .scroll-data-ring-wrapper {
          contain: layout paint;
        }
        @media (prefers-reduced-motion: reduce) {
          .scroll-data-ring .ring-progress {
            stroke-dashoffset: 0;
          }
        }
      `
      }} />
    </div>
  );
}