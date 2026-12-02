import { useEffect, useRef } from 'react';
import { useScrollProgressContext } from '@/components/ui/ScrollProgressProvider';
import { HeroSection } from '@/components/campus/HeroSection';
import { ImpactSection } from '@/components/campus/ImpactSection';
import { SpeakBoothSection } from '@/components/campus/SpeakBoothSection';
import { StreakArenaSection } from '@/components/campus/StreakArenaSection';
import { GrowGardenSection } from '@/components/campus/GrowGardenSection';
import { LaunchPadSection } from '@/components/campus/LaunchPadSection';
import { CommunityCenterSection } from '@/components/campus/CommunityCenterSection';
import { FooterCTASection } from '@/components/campus/FooterCTASection';

const SECTION_IDS = [
  'hero',
  'impact',
  'speak-booth',
  'streak-arena',
  'grow-garden',
  'launch-pad',
  'community-center',
  'footer-cta',
];

export default function LandingPage() {
  const { scrollY } = useScrollProgressContext();
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Update scrollbar active state based on scroll position
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.indexOf(entry.target as HTMLElement);
            if (index !== -1) {
              // Dispatch custom event for scrollbar to listen
              window.dispatchEvent(new CustomEvent('sectionChange', { detail: { index } }));
            }
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <HeroSection ref={(el) => { sectionRefs.current[0] = el; }} />
      <ImpactSection ref={(el) => { sectionRefs.current[1] = el; }} />
      <SpeakBoothSection ref={(el) => { sectionRefs.current[2] = el; }} />
      <StreakArenaSection ref={(el) => { sectionRefs.current[3] = el; }} />
      <GrowGardenSection ref={(el) => { sectionRefs.current[4] = el; }} />
      <LaunchPadSection ref={(el) => { sectionRefs.current[5] = el; }} />
      <CommunityCenterSection ref={(el) => { sectionRefs.current[6] = el; }} />
      <FooterCTASection ref={(el) => { sectionRefs.current[7] = el; }} />
    </>
  );
}