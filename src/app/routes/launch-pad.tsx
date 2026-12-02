import { Link } from 'react-router-dom';
import { ScrollDataRing } from '@/components/effects/ScrollDataRing';
import { courseModules } from '@/data/courseModules';

export default function LaunchPadPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h1 className="section-title">Launch Pad</h1>
            <p className="section-description">
              From idea to MVP in 8 weeks. Structured sprints. Mentor guidance. Real users.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>The Build Journey</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 1-2: Ideate</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Problem discovery, user interviews, validation</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 3-4: Build</h3>
                  <p style={{ color: 'var(--color-muted)' }}>MVP development, design sprints, tech setup</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 5-6: Launch</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Go-to-market, first users, feedback loops</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Week 7-8: Scale</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Growth systems, fundraising prep, team building</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <ScrollDataRing modules={courseModules} size={400} strokeWidth={12} gap={16} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/application" className="btn btn-primary btn-lg">
              Apply to Launch Pad
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}