import React, { useState } from 'react';
import { HISTORICAL_DRAWS, LOTTERY_CONFIGS } from '../data/historicalLotteryData';
import type { LotteryType } from '../types/lottery';
import { ChevronDown } from 'lucide-react';

interface Props {
  selected: LotteryType;
  onSelect: (type: LotteryType) => void;
}

const COUNTRIES: { id: string; name: string; flag: string; lotteries: LotteryType[] }[] = [
  { id: 'es', name: 'España', flag: '🇪🇸', lotteries: ['euromillones', 'primitiva', 'bonoloto', 'gordo', 'eurodreams', 'nacional'] },
  { id: 'co', name: 'Colombia', flag: '🇨🇴', lotteries: ['medellin', 'bogota', 'boyaca', 'cruzroja', 'cundinamarca', 'santander', 'valle', 'huila', 'tolima', 'quindio', 'risaralda', 'meta', 'manizales', 'cauca'] },
  { id: 'us', name: 'Estados Unidos', flag: '🇺🇸', lotteries: ['powerball', 'megamillions', 'lottoamerica'] },
];

export const CountrySelector: React.FC<Props> = ({ selected, onSelect }) => {
  const [open, setOpen] = useState<string | null>('es');

  return (
    <section className="space-y-3">
      <h2 className="font-display font-bold text-xl text-white">Elige tu país</h2>
      <p className="text-sm text-slate-400">Toca un país para ver sus loterías con el último resultado.</p>
      {COUNTRIES.map((country) => (
        <div key={country.id} className="rounded-2xl bg-cosmos-900/70 border border-white/10 overflow-hidden">
          <button
            onClick={() => setOpen(open === country.id ? null : country.id)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
            aria-expanded={open === country.id}
          >
            <span className="text-lg font-bold text-white">
              <span className="mr-3 text-2xl">{country.flag}</span>
              {country.name}
            </span>
            <ChevronDown className={`w-5 h-5 text-amber-400 transition-transform ${open === country.id ? 'rotate-180' : ''}`} />
          </button>
          {open === country.id && (
            <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {country.lotteries.map((type) => {
                const config = LOTTERY_CONFIGS[type];
                const latest = HISTORICAL_DRAWS[type]?.[0];
                const active = selected === type;
                return (
                  <button
                    key={type}
                    onClick={() => onSelect(type)}
                    className={`text-left rounded-xl border p-4 transition-colors ${active ? 'border-amber-400 bg-amber-400/10' : 'border-white/10 bg-cosmos-950/60 hover:border-white/30'}`}
                  >
                    <div className="font-bold text-white">{config.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{config.nextDrawText}</div>
                    {latest && (
                      <div className="mt-3">
                        <div className="text-[11px] uppercase tracking-wide text-slate-400">Último resultado · {latest.date}</div>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {latest.numbers.map((n, i) => (
                            <span key={i} className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-cosmos-950 text-sm font-bold">{n}</span>
                          ))}
                          {latest.extra.map((n, i) => (
                            <span key={`e${i}`} className="inline-flex items-center justify-center min-w-8 h-8 px-1 rounded-full bg-amber-400 text-cosmos-950 text-sm font-bold">{n}</span>
                          ))}
                        </div>
                        {latest.prizePool && <div className="mt-2 text-xs text-amber-300">{latest.prizePool}</div>}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </section>
  );
};
