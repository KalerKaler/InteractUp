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

  // Draw each ring in place so its colored progress always aligns with its outline.
  // The delayed stroke reveal is paired with a rotation around the shared SVG center.
  const getRingTransform = (ringIndex: number) => {
    if (reducedMotion || !isVisible) {
      return { rotate: 0, strokeDashoffset: 0 };
    }

    const delayPerRing = 0.15;
    const ringStart = ringIndex * delayPerRing;
    const ringDuration = 0.6;
    const ringEnd = ringStart + ringDuration;

    const ringProgress = Math.min(1, Math.max(0, (animationProgress - ringStart) / (ringEnd - ringStart)));
    const rotate = ringProgress * 720;
    const strokeStart = 0.4;
    const strokeProgress = ringProgress <= strokeStart ? 0 : Math.min(1, (ringProgress - strokeStart) / (1 - strokeStart));
    const circumference = rings[ringIndex]?.circumference || 0;
    const strokeDashoffset = circumference * (1 - strokeProgress);

    return { rotate, strokeDashoffset };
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

      {/* Progress rings draw in place and rotate around their shared center */}
      {rings.map((ring) => {
        const { rotate, strokeDashoffset } = getRingTransform(ring.index);

        return (
          <g
            key={ring.id}
            className="ring-progress-group"
            transform={`rotate(${rotate} ${center} ${center})`}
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