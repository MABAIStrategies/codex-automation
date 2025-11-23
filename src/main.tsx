import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import { JourneyProvider } from './context/JourneyContext';
import BookLayout from './layouts/BookLayout';

const LandingCover = React.lazy(() => import('./pages/LandingCover'));
const TitleMap = React.lazy(() => import('./pages/TitleMap'));
const ChapterPage = React.lazy(() => import('./pages/ChapterPage'));
const ExecutiveSummaryROI = React.lazy(() => import('./pages/ExecutiveSummaryROI'));
const CheckoutBackCover = React.lazy(() => import('./pages/CheckoutBackCover'));

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <JourneyProvider>
      <BrowserRouter>
        <BookLayout>
          <Suspense fallback={<div className="p-8 text-center">Summoning parchment...</div>}>
            <Routes>
              <Route path="/" element={<LandingCover />} />
              <Route path="/map" element={<TitleMap />} />
              <Route path="/chapter/:chapterId" element={<ChapterPage />} />
              <Route path="/treasure" element={<ExecutiveSummaryROI />} />
              <Route path="/checkout" element={<CheckoutBackCover />} />
            </Routes>
          </Suspense>
        </BookLayout>
      </BrowserRouter>
    </JourneyProvider>
  </React.StrictMode>
);
