import { Link } from 'react-router-dom';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { peerData } from '@/data/peerData';

export default function GrowGardenPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h1 className="section-title">Grow Garden</h1>
            <p className="section-description">
              Learn by teaching. Match with peers. Grow together in weekly conversation circles.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-7">
              <PhotoRing items={peerData} radius={0.35} orbitDuration={30000} />
            </div>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Peer-Powered Growth</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Weekly Circles</h3>
                  <p style={{ color: 'var(--color-muted)' }}>4-6 people. One topic. 60 minutes. Guided.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Teach to Learn</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Explain a concept. Get feedback. Master it.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Smart Matching</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Paired by level, interests, timezone.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Growth Garden</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Visual progress. Seasons of learning.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/application" className="btn btn-primary btn-lg">
              Join a Circle
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}