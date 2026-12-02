import { forwardRef, type HTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { peerData } from '@/data/peerData';

interface GrowGardenSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const GrowGardenSection = forwardRef<HTMLElement, GrowGardenSectionProps>(
  function GrowGardenSection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="grow-garden"
        className="section"
        {...props}
        aria-labelledby="grow-garden-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h2 id="grow-garden-title" className="section-title">Grow Garden</h2>
            <p className="section-description">
              Learn by teaching. Match with peers. Grow together in weekly conversation circles.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-7">
              <PhotoRing items={peerData} radius={0.35} orbitDuration={30000} />
            </div>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Grow Through Teaching</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Weekly Circles</h4>
                  <p style={{ color: 'var(--color-muted)' }}>4-6 people. One topic. 60 minutes. Guided.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Teach to Learn</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Explain a concept. Get feedback. Master it.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Smart Matching</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Paired by level, interests, timezone.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Growth Garden</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Visual progress. Seasons of learning.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/grow-garden" className="btn btn-primary btn-lg">
              Join a Circle
            </Link>
          </div>
        </div>
      </section>
    );
  }
);