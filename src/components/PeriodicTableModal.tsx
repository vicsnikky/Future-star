import React, { useState, useMemo } from 'react';
import { X, Search, ExternalLink, FileText, Atom } from 'lucide-react';

export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  row: number;
  col: number;
  groupLabel: string;
  category: 'reactive-metal' | 'alkaline-earth' | 'transition' | 'other-metal' | 'non-metal' | 'halogen' | 'noble-gas';
  shells?: string;
}

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  // Period 1
  { z: 1, symbol: 'H', name: 'Hydrogen', mass: '1', row: 1, col: 1, groupLabel: 'Non-metal', category: 'non-metal', shells: '1' },
  { z: 2, symbol: 'He', name: 'Helium', mass: '4', row: 1, col: 18, groupLabel: 'Group 0', category: 'noble-gas', shells: '2' },

  // Period 2
  { z: 3, symbol: 'Li', name: 'Lithium', mass: '7', row: 2, col: 1, groupLabel: 'Group 1', category: 'reactive-metal', shells: '2,1' },
  { z: 4, symbol: 'Be', name: 'Beryllium', mass: '9', row: 2, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth', shells: '2,2' },
  { z: 5, symbol: 'B', name: 'Boron', mass: '11', row: 2, col: 13, groupLabel: 'Group 3', category: 'non-metal', shells: '2,3' },
  { z: 6, symbol: 'C', name: 'Carbon', mass: '12', row: 2, col: 14, groupLabel: 'Group 4', category: 'non-metal', shells: '2,4' },
  { z: 7, symbol: 'N', name: 'Nitrogen', mass: '14', row: 2, col: 15, groupLabel: 'Group 5', category: 'non-metal', shells: '2,5' },
  { z: 8, symbol: 'O', name: 'Oxygen', mass: '16', row: 2, col: 16, groupLabel: 'Group 6', category: 'non-metal', shells: '2,6' },
  { z: 9, symbol: 'F', name: 'Fluorine', mass: '19', row: 2, col: 17, groupLabel: 'Group 7', category: 'halogen', shells: '2,7' },
  { z: 10, symbol: 'Ne', name: 'Neon', mass: '20', row: 2, col: 18, groupLabel: 'Group 0', category: 'noble-gas', shells: '2,8' },

  // Period 3
  { z: 11, symbol: 'Na', name: 'Sodium', mass: '23', row: 3, col: 1, groupLabel: 'Group 1', category: 'reactive-metal', shells: '2,8,1' },
  { z: 12, symbol: 'Mg', name: 'Magnesium', mass: '24', row: 3, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth', shells: '2,8,2' },
  { z: 13, symbol: 'Al', name: 'Aluminium', mass: '27', row: 3, col: 13, groupLabel: 'Group 3', category: 'other-metal', shells: '2,8,3' },
  { z: 14, symbol: 'Si', name: 'Silicon', mass: '28', row: 3, col: 14, groupLabel: 'Group 4', category: 'non-metal', shells: '2,8,4' },
  { z: 15, symbol: 'P', name: 'Phosphorus', mass: '31', row: 3, col: 15, groupLabel: 'Group 5', category: 'non-metal', shells: '2,8,5' },
  { z: 16, symbol: 'S', name: 'Sulfur', mass: '32', row: 3, col: 16, groupLabel: 'Group 6', category: 'non-metal', shells: '2,8,6' },
  { z: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.5', row: 3, col: 17, groupLabel: 'Group 7', category: 'halogen', shells: '2,8,7' },
  { z: 18, symbol: 'Ar', name: 'Argon', mass: '40', row: 3, col: 18, groupLabel: 'Group 0', category: 'noble-gas', shells: '2,8,8' },

  // Period 4
  { z: 19, symbol: 'K', name: 'Potassium', mass: '39', row: 4, col: 1, groupLabel: 'Group 1', category: 'reactive-metal', shells: '2,8,8,1' },
  { z: 20, symbol: 'Ca', name: 'Calcium', mass: '40', row: 4, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth', shells: '2,8,8,2' },
  { z: 21, symbol: 'Sc', name: 'Scandium', mass: '45', row: 4, col: 3, groupLabel: 'Transition', category: 'transition' },
  { z: 22, symbol: 'Ti', name: 'Titanium', mass: '48', row: 4, col: 4, groupLabel: 'Transition', category: 'transition' },
  { z: 23, symbol: 'V', name: 'Vanadium', mass: '51', row: 4, col: 5, groupLabel: 'Transition', category: 'transition' },
  { z: 24, symbol: 'Cr', name: 'Chromium', mass: '52', row: 4, col: 6, groupLabel: 'Transition', category: 'transition' },
  { z: 25, symbol: 'Mn', name: 'Manganese', mass: '55', row: 4, col: 7, groupLabel: 'Transition', category: 'transition' },
  { z: 26, symbol: 'Fe', name: 'Iron', mass: '56', row: 4, col: 8, groupLabel: 'Transition', category: 'transition' },
  { z: 27, symbol: 'Co', name: 'Cobalt', mass: '59', row: 4, col: 9, groupLabel: 'Transition', category: 'transition' },
  { z: 28, symbol: 'Ni', name: 'Nickel', mass: '59', row: 4, col: 10, groupLabel: 'Transition', category: 'transition' },
  { z: 29, symbol: 'Cu', name: 'Copper', mass: '63.5', row: 4, col: 11, groupLabel: 'Transition', category: 'transition' },
  { z: 30, symbol: 'Zn', name: 'Zinc', mass: '65', row: 4, col: 12, groupLabel: 'Transition', category: 'transition' },
  { z: 31, symbol: 'Ga', name: 'Gallium', mass: '70', row: 4, col: 13, groupLabel: 'Group 3', category: 'other-metal' },
  { z: 32, symbol: 'Ge', name: 'Germanium', mass: '73', row: 4, col: 14, groupLabel: 'Group 4', category: 'other-metal' },
  { z: 33, symbol: 'As', name: 'Arsenic', mass: '75', row: 4, col: 15, groupLabel: 'Group 5', category: 'non-metal' },
  { z: 34, symbol: 'Se', name: 'Selenium', mass: '79', row: 4, col: 16, groupLabel: 'Group 6', category: 'non-metal' },
  { z: 35, symbol: 'Br', name: 'Bromine', mass: '80', row: 4, col: 17, groupLabel: 'Group 7', category: 'halogen' },
  { z: 36, symbol: 'Kr', name: 'Krypton', mass: '84', row: 4, col: 18, groupLabel: 'Group 0', category: 'noble-gas' },

  // Period 5
  { z: 37, symbol: 'Rb', name: 'Rubidium', mass: '85', row: 5, col: 1, groupLabel: 'Group 1', category: 'reactive-metal' },
  { z: 38, symbol: 'Sr', name: 'Strontium', mass: '88', row: 5, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth' },
  { z: 39, symbol: 'Y', name: 'Yttrium', mass: '89', row: 5, col: 3, groupLabel: 'Transition', category: 'transition' },
  { z: 40, symbol: 'Zr', name: 'Zirconium', mass: '91', row: 5, col: 4, groupLabel: 'Transition', category: 'transition' },
  { z: 41, symbol: 'Nb', name: 'Niobium', mass: '93', row: 5, col: 5, groupLabel: 'Transition', category: 'transition' },
  { z: 42, symbol: 'Mo', name: 'Molybdenum', mass: '96', row: 5, col: 6, groupLabel: 'Transition', category: 'transition' },
  { z: 43, symbol: 'Tc', name: 'Technetium', mass: '98', row: 5, col: 7, groupLabel: 'Transition', category: 'transition' },
  { z: 44, symbol: 'Ru', name: 'Ruthenium', mass: '101', row: 5, col: 8, groupLabel: 'Transition', category: 'transition' },
  { z: 45, symbol: 'Rh', name: 'Rhodium', mass: '103', row: 5, col: 9, groupLabel: 'Transition', category: 'transition' },
  { z: 46, symbol: 'Pd', name: 'Palladium', mass: '106', row: 5, col: 10, groupLabel: 'Transition', category: 'transition' },
  { z: 47, symbol: 'Ag', name: 'Silver', mass: '108', row: 5, col: 11, groupLabel: 'Transition', category: 'transition' },
  { z: 48, symbol: 'Cd', name: 'Cadmium', mass: '112', row: 5, col: 12, groupLabel: 'Transition', category: 'transition' },
  { z: 49, symbol: 'In', name: 'Indium', mass: '115', row: 5, col: 13, groupLabel: 'Group 3', category: 'other-metal' },
  { z: 50, symbol: 'Sn', name: 'Tin', mass: '119', row: 5, col: 14, groupLabel: 'Group 4', category: 'other-metal' },
  { z: 51, symbol: 'Sb', name: 'Antimony', mass: '122', row: 5, col: 15, groupLabel: 'Group 5', category: 'other-metal' },
  { z: 52, symbol: 'Te', name: 'Tellurium', mass: '128', row: 5, col: 16, groupLabel: 'Group 6', category: 'non-metal' },
  { z: 53, symbol: 'I', name: 'Iodine', mass: '127', row: 5, col: 17, groupLabel: 'Group 7', category: 'halogen' },
  { z: 54, symbol: 'Xe', name: 'Xenon', mass: '131', row: 5, col: 18, groupLabel: 'Group 0', category: 'noble-gas' },

  // Period 6
  { z: 55, symbol: 'Cs', name: 'Caesium', mass: '133', row: 6, col: 1, groupLabel: 'Group 1', category: 'reactive-metal' },
  { z: 56, symbol: 'Ba', name: 'Barium', mass: '137', row: 6, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth' },
  { z: 57, symbol: 'La*', name: 'Lanthanum', mass: '139', row: 6, col: 3, groupLabel: 'Transition', category: 'transition' },
  { z: 72, symbol: 'Hf', name: 'Hafnium', mass: '178', row: 6, col: 4, groupLabel: 'Transition', category: 'transition' },
  { z: 73, symbol: 'Ta', name: 'Tantalum', mass: '181', row: 6, col: 5, groupLabel: 'Transition', category: 'transition' },
  { z: 74, symbol: 'W', name: 'Tungsten', mass: '184', row: 6, col: 6, groupLabel: 'Transition', category: 'transition' },
  { z: 75, symbol: 'Re', name: 'Rhenium', mass: '186', row: 6, col: 7, groupLabel: 'Transition', category: 'transition' },
  { z: 76, symbol: 'Os', name: 'Osmium', mass: '190', row: 6, col: 8, groupLabel: 'Transition', category: 'transition' },
  { z: 77, symbol: 'Ir', name: 'Iridium', mass: '192', row: 6, col: 9, groupLabel: 'Transition', category: 'transition' },
  { z: 78, symbol: 'Pt', name: 'Platinum', mass: '195', row: 6, col: 10, groupLabel: 'Transition', category: 'transition' },
  { z: 79, symbol: 'Au', name: 'Gold', mass: '197', row: 6, col: 11, groupLabel: 'Transition', category: 'transition' },
  { z: 80, symbol: 'Hg', name: 'Mercury', mass: '201', row: 6, col: 12, groupLabel: 'Transition', category: 'transition' },
  { z: 81, symbol: 'Tl', name: 'Thallium', mass: '204', row: 6, col: 13, groupLabel: 'Group 3', category: 'other-metal' },
  { z: 82, symbol: 'Pb', name: 'Lead', mass: '207', row: 6, col: 14, groupLabel: 'Group 4', category: 'other-metal' },
  { z: 83, symbol: 'Bi', name: 'Bismuth', mass: '209', row: 6, col: 15, groupLabel: 'Group 5', category: 'other-metal' },
  { z: 84, symbol: 'Po', name: 'Polonium', mass: '209', row: 6, col: 16, groupLabel: 'Group 6', category: 'other-metal' },
  { z: 85, symbol: 'At', name: 'Astatine', mass: '210', row: 6, col: 17, groupLabel: 'Group 7', category: 'halogen' },
  { z: 86, symbol: 'Rn', name: 'Radon', mass: '222', row: 6, col: 18, groupLabel: 'Group 0', category: 'noble-gas' },

  // Period 7
  { z: 87, symbol: 'Fr', name: 'Francium', mass: '223', row: 7, col: 1, groupLabel: 'Group 1', category: 'reactive-metal' },
  { z: 88, symbol: 'Ra', name: 'Radium', mass: '226', row: 7, col: 2, groupLabel: 'Group 2', category: 'alkaline-earth' },
  { z: 89, symbol: 'Ac*', name: 'Actinium', mass: '227', row: 7, col: 3, groupLabel: 'Transition', category: 'transition' },
  { z: 104, symbol: 'Rf', name: 'Rutherfordium', mass: '267', row: 7, col: 4, groupLabel: 'Transition', category: 'transition' },
  { z: 105, symbol: 'Db', name: 'Dubnium', mass: '268', row: 7, col: 5, groupLabel: 'Transition', category: 'transition' },
  { z: 106, symbol: 'Sg', name: 'Seaborgium', mass: '269', row: 7, col: 6, groupLabel: 'Transition', category: 'transition' },
  { z: 107, symbol: 'Bh', name: 'Bohrium', mass: '270', row: 7, col: 7, groupLabel: 'Transition', category: 'transition' },
  { z: 108, symbol: 'Hs', name: 'Hassium', mass: '277', row: 7, col: 8, groupLabel: 'Transition', category: 'transition' },
  { z: 109, symbol: 'Mt', name: 'Meitnerium', mass: '278', row: 7, col: 9, groupLabel: 'Transition', category: 'transition' },
  { z: 110, symbol: 'Ds', name: 'Darmstadtium', mass: '281', row: 7, col: 10, groupLabel: 'Transition', category: 'transition' },
  { z: 111, symbol: 'Rg', name: 'Roentgenium', mass: '282', row: 7, col: 11, groupLabel: 'Transition', category: 'transition' },
  { z: 112, symbol: 'Cn', name: 'Copernicium', mass: '285', row: 7, col: 12, groupLabel: 'Transition', category: 'transition' },
  { z: 113, symbol: 'Nh', name: 'Nihonium', mass: '286', row: 7, col: 13, groupLabel: 'Group 3', category: 'other-metal' },
  { z: 114, symbol: 'Fl', name: 'Flerovium', mass: '289', row: 7, col: 14, groupLabel: 'Group 4', category: 'other-metal' },
  { z: 115, symbol: 'Mc', name: 'Moscovium', mass: '290', row: 7, col: 15, groupLabel: 'Group 5', category: 'other-metal' },
  { z: 116, symbol: 'Lv', name: 'Livermorium', mass: '293', row: 7, col: 16, groupLabel: 'Group 6', category: 'other-metal' },
  { z: 117, symbol: 'Ts', name: 'Tennessine', mass: '294', row: 7, col: 17, groupLabel: 'Group 7', category: 'halogen' },
  { z: 118, symbol: 'Og', name: 'Oganesson', mass: '294', row: 7, col: 18, groupLabel: 'Group 0', category: 'noble-gas' }
];

const CATEGORY_STYLES: Record<PeriodicElement['category'], string> = {
  'reactive-metal': 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-100',
  'alkaline-earth': 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-900 text-amber-950 dark:text-amber-100',
  transition: 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100',
  'other-metal': 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-200 dark:border-cyan-900 text-cyan-950 dark:text-cyan-100',
  'non-metal': 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-950 dark:text-emerald-100',
  halogen: 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-900 text-indigo-950 dark:text-indigo-100',
  'noble-gas': 'bg-violet-50 dark:bg-violet-950/50 border-violet-200 dark:border-violet-900 text-violet-950 dark:text-violet-100'
};

interface PeriodicTableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSERT_PDF_PATH = '/assets/aistudio/ACH25INS1_fd2a4a36.pdf';

export const PeriodicTableModal: React.FC<PeriodicTableModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'interactive' | 'pdf'>('interactive');
  const [query, setQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(
    PERIODIC_ELEMENTS.find((el) => el.symbol === 'Cu') || PERIODIC_ELEMENTS[0]
  );

  const elementLookup = useMemo(() => {
    const map = new Map<string, PeriodicElement>();
    PERIODIC_ELEMENTS.forEach((el) => {
      map.set(`${el.row}-${el.col}`, el);
    });
    return map;
  }, []);

  if (!isOpen) return null;

  const trimmedQuery = query.trim().toLowerCase();
  const isMatch = (el: PeriodicElement) => {
    if (!trimmedQuery) return true;
    return (
      el.name.toLowerCase().includes(trimmedQuery) ||
      el.symbol.toLowerCase().includes(trimmedQuery) ||
      String(el.z) === trimmedQuery
    );
  };

  const groupHeaders = [
    { col: 1, label: '1' },
    { col: 2, label: '2' },
    { col: 13, label: '3' },
    { col: 14, label: '4' },
    { col: 15, label: '5' },
    { col: 16, label: '6' },
    { col: 17, label: '7' },
    { col: 18, label: '0' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3 sm:p-4">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-5 py-4 bg-slate-900 text-white border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
              <Atom className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">
                GCSE Chemistry Data Sheet: The Periodic Table of Elements
              </h2>
              <p className="text-xs text-slate-400">
                Standard relative atomic masses (A_r) and atomic numbers (Z) for assessment calculations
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
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Interactive Table
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'pdf'
                    ? 'bg-cyan-600 text-white'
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
              aria-label="Close Periodic Table"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {viewMode === 'interactive' ? (
          <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4">
            {/* Search & Element Readout Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-4 flex flex-col justify-center">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Find Element by Name, Symbol, or Atomic Number
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Chlorine, Cu, or 17"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-cyan-600"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 flex flex-col items-center justify-center font-mono tabular-nums shrink-0">
                    <span className="text-[10px] text-slate-500 leading-none">{selectedElement.mass}</span>
                    <span className="text-lg font-black text-slate-900 dark:text-white leading-tight">
                      {selectedElement.symbol}
                    </span>
                    <span className="text-[10px] text-cyan-700 dark:text-cyan-400 font-bold leading-none">
                      {selectedElement.z}
                    </span>
                  </div>
                  <div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      {selectedElement.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                      <span>{selectedElement.groupLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Period {selectedElement.row}</span>
                      {selectedElement.shells && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">Shells: {selectedElement.shells}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-5 font-mono tabular-nums text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Relative Atomic Mass (A_r)
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">{selectedElement.mass}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Proton Number (Z)
                    </div>
                    <div className="text-lg font-bold text-cyan-700 dark:text-cyan-400">{selectedElement.z}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 18-Column GCSE Periodic Grid */}
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[820px] space-y-1">
                {/* Group Number Header Row */}
                <div className="grid grid-cols-18 gap-1 text-center text-[11px] font-bold text-slate-500 dark:text-slate-400 pb-1">
                  {Array.from({ length: 18 }, (_, i) => i + 1).map((col) => {
                    const hdr = groupHeaders.find((g) => g.col === col);
                    return (
                      <div key={col} className="font-mono tabular-nums">
                        {hdr ? `Grp ${hdr.label}` : ''}
                      </div>
                    );
                  })}
                </div>

                {[1, 2, 3, 4, 5, 6, 7].map((row) => (
                  <div key={row} className="grid grid-cols-18 gap-1">
                    {Array.from({ length: 18 }, (_, i) => i + 1).map((col) => {
                      const el = elementLookup.get(`${row}-${col}`);
                      if (!el) {
                        return <div key={`${row}-${col}`} className="h-14" aria-hidden="true" />;
                      }
                      const matched = isMatch(el);
                      const isSelected = selectedElement.z === el.z;
                      return (
                        <button
                          key={el.z}
                          type="button"
                          onClick={() => setSelectedElement(el)}
                          title={`${el.name} (${el.symbol}) · Z=${el.z} · Ar=${el.mass}`}
                          className={`h-14 p-1 rounded-md border text-left flex flex-col justify-between transition-all cursor-pointer font-mono tabular-nums ${
                            CATEGORY_STYLES[el.category]
                          } ${
                            isSelected
                              ? 'ring-2 ring-cyan-600 dark:ring-cyan-400 scale-[1.03] z-10 shadow-sm'
                              : ''
                          } ${matched ? 'opacity-100' : 'opacity-25'}`}
                        >
                          <div className="text-[9px] leading-none font-semibold text-slate-600 dark:text-slate-300">
                            {el.mass}
                          </div>
                          <div className="text-xs font-extrabold leading-none text-center">
                            {el.symbol}
                          </div>
                          <div className="text-[9px] leading-none font-bold text-cyan-800 dark:text-cyan-300 text-right">
                            {el.z}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span>
                Key per cell: Top-left = Relative Atomic Mass (A_r) · Centre = Symbol · Bottom-right = Atomic (Proton) Number (Z).
              </span>
              <span>
                Note: * Lanthanides (58–71) and Actinides (90–103) are omitted from the standard GCSE insert grid.
              </span>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-[68vh] bg-slate-100 dark:bg-slate-950 p-3 flex flex-col gap-2">
            <iframe
              src={INSERT_PDF_PATH}
              title="GCSE Chemistry Periodic Table Reference Insert"
              className="w-full flex-1 min-h-[62vh] rounded-xl border border-slate-300 dark:border-slate-700 bg-white"
            />
          </div>
        )}
      </div>
    </div>
  );
};
