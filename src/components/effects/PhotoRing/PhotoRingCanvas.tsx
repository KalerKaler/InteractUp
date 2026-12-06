import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ImpactStory } from '@/data/impactStories';
import { getPhotoRingMotion } from './scrollWheelMotion';
import type { PhotoRingMotion } from './scrollWheelMotion';
import { getPhotoRingPositions } from './photoRingGeometry';
import { useOrbitAnimation } from './usePhotoRing';

interface PhotoRingCanvasProps {
  items: ImpactStory[];
  radius?: number;
  orbitDuration?: number;
  entryDuration?: number;
  entryProgress?: number;
  progress?: number;
  className?: string;
  ariaLabel?: string;
}

interface PhotoRingDrawState {
  items: ImpactStory[];
  radiusFraction: number;
  motion: PhotoRingMotion | null;
  scrollPositions: ReturnType<typeof getPhotoRingPositions>;
  orbitAngles: number[];
}

export function PhotoRingCanvas({
  items,
  radius: radiusFraction = 0.35,
  orbitDuration = 30000,
  entryDuration = 1500,
  entryProgress = 0,
  progress,
  className = '',
  ariaLabel = 'Photo ring animation',
}: PhotoRingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const [imagesLoaded, setImagesLoaded] = useState<Set<string>>(new Set());
  const startTimeRef = useRef(Date.now());
  const reducedMotion = useReducedMotion();

  const orbitAngles = useOrbitAnimation(items.length, orbitDuration, startTimeRef.current);
  const motion = progress === undefined ? null : getPhotoRingMotion(progress);
  const scrollPositions = motion
    ? getPhotoRingPositions(items.length, radiusFraction, motion.growthProgress)
    : [];
  const drawStateRef = useRef<PhotoRingDrawState>({
    items,
    radiusFraction,
    motion,
    scrollPositions,
    orbitAngles,
  });
  drawStateRef.current = { items, radiusFraction, motion, scrollPositions, orbitAngles };

  useEffect(() => {
    const loadImage = (item: ImpactStory): Promise<void> => new Promise((resolve) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.src = item.imageUrl;
      image.onload = () => {
        imagesRef.current.set(item.id, image);
        setImagesLoaded((previous) => new Set(previous).add(item.id));
        resolve();
      };
      image.onerror = () => {
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = 400;
        fallbackCanvas.height = 400;
        const context = fallbackCanvas.getContext('2d');
        if (!context) {
          resolve();
          return;
        }
        context.fillStyle = '#2A2A28';
        context.fillRect(0, 0, 400, 400);
        context.fillStyle = '#73736E';
        context.font = '24px Space Grotesk, sans-serif';
        context.textAlign = 'center';
        context.fillText(item.name.split(' ')[0], 200, 190);
        context.fillText(item.name.split(' ')[1] || '', 200, 220);

        const fallbackImage = new Image();
        fallbackImage.src = fallbackCanvas.toDataURL();
        fallbackImage.onload = () => {
          imagesRef.current.set(item.id, fallbackImage);
          setImagesLoaded((previous) => new Set(previous).add(item.id));
          resolve();
        };
        fallbackImage.onerror = () => resolve();
      };
    });

    items.forEach((item) => { void loadImage(item); });
  }, [items]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth <= 0 || cssHeight <= 0) return;

    const { items: currentItems, radiusFraction: currentRadius, motion: currentMotion, scrollPositions: currentScrollPositions, orbitAngles: currentOrbitAngles } = drawStateRef.current;
    const dpr = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(cssWidth * dpr);
    const pixelHeight = Math.round(cssHeight * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const centerX = cssWidth / 2;
    const centerY = cssHeight / 2;
    const minDimension = Math.min(cssWidth, cssHeight);
    const ringRadius = minDimension * currentRadius * (currentMotion?.growthProgress ?? 1);

    context.clearRect(0, 0, cssWidth, cssHeight);

    if (ringRadius > 0) {
      context.beginPath();
      context.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(249, 115, 22, 0.1)';
      context.lineWidth = 1;
      context.stroke();
    }

    currentItems.forEach((item, index) => {
      const image = imagesRef.current.get(item.id);
      if (!image) return;

      const position = currentScrollPositions[index];
      if (currentMotion && !position) return;

      const angle = currentMotion && position
        ? position.angle + currentMotion.rotationRadians
        : (currentOrbitAngles[index] ?? 0);
      const orbitRadius = currentMotion && position ? position.radius * minDimension : ringRadius;
      const x = centerX + orbitRadius * Math.cos(angle);
      const y = centerY + orbitRadius * Math.sin(angle);
      const imageSize = minDimension * 0.14 * (currentMotion?.portraitScale ?? 1);
      const halfSize = imageSize / 2;

      context.save();
      context.translate(x, y);
      if (!currentMotion) context.rotate(-angle);
      context.beginPath();
      context.arc(0, 0, halfSize, 0, Math.PI * 2);
      context.clip();
      context.drawImage(image, -halfSize, -halfSize, imageSize, imageSize);
      context.strokeStyle = 'rgba(249, 115, 22, 0.3)';
      context.lineWidth = 2;
      context.stroke();
      context.restore();
    });
  }, []);

  useEffect(() => {
    draw();
  }, [draw, entryProgress, imagesLoaded, items, progress, radiusFraction]);

  useEffect(() => {
    if (progress !== undefined || reducedMotion) return;

    const animate = () => {
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    };
  }, [draw, progress, reducedMotion]);

  useEffect(() => {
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
