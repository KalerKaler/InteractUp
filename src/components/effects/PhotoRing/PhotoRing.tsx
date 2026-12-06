import { useEffect, useState } from 'react';
import { PhotoRingCanvas } from './PhotoRingCanvas';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import type { ImpactStory } from '@/data/impactStories';

interface PhotoRingProps {
  items: ImpactStory[];
  radius?: number;
  orbitDuration?: number;
  entryDuration?: number;
  progress?: number;
  className?: string;
  ariaLabel?: string;
}

export function PhotoRing(props: PhotoRingProps) {
  if (props.progress !== undefined) {
    return <ScrollDrivenPhotoRing {...props} progress={props.progress} />;
  }

  return <AnimatedPhotoRing {...props} />;
}

function AnimatedPhotoRing({
  items,
  radius = 0.35,
  orbitDuration = 30000,
  entryDuration = 1500,
  className = '',
  ariaLabel = 'Student impact stories orbiting in a ring',
}: PhotoRingProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [entryProgress, setEntryProgress] = useState(0);

  const [elementRefCallback, intersecting] = useIntersectionObserver({
    rootMargin: '0px 0px -20% 0px',
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  useEffect(() => {
    if (intersecting && !isVisible) setIsVisible(true);
  }, [intersecting, isVisible]);

  useEffect(() => {
    if (!isVisible) {
      setEntryProgress(0);
      return;
    }

    const start = Date.now();
    let frameId: number | null = null;
    const animate = () => {
      const elapsed = Date.now() - start;
      const nextProgress = Math.min(1, elapsed / entryDuration);
      setEntryProgress(nextProgress);
      if (nextProgress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [isVisible, entryDuration]);

  return (
    <div
      ref={elementRefCallback}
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
      <PhotoRingDescription items={items} />
    </div>
  );
}

function ScrollDrivenPhotoRing({
  items,
  radius = 0.35,
  progress,
  className = '',
  ariaLabel = 'Student impact stories orbiting in a ring',
}: PhotoRingProps & { progress: number }) {
  return (
    <div
      className={`photo-ring-wrapper photo-ring-wrapper--scroll-driven ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      <PhotoRingCanvas items={items} radius={radius} progress={progress} ariaLabel={ariaLabel} />
      <PhotoRingDescription items={items} />
    </div>
  );
}

function PhotoRingDescription({ items }: { items: ImpactStory[] }) {
  return (
    <div className="photo-ring-description" aria-live="polite">
      {items.length} photos orbiting in a ring. {items.slice(0, 3).map((item) => `${item.name}, ${item.role}`).join('; ')}{items.length > 3 ? ' and more' : ''}.
    </div>
  );
}
