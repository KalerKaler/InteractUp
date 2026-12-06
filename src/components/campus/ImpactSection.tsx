import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { PhotoRing } from '@/components/effects/PhotoRing';
import { impactStories } from '@/data/impactStories';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { getScrollSequenceState, type ScrollSequenceState } from '@/components/effects/PhotoRing/scrollSequence';

interface ImpactSectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

const initialSequenceState: ScrollSequenceState = {
  progress: 0,
  stagePosition: 'normal',
};

export const ImpactSection = forwardRef<HTMLElement, ImpactSectionProps>(
  function ImpactSection({ children, ...props }, ref) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [sequence, setSequence] = useState(initialSequenceState);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
      const track = trackRef.current;
      if (!track) return;

      let frameId: number | null = null;
      const updateSequence = () => {
        if (frameId !== null) return;

        frameId = window.requestAnimationFrame(() => {
          frameId = null;
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          const nextState = getScrollSequenceState(
            window.scrollY,
            trackTop,
            track.offsetHeight,
            window.innerHeight,
            reducedMotion
          );

          setSequence((currentState) => (
            currentState.progress === nextState.progress &&
            currentState.stagePosition === nextState.stagePosition
              ? currentState
              : nextState
          ));
        });
      };

      updateSequence();
      window.addEventListener('scroll', updateSequence, { passive: true });
      window.addEventListener('resize', updateSequence, { passive: true });

      return () => {
        window.removeEventListener('scroll', updateSequence);
        window.removeEventListener('resize', updateSequence);
        if (frameId !== null) window.cancelAnimationFrame(frameId);
      };
    }, [reducedMotion]);

    const trackClasses = [
      'impact-scroll-track',
      `impact-scroll-track--${sequence.stagePosition}`,
      reducedMotion ? 'impact-scroll-track--reduced' : '',
    ].filter(Boolean).join(' ');

    return (
      <section
        ref={ref}
        id="impact"
        className="section impact-section"
        {...props}
        aria-labelledby="impact-title"
      >
        <div className="container-standard">
          <div className="section-header impact-section-header">
            <p className="section-tagline">Impact</p>
            <h2 id="impact-title" className="section-title">What We've Achieved</h2>
            <p className="section-description">
              Real students. Real growth. Real ventures launched. The numbers tell the story.
            </p>
          </div>
        </div>

        <div ref={trackRef} className={trackClasses}>
          <div className="impact-scroll-stage">
            <div className="container-standard">
              <div className="editorial-grid impact-scroll-grid">
                <div className="impact-metrics">
                  <div className="impact-metrics-grid">
                    <div>
                      <h3>5000+ Builders</h3>
                      <p>Students who've found their voice and built with us</p>
                    </div>
                    <div>
                      <h3>45 Colleges</h3>
                      <p>Campuses across India represented in our community</p>
                    </div>
                    <div>
                      <h3>14 Initiatives</h3>
                      <p>Student-led programs running simultaneously</p>
                    </div>
                    <div>
                      <h3>100% Free</h3>
                      <p>No fees. No gatekeeping. Ever.</p>
                    </div>
                  </div>
                </div>
                <div className="impact-wheel-column">
                  <PhotoRing items={impactStories} radius={0.4} progress={sequence.progress} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {children}
      </section>
    );
  }
);
