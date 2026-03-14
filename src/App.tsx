import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import { AppShell } from './components/layout/AppShell';
import { Onboarding } from './components/features/Onboarding';
import { HomePage } from './pages/HomePage';
import { FaqPage } from './pages/FaqPage';
import { GuidePage } from './pages/GuidePage';
import { TipsPage } from './pages/TipsPage';
import { EncyclopediaPage } from './pages/EncyclopediaPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { PinnedPage } from './pages/PinnedPage';
import { RecentPage } from './pages/RecentPage';

export default function App() {
  const { hasCompletedOnboarding } = useAppStore();

  if (!hasCompletedOnboarding) {
    return <Onboarding />;
  }

  return (
    <BrowserRouter basename="/pokopia-guide">
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/encyclopedia" element={<EncyclopediaPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/pinned" element={<PinnedPage />} />
          <Route path="/recent" element={<RecentPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
