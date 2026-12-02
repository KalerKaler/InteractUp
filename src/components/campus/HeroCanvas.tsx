import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface WaveConfig {
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  color: string;
  width: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  mouseInfluence: number;
}

interface GlowOrb {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  radius: number;
  color: string;
  opacity: number;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.0005,
      speedY: (Math.random() - 0.5) * 0.0005,
      opacity: Math.random() * 0.5 + 0.1,
      color: `hsl(${Math.random() * 30 + 15}, 100%, ${Math.random() * 30 + 50}%)`,
      mouseInfluence: Math.random() * 0.3 + 0.1,
    }))
  );

  const [mouseParticles] = useState<Particle[]>(() =>
    Array.from({ length: 8 }, () => ({
      x: 0.5,
      y: 0.5,
      size: Math.random() * 3 + 2,
      speedX: 0,
      speedY: 0,
      opacity: Math.random() * 0.4 + 0.2,
      color: `hsl(${Math.random() * 30 + 15}, 100%, ${Math.random() * 20 + 60}%)`,
      mouseInfluence: Math.random() * 0.5 + 0.3,
    }))
  );

  const [glowOrbs] = useState<GlowOrb[]>(() => [
    { x: 0.2, y: 0.3, targetX: 0.2, targetY: 0.3, radius: 0.4, color: 'rgba(249, 115, 22, 0.15)', opacity: 1 },
    { x: 0.8, y: 0.7, targetX: 0.8, targetY: 0.7, radius: 0.35, color: 'rgba(245, 158, 11, 0.12)', opacity: 1 },
    { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, radius: 0.5, color: 'rgba(251, 191, 36, 0.1)', opacity: 1 },
  ]);

  const waves: WaveConfig[] = [
    { amplitude: 60, frequency: 0.008, speed: 0.5, phase: 0, color: 'rgba(249, 115, 22, 0.3)', width: 3 },
    { amplitude: 45, frequency: 0.012, speed: 0.7, phase: Math.PI / 3, color: 'rgba(245, 158, 11, 0.25)', width: 2.5 },
    { amplitude: 35, frequency: 0.018, speed: 0.9, phase: Math.PI / 2, color: 'rgba(251, 191, 36, 0.2)', width: 2 },
    { amplitude: 25, frequency: 0.025, speed: 1.1, phase: Math.PI, color: 'rgba(253, 224, 71, 0.15)', width: 1.5 },
  ];

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      mouseRef.current = {
        x: (touch.clientX - rect.left) / rect.width,
        y: (touch.clientY - rect.top) / rect.height,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Animation loop
  useEffect(() => {
    if (reducedMotion) {
      drawStatic();
      return;
    }

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      draw();
    };
    animate();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [reducedMotion]);

  const draw = () => {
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
    const centerY = cssHeight / 2;
    const time = Date.now() * 0.001;

    // Clear
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Draw glow orbs
    glowOrbs.forEach((orb) => {
      orb.targetX = mouseRef.current.x;
      orb.targetY = mouseRef.current.y;
      orb.x += (orb.targetX - orb.x) * 0.02;
      orb.y += (orb.targetY - orb.y) * 0.02;

      const gradient = ctx.createRadialGradient(
        orb.x * cssWidth, orb.y * cssHeight, 0,
        orb.x * cssWidth, orb.y * cssHeight, Math.max(cssWidth, cssHeight) * orb.radius
      );
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, cssWidth, cssHeight);
    });

    // Draw waves
    waves.forEach((wave) => {
      ctx.beginPath();
      ctx.strokeStyle = wave.color;
      ctx.lineWidth = wave.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const points = 100;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * cssWidth;
        const progress = x * wave.frequency;
        const mouseInfluence = (mouseRef.current.x - 0.5) * 20 * (1 - i / points);
        const y = centerY +
          Math.sin(progress + time * wave.speed + wave.phase) * wave.amplitude +
          Math.sin(progress * 2 + time * wave.speed * 1.3 + wave.phase) * (wave.amplitude * 0.3) +
          mouseInfluence;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    // Draw ambient particles
    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;

      const dx = (mouseRef.current.x - p.x) * p.mouseInfluence * 0.001;
      const dy = (mouseRef.current.y - p.y) * p.mouseInfluence * 0.001;
      p.x += dx;
      p.y += dy;

      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1;
      if (p.y > 1) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x * cssWidth, p.y * cssHeight, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace('hsl', 'hsla').replace('%)', `, ${p.opacity})`);
      ctx.fill();
    });

    // Draw mouse-following particles
    mouseParticles.forEach((p) => {
      const dx = (mouseRef.current.x - p.x) * 0.1;
      const dy = (mouseRef.current.y - p.y) * 0.1;
      p.x += dx;
      p.y += dy;

      ctx.beginPath();
      ctx.arc(p.x * cssWidth, p.y * cssHeight, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace('hsl', 'hsla').replace('%)', `, ${p.opacity})`);
      ctx.fill();
    });
  };

  const drawStatic = () => {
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
    const centerY = cssHeight / 2;

    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Draw subtle static waves
    waves.forEach((wave) => {
      ctx.beginPath();
      ctx.strokeStyle = wave.color;
      ctx.lineWidth = wave.width;
      ctx.lineCap = 'round';

      const points = 50;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * cssWidth;
        const progress = x * wave.frequency;
        const y = centerY + Math.sin(progress + wave.phase) * wave.amplitude * 0.3;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    // Draw glow orbs at fixed positions
    glowOrbs.forEach((orb) => {
      const gradient = ctx.createRadialGradient(
        orb.x * cssWidth, orb.y * cssHeight, 0,
        orb.x * cssWidth, orb.y * cssHeight, Math.max(cssWidth, cssHeight) * orb.radius
      );
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, cssWidth, cssHeight);
    });
  };

  // Handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      if (reducedMotion) drawStatic();
      else draw();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [reducedMotion]);

  return (
    <div className="hero-canvas-wrapper" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="hero-canvas"
        aria-hidden="true"
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}