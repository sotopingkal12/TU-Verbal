import { useMemo, useState } from 'react';
import { computeBayes, formatDecimalId } from '../../utils/logicEngine';

interface BayesPreset {
  id: string;
  label: string;
  base: number;
  sens: number;
  fpr: number;
}

const PRESETS: BayesPreset[] = [
  { id: 'rare', label: 'Penyakit Langka (1%, Sens 90%, FP 5%)', base: 1, sens: 90, fpr: 5 },
  { id: 'med', label: 'Prevalensi Sedang (10%, Sens 90%, FP 5%)', base: 10, sens: 90, fpr: 5 },
  { id: 'high', label: 'Risiko Tinggi (30%, Sens 90%, FP 5%)', base: 30, sens: 90, fpr: 5 },
  { id: 'ultra', label: 'Sangat Langka (0,5%, Sens 99%, FP 2%)', base: 0.5, sens: 99, fpr: 2 },
];

const fmtInt = (n: number) => Math.round(n).toLocaleString('id-ID');

export function BayesLab() {
  const [base, setBase] = useState(1);
  const [sens, setSens] = useState(90);
  const [fpr, setFpr] = useState(5);
  const [activePreset, setActivePreset] = useState<string>('rare');

  const res = useMemo(() => computeBayes(base, sens, fpr, 10000), [base, sens, fpr]);

  const selectPreset = (preset: BayesPreset) => {
    setBase(preset.base);
    setSens(preset.sens);
    setFpr(preset.fpr);
    setActivePreset(preset.id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
          Simulator Kotak Teorema Bayes (10.000 Orang)
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)] max-w-3xl">
          Geser parameter untuk melihat bagaimana <strong className="text-[var(--ink)]">Base Rate</strong> yang kecil menyebabkan alarm palsu (<em>False Positive</em>) mendominasi total hasil tes positif.
        </p>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Preset Skenario Bayes">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(p)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activePreset === p.id
                ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Two-Zone Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
        {/* Controls & Posterior Summary */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="bayes-base" className="font-medium text-[var(--ink)]">
                  Tingkat Kejadian Dasar (Base Rate / Prior)
                </label>
                <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
                  {formatDecimalId(base, 1)}%
                </span>
              </div>
              <input
                id="bayes-base"
                type="range"
                min={0.1}
                max={50}
                step={0.1}
                value={base}
                onChange={(e) => {
                  setBase(parseFloat(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="bayes-sens" className="font-medium text-[var(--ink)]">
                  Sensitivitas Tes (True Positive Rate)
                </label>
                <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
                  {formatDecimalId(sens, 1)}%
                </span>
              </div>
              <input
                id="bayes-sens"
                type="range"
                min={50}
                max={99.9}
                step={0.1}
                value={sens}
                onChange={(e) => {
                  setSens(parseFloat(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="bayes-fpr" className="font-medium text-[var(--ink)]">
                  Tingkat Alarm Palsu (False Positive Rate)
                </label>
                <span className="font-mono font-semibold text-[var(--accent)] tabular-nums">
                  {formatDecimalId(fpr, 1)}%
                </span>
              </div>
              <input
                id="bayes-fpr"
                type="range"
                min={0.5}
                max={30}
                step={0.5}
                value={fpr}
                onChange={(e) => {
                  setFpr(parseFloat(e.target.value));
                  setActivePreset('custom');
                }}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
            </div>
          </div>

          {/* KPI Figures */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
              <div className="text-xs font-medium text-[var(--ink-muted)]">
                P(Sakit | Positif)
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-[var(--invalid)] tabular-nums">
                {formatDecimalId(res.posteriorPct, 2)}%
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
              <div className="text-xs font-medium text-[var(--ink-muted)]">
                Porsi Alarm Palsu (FP)
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-[var(--warn)] tabular-nums">
                {formatDecimalId(res.falsePositiveSharePct, 2)}%
              </div>
            </div>
          </div>

          {/* Composition Bar */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span>Komposisi Penerima Hasil Positif</span>
              <span>
                TP {formatDecimalId(res.posteriorPct, 1)}% · FP {formatDecimalId(res.falsePositiveSharePct, 1)}%
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded-lg bg-[var(--surface-subtle)]">
              <div
                className="flex items-center justify-center bg-[var(--invalid)] text-[11px] font-mono font-semibold text-white transition-[width] duration-150 overflow-hidden whitespace-nowrap"
                style={{ width: `${res.posteriorPct}%` }}
              >
                {res.posteriorPct >= 18 ? 'TP' : ''}
              </div>
              <div
                className="flex items-center justify-center bg-[var(--warn)] text-[11px] font-mono font-semibold text-white transition-[width] duration-150 overflow-hidden whitespace-nowrap"
                style={{ width: `${res.falsePositiveSharePct}%` }}
              >
                {res.falsePositiveSharePct >= 18 ? 'FP' : ''}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-3.5 text-sm text-[var(--ink)] leading-relaxed tabular-nums">
            Dari <strong>{fmtInt(res.totalPositive)}</strong> orang yang menerima hasil tes POSITIF, hanya{' '}
            <strong>{fmtInt(res.tp)}</strong> orang yang benar-benar sakit ({formatDecimalId(res.posteriorPct, 2)}%), sedangkan{' '}
            <strong>{fmtInt(res.fp)}</strong> orang lainnya merupakan alarm palsu.
          </div>
        </div>

        {/* Contingency Table & 100-Cell Waffle */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
            <table className="w-full border-collapse text-sm tabular-nums">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-left text-xs font-semibold text-[var(--ink)]">
                  <th className="px-3.5 py-2.5">Kelompok (10.000)</th>
                  <th className="px-3.5 py-2.5">Tes Positif</th>
                  <th className="px-3.5 py-2.5">Tes Negatif</th>
                  <th className="px-3.5 py-2.5">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--border-hairline)]">
                  <td className="px-3.5 py-2.5 font-medium text-[var(--ink)]">
                    Sakit ({formatDecimalId(base, 1)}%)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono font-semibold text-[var(--invalid)]">
                    {fmtInt(res.tp)} (TP)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-[var(--ink-muted)]">
                    {fmtInt(res.fn)} (FN)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono">{fmtInt(res.sick)}</td>
                </tr>
                <tr className="border-b border-[var(--border-hairline)]">
                  <td className="px-3.5 py-2.5 font-medium text-[var(--ink)]">
                    Sehat ({formatDecimalId(100 - base, 1)}%)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono font-semibold text-[var(--warn)]">
                    {fmtInt(res.fp)} (FP)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-[var(--ink-muted)]">
                    {fmtInt(res.tn)} (TN)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono">{fmtInt(res.healthy)}</td>
                </tr>
                <tr className="bg-[var(--surface-subtle)]/50 font-semibold">
                  <td className="px-3.5 py-2.5">Total</td>
                  <td className="px-3.5 py-2.5 font-mono">{fmtInt(res.totalPositive)}</td>
                  <td className="px-3.5 py-2.5 font-mono">{fmtInt(res.totalNegative)}</td>
                  <td className="px-3.5 py-2.5 font-mono">10.000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-medium text-[var(--ink)]">
                Sampel 100 Orang Berstatus Tes Positif
              </span>
              <div className="flex items-center gap-3 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[var(--invalid)]" />
                  Sakit ({res.tpWaffleCells})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[var(--warn)]" />
                  Alarm Palsu ({100 - res.tpWaffleCells})
                </span>
              </div>
            </div>
            <div
              className="mx-auto grid max-w-[300px] grid-cols-10 gap-1"
              aria-label={`Visualisasi 100 orang tes positif: ${res.tpWaffleCells} sakit benaran dan ${100 - res.tpWaffleCells} alarm palsu`}
            >
              {Array.from({ length: 100 }, (_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-[3px] transition-colors ${
                    i < res.tpWaffleCells ? 'bg-[var(--invalid)]' : 'bg-[var(--warn)]/85'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
