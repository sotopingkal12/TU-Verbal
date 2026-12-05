import type { LabId } from '../types';
import { VennLab } from './labs/VennLab';
import { TruthTableLab } from './labs/TruthTableLab';
import { BayesLab } from './labs/BayesLab';
import { MontyHallLab } from './labs/MontyHallLab';
import { ExpectedValueLab } from './labs/ExpectedValueLab';

interface LabsViewProps {
  activeLab: LabId;
  onSelectLab: (lab: LabId) => void;
}

const LAB_TABS: { id: LabId; index: string; label: string; moduleRef: string }[] = [
  { id: 'lab-venn', index: '01', label: 'Diagram Venn', moduleRef: 'Modul 3–4' },
  { id: 'lab-truth', index: '02', label: 'Tabel Kebenaran', moduleRef: 'Modul 2' },
  { id: 'lab-bayes', index: '03', label: 'Teorema Bayes', moduleRef: 'Modul 7' },
  { id: 'lab-monty', index: '04', label: 'Monty Hall', moduleRef: 'Modul 7' },
  { id: 'lab-ev', index: '05', label: 'Expected Value & Seri', moduleRef: 'Modul 7' },
];

export function LabsView({ activeLab, onSelectLab }: LabsViewProps) {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Segmented Lab Selector */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-medium text-[var(--ink-muted)]">
            5 Laboratorium Simulasi Visual
          </div>
          <h1 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
            Eksperimen Logika &amp; Probabilitas
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Pilih Laboratorium Interaktif"
          className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          {LAB_TABS.map((tab) => {
            const isActive = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectLab(tab.id)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="font-mono opacity-65 mr-1.5">{tab.index}</span>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Lab Container */}
      <section
        role="tabpanel"
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-8"
      >
        {activeLab === 'lab-venn' && <VennLab />}
        {activeLab === 'lab-truth' && <TruthTableLab />}
        {activeLab === 'lab-bayes' && <BayesLab />}
        {activeLab === 'lab-monty' && <MontyHallLab />}
        {activeLab === 'lab-ev' && <ExpectedValueLab />}
      </section>
    </div>
  );
}
