import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useParticles } from '../hooks/useParticles';
import { ChevronDown, Zap, Users, Trophy, Swords } from 'lucide-react';

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ jours: 0, heures: 0, minutes: 0, secondes: 0 });

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft({ jours: 0, heures: 0, minutes: 0, secondes: 0 });
        return;
      }
      setTimeLeft({
        jours: Math.floor(diff / (1000 * 60 * 60 * 24)),
        heures: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        secondes: Math.floor((diff / 1000) % 60),
      });
    };
    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export default function HeroSection() {
  const canvasRef = useRef(null);
  useParticles(canvasRef);

  const eventDate = new Date(2026, 2, 21, 8, 0, 0);
  const countdown = useCountdown(eventDate);

  const stats = [
    { icon: Users, value: '12', label: 'JOUEURS' },
    { icon: Swords, value: '4', label: 'ÉQUIPES' },
    { icon: Trophy, value: '1', label: 'CHAMPION' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center hero-bg overflow-hidden">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline-overlay pointer-events-none z-[2]" />

      {/* Corner decorations */}
      <div className="absolute top-24 left-8 w-24 h-24 border-l-2 border-t-2 border-neon-purple/15 pointer-events-none z-[3]" />
      <div className="absolute top-24 right-8 w-24 h-24 border-r-2 border-t-2 border-neon-purple/15 pointer-events-none z-[3]" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-neon-cyan/15 pointer-events-none z-[3]" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-neon-cyan/15 pointer-events-none z-[3]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-6 pt-6"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-purple/50" />
          <span className="font-heading text-sm tracking-[0.35em] text-neon-purple/70 font-semibold uppercase">
            Samedi 21 Mars 2026
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-purple/50" />
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-4"
        >
          <img
            src="/logo.png"
            alt="Bokilan Remastered"
            className="h-32 sm:h-44 md:h-56 lg:h-72 w-auto mx-auto object-contain drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          />
          {/* Glitch ghost layer */}
          <img
            aria-hidden="true"
            src="/logo.png"
            className="absolute inset-0 h-32 sm:h-44 md:h-56 lg:h-72 w-auto mx-auto object-contain opacity-20 pointer-events-none"
            style={{ clipPath: 'inset(0 0 90% 0)', transform: 'translate(-4px, 4px)', filter: 'hue-rotate(180deg)' }}
          />
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex justify-center gap-3 sm:gap-5 mb-10"
        >
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label} className="flex flex-col items-center">
              <div className="glass-card rounded-xl px-3 sm:px-5 py-2.5 sm:py-4 box-glow-purple min-w-[60px] sm:min-w-[76px]">
                <span className="font-display text-xl sm:text-3xl font-bold text-white block leading-none">
                  {String(value).padStart(2, '0')}
                </span>
              </div>
              <span className="mt-3 text-[10px] sm:text-xs font-heading tracking-[0.25em] text-white/35 uppercase font-semibold">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex items-center justify-center gap-8 sm:gap-12 mb-10"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-4">
              {i > 0 && <div className="w-px h-10 bg-white/8 -ml-4 sm:-ml-6 mr-4 sm:mr-6" />}
              <stat.icon className="w-5 h-5 text-neon-purple/50" />
              <div className="text-left">
                <div className="font-display text-xl sm:text-2xl font-bold text-white leading-none">{stat.value}</div>
                <div className="text-[10px] font-heading tracking-[0.25em] text-white/35 uppercase mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Event time badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="inline-flex items-center gap-3 px-6 py-3 mb-12 rounded-full border border-neon-purple/15 bg-neon-purple/5"
        >
          <Zap className="w-4 h-4 text-neon-purple" />
          <span className="font-heading text-sm tracking-[0.15em] text-white/60 font-medium uppercase">
            08:00 — 03:00 · LAN Non-Stop
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-6 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] font-heading tracking-[0.35em] text-white/25 uppercase font-medium">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-neon-purple/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
