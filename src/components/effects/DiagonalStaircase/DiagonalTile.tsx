import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useState, useEffect } from 'react';
import type { StaircaseTile } from '@/data/streakData';

interface DiagonalTileProps {
  tile: StaircaseTile;
  index: number;
  isSettled: boolean;
  tileSize: number;
  isVisible: boolean;
  className?: string;
}

export function DiagonalTile({ tile, index, isSettled, tileSize, isVisible, className = '' }: DiagonalTileProps) {
  const reducedMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Trigger animation when visible
  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isVisible, hasAnimated]);

  // For reduced motion, show settled state immediately
  const shouldAnimate = !reducedMotion && isVisible && hasAnimated && !isSettled;

  return (
    <div
      className={`diagonal-tile ${isFlipped ? 'flipped' : ''} ${className} ${shouldAnimate ? 'animating' : ''} ${isSettled ? 'settled' : ''}`}
      style={{
        width: tileSize,
        height: tileSize,
        '--tile-size': `${tileSize}px`,
        '--tile-index': index,
        animationDelay: `${index * 0.08}s`,
      } as React.CSSProperties}
      onMouseEnter={() => !reducedMotion && setIsFlipped(true)}
      onMouseLeave={() => !reducedMotion && setIsFlipped(false)}
      onTouchStart={() => !reducedMotion && setIsFlipped(true)}
      onTouchEnd={() => !reducedMotion && setIsFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsFlipped(!isFlipped);
        }
      }}
      aria-label={`${tile.front.label}. ${tile.back.title}. ${tile.back.description}`}
    >
      <div className="diagonal-tile-front" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-line)' }}>
        {tile.front.icon && <span className="diagonal-tile-icon" style={{ fontSize: '1.5rem' }}>{tile.front.icon}</span>}
        <span className="diagonal-tile-label" style={{ fontWeight: 600 }}>{tile.front.label}</span>
        {tile.front.variant === 'certificate' && <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-gold)' }}>{tile.front.label}</span>}
      </div>
      <div className="diagonal-tile-back" style={{ background: 'linear-gradient(135deg, var(--color-accent-coral), var(--color-accent-coral-strong))' }}>
        <span className="diagonal-tile-back-title">{tile.back.title}</span>
        <span className="diagonal-tile-back-desc">{tile.back.description}</span>
        {tile.back.meta && <span className="diagonal-tile-back-meta">{tile.back.meta}</span>}
        {tile.back.cta && (
          <a href={tile.back.cta.href} className="btn btn-ghost btn-sm" style={{ marginTop: 'var(--space-sm)' }}>
            {tile.back.cta.label}
          </a>
        )}
      </div>
    </div>
  );
}