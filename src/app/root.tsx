import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CustomScrollbar } from '@/components/layout/CustomScrollbar';
import { ScrollProgressProvider } from '@/components/ui/ScrollProgressProvider';
import LandingPage from '@/app/routes/index';

const SpeakBoothPage = lazy(() => import('@/app/routes/speak-booth'));
const StreakArenaPage = lazy(() => import('@/app/routes/streak-arena'));
const GrowGardenPage = lazy(() => import('@/app/routes/grow-garden'));
const LaunchPadPage = lazy(() => import('@/app/routes/launch-pad'));
const CommunityCenterPage = lazy(() => import('@/app/routes/community-center'));
const ApplicationPage = lazy(() => import('@/app/routes/application'));

function LoadingFallback() {
  return <div className="route-loading">Loading…</div>;
}

export default function App() {
  const isHome = useLocation().pathname === '/';
  return (
    <ScrollProgressProvider>
      {!isHome && <Header />}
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
      {!isHome && <CustomScrollbar />}
      {!isHome && <Footer />}
    </ScrollProgressProvider>
  );
}
