import { Car, Crosshair, Pickaxe, Zap, Users, Swords, Trophy, Clock, Pizza, Wifi, Wrench } from 'lucide-react';

const GAMES = [
  {
    name: 'ROCKET LEAGUE',
    subtitle: 'Tournoi 3v3 · BO5',
    time: '13:30',
    icon: Car,
    accent: '#e040fb',
    bg: 'rgba(224, 64, 251, 0.08)',
    border: 'rgba(224, 64, 251, 0.25)',
  },
  {
    name: 'CS2 TACTICAL',
    subtitle: '6v6 · BO3',
    time: '16:45',
    icon: Crosshair,
    accent: '#ff2d78',
    bg: 'rgba(255, 45, 120, 0.08)',
    border: 'rgba(255, 45, 120, 0.25)',
  },
  {
    name: 'MINECRAFT UHC',
    subtitle: 'Survie Hardcore · Last Trio',
    time: '20:45',
    icon: Pickaxe,
    accent: '#b5ff2d',
    bg: 'rgba(181, 255, 45, 0.08)',
    border: 'rgba(181, 255, 45, 0.25)',
  },
];

const SCHEDULE = [
  { time: '08:00', label: 'Setup', icon: Wrench, accent: '#a855f7' },
  { time: '11:00', label: 'Check-in', icon: Wifi, accent: '#06d6dd' },
  { time: '13:30', label: 'Rocket League', icon: Car, accent: '#e040fb' },
  { time: '16:45', label: 'CS2', icon: Crosshair, accent: '#ff2d78' },
  { time: '19:45', label: 'Pizza', icon: Pizza, accent: '#fbbf24' },
  { time: '20:45', label: 'Minecraft', icon: Pickaxe, accent: '#b5ff2d' },
  { time: '03:00', label: 'Fin', icon: Trophy, accent: '#a855f7' },
];

export default function AfichePage() {
  return (
    <>
      {/* Print button - hidden on print */}
      <div className="fixed top-6 right-6 z-50 print:hidden flex gap-3">
        <a
          href="/"
          className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 font-heading text-sm font-semibold tracking-wider hover:bg-white/10 hover:text-white transition-all"
        >
          RETOUR
        </a>
        <button
          onClick={() => window.print()}
          className="px-6 py-3 rounded-xl bg-neon-purple/20 border border-neon-purple/40 text-neon-purple font-heading text-sm font-bold tracking-wider hover:bg-neon-purple/30 transition-all cursor-pointer"
        >
          IMPRIMER A4
        </button>
      </div>

      {/* A4 Portrait Poster Container */}
      <div className="poster-page">
        <div className="poster">
          {/* === BACKGROUND LAYERS === */}
          <div className="poster-bg" />
          <div className="poster-grid" />
          <div className="poster-scanlines" />
          <div className="poster-vignette" />

          {/* === CORNER DECORATIONS === */}
          <div className="corner corner-tl" />
          <div className="corner corner-tr" />
          <div className="corner corner-bl" />
          <div className="corner corner-br" />

          {/* === CONTENT — Portrait single-column === */}
          <div className="poster-content poster-portrait">

            {/* Top strip */}
            <div className="top-strip">
              <div className="strip-line" />
              <div className="strip-text">
                <Zap style={{ width: 14, height: 14, color: '#a855f7' }} />
                <span>LAN PARTY · 2026</span>
                <Zap style={{ width: 14, height: 14, color: '#a855f7' }} />
              </div>
              <div className="strip-line" />
            </div>

            {/* Date */}
            <div className="date-banner">
              <div className="date-deco" />
              <span className="date-text">DATE À DÉFINIR</span>
              <div className="date-deco" />
            </div>

            {/* Logo */}
            <div className="poster-logo-wrap">
              <img src="/logo.png" alt="Bokilan Remastered" className="poster-logo" />
              <div className="logo-glow" />
            </div>

            {/* Tagline */}
            <div className="tagline">
              <div className="tagline-line" />
              <span>PRÉPARE-TOI AU COMBAT</span>
              <div className="tagline-line" />
            </div>

            {/* Stats */}
            <div className="stats-row">
              <div className="stat-item">
                <Users style={{ width: 22, height: 22, color: '#a855f7' }} />
                <span className="stat-value">12</span>
                <span className="stat-label">JOUEURS</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <Swords style={{ width: 22, height: 22, color: '#06d6dd' }} />
                <span className="stat-value">4</span>
                <span className="stat-label">ÉQUIPES</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <Clock style={{ width: 22, height: 22, color: '#e040fb' }} />
                <span className="stat-value">19H</span>
                <span className="stat-label">NON-STOP</span>
              </div>
            </div>

            {/* Horizontal separator */}
            <div className="poster-h-divider" />

            {/* Game Cards */}
            <div className="games-section">
              <div className="section-label">
                <div className="label-line" />
                <span>TOURNOIS</span>
                <div className="label-line" />
              </div>
              <div className="games-grid">
                {GAMES.map((game) => (
                  <div
                    key={game.name}
                    className="game-card"
                    style={{ background: game.bg, borderColor: game.border }}
                  >
                    <div className="game-time" style={{ color: game.accent, borderColor: `${game.accent}40` }}>
                      {game.time}
                    </div>
                    <game.icon style={{ width: 32, height: 32, color: game.accent, marginBottom: 6 }} />
                    <div className="game-name" style={{ color: game.accent }}>{game.name}</div>
                    <div className="game-subtitle">{game.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Horizontal separator */}
            <div className="poster-h-divider" />

            {/* Schedule */}
            <div className="schedule-section">
              <div className="section-label">
                <div className="label-line" />
                <span>PROGRAMME</span>
                <div className="label-line" />
              </div>
              <div className="schedule-track">
                {SCHEDULE.map((item, i) => (
                  <div key={item.time} className="schedule-item">
                    <div className="schedule-dot" style={{ background: item.accent, boxShadow: `0 0 10px ${item.accent}60` }} />
                    {i < SCHEDULE.length - 1 && <div className="schedule-connector" />}
                    <div className="schedule-time" style={{ color: item.accent }}>{item.time}</div>
                    <div className="schedule-label">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time badge */}
            <div className="bottom-info">
              <div className="time-badge">
                <Zap style={{ width: 16, height: 16, color: '#a855f7' }} />
                <span>08:00 — 03:00</span>
              </div>
            </div>
          </div>

          {/* ─── FOOTER STRIP ─── */}
          <div className="poster-footer-abs">
            <div className="footer-line" />
            <span>BOKILAN REMASTERED · ÉDITION 2026 · FORGÉ POUR LA GLOIRE</span>
            <div className="footer-line" />
          </div>
        </div>
      </div>
    </>
  );
}
