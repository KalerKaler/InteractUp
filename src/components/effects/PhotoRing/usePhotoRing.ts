import { useMemo } from 'react';

export interface PhotoRingItem {
  id: string;
  imageUrl: string;
  alt: string;
  name: string;
  role: string;
  quote: string;
}

interface ComputedPosition {
  angle: number;
  radius: number;
  x: number;
  y: number;
  initialAngle: number;
  initialRadius: number;
  targetAngle: number;
  targetRadius: number;
}

export function usePhotoRing(
  items: PhotoRingItem[],
  radiusFraction: number = 0.35,
  entryProgress: number = 0
): ComputedPosition[] {
  return useMemo(() => {
    const count = items.length;
    if (count === 0) return [];

    // Golden angle for Fibonacci spiral distribution
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.39996 radians

    return items.map((_, index) => {
      // Initial position: Fibonacci spiral scatter
      const initialRadius = radiusFraction * 0.3 * Math.sqrt(index + 1); // Start closer to center
      const initialAngle = index * goldenAngle;

      // Target position: Evenly spaced ring
      const targetRadius = radiusFraction;
      const targetAngle = (index / count) * Math.PI * 2;

      // Interpolate based on entry progress (0 to 1)
      const currentRadius = initialRadius + (targetRadius - initialRadius) * entryProgress;
      const currentAngle = initialAngle + (targetAngle - initialAngle) * entryProgress;

      // Convert to cartesian (center at 0.5, 0.5 normalized)
      const x = 0.5 + currentRadius * Math.cos(currentAngle);
      const y = 0.5 + currentRadius * Math.sin(currentAngle);

      return {
        angle: currentAngle,
        radius: currentRadius,
        x,
        y,
        initialAngle,
        initialRadius,
        targetAngle,
        targetRadius,
      };
    });
  }, [items, radiusFraction, entryProgress]);
}

export function useOrbitAnimation(
  count: number,
  orbitDuration: number = 30000,
  startTime: number = Date.now()
): number[] {
  // This hook returns current orbit angles for each item
  // Used by the canvas component for continuous orbit animation
  const elapsed = Date.now() - startTime;
  const orbitProgress = (elapsed % orbitDuration) / orbitDuration;
  const baseAngle = orbitProgress * Math.PI * 2;

  return Array.from({ length: count }, (_, i) => {
    const itemAngle = (i / count) * Math.PI * 2;
    return baseAngle + itemAngle;
  });
}