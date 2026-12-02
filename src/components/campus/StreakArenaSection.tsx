import { forwardRef, type HTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { DiagonalStaircase } from '@/components/effects/DiagonalStaircase';
import { streakData } from '@/data/streakData';

interface StreakArenaSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const StreakArenaSection = forwardRef<HTMLElement, StreakArenaSectionProps>(
  function StreakArenaSection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="streak-arena"
        className="section"
        {...props}
        aria-labelledby="streak-arena-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h2 id="streak-arena-title" className="section-title">Streak Arena</h2>
            <p className="section-description">
              Build daily speaking habits. Earn certificates. Watch your streak climb the leaderboard.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Build Daily Habits</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Daily 30-Second Challenge</h4>
                  <p style={{ color: 'var(--color-muted)' }}>New prompt every day. Takes less than a minute.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Streak Calendar</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Visual heatmap. Don't break the chain.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Certificates & Badges</h4>
                  <p style={{ color: 'var(--color-muted)' }}>7-day, 30-day, 100-day milestones. Shareable.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Leaderboards</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Compete with friends. College vs college.</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <DiagonalStaircase tiles={streakData} columnCount={7} tileSize={120} gap={16} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/streak-arena" className="btn btn-primary btn-lg">
              Start Your Streak
            </Link>
          </div>
        </div>
      </section>
    );
  }
);