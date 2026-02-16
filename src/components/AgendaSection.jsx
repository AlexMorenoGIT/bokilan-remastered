import { motion } from 'framer-motion';
import { Clock, Wrench, Wifi, Car, Crosshair, Pizza, Pickaxe } from 'lucide-react';

const AGENDA_ITEMS = [
  {
    time: '08:00',
    title: 'COMMANDO SETUP',
    desc: 'Orga Uniquement — Installation Réseau & Électricité',
    icon: Wrench,
    image: 'https://placehold.co/600x400/101010/FFF?text=SETUP+ROOM',
    accent: '#a855f7',
  },
  {
    time: '11:00',
    title: 'CHECK-IN & WARMUP',
    desc: 'Connexion LAN & Test Obligatoire Serveur Minecraft',
    icon: Wifi,
    image: 'https://placehold.co/600x400/101010/FFF?text=LAN+SETUP',
    accent: '#06d6dd',
  },
  {
    time: '13:30',
    title: 'COUPE ROCKET LEAGUE',
    desc: 'Tournoi 3v3 — Finale en BO5 (Best of 5)',
    icon: Car,
    image: 'https://placehold.co/600x400/101010/FFF?text=ROCKET+LEAGUE',
    accent: '#e040fb',
  },
  {
    time: '16:45',
    title: 'MAIN EVENT : CS2',
    desc: 'Choc des Titans 6v6 — BO3 (Mirage / Inferno / Nuke)',
    icon: Crosshair,
    image: 'https://placehold.co/600x400/101010/FFF?text=CS2+TACTICAL',
    accent: '#ff2d78',
  },
  {
    time: '19:45',
    title: 'RAVITAILLEMENT PIZZA',
    desc: 'Pause Tactique & Nutrition (No Keyboard Zone)',
    icon: Pizza,
    image: 'https://placehold.co/600x400/101010/FFF?text=PIZZA+PARTY',
    accent: '#fbbf24',
  },
  {
    time: '20:45',
    title: 'MINECRAFT UHC / RUSH',
    desc: 'Survie Hardcore — Le dernier Trio debout gagne tout',
    icon: Pickaxe,
    image: 'https://placehold.co/600x400/101010/FFF?text=MINECRAFT+UHC',
    accent: '#b5ff2d',
  },
];

function TimelineCard({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-10 items-center mb-12 lg:mb-4"
    >
      {/* Card side */}
      <div className={`${isEven ? 'lg:order-1' : 'lg:order-3'} ${!isEven ? 'lg:text-right' : ''}`}>
        <div
          className={`glass-card card-shine rounded-2xl overflow-hidden group ${isEven ? '' : 'lg:ml-auto'} max-w-xl`}
        >
          {/* Image */}
          <div className="relative h-48 sm:h-52 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f18] via-[#0f0f18]/30 to-transparent" />
            <div
              className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-[11px] font-display font-bold tracking-widest"
              style={{ background: `${item.accent}18`, color: item.accent, border: `1px solid ${item.accent}30` }}
            >
              {item.time}
            </div>
          </div>

          {/* Text content — generous padding */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <item.icon className="w-5 h-5 shrink-0" style={{ color: item.accent }} />
              <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-wider uppercase">
                {item.title}
              </h3>
            </div>
            <p className="font-body text-sm text-white/45 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Center timeline node */}
      <div className="hidden lg:flex lg:order-2 flex-col items-center relative">
        <motion.div
          whileInView={{ scale: [0, 1.3, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.08 + 0.3 }}
          className="w-4 h-4 rounded-full border-2 z-10"
          style={{
            borderColor: item.accent,
            background: `${item.accent}30`,
            boxShadow: `0 0 16px ${item.accent}50, 0 0 32px ${item.accent}20`,
          }}
        />
        {index < AGENDA_ITEMS.length - 1 && (
          <div className="w-px h-40 timeline-line opacity-30" />
        )}
      </div>

      {/* Empty spacer side */}
      <div className={`${isEven ? 'lg:order-3' : 'lg:order-1'} hidden lg:block`} />
    </motion.div>
  );
}

export default function AgendaSection() {
  return (
    <section id="agenda" className="relative py-32 sm:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden hex-bg">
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
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-neon-purple/50" />
            <Clock className="w-5 h-5 text-neon-purple/50" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-neon-purple/50" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-wider mb-4 uppercase">
            Programme
          </h2>
          <p className="font-body text-sm tracking-widest text-white/35 uppercase">
            De l'aube au crépuscule · Une journée légendaire
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {AGENDA_ITEMS.map((item, i) => (
            <TimelineCard key={item.time} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
