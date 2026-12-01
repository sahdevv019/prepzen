import { useEffect, useState } from 'react';
import DashboardShell from './components/DashboardShell';
import LandingPage from './components/LandingPage';
import { DASHBOARD_NAV_ITEMS } from './data/prepzenData';

export default function App() {
  const [view, setView] = useState('landing');
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    if (view === 'landing') {
      document.title = 'PREPZEN — Learn it. Master it. Prove it.';
      return;
    }
    const section = DASHBOARD_NAV_ITEMS.find((item) => item.id === activeSection);
    document.title = `${section ? section.label : 'Dashboard'} | PREPZEN`;
  }, [view, activeSection]);

  function handleLaunchApp(sectionId = 'overview') {
    setActiveSection(sectionId);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleGoLanding() {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      {view === 'landing' ? (
        <LandingPage onLaunchApp={handleLaunchApp} />
      ) : (
        <DashboardShell
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onGoLanding={handleGoLanding}
        />
      )}
    </>
  );
}
