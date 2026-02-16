const STORAGE_KEY = 'bokilan-remastered-data';

const DEFAULT_TEAMS = [
  {
    id: 'team-1',
    name: 'PHOENIX RISING',
    color: '#a855f7',
    players: [
      { id: 'p1', name: 'Joueur 1', role: 'Entry Fragger', photo: '' },
      { id: 'p2', name: 'Joueur 2', role: 'Support', photo: '' },
      { id: 'p3', name: 'Joueur 3', role: 'Sniper', photo: '' },
    ],
    points: { rocketLeague: 0, cs2: 0, minecraft: 0 },
  },
  {
    id: 'team-2',
    name: 'SHADOW WOLVES',
    color: '#06d6dd',
    players: [
      { id: 'p4', name: 'Joueur 4', role: 'Lurker', photo: '' },
      { id: 'p5', name: 'Joueur 5', role: 'IGL', photo: '' },
      { id: 'p6', name: 'Joueur 6', role: 'Toxic Carry', photo: '' },
    ],
    points: { rocketLeague: 0, cs2: 0, minecraft: 0 },
  },
  {
    id: 'team-3',
    name: 'NEON STRIKERS',
    color: '#e040fb',
    players: [
      { id: 'p7', name: 'Joueur 7', role: 'AWPer', photo: '' },
      { id: 'p8', name: 'Joueur 8', role: 'Feeder Pro', photo: '' },
      { id: 'p9', name: 'Joueur 9', role: 'Rifler', photo: '' },
    ],
    points: { rocketLeague: 0, cs2: 0, minecraft: 0 },
  },
  {
    id: 'team-4',
    name: 'IRON LEGION',
    color: '#fbbf24',
    players: [
      { id: 'p10', name: 'Joueur 10', role: 'Coach/Player', photo: '' },
      { id: 'p11', name: 'Joueur 11', role: 'Flex', photo: '' },
      { id: 'p12', name: 'Joueur 12', role: 'Anchor', photo: '' },
    ],
    points: { rocketLeague: 0, cs2: 0, minecraft: 0 },
  },
];

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Failed to load data from localStorage', e);
  }
  return { teams: DEFAULT_TEAMS };
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save data to localStorage', e);
  }
}

export function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  return { teams: DEFAULT_TEAMS };
}

export const ADMIN_PASSKEY = 'onestdesadmin:';
