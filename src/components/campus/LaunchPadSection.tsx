import { forwardRef, type HTMLAttributes, useRef, useImperativeHandle } from 'react';
import { Link } from 'react-router-dom';
import { ScrollDataRing } from '@/components/effects/ScrollDataRing';
import { courseModules } from '@/data/courseModules';
import { useScrollLock } from '@/hooks/useScrollLock';

interface LaunchPadSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const LaunchPadSection = forwardRef<HTMLElement, LaunchPadSectionProps>(
  function LaunchPadSection({ children, ...props }, ref) {
    const sectionRef = useRef<HTMLElement>(null);
    const { isLocked } = useScrollLock({
      targetId: 'launch-pad',
      lockDuration: 2000,
      rootMargin: '0px 0px -50% 0px',
      threshold: 0.1,
    });

    // Expose ref to parent
    useImperativeHandle(ref, () => sectionRef.current!);

    return (
      <section
        ref={sectionRef}
        id="launch-pad"
        className="section"
        {...props}
        aria-labelledby="launch-pad-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h2 id="launch-pad-title" className="section-title">Launch Pad</h2>
            <p className="section-description">
              From idea to MVP in 8 weeks. Structured sprints. Mentor guidance. Real users.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Launch Your MVP</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 1-2: Ideate</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Problem discovery, user interviews, validation</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 3-4: Build</h4>
                  <p style={{ color: 'var(--color-muted)' }}>MVP development, design sprints, tech setup</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 5-6: Launch</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Go-to-market, first users, feedback loops</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 7-8: Scale</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Growth systems, fundraising prep, team building</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <ScrollDataRing modules={courseModules} size={400} strokeWidth={12} gap={16} shouldAnimate={isLocked} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/launch-pad" className="btn btn-primary btn-lg">
              Apply to Launch Pad
            </Link>
          </div>
        </div>
      </section>
    );
  }
);