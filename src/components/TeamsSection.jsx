import { motion, AnimatePresence } from 'framer-motion';
import { Users, Edit3, Save, X, Plus, Trash2, User } from 'lucide-react';
import { useState } from 'react';

function PlayerCard({ player, teamColor, isAdmin, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...player });

  const handleSave = () => {
    onUpdate(form);
    setEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="card-shine glass-card rounded-2xl overflow-hidden group"
    >
      {/* Player photo area */}
      <div className="relative h-36 sm:h-40 bg-gradient-to-br from-white/[0.03] to-transparent overflow-hidden">
        {player.photo ? (
          <img src={player.photo} alt={player.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User className="w-14 h-14 text-white/[0.06]" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f18] via-transparent to-transparent" />

        {/* Role badge */}
        <div
          className="absolute bottom-3 left-3 px-3 py-1 rounded-md text-[10px] font-display font-bold tracking-wider uppercase"
          style={{ background: `${teamColor}20`, color: teamColor, border: `1px solid ${teamColor}25` }}
        >
          {player.role}
        </div>

        {/* Admin controls */}
        {isAdmin && (
          <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => setEditing(!editing)}
              className="p-2 rounded-lg bg-black/60 hover:bg-neon-purple/30 border border-white/10 transition-all duration-200 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-white/70" />
            </button>
            <button
              onClick={() => onRemove(player.id)}
              className="p-2 rounded-lg bg-black/60 hover:bg-red-500/30 border border-white/10 transition-all duration-200 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-white/70" />
            </button>
          </div>
        )}
      </div>

      {/* Player name / Edit form */}
      <div className="p-4 sm:p-5">
        {editing ? (
          <div className="space-y-2.5">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-body"
              placeholder="Nom"
            />
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-body"
              placeholder="Rôle"
            />
            <input
              value={form.photo}
              onChange={(e) => setForm({ ...form, photo: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-body"
              placeholder="URL Photo"
            />
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-neon-purple/20 border border-neon-purple/30 text-neon-purple text-xs font-display font-bold tracking-wider cursor-pointer hover:bg-neon-purple/30 transition-colors"
              >
                <Save className="w-3.5 h-3.5" /> SAUVER
              </button>
              <button
                onClick={() => { setEditing(false); setForm({ ...player }); }}
                className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/50 text-xs cursor-pointer hover:bg-white/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <h4 className="font-display text-sm font-bold text-white tracking-wider truncate uppercase">
            {player.name}
          </h4>
        )}
      </div>
    </motion.div>
  );
}

function TeamCard({ team, isAdmin, onUpdateTeam }) {
  const [editingName, setEditingName] = useState(false);
  const [teamName, setTeamName] = useState(team.name);

  const handleSaveTeamName = () => {
    onUpdateTeam({ ...team, name: teamName });
    setEditingName(false);
  };

  const handleUpdatePlayer = (updatedPlayer) => {
    const updatedPlayers = team.players.map((p) =>
      p.id === updatedPlayer.id ? updatedPlayer : p
    );
    onUpdateTeam({ ...team, players: updatedPlayers });
  };

  const handleRemovePlayer = (playerId) => {
    const updatedPlayers = team.players.filter((p) => p.id !== playerId);
    onUpdateTeam({ ...team, players: updatedPlayers });
  };

  const handleAddPlayer = () => {
    if (team.players.length >= 3) return;
    const newPlayer = {
      id: `p-${Date.now()}`,
      name: 'Nouveau Joueur',
      role: 'Flex',
      photo: '',
    };
    onUpdateTeam({ ...team, players: [...team.players, newPlayer] });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      {/* Team header */}
      <div
        className="relative px-6 sm:px-8 py-5 sm:py-6 border-b border-white/5"
        style={{ background: `linear-gradient(135deg, ${team.color}08, transparent)` }}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(90deg, ${team.color}50, transparent 60%)` }} />

        <div className="flex items-center justify-between">
          {editingName && isAdmin ? (
            <div className="flex items-center gap-3 flex-1">
              <input
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white font-display font-bold tracking-wider"
                autoFocus
              />
              <button
                onClick={handleSaveTeamName}
                className="p-2 rounded-lg bg-neon-purple/20 border border-neon-purple/30 text-neon-purple cursor-pointer hover:bg-neon-purple/30 transition-colors"
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div
                className="w-3.5 h-3.5 rounded-full shrink-0"
                style={{ background: team.color, boxShadow: `0 0 12px ${team.color}50, 0 0 24px ${team.color}20` }}
              />
              <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wider uppercase">
                {team.name}
              </h3>
              {isAdmin && (
                <button
                  onClick={() => setEditingName(true)}
                  className="p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4 text-white/25 hover:text-neon-purple transition-colors" />
                </button>
              )}
            </div>
          )}

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5">
            <Users className="w-3.5 h-3.5 text-white/30" />
            <span className="text-[11px] font-heading tracking-wider text-white/40 font-semibold">
              {team.players.length}/3
            </span>
          </div>
        </div>
      </div>

      {/* Players grid — generous padding */}
      <div className="p-5 sm:p-7 grid grid-cols-3 gap-4 sm:gap-5">
        <AnimatePresence>
          {team.players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              teamColor={team.color}
              isAdmin={isAdmin}
              onUpdate={handleUpdatePlayer}
              onRemove={handleRemovePlayer}
            />
          ))}
        </AnimatePresence>

        {/* Add player button */}
        {isAdmin && team.players.length < 3 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handleAddPlayer}
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/8 hover:border-neon-purple/30 bg-white/[0.015] hover:bg-neon-purple/5 transition-all duration-400 min-h-[200px] cursor-pointer group"
          >
            <Plus className="w-7 h-7 text-white/15 group-hover:text-neon-purple transition-colors duration-300" />
            <span className="text-xs font-display text-white/15 group-hover:text-neon-purple/50 transition-colors duration-300 tracking-widest font-bold">
              AJOUTER
            </span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export default function TeamsSection({ teams, isAdmin, onUpdateTeams }) {
  const handleUpdateTeam = (updatedTeam) => {
    const updatedTeams = teams.map((t) =>
      t.id === updatedTeam.id ? updatedTeam : t
    );
    onUpdateTeams(updatedTeams);
  };

  return (
    <section id="teams" className="relative py-32 sm:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden hex-bg">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 sm:mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-neon-cyan/50" />
            <Users className="w-5 h-5 text-neon-cyan/50" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-neon-cyan/50" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-wider mb-4 uppercase">
            Les Équipes
          </h2>
          <p className="font-body text-sm tracking-widest text-white/35 uppercase">
            4 Trios · 12 Guerriers · Pas de pitié
          </p>
        </motion.div>

        {/* Teams grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {teams.map((team) => (
            <TeamCard
              key={team.id}
              team={team}
              isAdmin={isAdmin}
              onUpdateTeam={handleUpdateTeam}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
