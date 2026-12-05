import { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, RotateCcw, Shield } from 'lucide-react';
import { formatDecimalId, simulateMontyHallBatch } from '../../utils/logicEngine';

type Phase = 'pick' | 'decide' | 'done';

function DoorIllustration({ state }: { state: 'closed' | 'goat' | 'car' }) {
  if (state === 'car') {
    return (
      <svg viewBox="0 0 80 64" className="mx-auto h-14 w-16" aria-hidden="true">
        <rect
          x="10"
          y="28"
          width="60"
          height="18"
          rx="5"
          fill="var(--valid)"
          fillOpacity="0.2"
          stroke="var(--valid)"
          strokeWidth="2"
        />
        <path
          d="M22 28 L30 16 H50 L58 28"
          fill="var(--valid)"
          fillOpacity="0.14"
          stroke="var(--valid)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="48" r="6" fill="var(--surface)" stroke="var(--valid)" strokeWidth="2" />
        <circle cx="56" cy="48" r="6" fill="var(--surface)" stroke="var(--valid)" strokeWidth="2" />
      </svg>
    );
  }
  if (state === 'goat') {
    return (
      <svg viewBox="0 0 80 64" className="mx-auto h-14 w-16" aria-hidden="true">
        <rect
          x="18"
          y="10"
          width="44"
          height="46"
          rx="4"
          fill="var(--surface-subtle)"
          stroke="var(--ink-muted)"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
        <line x1="28" y1="22" x2="52" y2="44" stroke="var(--ink-muted)" strokeWidth="2" strokeLinecap="round" />
        <line x1="52" y1="22" x2="28" y2="44" stroke="var(--ink-muted)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 64" className="mx-auto h-14 w-16" aria-hidden="true">
      <rect
        x="20"
        y="8"
        width="40"
        height="48"
        rx="4"
        fill="var(--surface)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="26"
        y="14"
        width="28"
        height="16"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <circle cx="51" cy="36" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function MontyHallLab() {
  const [prize, setPrize] = useState(() => Math.floor(Math.random() * 3));
  const [picked, setPicked] = useState<number | null>(null);
  const [opened, setOpened] = useState<number | null>(null);
  const [finalDoor, setFinalDoor] = useState<number | null>(null);
  const [lastOutcome, setLastOutcome] = useState<{ win: boolean; switched: boolean } | null>(null);
  const [phase, setPhase] = useState<Phase>('pick');

  const [stats, setStats] = useState({ swWin: 0, swTot: 0, stWin: 0, stTot: 0 });

  const startNewRound = () => {
    setPrize(Math.floor(Math.random() * 3));
    setPicked(null);
    setOpened(null);
    setFinalDoor(null);
    setLastOutcome(null);
    setPhase('pick');
  };

  const handlePickDoor = (doorIdx: number) => {
    if (phase !== 'pick') return;
    const hostOptions = [0, 1, 2].filter((d) => d !== doorIdx && d !== prize);
    const hostOpens = hostOptions[Math.floor(Math.random() * hostOptions.length)];
    setPicked(doorIdx);
    setOpened(hostOpens);
    setPhase('decide');
  };

  const handleResolve = (doSwitch: boolean) => {
    if (phase !== 'decide' || picked === null || opened === null) return;
    const chosen = doSwitch
      ? ([0, 1, 2].find((d) => d !== picked && d !== opened) ?? picked)
      : picked;
    const win = chosen === prize;

    setFinalDoor(chosen);
    setLastOutcome({ win, switched: doSwitch });
    setPhase('done');
    setStats((prev) => ({
      swWin: prev.swWin + (doSwitch && win ? 1 : 0),
      swTot: prev.swTot + (doSwitch ? 1 : 0),
      stWin: prev.stWin + (!doSwitch && win ? 1 : 0),
      stTot: prev.stTot + (!doSwitch ? 1 : 0),
    }));
  };

  const handleBatch = (trials: number) => {
    const batch = simulateMontyHallBatch(trials);
    setStats((prev) => ({
      swWin: prev.swWin + batch.switchWins,
      swTot: prev.swTot + batch.trials,
      stWin: prev.stWin + batch.stayWins,
      stTot: prev.stTot + batch.trials,
    }));
  };

  const handleReset = () => {
    setStats({ swWin: 0, swTot: 0, stWin: 0, stTot: 0 });
    startNewRound();
  };

  const swPct = stats.swTot > 0 ? (stats.swWin / stats.swTot) * 100 : 0;
  const stPct = stats.stTot > 0 ? (stats.stWin / stats.stTot) * 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
          Simulator Monty Hall (Pindah vs. Bertahan)
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)] max-w-3xl">
          Mainkan secara manual atau jalankan simulasi otomatis hingga 1.000 percobaan untuk mengamati konvergensi strategi{' '}
          <strong className="text-[var(--ink)]">Pindah Pintu menuju 66,7% (2/3)</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
        {/* Manual Interactive Stage */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div>
            <div className="text-sm font-semibold text-[var(--ink)] mb-4">
              {phase === 'pick' && 'Langkah 1: Pilih salah satu dari 3 pintu di bawah.'}
              {phase === 'decide' &&
                opened !== null &&
                picked !== null &&
                `Pembawa acara membuka Pintu ${opened + 1} (Kosong). Mau pindah ke pintu tersisa atau bertahan di Pintu ${picked + 1}?`}
              {phase === 'done' && lastOutcome && (
                <span
                  className={
                    lastOutcome.win ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
                  }
                >
                  {lastOutcome.win
                    ? `Menang — Kamu ${lastOutcome.switched ? 'pindah' : 'bertahan'} dan mendapatkan hadiah di Pintu ${(finalDoor ?? 0) + 1}.`
                    : `Kalah — Hadiah berada di balik Pintu ${prize + 1}.`}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((doorIdx) => {
                const isOpenedHost = phase === 'decide' && opened === doorIdx;
                const isRevealed = phase === 'done';
                const doorVisual: 'closed' | 'goat' | 'car' = isRevealed
                  ? doorIdx === prize
                    ? 'car'
                    : 'goat'
                  : isOpenedHost
                    ? 'goat'
                    : 'closed';

                const isSelected =
                  (phase === 'decide' && picked === doorIdx) ||
                  (phase === 'done' && finalDoor === doorIdx);
                const isWinnerDoor = phase === 'done' && doorIdx === prize;

                return (
                  <button
                    key={doorIdx}
                    type="button"
                    disabled={phase !== 'pick'}
                    onClick={() => handlePickDoor(doorIdx)}
                    aria-label={`Pintu ${doorIdx + 1}`}
                    className={`flex flex-col items-center justify-center rounded-xl border px-2 py-4 text-center transition-all ${
                      phase === 'pick'
                        ? 'cursor-pointer hover:border-[var(--accent)] hover:-translate-y-0.5'
                        : 'cursor-default'
                    } ${
                      isWinnerDoor
                        ? 'border-[var(--valid)] bg-[var(--valid-soft)] text-[var(--valid)]'
                        : isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : isOpenedHost
                            ? 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] opacity-80'
                            : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)]'
                    }`}
                  >
                    <DoorIllustration state={doorVisual} />
                    <span className="mt-2 font-display text-sm font-bold">
                      Pintu {doorIdx + 1}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      {isRevealed
                        ? doorIdx === prize
                          ? 'Hadiah Mobil'
                          : 'Kosong'
                        : isOpenedHost
                          ? 'Dibuka (Kosong)'
                          : isSelected
                            ? 'Pilihan Awal'
                            : 'Tertutup'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
            {phase === 'decide' && (
              <>
                <button
                  type="button"
                  onClick={() => handleResolve(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-strong)] transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                  <span>Pindah Pintu</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleResolve(false)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                >
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>Bertahan</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={startNewRound}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ronde Baru</span>
            </button>
          </div>
        </div>

        {/* Batch Statistical Convergence */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          <div>
            <h3 className="font-display text-base font-bold text-[var(--ink)] mb-3">
              Uji Statistik Otomatis (Hukum Bilangan Besar)
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleBatch(10)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
              >
                +10 Percobaan
              </button>
              <button
                type="button"
                onClick={() => handleBatch(100)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
              >
                +100 Percobaan
              </button>
              <button
                type="button"
                onClick={() => handleBatch(1000)}
                className="rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-strong)] transition-colors cursor-pointer"
              >
                +1.000 Percobaan
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                Reset Statistik
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-[var(--ink)]">
                  Strategi Pindah Pintu (Target: 66,7%)
                </span>
                <span className="font-mono text-[var(--valid)]">
                  {stats.swWin.toLocaleString('id-ID')} / {stats.swTot.toLocaleString('id-ID')} ({formatDecimalId(swPct, 1)}%)
                </span>
              </div>
              <div className="relative h-6 w-full overflow-hidden rounded-lg bg-[var(--surface-subtle)]">
                <div
                  className="h-full bg-[var(--valid)] transition-[width] duration-200"
                  style={{ width: `${swPct}%` }}
                />
                <div
                  aria-hidden="true"
                  title="Target teoretis 66,7%"
                  className="absolute inset-y-0 left-[66.67%] w-0.5 bg-[var(--ink)]/50"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-[var(--ink)]">
                  Strategi Bertahan (Target: 33,3%)
                </span>
                <span className="font-mono text-[var(--warn)]">
                  {stats.stWin.toLocaleString('id-ID')} / {stats.stTot.toLocaleString('id-ID')} ({formatDecimalId(stPct, 1)}%)
                </span>
              </div>
              <div className="relative h-6 w-full overflow-hidden rounded-lg bg-[var(--surface-subtle)]">
                <div
                  className="h-full bg-[var(--warn)] transition-[width] duration-200"
                  style={{ width: `${stPct}%` }}
                />
                <div
                  aria-hidden="true"
                  title="Target teoretis 33,3%"
                  className="absolute inset-y-0 left-[33.33%] w-0.5 bg-[var(--ink)]/50"
                />
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3.5 text-xs text-[var(--ink-muted)] leading-relaxed">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--valid)]" aria-hidden="true" />
            <span>
              Garis vertikal menandai probabilitas teoretis (66,7% dan 33,3%). Pilihan awalmu hanya berpeluang 1/3 benar; 2/3 peluang tersisa terkonsentrasi pada satu pintu lain yang tidak dibuka host.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
