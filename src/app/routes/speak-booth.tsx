import { Link } from 'react-router-dom';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { speakerData } from '@/data/speakerData';

export default function SpeakBoothPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-standard">
          <div className="section-header">
            <p className="section-tagline">Program</p>
            <h1 className="section-title">Speak Booth</h1>
            <p className="section-description">
              30-second impromptu challenges. Real-time feedback. Build the confidence to own any room.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="col-6 start-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ fontSize: 'var(--text-display-sub)', marginBottom: 'var(--space-md)' }}>How It Works</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Pick a Prompt</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Random topics from pop culture to deep questions</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Speak for 30 Seconds</h3>
                  <p style={{ color: 'var(--color-muted)' }}>No prep. No notes. Just you and the mic.</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Get Instant Feedback</h3>
                  <p style={{ color: 'var(--color-muted)' }}>AI analysis + peer reactions on clarity, energy, structure</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-body-lg)', marginBottom: 'var(--space-xs)' }}>Track Your Growth</h3>
                  <p style={{ color: 'var(--color-muted)' }}>Watch your streak build in the Streak Arena</p>
                </div>
              </div>
            </div>
            <div className="col-6 start-7">
              <PhotoRing items={speakerData} radius={0.35} orbitDuration={30000} />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <Link to="/application" className="btn btn-primary btn-lg">
              Start Speaking Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}