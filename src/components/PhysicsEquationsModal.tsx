import React, { useState, useMemo } from 'react';
import { X, Search, ExternalLink, FileText, Zap } from 'lucide-react';

export interface PhysicsEquation {
  id: number;
  title: string;
  wordEquation: string;
  symbolEquation?: string;
  topic: 'Energy' | 'Electricity' | 'Particle Model' | 'Forces & Motion' | 'Waves & Optics' | 'Magnetism & Transformers';
  tier: 'Foundation & Higher' | 'Higher Tier Only';
}

export const PHYSICS_EQUATIONS: PhysicsEquation[] = [
  {
    id: 1,
    title: 'Kinetic energy',
    wordEquation: 'kinetic energy = 0.5 × mass × (speed)²',
    symbolEquation: 'Ek = ½ m v²',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 2,
    title: 'Elastic potential energy',
    wordEquation: 'elastic potential energy = 0.5 × spring constant × (extension)²',
    symbolEquation: 'Ee = ½ k e²',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 3,
    title: 'Gravitational potential energy',
    wordEquation: 'gravitational potential energy = mass × gravitational field strength × height',
    symbolEquation: 'Ep = m g h',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 4,
    title: 'Change in thermal energy',
    wordEquation: 'change in thermal energy = mass × specific heat capacity × temperature change',
    symbolEquation: 'ΔE = m c Δθ',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 5,
    title: 'Power (energy transferred)',
    wordEquation: 'power = energy transferred ÷ time',
    symbolEquation: 'P = E / t',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 6,
    title: 'Power (work done)',
    wordEquation: 'power = work done ÷ time',
    symbolEquation: 'P = W / t',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 7,
    title: 'Efficiency (energy)',
    wordEquation: 'efficiency = useful output energy transfer ÷ total input energy transfer',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 8,
    title: 'Efficiency (power)',
    wordEquation: 'efficiency = useful power output ÷ total power input',
    topic: 'Energy',
    tier: 'Foundation & Higher'
  },
  {
    id: 9,
    title: 'Charge flow',
    wordEquation: 'charge flow = current × time',
    symbolEquation: 'Q = I t',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 10,
    title: 'Potential difference',
    wordEquation: 'potential difference = current × resistance',
    symbolEquation: 'V = I R',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 11,
    title: 'Electrical power (current & potential difference)',
    wordEquation: 'power = potential difference × current',
    symbolEquation: 'P = V I',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 12,
    title: 'Electrical power (current & resistance)',
    wordEquation: 'power = (current)² × resistance',
    symbolEquation: 'P = I² R',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 13,
    title: 'Energy transferred (power & time)',
    wordEquation: 'energy transferred = power × time',
    symbolEquation: 'E = P t',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 14,
    title: 'Energy transferred (charge & potential difference)',
    wordEquation: 'energy transferred = charge flow × potential difference',
    symbolEquation: 'E = Q V',
    topic: 'Electricity',
    tier: 'Foundation & Higher'
  },
  {
    id: 15,
    title: 'Density',
    wordEquation: 'density = mass ÷ volume',
    symbolEquation: 'ρ = m / V',
    topic: 'Particle Model',
    tier: 'Foundation & Higher'
  },
  {
    id: 16,
    title: 'Thermal energy for a change of state',
    wordEquation: 'thermal energy for a change of state = mass × specific latent heat',
    symbolEquation: 'E = m L',
    topic: 'Particle Model',
    tier: 'Foundation & Higher'
  },
  {
    id: 17,
    title: 'Gas law at constant temperature',
    wordEquation: 'For gases: pressure × volume = constant',
    symbolEquation: 'p V = constant',
    topic: 'Particle Model',
    tier: 'Foundation & Higher'
  },
  {
    id: 18,
    title: 'Weight',
    wordEquation: 'weight = mass × gravitational field strength',
    symbolEquation: 'W = m g',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 19,
    title: 'Work done',
    wordEquation: 'work done = force × distance (along the line of action of the force)',
    symbolEquation: 'W = F s',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 20,
    title: 'Spring force (Hooke’s law)',
    wordEquation: 'force = spring constant × extension',
    symbolEquation: 'F = k e',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 21,
    title: 'Moment of a force',
    wordEquation: 'moment of a force = force × distance (normal to direction of force)',
    symbolEquation: 'M = F d',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 22,
    title: 'Pressure on a surface',
    wordEquation: 'pressure = force normal to a surface ÷ area of that surface',
    symbolEquation: 'p = F / A',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 23,
    title: 'Distance travelled',
    wordEquation: 'distance travelled = speed × time',
    symbolEquation: 's = v t',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 24,
    title: 'Acceleration',
    wordEquation: 'acceleration = change in velocity ÷ time taken',
    symbolEquation: 'a = Δv / t',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 25,
    title: 'Uniform acceleration',
    wordEquation: '(final velocity)² − (initial velocity)² = 2 × acceleration × distance',
    symbolEquation: 'v² − u² = 2 a s',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 26,
    title: 'Resultant force',
    wordEquation: 'resultant force = mass × acceleration',
    symbolEquation: 'F = m a',
    topic: 'Forces & Motion',
    tier: 'Foundation & Higher'
  },
  {
    id: 27,
    title: 'Period and frequency',
    wordEquation: 'period = 1 ÷ frequency',
    symbolEquation: 'T = 1 / f',
    topic: 'Waves & Optics',
    tier: 'Foundation & Higher'
  },
  {
    id: 28,
    title: 'Wave speed',
    wordEquation: 'wave speed = frequency × wavelength',
    symbolEquation: 'v = f λ',
    topic: 'Waves & Optics',
    tier: 'Foundation & Higher'
  },
  {
    id: 29,
    title: 'Magnification',
    wordEquation: 'magnification = image height ÷ object height',
    topic: 'Waves & Optics',
    tier: 'Foundation & Higher'
  },
  {
    id: 30,
    title: 'Pressure due to a column of liquid',
    wordEquation: 'pressure due to a column of liquid = height of column × density of liquid × gravitational field strength',
    symbolEquation: 'p = h ρ g',
    topic: 'Forces & Motion',
    tier: 'Higher Tier Only'
  },
  {
    id: 31,
    title: 'Momentum',
    wordEquation: 'momentum = mass × velocity',
    symbolEquation: 'p = m v',
    topic: 'Forces & Motion',
    tier: 'Higher Tier Only'
  },
  {
    id: 32,
    title: 'Force and rate of change of momentum',
    wordEquation: 'force = change in momentum ÷ time taken',
    symbolEquation: 'F = m Δv / Δt',
    topic: 'Forces & Motion',
    tier: 'Higher Tier Only'
  },
  {
    id: 33,
    title: 'Motor effect force on a conductor',
    wordEquation: 'force on a conductor (at right angles to a magnetic field) carrying a current = magnetic flux density × current × length',
    symbolEquation: 'F = B I l',
    topic: 'Magnetism & Transformers',
    tier: 'Higher Tier Only'
  },
  {
    id: 34,
    title: 'Transformer potential difference and turns ratio',
    wordEquation: 'potential difference across primary coil ÷ potential difference across secondary coil = number of turns in primary coil ÷ number of turns in secondary coil',
    symbolEquation: 'Vp / Vs = np / ns',
    topic: 'Magnetism & Transformers',
    tier: 'Higher Tier Only'
  },
  {
    id: 35,
    title: 'Transformer power conservation',
    wordEquation: 'potential difference across primary coil × current in primary coil = potential difference across secondary coil × current in secondary coil',
    symbolEquation: 'Vp Ip = Vs Is',
    topic: 'Magnetism & Transformers',
    tier: 'Higher Tier Only'
  }
];

interface PhysicsEquationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSERT_PDF_PATH = '/assets/aistudio/APH25INS1_f883bf3b.pdf';

export const PhysicsEquationsModal: React.FC<PhysicsEquationsModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'interactive' | 'pdf'>('interactive');
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'All' | 'Foundation & Higher' | 'Higher Tier Only'>('All');

  const filteredEquations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHYSICS_EQUATIONS.filter((eq) => {
      const tierMatch = tierFilter === 'All' || eq.tier === tierFilter;
      if (!tierMatch) return false;
      if (!q) return true;
      return (
        eq.title.toLowerCase().includes(q) ||
        eq.wordEquation.toLowerCase().includes(q) ||
        (eq.symbolEquation && eq.symbolEquation.toLowerCase().includes(q)) ||
        eq.topic.toLowerCase().includes(q)
      );
    });
  }, [query, tierFilter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3 sm:p-4">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-5 py-4 bg-slate-900 text-white border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                GCSE Physics Data Sheet: Equations & Formulae
              </h2>
              <p className="text-xs text-slate-400">
                Complete Foundation & Higher Tier Physics equations for assessment calculations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 p-1 bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  viewMode === 'interactive'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Interactive Equations
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'pdf'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Printable Insert PDF
              </button>
            </div>

            <a
              href={INSERT_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Close Physics Equations"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {viewMode === 'interactive' ? (
          <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4">
            {/* Search & Tier Filter */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div className="flex-1 max-w-md">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1.5">
                  Search Equation by Name, Quantity, Symbol, or Topic
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. momentum, kinetic, V = I R, or transformer"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {(
                  [
                    { id: 'All', label: 'All Equations (35)' },
                    { id: 'Foundation & Higher', label: 'Foundation & Higher (29)' },
                    { id: 'Higher Tier Only', label: 'Higher Tier Only (6)' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTierFilter(item.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      tierFilter === item.id
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Equations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredEquations.map((eq) => (
                <div
                  key={eq.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {eq.topic}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {eq.title}
                      </h3>
                    </div>
                    {eq.tier === 'Higher Tier Only' ? (
                      <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[10px] font-bold uppercase shrink-0">
                        HT
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold uppercase shrink-0">
                        F & H
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {eq.wordEquation}
                  </p>

                  {eq.symbolEquation && (
                    <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300 tabular-nums w-fit">
                      {eq.symbolEquation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredEquations.length === 0 && (
              <div className="p-8 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400">
                No Physics equations match "{query}". Try clearing your search filter.
              </div>
            )}

            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span>
                HT = Higher Tier Only equations. All other 29 equations apply to both Foundation and Higher tiers.
              </span>
              <span>
                Standard SI units apply: energy (J), mass (kg), speed (m/s), force (N), current (A), resistance (Ω).
              </span>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-[68vh] bg-slate-100 dark:bg-slate-950 p-3 flex flex-col gap-2">
            <iframe
              src={INSERT_PDF_PATH}
              title="GCSE Physics Equations Sheet Reference Insert"
              className="w-full flex-1 min-h-[62vh] rounded-xl border border-slate-300 dark:border-slate-700 bg-white"
            />
          </div>
        )}
      </div>
    </div>
  );
};
