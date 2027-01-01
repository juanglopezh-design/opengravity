export type LotteryType = 'euromillones' | 'primitiva' | 'medellin' | 'nacional' | 'powerball' | 'megamillions' | 'bonoloto' | 'gordo' | 'eurodreams' | 'bogota' | 'boyaca' | 'cruzroja' | 'cundinamarca' | 'santander' | 'valle' | 'huila' | 'tolima' | 'quindio' | 'risaralda' | 'meta' | 'manizales' | 'cauca' | 'lottoamerica';

export interface LotteryConfig {
  id: LotteryType;
  name: string;
  country: string;
  flag: string;
  color: string;
  accentColor: string;
  drawDays: string[];
  nextDrawText: string;
  mainNumbersCount: number;
  mainRange: [number, number];
  extraType: 'stars' | 'reintegro' | 'serie' | 'powerball' | 'megaball';
  extraLabel: string;
  extraRange: [number, number];
  extraCount: number;
  formatSerie?: boolean;
  formatMainAsDigits?: boolean;
  officialJackpotEstimate: string;
  powerPlay?: boolean; // For Powerball Power Play option
  megaplier?: boolean; // For Mega Millions Megaplier option
}

export interface UserAstralProfile {
  name: string;
  birthDate: string;
  zodiacSign: string;
  lifePathNumber: number;
  favoriteNumbers: number[];
  luckyCharm: string;
  drawDate: string;
  weights: {
    history: number;
    astrology: number;
    numerology: number;
    favorites: number;
  };
}

export interface AstroInfluence {
  moonPhase: {
    name: string;
    illumination: number;
    significance: string;
    icon: string;
  };
  dominantPlanet: {
    name: string;
    symbol: string;
    energy: string;
    resonantNumbers: number[];
  };
  zodiacAspect: {
    sign: string;
    element: 'Fuego' | 'Tierra' | 'Aire' | 'Agua';
    luckyHarmony: string;
  };
  celestialVibration: number;
}

export interface NumerologyBreakdown {
  lifePath: number;
  universalDayVibration: number;
  personalDayNumber: number;
  masterNumbersPresent: number[];
  harmoniousMatrix: number[];
}

export interface HistoricalDraw {
  id: string;
  drawNumber?: string;
  date: string;
  numbers: number[];
  extra: number[];
  complementario?: number;
  joker?: string;
  segundoPremio?: number[];
  reintegros?: number[];
  extracciones4?: number[];
  extracciones3?: number[];
  extracciones2?: number[];
  prizePool?: string;
  jackpotWon?: boolean;
  verifiedLive?: boolean;
  source?: string;
  powerPlay?: number;
  megaplier?: number;
}

export interface PredictedTicket {
  id: string;
  mainNumbers: number[];
  extraNumbers: number[];
  confidence: number;
  astralAffinity: number;
  mathematicalAffinity: number;
  vibrationalHarmony: number;
  rationale: {
    title: string;
    details: string[];
  };
  cosmicSign: string;
  timestamp: string;
}

export interface OracleLog {
  id: string;
  timestamp: string;
  stage: 'network' | 'historical' | 'astral' | 'numerology' | 'synthesis' | 'complete';
  message: string;
  detail?: string;
  status: 'info' | 'success' | 'process' | 'highlight';
}

export interface LotteryStats {
  hotNumbers: { number: number; frequency: number }[];
  coldNumbers: { number: number; frequency: number; gap: number }[];
  dueNumbers: { number: number; gap: number }[];
  parityRatio: { even: number; odd: number };
  averageSum: number;
}