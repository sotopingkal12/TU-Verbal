import { useMemo, useState } from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import {
  computeExpectedValue,
  computeSeriesProbability,
  formatDecimalId,
  formatRupiah,
} from '../../utils/logicEngine';

const SERIES_PRESETS = [
  { id: 'dice2', label: 'Dadu 2× (Angka 6)', p: 16.6667, n: 2 },
  { id: 'dice6', label: 'Dadu 6× (Angka 6)', p: 16.6667, n: 6 },
  { id: 'double', label: 'Kontrasepsi Ganda (10% gagal)', p: 10, n: 2 },
];

export function ExpectedValueLab() {
  const [cost, setCost] = useState(20000);
  const [winProb, setWinProb] = useState(10);
  const [grossPrize, setGrossPrize] = useState(150000);

  const [serProb, setSerProb] = useState(16.6667);
  const [serTrials, setSerTrials] = useState(2);
  const [activePreset, setActivePreset] = useState<string>('dice2');

  const evRes = useMemo(
    () => computeExpectedValue(cost, winProb, grossPrize),
    [cost, winProb, grossPrize]
  );

  const serRes = useMemo(
    () => computeSeriesProbability(serProb, serTrials),
    [serProb, serTrials]
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
          Kalkulator Expected Financial Value (EV) &amp; Aturan Seri
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)] max-w-3xl">
          Hitung nilai harapan jangka panjang dari keputusan berisiko, dan bandingkan peluang minimal 1× terjadi dengan jebakan penjumlahan polos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
        {/* EV Calculator */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div>
            <h3 className="font-display text-base font-bold text-[var(--ink)] mb-4">
              Expected Financial Value (EV)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="ev-cost"
                  className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]"
                >
                  Biaya / Modal (Rp)
                </label>
                <input
                  id="ev-cost"
                  type="number"
                  min={0}
                  step={1000}
                  value={cost}
                  onChange={(e) => setCost(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="ev-prob"
                  className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]"
                >
                  Peluang Menang (%)
                </label>
                <input
                  id="ev-prob"
                  type="number"
                  min={0}
                  max={100}
                  step={0.5}
                  value={winProb}
                  onChange={(e) =>
                    setWinProb(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))
                  }
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="ev-prize"
                  className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]"
                >
                  Hadiah Kotor (Rp)
                </label>
                <input
                  id="ev-prize"
                  type="number"
                  min={0}
                  step={5000}
                  value={grossPrize}
                  onChange={(e) => setGrossPrize(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
                />
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2.5 tabular-nums ${
              evRes.verdict === 'positive'
                ? 'border-[var(--valid)]/30 bg-[var(--valid-soft)]'
                : evRes.verdict === 'negative'
                  ? 'border-[var(--invalid)]/30 bg-[var(--invalid-soft)]'
                  : 'border-[var(--warn)]/30 bg-[var(--warn-soft)]'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              {evRes.verdict === 'positive' && (
                <span className="inline-flex items-center gap-1.5 text-[var(--valid)]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Menguntungkan secara matematis (EV &gt; 0)
                </span>
              )}
              {evRes.verdict === 'negative' && (
                <span className="inline-flex items-center gap-1.5 text-[var(--invalid)]">
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  Merugikan jangka panjang (EV &lt; 0)
                </span>
              )}
              {evRes.verdict === 'neutral' && (
                <span className="inline-flex items-center gap-1.5 text-[var(--warn)]">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  Adil / Impas (EV = 0)
                </span>
              )}
            </div>

            <div className="font-mono text-2xl font-bold text-[var(--ink)]">
              EV = {formatRupiah(evRes.ev, true)}
              <span className="ml-1.5 font-sans text-xs font-normal text-[var(--ink-muted)]">
                per keputusan
              </span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
              <span>
                Hasil bersih jika menang:{' '}
                <strong className="font-mono text-[var(--ink)]">
                  {formatRupiah(evRes.netWin, true)}
                </strong>
              </span>
              <span>
                Hasil jika kalah:{' '}
                <strong className="font-mono text-[var(--ink)]">
                  {formatRupiah(evRes.netLose)}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Series Rule Calculator */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-[var(--ink)]">
              Aturan Seri (Minimal 1× Terjadi)
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ser-p"
                  className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]"
                >
                  Peluang per 1 Percobaan (%)
                </label>
                <input
                  id="ser-p"
                  type="number"
                  min={0.01}
                  max={100}
                  step={0.5}
                  value={serProb}
                  onChange={(e) => {
                    setSerProb(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)));
                    setActivePreset('custom');
                  }}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="ser-n"
                  className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]"
                >
                  Jumlah Percobaan Independen (n)
                </label>
                <input
                  id="ser-n"
                  type="number"
                  min={1}
                  max={100}
                  step={1}
                  value={serTrials}
                  onChange={(e) => {
                    setSerTrials(Math.max(1, Math.min(100, parseInt(e.target.value, 10) || 1)));
                    setActivePreset('custom');
                  }}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERIES_PRESETS.map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => {
                    setSerProb(pr.p);
                    setSerTrials(pr.n);
                    setActivePreset(pr.id);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activePreset === pr.id
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 space-y-2.5 tabular-nums">
            <div className="text-xs text-[var(--ink-muted)]">
              Peluang gagal terus selama {serTrials}×:{' '}
              <strong className="font-mono text-[var(--ink)]">
                {formatDecimalId(serRes.neverPct, 2)}%
              </strong>
            </div>

            <div className="font-mono text-2xl font-bold text-[var(--accent)]">
              P(&ge; 1×) = {formatDecimalId(serRes.atLeastOnePct, 2)}%
            </div>

            <p className="m-0 text-xs text-[var(--ink-muted)] leading-relaxed">
              Bandingkan dengan penjumlahan polos ({serTrials} × {formatDecimalId(serProb, 1)}% ={' '}
              <strong className="font-mono text-[var(--ink)]">
                {formatDecimalId(serRes.naiveSumPct, 2)}%
              </strong>
              ) yang meleset sebesar{' '}
              <strong className="font-mono text-[var(--invalid)]">
                +{formatDecimalId(serRes.overestimatePct, 2)}%
              </strong>{' '}
              karena menghitung ganda irisan kejadian.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
