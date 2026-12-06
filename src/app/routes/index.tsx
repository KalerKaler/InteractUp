import { useEffect, useRef, useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import './public-home.css';

const COMMUNITY = 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t';
const IMMERSION = 'https://forms.gle/HPDf9FKAobU9k91t7';
const VOLUNTEER = 'https://forms.gle/HYiU5XBBmQqhFTzx6';
const PHOTOS = [
  'photo-1529156069898-49953e39b3ac', 'photo-1523240795612-9a054b0db644',
  'photo-1517486808906-6ca8b3f04846', 'photo-1523580494863-6f3031224c94',
  'photo-1511632765486-a01980e01a18', 'photo-1521737711867-e3b97375f902',
  'photo-1529390079861-591de354faf5', 'photo-1528605248644-14dd04022da1',
  'photo-1517048676732-d65bc937f952', 'photo-1516321318423-f06f85e504b3',
  'photo-1517841905240-472988babdf9', 'photo-1529156069898-49953e39b3ac',
];

const snapshots = [
  { title: 'Speak with more ease', label: 'FLUENCY CIRCLE', photo: PHOTOS[1] },
  { title: 'Make room for ideas', label: 'BUILDER SESSION', photo: PHOTOS[5] },
  { title: 'Find a circle that gets it', label: 'COMMUNITY MEETUP', photo: PHOTOS[7] },
  { title: 'Try. Share. Grow.', label: 'WEEKEND WORKSHOP', photo: PHOTOS[8] },
  { title: 'Build confidence out loud', label: 'SPEAK BOOTH', photo: PHOTOS[2] },
  { title: 'Your next chapter starts here', label: 'INTERACTUP', photo: PHOTOS[4] },
];

const carouselImages = [
  { src: PHOTOS[0], alt: 'Students collaborating around a table' },
  { src: PHOTOS[3], alt: 'Workshop participants sharing ideas' },
  { src: PHOTOS[6], alt: 'Group discussion in a cafe' },
  { src: PHOTOS[9], alt: 'University immersion session' },
  { src: PHOTOS[10], alt: 'Late night brainstorming' },
  { src: PHOTOS[11], alt: 'Community meetup in progress' },
  { src: PHOTOS[1], alt: 'Fluency circle practice' },
  { src: PHOTOS[5], alt: 'Builder session collaboration' },
  { src: PHOTOS[7], alt: 'Community meetup' },
  { src: PHOTOS[8], alt: 'Weekend workshop activity' },
  { src: PHOTOS[2], alt: 'Speak booth session' },
  { src: PHOTOS[4], alt: 'InteractUp community gathering' },
  { src: 'photo-1507925921958-8a62f3d1a50d', alt: 'Students studying together in library' },
  { src: 'photo-1517048676732-d65bc937f952', alt: 'Team huddle around laptop' },
  { src: 'photo-1519389950473-47ba0277781c', alt: 'Outdoor campus conversation' },
  { src: 'photo-1524178232363-1fb2b075b655', alt: 'Hackathon team working late' },
  { src: 'photo-1531482615713-2afd69097998', alt: 'Peer feedback on project' },
  { src: 'photo-1542744173-8e7e53415bb0', alt: 'Student presenting to group' },
  { src: 'photo-1552664730-d307ca884978', alt: 'Coffee chat between classes' },
  { src: 'photo-1573164713714-d95e436ab8d6', alt: 'Collaborative coding session' },
  { src: 'photo-1581091226825-a6a2a5aee158', alt: 'Workshop breakout discussion' },
  { src: 'photo-1581833971358-2c8b550f87b3', alt: 'Study group in common area' },
];

function PhotoRing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const span = Math.max(section.offsetHeight - window.innerHeight, 1);
        setProgress(Math.min(1, Math.max(0, -rect.top / span)));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="iu-ring-section" ref={sectionRef} aria-label="Our community in motion">
      <div className="iu-ring-sticky">
        <div className="iu-ring-copy">
          <p className="iu-kicker">A community with room for you</p>
          <h2>Different paths.<br /><em>Same forward.</em></h2>
          <p>From a first brave sentence to a first big idea, growth happens faster when you find your people.</p>
        </div>
        <div className="iu-ring" style={{ transform: `rotate(${progress * 30 - 15}deg)` }} aria-hidden="true">
          {PHOTOS.slice(0, 11).map((photo, index) => {
            const angle = (index / 11) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * 39;
            const y = 50 + Math.sin(angle) * 39;
            return <img key={photo + index} src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=320&q=80`} alt="" loading="lazy" style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${-progress * 30 + 15}deg)` }} />;
          })}
          <div className="iu-ring-center"><span>5,000+</span><small>builders<br />and counting</small></div>
        </div>
      </div>
    </section>
  );
}

function HorizontalScrollSlideshow() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [elementRef, intersecting] = useIntersectionObserver({
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
  });

  useEffect(() => {
    if (intersecting && !isVisible) setIsVisible(true);
  }, [intersecting, isVisible]);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = inner.getBoundingClientRect();
        const span = inner.offsetHeight + window.innerHeight;
        setProgress(Math.min(1, Math.max(0, (window.innerHeight - rect.top) / span)));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const combinedRef = (el: HTMLElement | null) => {
    sectionRef.current = el;
    if (el) elementRef(el);
  };

  const innerCombinedRef = (el: HTMLDivElement | null) => {
    innerRef.current = el;
  };

  const totalImages = carouselImages.length;
  const imageWidth = 280;
  const gap = 24;
  const trackWidth = totalImages * (imageWidth + gap);
  const maxTranslate = Math.max(0, trackWidth - window.innerWidth);
  const translateX = -progress * maxTranslate * 0.1;

  return (
    <section className="iu-carousel" ref={combinedRef} aria-label="Community moments" aria-roledescription="carousel">
      <div className="iu-carousel-inner" ref={innerCombinedRef}>
        <div className="iu-carousel-head">
          <p className="iu-kicker">In motion</p>
          <h2>Moments that<br /><em>keep moving.</em></h2>
        </div>
        <div className="iu-carousel-track" ref={trackRef} style={{ transform: `translate3d(${translateX}px, 0, 0)` }} role="list" aria-label="Community photos">
        {carouselImages.map((img, index) => (
          <figure key={img.src + index} className="iu-carousel-slide" role="listitem">
            <img src={`https://images.unsplash.com/${img.src}?auto=format&fit=crop&w=560&q=82`} alt={img.alt} loading="lazy" width="280" height="280" />
          </figure>
        ))}
      </div>
    </div>
    </section>
  );
}

function ImageDrift() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        setOffset(progress);
      });
    };
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', measure); window.removeEventListener('resize', measure); };
  }, []);
  return (
    <section className="iu-gallery" id="stories" ref={ref}>
      <div className="iu-gallery-head">
        <div><p className="iu-kicker">The live experience</p><h2>Real people.<br /><em>Real becoming.</em></h2></div>
        <p>Classrooms, cafes, late-night brainstorms and the little moments that turn a group into a community.</p>
      </div>
      <div className="iu-drift-window" aria-label="Scenes from InteractUp">
        <div className="iu-drift-track" style={{ transform: `translate3d(0, ${-offset * 15}%, 0)` }}>
          {snapshots.map((shot, index) => <figure className={`iu-snapshot iu-snapshot-${index + 1}`} key={shot.title}>
            <img src={`https://images.unsplash.com/${shot.photo}?auto=format&fit=crop&w=760&q=82`} alt={shot.title} loading="lazy" />
            <figcaption><span>{shot.label}</span><strong>{shot.title}</strong></figcaption>
          </figure>)}
        </div>
        <div className="iu-drift-track iu-drift-track-second" style={{ transform: `translate3d(0, ${offset * 18}%, 0)` }} aria-hidden="true">
          {snapshots.slice(0, 4).map((shot, index) => <figure className={`iu-snapshot iu-snapshot-${index + 1}`} key={`second-${shot.title}`}>
            <img src={`https://images.unsplash.com/${shot.photo}?auto=format&fit=crop&w=760&q=82`} alt="" loading="lazy" />
          </figure>)}
        </div>
      </div>
      <div className="iu-gallery-footer"><span>Made of moments like these.</span><a href={COMMUNITY} target="_blank" rel="noreferrer">Come find your people <b>↗</b></a></div>
    </section>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="iu-home">
    <header className="iu-header">
      <a className="iu-wordmark" href="#top" aria-label="InteractUp home">interact<span>up</span><i>.</i></a>
      <button className="iu-menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <nav className={menuOpen ? 'iu-nav is-open' : 'iu-nav'} aria-label="Main navigation">
        <a href="#stories" onClick={() => setMenuOpen(false)}>The community</a><a href="#about" onClick={() => setMenuOpen(false)}>Our promise</a>
        <a className="iu-nav-cta" href={COMMUNITY} target="_blank" rel="noreferrer">Join the circle <span>↗</span></a>
      </nav>
    </header>

    <main id="top">
      <section className="iu-hero" id="hero">
        <div className="iu-hero-top"><span>For people finding their voice</span><span>India · Open to all</span></div>
        <div className="iu-hero-main">
          <div className="iu-hero-copy"><p className="iu-kicker">A student-led community</p><h1>You don't have<br />to have it <em>figured out.</em></h1><p className="iu-hero-deck">Just bring your curiosity. We'll bring the people, practice and room to grow into whatever comes next.</p>
            <div className="iu-hero-actions"><a className="iu-button iu-button-dark" href={COMMUNITY} target="_blank" rel="noreferrer">Find your circle <span>↗</span></a></div>
          </div>
          <div className="iu-hero-art" aria-label="A collage of young people building community">
            <div className="iu-hero-photo iu-photo-main"><img src={`https://images.unsplash.com/${PHOTOS[0]}?auto=format&fit=crop&w=960&q=88`} alt="Students laughing together around a table" /></div>
            <div className="iu-hero-photo iu-photo-small"><img src={`https://images.unsplash.com/${PHOTOS[3]}?auto=format&fit=crop&w=520&q=86`} alt="Students sharing ideas in a workshop" /></div>
            <div className="iu-sticker">Be a work<br />in progress <span>✳</span></div>
            <div className="iu-caption">No perfect pitch required.</div>
          </div>
        </div>
        <div className="iu-hero-bottom"><span>Completely free to join</span></div>
      </section>

      <section className="iu-intro" id="about">
        <p className="iu-kicker">The InteractUp promise</p>
        <div className="iu-intro-layout"><h2>Good things grow<br />when <em>we grow together.</em></h2><div className="iu-intro-copy"><p>InteractUp is a student-led community for people who want to become more confident, more capable and more connected. No gatekeeping. No need to arrive polished.</p><a className="iu-text-link" href={VOLUNTEER} target="_blank" rel="noreferrer">Meet the people behind it <span>↗</span></a></div></div>
        <div className="iu-promise-row"><article><span className="iu-promise-mark mark-pink">↗</span><h3>Practice out loud</h3><p>Build speaking confidence in a room where trying is the whole point.</p></article><article><span className="iu-promise-mark mark-green">✳</span><h3>Learn side by side</h3><p>Share what you know, borrow what you need and keep getting better together.</p></article><article><span className="iu-promise-mark mark-yellow">♡</span><h3>Find your people</h3><p>Make genuine connections with peers who want you to do well.</p></article></div>
      </section>

      <PhotoRing />

      <HorizontalScrollSlideshow />

      <ImageDrift />

      <section className="iu-university"><div className="iu-university-art"><img src={`https://images.unsplash.com/${PHOTOS[9]}?auto=format&fit=crop&w=980&q=86`} alt="A university workshop in progress" loading="lazy" /><span className="iu-university-tag">New Delhi edition</span></div><div className="iu-university-copy"><p className="iu-kicker">Out of the classroom</p><h2>Learn by doing.<br /><em>Remember it for life.</em></h2><p>Our University Immersion Program brings students together for hands-on learning, market sprints, mind games and cultural discovery.</p><a className="iu-button iu-button-dark" href={IMMERSION} target="_blank" rel="noreferrer">Explore the program <span>↗</span></a></div></section>

      <section className="iu-news"><div className="iu-news-title"><p className="iu-kicker">Happening in the community</p><h2>Good things<br /><em>are in motion.</em></h2><a className="iu-text-link" href={COMMUNITY} target="_blank" rel="noreferrer">Get the latest in the community <span>↗</span></a></div><div className="iu-news-list"><article><span>Open sessions</span><h3>Fluency chapters are welcoming new voices</h3><p>Small-group practice for clearer, more confident speaking.</p><a href={COMMUNITY} target="_blank" rel="noreferrer">Ask about a place ↗</a></article><article><span>City chapter</span><h3>Meet the Bangalore circle</h3><p>Connect with students, finance professionals and builders in your city.</p><a href={COMMUNITY} target="_blank" rel="noreferrer">Request an invite ↗</a></article><article><span>Community milestone</span><h3>5,000+ people choosing to grow</h3><p>Every new voice makes this community more generous and more interesting.</p><a href={COMMUNITY} target="_blank" rel="noreferrer">Join the next chapter ↗</a></article></div></section>

      <section className="iu-final-cta" id="join"><div className="iu-final-asterisk">✳</div><p className="iu-kicker">Your next step can be small</p><h2>Come as you are.<br /><em>Grow from there.</em></h2><p>Meet people who are figuring it out, just like you.</p><a className="iu-button iu-button-light" href={COMMUNITY} target="_blank" rel="noreferrer">Join InteractUp <span>↗</span></a></section>
    </main>

    <footer className="iu-footer"><div className="iu-footer-top"><a className="iu-wordmark" href="#top">interact<span>up</span><i>.</i></a><p>A student-led community for voices, ideas<br />and everything you're becoming.</p><a className="iu-footer-join" href={COMMUNITY} target="_blank" rel="noreferrer">Find your circle ↗</a></div><div className="iu-footer-bottom"><span>© 2026 InteractUp Community</span><div><a href="#programs">Initiatives</a><a href="#stories">Community</a><a href="https://wa.me/918383848516" target="_blank" rel="noreferrer">Say hello ↗</a></div><span>Built for people in progress.</span></div></footer>
  </div>;
}
