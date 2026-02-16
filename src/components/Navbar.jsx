import { motion } from 'framer-motion';
import { Shield, Lock, Unlock } from 'lucide-react';
import { useState } from 'react';
import { ADMIN_PASSKEY } from '../store';

const NAV_ITEMS = [
  { id: 'hero', label: 'ACCUEIL' },
  { id: 'agenda', label: 'PROGRAMME' },
  { id: 'teams', label: 'ÉQUIPES' },
  { id: 'leaderboard', label: 'CLASSEMENT' },
];

export default function Navbar({ isAdmin, onToggleAdmin }) {
  const [showPasskey, setShowPasskey] = useState(false);
  const [passkey, setPasskey] = useState('');
  const [error, setError] = useState(false);

  const handleSubmitPasskey = (e) => {
    e.preventDefault();
    if (passkey === ADMIN_PASSKEY) {
      onToggleAdmin(true);
      setShowPasskey(false);
      setPasskey('');
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1500);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group cursor-pointer">
          <img src="/logo.png" alt="Bokilan" className="h-12 w-auto object-contain drop-shadow-[0_0_8px_rgba(168,85,247,0.3)] group-hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.5)] transition-all duration-300" />
        </button>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-5 py-2 text-xs font-heading font-semibold tracking-[0.2em] text-white/50 hover:text-neon-purple transition-all duration-300 cursor-pointer uppercase"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Admin Toggle */}
        <div className="flex items-center gap-4">
          {isAdmin && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-purple/15 border border-neon-purple/30"
            >
              <div className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
              <span className="text-[10px] font-display font-bold text-neon-purple tracking-widest">ADMIN</span>
            </motion.div>
          )}

          {isAdmin ? (
            <button
              onClick={() => onToggleAdmin(false)}
              className="p-2.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
              title="Déconnexion Admin"
            >
              <Unlock className="w-5 h-5 text-neon-purple group-hover:text-neon-magenta transition-colors" />
            </button>
          ) : (
            <button
              onClick={() => setShowPasskey(!showPasskey)}
              className="p-2.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
              title="Mode Admin"
            >
              <Lock className="w-5 h-5 text-white/30 group-hover:text-neon-purple transition-colors" />
            </button>
          )}
        </div>
      </div>

      {/* Passkey Input */}
      {showPasskey && !isAdmin && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-white/5"
        >
          <form onSubmit={handleSubmitPasskey} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
            <Shield className="w-4 h-4 text-white/30 shrink-0" />
            <input
              type="password"
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
              placeholder="Entrez le mot de passe admin..."
              className={`flex-1 bg-white/5 border ${error ? 'border-red-500/60' : 'border-white/10'} rounded-lg px-5 py-2.5 text-sm text-white placeholder-white/25 transition-all duration-300 font-body`}
              autoFocus
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-neon-purple/20 border border-neon-purple/30 text-neon-purple text-xs font-display font-bold tracking-widest hover:bg-neon-purple/30 hover:border-neon-purple/50 transition-all duration-300 cursor-pointer"
            >
              ACCÉDER
            </button>
          </form>
        </motion.div>
      )}

      {/* Bottom border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />
    </motion.nav>
  );
}
