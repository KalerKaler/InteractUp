import { useEffect, useRef, useState, useCallback } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ImpactStory } from '@/data/impactStories';
import { usePhotoRing, useOrbitAnimation } from './usePhotoRing';

interface PhotoRingCanvasProps {
  items: ImpactStory[];
  radius?: number;
  orbitDuration?: number;
  entryDuration?: number;
  entryProgress?: number;
  className?: string;
  ariaLabel?: string;
}

export function PhotoRingCanvas({
  items,
  radius: radiusFraction = 0.35,
  orbitDuration = 30000,
  entryDuration = 1500,
  entryProgress = 0,
  className = '',
  ariaLabel = 'Photo ring animation',
}: PhotoRingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const [imagesLoaded, setImagesLoaded] = useState<Set<string>>(new Set());
  const startTimeRef = useRef(Date.now());
  const reducedMotion = useReducedMotion();

  // Compute positions using entryProgress from parent
  const positions = usePhotoRing(items, radiusFraction, entryProgress);
  const orbitAngles = useOrbitAnimation(items.length, orbitDuration, startTimeRef.current);

  // Preload images
  useEffect(() => {
    const loadImage = (item: ImpactStory): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = item.imageUrl;
        img.onload = () => {
          imagesRef.current.set(item.id, img);
          setImagesLoaded((prev) => new Set(prev).add(item.id));
          resolve();
        };
        img.onerror = () => {
          // Create fallback SVG
          const canvas = document.createElement('canvas');
          canvas.width = 400;
          canvas.height = 400;
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = '#2A2A28';
          ctx.fillRect(0, 0, 400, 400);
          ctx.fillStyle = '#73736E';
          ctx.font = '24px Space Grotesk, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(item.name.split(' ')[0], 200, 190);
          ctx.fillText(item.name.split(' ')[1] || '', 200, 220);
          const fallbackImg = new Image();
          fallbackImg.src = canvas.toDataURL();
          fallbackImg.onload = () => {
            imagesRef.current.set(item.id, fallbackImg);
            setImagesLoaded((prev) => new Set(prev).add(item.id));
            resolve();
          };
        };
      });
    };

    items.forEach(loadImage);
  }, [items]);

  // Continuous orbit animation
  useEffect(() => {
    if (reducedMotion) return;

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      draw();
    };
    animate();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [reducedMotion, orbitAngles, positions, imagesLoaded]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width = canvas.offsetWidth * dpr;
    const height = canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    const cssWidth = canvas.offsetWidth;
    const cssHeight = canvas.offsetHeight;
    const centerX = cssWidth / 2;
    const centerY = cssHeight / 2;
    const ringRadius = Math.min(cssWidth, cssHeight) * radiusFraction;

    // Clear
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Draw subtle background ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw each image
    items.forEach((item, index) => {
      const img = imagesRef.current.get(item.id);
      if (!img) return;

      const pos = positions[index];
      const orbitAngle = orbitAngles[index];

      // Position on ring (with orbit animation)
      const x = centerX + ringRadius * Math.cos(orbitAngle);
      const y = centerY + ringRadius * Math.sin(orbitAngle);

      // Counter-rotate to keep upright
      const counterRotation = -orbitAngle;

      // Image size (responsive)
      const imgSize = Math.min(cssWidth, cssHeight) * 0.12;
      const halfSize = imgSize / 2;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(counterRotation);

      // Circular clip
      ctx.beginPath();
      ctx.arc(0, 0, halfSize, 0, Math.PI * 2);
      ctx.clip();

      // Draw image
      ctx.drawImage(img, -halfSize, -halfSize, imgSize, imgSize);

      // Subtle border
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    });
  }, [items, positions, orbitAngles, radiusFraction, imagesLoaded]);

  // Handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => draw();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={`photo-ring-canvas ${className}`}
      aria-hidden="true"
      role="img"
      aria-label={ariaLabel}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}