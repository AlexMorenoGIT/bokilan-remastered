import { useState, useEffect, useCallback } from 'react';
import { loadData, saveData } from './store';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AgendaSection from './components/AgendaSection';
import TeamsSection from './components/TeamsSection';
import LeaderboardSection from './components/LeaderboardSection';

function App() {
  const [data, setData] = useState(() => loadData());
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const handleUpdateTeams = useCallback((teams) => {
    setData((prev) => ({ ...prev, teams }));
  }, []);

  return (
    <div className="min-h-screen bg-void">
      <Navbar isAdmin={isAdmin} onToggleAdmin={setIsAdmin} />

      <main>
        <HeroSection />
        <div className="section-divider" />
        <AgendaSection />
        <div className="section-divider" />
        <TeamsSection
          teams={data.teams}
          isAdmin={isAdmin}
          onUpdateTeams={handleUpdateTeams}
        />
        <div className="section-divider" />
        <LeaderboardSection
          teams={data.teams}
          isAdmin={isAdmin}
          onUpdateTeams={handleUpdateTeams}
        />

        {/* Footer */}
        <footer className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 hex-bg">
          <div className="max-w-5xl mx-auto text-center">
            <img
              src="/logo.png"
              alt="Bokilan Remastered"
              className="h-10 w-auto mx-auto object-contain opacity-15 mb-4"
            />
            <p className="font-body text-xs text-white/10 tracking-widest uppercase">
              Édition 2026 · Forgé pour la gloire
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
