import { forwardRef, type HTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { DiagonalStaircase } from '@/components/effects/DiagonalStaircase';
import { eventData } from '@/data/eventData';

interface CommunityCenterSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const CommunityCenterSection = forwardRef<HTMLElement, CommunityCenterSectionProps>(
  function CommunityCenterSection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="community-center"
        className="section"
        {...props}
        aria-labelledby="community-center-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h2 id="community-center-title" className="section-title">Community Center</h2>
            <p className="section-description">
              Events, masterclasses, and a tribe that has your back. Find your people.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Find Your Tribe</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Weekly Masterclasses</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Industry pros. Live Q&A. Recordings included.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Community Events</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Open mics, hack nights, founder dinners.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Alumni Network</h4>
                  <p style={{ color: 'var(--color-muted)' }}>5000+ builders across 45 colleges.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Direct Messages</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Connect 1:1. Find co-founders, mentors, friends.</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <DiagonalStaircase tiles={eventData} columnCount={3} tileSize={140} gap={16} settleLayout="masonry" />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/community-center" className="btn btn-primary btn-lg">
              Join the Community
            </Link>
          </div>
        </div>
      </section>
    );
  }
);