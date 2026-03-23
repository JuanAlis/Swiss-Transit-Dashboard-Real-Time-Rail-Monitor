/**
 * Curated list of key Swiss railway stations.
 * isHub marks major interchange stations used as primary navigation hubs.
 * id matches UIC station codes used by transport.opendata.ch.
 */
export const SWISS_STATIONS = [
  // ── Major hubs ──────────────────────────────────────────────────────────────
  { id: '8503000', name: 'Zürich HB',     region: 'Zürich',      isHub: true  },
  { id: '8501008', name: 'Genève',         region: 'Geneva',      isHub: true  },
  { id: '8507000', name: 'Bern',           region: 'Bern',        isHub: true  },
  { id: '8500010', name: 'Basel SBB',      region: 'Basel',       isHub: true  },
  { id: '8501120', name: 'Lausanne',       region: 'Vaud',        isHub: true  },
  { id: '8505000', name: 'Luzern',         region: 'Central CH',  isHub: true  },

  // ── Zürich region ────────────────────────────────────────────────────────────
  { id: '8503504', name: 'Winterthur',          region: 'Zürich',     isHub: false },
  { id: '8503010', name: 'Zürich Oerlikon',     region: 'Zürich',     isHub: false },
  { id: '8503016', name: 'Zürich Stadelhofen',  region: 'Zürich',     isHub: false },
  { id: '8502116', name: 'Baden',               region: 'Zürich',     isHub: false },
  { id: '8502113', name: 'Aarau',               region: 'Zürich',     isHub: false },
  { id: '8515490', name: 'Zug',                 region: 'Central CH', isHub: false },
  { id: '8506309', name: 'Rapperswil',          region: 'Zürich',     isHub: false },

  // ── Bern region ──────────────────────────────────────────────────────────────
  { id: '8504300', name: 'Biel/Bienne',     region: 'Bern',   isHub: false },
  { id: '8507085', name: 'Thun',            region: 'Bern',   isHub: false },
  { id: '8507096', name: 'Spiez',           region: 'Bern',   isHub: false },
  { id: '8507792', name: 'Interlaken Ost',  region: 'Bern',   isHub: false },
  { id: '8507790', name: 'Interlaken West', region: 'Bern',   isHub: false },
  { id: '8500218', name: 'Olten',           region: 'Bern',   isHub: false },
  { id: '8504100', name: 'Fribourg',        region: 'Bern',   isHub: false },
  { id: '8504200', name: 'Neuchâtel',       region: 'Bern',   isHub: false },

  // ── Basel region ─────────────────────────────────────────────────────────────
  { id: '8500012', name: 'Basel Bad Bf',  region: 'Basel', isHub: false },
  { id: '8500090', name: 'Liestal',       region: 'Basel', isHub: false },
  { id: '8502117', name: 'Brugg',         region: 'Basel', isHub: false },

  // ── Geneva / Vaud region ─────────────────────────────────────────────────────
  { id: '8501008', name: 'Genève-Aéroport', region: 'Geneva', isHub: false },
  { id: '8501291', name: 'Montreux',        region: 'Vaud',   isHub: false },
  { id: '8501281', name: 'Vevey',           region: 'Vaud',   isHub: false },
  { id: '8501267', name: 'Morges',          region: 'Vaud',   isHub: false },
  { id: '8501306', name: 'Yverdon-les-Bains', region: 'Vaud', isHub: false },

  // ── Valais ───────────────────────────────────────────────────────────────────
  { id: '8501609', name: 'Sion',     region: 'Valais', isHub: false },
  { id: '8501622', name: 'Sierre',   region: 'Valais', isHub: false },
  { id: '8501640', name: 'Visp',     region: 'Valais', isHub: false },
  { id: '8501650', name: 'Brig',     region: 'Valais', isHub: false },
  { id: '8501400', name: 'Martigny', region: 'Valais', isHub: false },

  // ── Western Switzerland ───────────────────────────────────────────────────────
  { id: '8504400', name: 'La Chaux-de-Fonds', region: 'Neuchâtel',  isHub: false },
  { id: '8504401', name: 'Le Locle',           region: 'Neuchâtel',  isHub: false },
  { id: '8504200', name: 'Delémont',           region: 'Jura',       isHub: false },

  // ── Ticino ───────────────────────────────────────────────────────────────────
  { id: '8517100', name: 'Lugano',     region: 'Ticino', isHub: false },
  { id: '8509000', name: 'Bellinzona', region: 'Ticino', isHub: false },
  { id: '8505300', name: 'Locarno',    region: 'Ticino', isHub: false },

  // ── Eastern Switzerland ───────────────────────────────────────────────────────
  { id: '8506302', name: 'St. Gallen',   region: 'Eastern CH', isHub: false },
  { id: '8506304', name: 'Rorschach',    region: 'Eastern CH', isHub: false },
  { id: '8506120', name: 'Romanshorn',   region: 'Eastern CH', isHub: false },
  { id: '8505209', name: 'Frauenfeld',   region: 'Eastern CH', isHub: false },
  { id: '8505218', name: 'Kreuzlingen',  region: 'Eastern CH', isHub: false },
  { id: '8506204', name: 'Herisau',      region: 'Eastern CH', isHub: false },
  { id: '8503603', name: 'Schaffhausen', region: 'Eastern CH', isHub: false },

  // ── Graubünden ────────────────────────────────────────────────────────────────
  { id: '8509050', name: 'Landquart',   region: 'Graubünden', isHub: false },
  { id: '8509265', name: 'Davos Platz', region: 'Graubünden', isHub: false },
  { id: '8509414', name: 'Pontresina',  region: 'Graubünden', isHub: false },
  { id: '8509420', name: 'St. Moritz',  region: 'Graubünden', isHub: false },
  { id: '8509000', name: 'Chur',        region: 'Graubünden', isHub: false },

  // ── Central Switzerland ───────────────────────────────────────────────────────
  { id: '8505221', name: 'Arth-Goldau', region: 'Central CH', isHub: false },
  { id: '8508461', name: 'Solothurn',   region: 'Central CH', isHub: false },
]

export const HUBS       = SWISS_STATIONS.filter((s) => s.isHub)
export const DIRECTORY  = SWISS_STATIONS.filter((s) => !s.isHub)
