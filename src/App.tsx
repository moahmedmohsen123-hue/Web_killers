/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ChallengePage } from './pages/ChallengePage';
import { EvolutionPage } from './pages/EvolutionPage';
import { LandingPage } from './pages/LandingPage';
import { MooresLawPage } from './pages/MooresLawPage';
import { QuizPage } from './pages/QuizPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/evolution" element={<EvolutionPage />} />
          <Route path="/moores-law" element={<MooresLawPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/challenge" element={<ChallengePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
