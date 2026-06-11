import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ChatBot from './components/ChatBot';
import Dashboard from './pages/Dashboard';
import AIAnalysis from './pages/AIAnalysis';
import Predictions from './pages/Predictions';
import SentimentAnalysis from './pages/SentimentAnalysis';
import CompetitorTracking from './pages/CompetitorTracking';
import PricingIntelligence from './pages/PricingIntelligence';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

const PAGES = {
  dashboard: { label: 'Dashboard', component: Dashboard },
  analysis:  { label: 'AI Analysis', component: AIAnalysis },
  predictions: { label: 'Predictions', component: Predictions },
  sentiment: { label: 'Sentiment Analysis', component: SentimentAnalysis },
  competitors: { label: 'Competitor Tracking', component: CompetitorTracking },
  pricing:   { label: 'Pricing Intelligence', component: PricingIntelligence },
  reports:   { label: 'Reports', component: Reports },
  settings:  { label: 'Settings', component: Settings },
};

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const ActivePage = PAGES[activePage]?.component || Dashboard;
  const pageLabel = PAGES[activePage]?.label || 'Dashboard';

  return (
    <>
      {showLanding && (
        <LandingPage onEnter={() => setShowLanding(false)} />
      )}
      <div style={{
        display: 'flex', height: '100vh', overflow: 'hidden',
        opacity: showLanding ? 0 : 1,
        transition: 'opacity 0.5s ease',
        pointerEvents: showLanding ? 'none' : 'auto',
      }}>
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          <Topbar
            title={pageLabel}
            onBackToLanding={() => setShowLanding(true)}
            onToggleSidebar={() => setSidebarCollapsed(c => !c)}
          />
          <main style={{
            flex: 1, overflowY: 'auto', padding: '24px',
            background: 'var(--bg0)',
          }}>
            <ActivePage key={activePage} navigate={setActivePage} />
          </main>
        </div>
        <ChatBot open={chatOpen} setOpen={setChatOpen} />
      </div>
    </>
  );
}
