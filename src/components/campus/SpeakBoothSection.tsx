import { forwardRef, type HTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { speakerData } from '@/data/speakerData';

interface SpeakBoothSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const SpeakBoothSection = forwardRef<HTMLElement, SpeakBoothSectionProps>(
  function SpeakBoothSection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="speak-booth"
        className="section"
        {...props}
        aria-labelledby="speak-booth-title"
      >
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h2 id="speak-booth-title" className="section-title">Speak Booth</h2>
            <p className="section-description">
              30-second impromptu challenges. Real-time feedback. Build the confidence to own any room.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>Find Your Voice</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Pick a Prompt</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Random topics from pop culture to deep questions</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Speak for 30 Seconds</h4>
                  <p style={{ color: 'var(--color-muted)' }}>No prep. No notes. Just you and the mic.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Get Instant Feedback</h4>
                  <p style={{ color: 'var(--color-muted)' }}>AI analysis + peer reactions on clarity, energy, structure</p>
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Track Your Growth</h4>
                  <p style={{ color: 'var(--color-muted)' }}>Watch your streak build in the Streak Arena</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <PhotoRing items={speakerData} radius={0.35} orbitDuration={30000} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/speak-booth" className="btn btn-primary btn-lg">
              Experience Speak Booth
            </Link>
          </div>
        </div>
      </section>
    );
  }
);