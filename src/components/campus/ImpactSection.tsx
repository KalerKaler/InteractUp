import { forwardRef, type HTMLAttributes } from 'react';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { impactStories } from '@/data/impactStories';

interface ImpactSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const ImpactSection = forwardRef<HTMLElement, ImpactSectionProps>(
  function ImpactSection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="impact"
        className="section"
        {...props}
        aria-labelledby="impact-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Impact</p>
            <h2 id="impact-title" className="section-title">What We've Achieved</h2>
            <p className="section-description">
              Real students. Real growth. Real ventures launched. The numbers tell the story.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>5000+ Builders</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Students who've found their voice and built with us</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>45 Colleges</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Campuses across India represented in our community</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>14 Initiatives</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Student-led programs running simultaneously</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>100% Free</h3>
                  <p style={{ color: 'var(--color-muted)' }}>No fees. No gatekeeping. Ever.</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <PhotoRing items={impactStories} radius={0.35} orbitDuration={30000} />
            </div>
          </div>
        </div>
      </section>
    );
  }
);