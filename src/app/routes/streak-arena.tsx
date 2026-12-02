import { Link } from 'react-router-dom';
import { DiagonalStaircase } from '@/components/effects/DiagonalStaircase';
import { streakData } from '@/data/streakData';

export default function StreakArenaPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h1 className="section-title">Streak Arena</h1>
            <p className="section-description">
              Build daily speaking habits. Earn certificates. Watch your streak climb the leaderboard.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Your Daily Practice</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Daily 30-Second Challenge</h3>
                  <p style={{ color: 'var(--color-muted)' }}>New prompt every day. Takes less than a minute.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Streak Calendar</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Visual heatmap. Don't break the chain.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Certificates & Badges</h3>
                  <p style={{ color: 'var(--color-muted)' }}>7-day, 30-day, 100-day milestones. Shareable.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Leaderboards</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Compete with friends. College vs college.</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <DiagonalStaircase tiles={streakData} columnCount={7} tileSize={120} gap={16} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/application" className="btn btn-primary btn-lg">
              Start Your Streak
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}