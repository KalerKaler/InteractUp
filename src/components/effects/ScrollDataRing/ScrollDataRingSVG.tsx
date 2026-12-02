import { useMemo } from 'react';
import type { CourseModule } from '@/data/courseModules';

interface ScrollDataRingSVGProps {
  modules: CourseModule[];
  size: number;
  strokeWidth: number;
  gap: number;
  isVisible: boolean;
  animationProgress: number;
  reducedMotion: boolean;
}

export function ScrollDataRingSVG({ modules, size, strokeWidth, gap, isVisible, animationProgress, reducedMotion }: ScrollDataRingSVGProps) {
  const center = size / 2;

  const rings = useMemo(() => {
    return modules.map((module, index) => {
      const radius = center - strokeWidth / 2 - index * (strokeWidth + gap);
      const circumference = 2 * Math.PI * radius;
      const offset = circumference * (1 - module.progress);

      return {
        ...module,
        radius,
        circumference,
        offset,
        index,
      };
    });
  }, [modules, center, strokeWidth, gap]);

  // Calculate per-ring progress with staggered delays
  // animationProgress goes from 0 to 1 over 2.5s
  // Each ring starts after a delay, grows (scale 0->1) and rotates
  const getRingTransform = (ringIndex: number) => {
    if (reducedMotion || !isVisible) {
      return { scale: 1, rotate: 0, strokeDashoffset: 0 };
    }

    const delayPerRing = 0.15; // 15% of total progress per ring delay (375ms at 2.5s)
    const ringStart = ringIndex * delayPerRing;
    const ringDuration = 0.6; // Each ring takes 60% of progress to complete (1.5s at 2.5s)
    const ringEnd = ringStart + ringDuration;

    const ringProgress = Math.min(1, Math.max(0, (animationProgress - ringStart) / (ringEnd - ringStart)));

    if (ringProgress <= 0) {
      return { scale: 0, rotate: 0, strokeDashoffset: rings[ringIndex]?.circumference || 0 };
    }

    // Grow: scale from 0 to 1 with ease-out expo
    const scaleProgress = ringProgress < 0.7 ? ringProgress / 0.7 : 1;
    const scale = scaleProgress === 1 ? 1 : 1 - Math.pow(2, -10 * scaleProgress);

    // Rotate: continuous rotation during animation, 2 full rotations (720deg)
    const rotate = ringProgress * 720; // degrees

    // Stroke draw: starts after scale reaches ~0.5, completes by end
    const strokeStart = 0.4;
    const strokeProgress = ringProgress <= strokeStart ? 0 : Math.min(1, (ringProgress - strokeStart) / (1 - strokeStart));
    const circumference = rings[ringIndex]?.circumference || 0;
    const strokeDashoffset = circumference * (1 - strokeProgress);

    return { scale, rotate, strokeDashoffset };
  };

  return (
    <svg
      className="scroll-data-ring"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
    >
      {/* Background rings - always visible */}
      {rings.map((ring) => (
        <circle
          key={`bg-${ring.id}`}
          cx={center}
          cy={center}
          r={ring.radius}
          className="ring-bg"
          strokeWidth={strokeWidth}
        />
      ))}

      {/* Progress rings with grow + rotate animation */}
      {rings.map((ring) => {
        const { scale, rotate, strokeDashoffset } = getRingTransform(ring.index);

        return (
          <g
            key={ring.id}
            className="ring-progress-group"
            transform={`translate(${center}, ${center}) scale(${scale}) rotate(${rotate}) translate(${-center}, ${-center})`}
            style={{ transformOrigin: `${center}px ${center}px` }}
          >
            <circle
              cx={center}
              cy={center}
              r={ring.radius}
              className="ring-progress"
              stroke={ring.color}
              strokeWidth={strokeWidth}
              strokeDasharray={ring.circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Labels at cardinal points - static positions */}
      {rings.map((ring) => (
        <g key={`label-${ring.id}`} className="ring-label">
          {/* Top label */}
          <text
            x={center}
            y={center - ring.radius - 16}
            textAnchor="middle"
            dominantBaseline="alphabetic"
            style={{ opacity: isVisible && !reducedMotion ? Math.min(1, animationProgress * 2) : 1 }}
          >
            {ring.name}
          </text>
          {/* Progress percentage at right */}
          <text
            x={center + ring.radius + 16}
            y={center + 6}
            textAnchor="start"
            dominantBaseline="middle"
            style={{ fontSize: '0.75rem', opacity: isVisible && !reducedMotion ? Math.min(1, animationProgress * 2) : 1 }}
          >
            {Math.round(ring.progress * 100)}%
          </text>
        </g>
      ))}

      {/* Center label */}
      <text
        x={center}
        y={center + 6}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          fontWeight: 700,
          fill: 'var(--color-fg)',
          opacity: isVisible && !reducedMotion ? Math.min(1, animationProgress * 1.5) : 1,
        }}
      >
        {modules[0]?.name || 'Progress'}
      </text>
    </svg>
  );
}