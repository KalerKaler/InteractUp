import { lazy, Suspense } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CustomScrollbar } from '@/components/layout/CustomScrollbar';
import { ScrollProgressProvider } from '@/components/ui/ScrollProgressProvider';

// Lazy-loaded feature pages
const SpeakBoothPage = lazy(() => import('@/app/routes/speak-booth'));
const StreakArenaPage = lazy(() => import('@/app/routes/streak-arena'));
const GrowGardenPage = lazy(() => import('@/app/routes/grow-garden'));
const LaunchPadPage = lazy(() => import('@/app/routes/launch-pad'));
const CommunityCenterPage = lazy(() => import('@/app/routes/community-center'));
const ApplicationPage = lazy(() => import('@/app/routes/application'));

// Main landing page (eager loaded)
import LandingPage from '@/app/routes/index';

function LoadingFallback() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-editorial-bg)',
      color: 'var(--color-editorial-muted)',
      fontFamily: 'var(--font-body)'
    }}>
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <ScrollProgressProvider>
      <Header />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/speak-booth" element={<SpeakBoothPage />} />
            <Route path="/streak-arena" element={<StreakArenaPage />} />
            <Route path="/grow-garden" element={<GrowGardenPage />} />
            <Route path="/launch-pad" element={<LaunchPadPage />} />
            <Route path="/community-center" element={<CommunityCenterPage />} />
            <Route path="/application" element={<ApplicationPage />} />
          </Routes>
        </Suspense>
      </main>
      <CustomScrollbar />
      <Footer />
    </ScrollProgressProvider>
  );
}