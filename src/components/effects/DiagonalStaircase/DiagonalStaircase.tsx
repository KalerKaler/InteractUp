import { useRef, useEffect, useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { DiagonalTile } from './DiagonalTile';
import type { StaircaseTile } from '@/data/streakData';

interface DiagonalStaircaseProps {
  tiles: StaircaseTile[];
  columnCount?: number;
  tileSize?: number;
  gap?: number;
  settleLayout?: 'grid' | 'masonry';
  className?: string;
  ariaLabel?: string;
}

export function DiagonalStaircase({
  tiles,
  columnCount = 7,
  tileSize = 120,
  gap = 16,
  settleLayout = 'grid',
  className = '',
  ariaLabel = 'Achievement tiles descending into calendar grid',
}: DiagonalStaircaseProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);

  // Intersection observer to trigger animation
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

  // Settle after all tiles have animated in
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setIsSettled(true), tiles.length * 80 + 500);
    return () => clearTimeout(timer);
  }, [isVisible, tiles.length]);

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columnCount}, ${tileSize}px)`,
    gap,
    justifyContent: 'center',
    marginTop: isSettled ? 0 : 'auto',
    transition: 'margin-top 0.5s ease-out',
  };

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
      className={`diagonal-staircase ${className} ${isVisible ? 'visible' : ''} ${isSettled ? 'settled' : ''}`}
      role="region"
      aria-label={ariaLabel}
      style={{ position: 'relative', minHeight: '400px' }}
    >
      <div className="diagonal-staircase-grid" style={gridStyle}>
        {tiles.map((tile, index) => (
          <DiagonalTile
            key={tile.id}
            tile={tile}
            index={index}
            isSettled={isSettled}
            tileSize={tileSize}
            isVisible={isVisible}
          />
        ))}
      </div>

      {/* Accessibility description */}
      <div style={{ position: 'absolute', left: '-9999px' }} aria-live="polite">
        {tiles.length} achievement tiles. {tiles.slice(0, 5).map((t) => t.front.label).join(', ')}{tiles.length > 5 ? ' and more' : ''}.
      </div>
    </div>
  );
}