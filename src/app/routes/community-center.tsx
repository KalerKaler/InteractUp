import { Link } from 'react-router-dom';
import { DiagonalStaircase } from '@/components/effects/DiagonalStaircase';
import { eventData } from '@/data/eventData';

export default function CommunityCenterPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h1 className="section-title">Community Center</h1>
            <p className="section-description">
              Events, masterclasses, and a tribe that has your back. Find your people.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>What's Happening</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Weekly Masterclasses</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Industry pros. Live Q&A. Recordings included.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Community Events</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Open mics, hack nights, founder dinners.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Alumni Network</h3>
                  <p style={{ color: 'var(--color-muted)' }}>5000+ builders across 45 colleges.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Direct Messages</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Connect 1:1. Find co-founders, mentors, friends.</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <DiagonalStaircase tiles={eventData} columnCount={3} tileSize={140} gap={16} settleLayout="masonry" />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/application" className="btn btn-primary btn-lg">
              Join the Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}