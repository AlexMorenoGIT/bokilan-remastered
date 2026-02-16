import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ChevronUp, ChevronDown, Crown, Medal, Award } from 'lucide-react';
import { useMemo } from 'react';

const RANK_ICONS = [Crown, Medal, Award, null];
const RANK_CLASSES = ['rank-1', 'rank-2', 'rank-3', 'rank-4'];

function PointControl({ value, onChange, label, color }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[9px] font-heading tracking-widest text-white/30 uppercase font-semibold">{label}</span>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onChange(Math.max(0, value - 1))}
          className="p-1.5 rounded-md bg-white/5 hover:bg-red-500/20 border border-transparent hover:border-red-500/20 transition-all duration-200 cursor-pointer group"
        >
          <ChevronDown className="w-3 h-3 text-white/30 group-hover:text-red-400" />
        </button>
        <span className="font-display text-sm font-bold min-w-[32px] text-center" style={{ color }}>
          {value}
        </span>
        <button
          onClick={() => onChange(value + 1)}
          className="p-1.5 rounded-md bg-white/5 hover:bg-green-500/20 border border-transparent hover:border-green-500/20 transition-all duration-200 cursor-pointer group"
        >
          <ChevronUp className="w-3 h-3 text-white/30 group-hover:text-green-400" />
        </button>
      </div>
    </div>
  );
}

function LeaderboardRow({ team, rank, isAdmin, onUpdatePoints }) {
  const totalPoints = team.points.rocketLeague + team.points.cs2 + team.points.minecraft;
  const RankIcon = RANK_ICONS[rank - 1];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card card-shine rounded-2xl px-6 sm:px-8 py-5 sm:py-6"
      style={{ borderColor: rank === 1 ? 'rgba(251,191,36,0.12)' : undefined }}
    >
      <div className="flex items-center gap-5 sm:gap-8">
        {/* Rank */}
        <div className="flex items-center justify-center w-12 sm:w-14">
          {RankIcon ? (
            <RankIcon className={`w-7 h-7 sm:w-8 sm:h-8 ${RANK_CLASSES[rank - 1]}`} />
          ) : (
            <span className={`font-display text-2xl font-bold ${RANK_CLASSES[rank - 1]}`}>
              {rank}
            </span>
          )}
        </div>

        {/* Team info */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className="w-4 h-4 rounded-full shrink-0"
            style={{ background: team.color, boxShadow: `0 0 12px ${team.color}40, 0 0 24px ${team.color}15` }}
          />
          <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-wider truncate uppercase">
            {team.name}
          </h3>
        </div>

        {/* Points breakdown */}
        {isAdmin ? (
          <div className="flex items-center gap-4 sm:gap-6">
            <PointControl
              value={team.points.rocketLeague}
              onChange={(v) => onUpdatePoints(team.id, 'rocketLeague', v)}
              label="RL"
              color="#e040fb"
            />
            <PointControl
              value={team.points.cs2}
              onChange={(v) => onUpdatePoints(team.id, 'cs2', v)}
              label="CS2"
              color="#ff2d78"
            />
            <PointControl
              value={team.points.minecraft}
              onChange={(v) => onUpdatePoints(team.id, 'minecraft', v)}
              label="MC"
              color="#b5ff2d"
            />
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-6">
            <div className="text-center">
              <div className="text-[9px] font-heading tracking-widest text-white/25 uppercase mb-1 font-semibold">RL</div>
              <span className="font-display text-sm font-bold text-neon-magenta">{team.points.rocketLeague}</span>
            </div>
            <div className="text-center">
              <div className="text-[9px] font-heading tracking-widest text-white/25 uppercase mb-1 font-semibold">CS2</div>
              <span className="font-display text-sm font-bold text-hot-pink">{team.points.cs2}</span>
            </div>
            <div className="text-center">
              <div className="text-[9px] font-heading tracking-widest text-white/25 uppercase mb-1 font-semibold">MC</div>
              <span className="font-display text-sm font-bold text-electric-lime">{team.points.minecraft}</span>
            </div>
          </div>
        )}

        {/* Total */}
        <div className="flex flex-col items-center ml-3 sm:ml-6 min-w-[60px]">
          <span className="text-[9px] font-heading tracking-widest text-white/25 uppercase mb-1 font-semibold">Total</span>
          <motion.span
            key={totalPoints}
            initial={{ scale: 1.4, color: '#a855f7' }}
            animate={{ scale: 1, color: '#ffffff' }}
            transition={{ duration: 0.3 }}
            className="font-display text-xl sm:text-3xl font-black"
          >
            {totalPoints}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export default function LeaderboardSection({ teams, isAdmin, onUpdateTeams }) {
  const sortedTeams = useMemo(() => {
    return [...teams].sort((a, b) => {
      const totalA = a.points.rocketLeague + a.points.cs2 + a.points.minecraft;
      const totalB = b.points.rocketLeague + b.points.cs2 + b.points.minecraft;
      return totalB - totalA;
    });
  }, [teams]);

  const handleUpdatePoints = (teamId, game, value) => {
    const updated = teams.map((t) =>
      t.id === teamId ? { ...t, points: { ...t.points, [game]: value } } : t
    );
    onUpdateTeams(updated);
  };

  return (
    <section id="leaderboard" className="relative py-32 sm:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden hex-bg">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-neon-purple/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 sm:mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/50" />
            <Trophy className="w-5 h-5 text-gold/50" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-wider mb-4 uppercase">
            Classement
          </h2>
          <p className="font-body text-sm tracking-widest text-white/35 uppercase">
            Scoreboard Live · Mis à jour en temps réel
          </p>
        </motion.div>

        {/* Column headers */}
        <div className="flex items-center gap-5 sm:gap-8 px-6 sm:px-8 mb-5">
          <div className="w-12 sm:w-14 text-center">
            <span className="text-[10px] font-heading tracking-widest text-white/20 uppercase font-semibold">Rang</span>
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-heading tracking-widest text-white/20 uppercase font-semibold">Équipe</span>
          </div>
          <div className="hidden sm:block w-48 text-center">
            <span className="text-[10px] font-heading tracking-widest text-white/20 uppercase font-semibold">Points par jeu</span>
          </div>
          <div className="w-[60px] sm:w-[72px] text-center">
            <span className="text-[10px] font-heading tracking-widest text-white/20 uppercase font-semibold">Total</span>
          </div>
        </div>

        {/* Leaderboard rows */}
        <div className="space-y-4">
          <AnimatePresence>
            {sortedTeams.map((team, index) => (
              <LeaderboardRow
                key={team.id}
                team={team}
                rank={index + 1}
                isAdmin={isAdmin}
                onUpdatePoints={handleUpdatePoints}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
