import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ScrollProgressProvider } from '@/components/ui/ScrollProgressProvider';
import LandingPage from '@/app/routes/index';

function LoadingFallback() {
  return <div className="route-loading">Loading…</div>;
}

export default function App() {
  return (
    <ScrollProgressProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </Suspense>
    </ScrollProgressProvider>
  );
}
