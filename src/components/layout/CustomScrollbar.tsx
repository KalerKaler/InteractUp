import { useEffect, useRef, useState } from 'react';
import { useScrollProgressContext } from '@/components/ui/ScrollProgressProvider';

const SECTIONS = [
  { id: 'hero', name: 'Hero', color: 'var(--color-accent-coral)' },
  { id: 'impact', name: 'Impact', color: 'var(--color-accent-rose)' },
  { id: 'speak-booth', name: 'Speak Booth', color: 'var(--color-accent-sky)' },
  { id: 'streak-arena', name: 'Streak Arena', color: 'var(--color-accent-sage)' },
  { id: 'grow-garden', name: 'Grow Garden', color: 'var(--color-accent-amber)' },
  { id: 'launch-pad', name: 'Launch Pad', color: 'var(--color-accent-coral)' },
  { id: 'community-center', name: 'Community', color: 'var(--color-accent-rose)' },
  { id: 'footer-cta', name: 'Apply', color: 'var(--color-whatsapp)' },
];

export function CustomScrollbar() {
  const { progress } = useScrollProgressContext();
  const [activeIndex, setActiveIndex] = useState(0);

  // Listen for sectionChange events from LandingPage
  useEffect(() => {
    const handleSectionChange = (event: CustomEvent<{ index: number }>) => {
      const index = event.detail?.index;
      if (typeof index === 'number' && index >= 0 && index < SECTIONS.length) {
        setActiveIndex(index);
      }
    };

    window.addEventListener('sectionChange', handleSectionChange as EventListener);
    return () => window.removeEventListener('sectionChange', handleSectionChange as EventListener);
  }, []);

  // Scrollbar fill height based on scroll progress (0-1)
  const fillHeight = Math.min(100, Math.max(0, progress * 100));

  // Handle dot click - scroll to section
  const scrollToSection = (index: number) => {
    const el = document.getElementById(SECTIONS[index].id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="custom-scrollbar" aria-label="Section navigation">
      <div className="scrollbar-track">
        <div
          className="scrollbar-fill"
          style={{ height: `${fillHeight}%` }}
          role="progressbar"
          aria-valuenow={Math.round(fillHeight)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page scroll progress"
        />
      </div>
      <div className="scrollbar-dots">
        {SECTIONS.map((section, index) => (
          <button
            key={section.id}
            className={`scrollbar-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => scrollToSection(index)}
            aria-label={`Go to ${section.name}`}
            aria-current={index === activeIndex ? 'true' : 'false'}
            style={{ backgroundColor: index === activeIndex ? section.color : 'var(--color-editorial-line)' }}
          />
        ))}
      </div>
    </nav>
  );
}