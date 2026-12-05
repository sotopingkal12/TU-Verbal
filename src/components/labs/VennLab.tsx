import { useState } from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';

type VennMode = '2' | '3';
type AeioType = 'A' | 'E' | 'I' | 'O';
type SyllogismKey =
  | 'barbara'
  | 'celarent'
  | 'darii'
  | 'ferio'
  | 'camestres'
  | 'undist'
  | 'existential';
type RegionId = 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7';

const VENN2_DATA: Record<
  AeioType,
  {
    short: string;
    name: string;
    notasi: string;
    dist: string;
    inf: string;
    desc: string;
  }
> = {
  A: {
    short: 'A: Semua S adalah P',
    name: 'A — Universal Afirmatif ("Semua S adalah P")',
    notasi: '∀x (Sx → Px)',
    dist: 'Subjek (S) terdistribusi; Predikat (P) tidak.',
    inf: 'Konversi: Tidak sah · Obversi: Sah ("Tidak ada S yang non-P") · Kontraposisi: Sah ("Semua non-P adalah non-S").',
    desc: 'Daerah S di luar P diarsir (kosong). Mustahil ada anggota S yang berada di luar lingkaran P.',
  },
  E: {
    short: 'E: Tidak ada S yang P',
    name: 'E — Universal Negatif ("Tidak ada S yang P")',
    notasi: '∀x (Sx → ¬Px)',
    dist: 'Subjek (S) dan Predikat (P) keduanya terdistribusi.',
    inf: 'Konversi: Sah ("Tidak ada P yang S") · Obversi: Sah ("Semua S adalah non-P") · Kontraposisi: Tidak sah.',
    desc: 'Daerah irisan S ∩ P diarsir (kosong). Kedua himpunan terpisah total tanpa satu pun anggota bersama.',
  },
  I: {
    short: 'I: Sebagian S adalah P',
    name: 'I — Partikular Afirmatif ("Sebagian S adalah P")',
    notasi: '∃x (Sx ∧ Px)',
    dist: 'Tidak ada term yang terdistribusi.',
    inf: 'Konversi: Sah ("Sebagian P adalah S") · Obversi: Sah · Kontraposisi: Tidak sah.',
    desc: 'Tanda X berada di irisan S ∩ P, menandakan minimal ada satu individu yang sekaligus anggota S dan P.',
  },
  O: {
    short: 'O: Sebagian S bukan P',
    name: 'O — Partikular Negatif ("Sebagian S bukan P")',
    notasi: '∃x (Sx ∧ ¬Px)',
    dist: 'Hanya Predikat (P) yang terdistribusi.',
    inf: 'Konversi: Tidak sah · Obversi: Sah · Kontraposisi: Sah ("Sebagian non-P bukan non-S").',
    desc: 'Tanda X berada di S di luar P. Ingat: ini tidak menjamin ada S yang berada di dalam P (bisa saja 100% S di luar P).',
  },
};

const VENN3_DATA: Record<
  SyllogismKey,
  {
    label: string;
    title: string;
    valid: boolean;
    p1: string;
    p2: string;
    conc: string;
    s1Shade: RegionId[];
    s2Shade: RegionId[];
    xPos: { x: number; y: number; note: string; onBoundary?: boolean } | null;
  }
> = {
  barbara: {
    label: 'Barbara (AAA-1)',
    title: 'Barbara (AAA-1)',
    valid: true,
    p1: 'Premis 1: Semua M adalah P (arsir R2 & R5)',
    p2: 'Premis 2: Semua S adalah M (arsir R1 & R4)',
    conc: 'Kesimpulan "Semua S adalah P" — sisa S hanya di R3 (seluruhnya berada di dalam P).',
    s1Shade: ['R2', 'R5'],
    s2Shade: ['R1', 'R4'],
    xPos: null,
  },
  celarent: {
    label: 'Celarent (EAE-1)',
    title: 'Celarent (EAE-1)',
    valid: true,
    p1: 'Premis 1: Tidak ada M yang P (arsir R3 & R6)',
    p2: 'Premis 2: Semua S adalah M (arsir R1 & R4)',
    conc: 'Kesimpulan "Tidak ada S yang P" — seluruh irisan S ∩ P (R3 & R4) terarsir kosong.',
    s1Shade: ['R3', 'R6'],
    s2Shade: ['R1', 'R4'],
    xPos: null,
  },
  darii: {
    label: 'Darii (AII-1)',
    title: 'Darii (AII-1)',
    valid: true,
    p1: 'Premis 1: Semua M adalah P (arsir R2 & R5)',
    p2: 'Premis 2: Sebagian S adalah M (karena R2 sudah kosong, X terpaksa jatuh di R3)',
    conc: 'Kesimpulan "Sebagian S adalah P" — tanda X pasti berada di R3 (di dalam S ∩ P).',
    s1Shade: ['R2', 'R5'],
    s2Shade: [],
    xPos: { x: 210, y: 184, note: 'X di R3' },
  },
  ferio: {
    label: 'Ferio (EIO-1)',
    title: 'Ferio (EIO-1)',
    valid: true,
    p1: 'Premis 1: Tidak ada M yang P (arsir R3 & R6)',
    p2: 'Premis 2: Sebagian S adalah M (karena R3 sudah kosong, X terpaksa jatuh di R2)',
    conc: 'Kesimpulan "Sebagian S bukan P" — tanda X pasti berada di R2 (di dalam S, di luar P).',
    s1Shade: ['R3', 'R6'],
    s2Shade: [],
    xPos: { x: 162, y: 158, note: 'X di R2' },
  },
  camestres: {
    label: 'Camestres (AEE-2)',
    title: 'Camestres (AEE-2)',
    valid: true,
    p1: 'Premis 1: Semua P adalah M (arsir R4 & R7)',
    p2: 'Premis 2: Tidak ada S yang M (arsir R2 & R3)',
    conc: 'Kesimpulan "Tidak ada S yang P" — seluruh irisan S ∩ P (R3 & R4) kosong total.',
    s1Shade: ['R4', 'R7'],
    s2Shade: ['R2', 'R3'],
    xPos: null,
  },
  undist: {
    label: 'Undistributed Middle (AII-2)',
    title: 'Undistributed Middle (AII-2)',
    valid: false,
    p1: 'Premis 1: Semua P adalah M (arsir R4 & R7)',
    p2: 'Premis 2: Sebagian S adalah M (R2 dan R3 sama-sama terbuka → X ditaruh di garis batas)',
    conc: 'Kesimpulan "Sebagian S adalah P?" gugur — X berada di garis batas R2/R3, belum pasti masuk P.',
    s1Shade: ['R4', 'R7'],
    s2Shade: [],
    xPos: { x: 187, y: 170, note: 'X di garis batas R2 | R3', onBoundary: true },
  },
  existential: {
    label: 'Existential Fallacy (AAI-1)',
    title: 'Existential Fallacy (AAI-1)',
    valid: false,
    p1: 'Premis 1: Semua M adalah P (arsir R2 & R5)',
    p2: 'Premis 2: Semua S adalah M (arsir R1 & R4)',
    conc: 'Kesimpulan "Sebagian S adalah P?" gugur di logika Boolean — hanya ada arsiran tanpa tanda X (S bisa kosong).',
    s1Shade: ['R2', 'R5'],
    s2Shade: ['R1', 'R4'],
    xPos: null,
  },
};

const REGION_LABEL_POS: Record<RegionId, [number, number]> = {
  R1: [118, 232],
  R2: [162, 156],
  R3: [210, 184],
  R4: [210, 244],
  R5: [210, 88],
  R6: [258, 156],
  R7: [302, 232],
};

export function VennLab() {
  const [mode, setMode] = useState<VennMode>('2');
  const [aeio, setAeio] = useState<AeioType>('A');
  const [sylKey, setSylKey] = useState<SyllogismKey>('barbara');
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const syl = VENN3_DATA[sylKey];
  const activeShades = new Set<RegionId>(syl.s1Shade);
  if (step >= 2) {
    syl.s2Shade.forEach((r) => activeShades.add(r));
  }

  const aeioInfo = VENN2_DATA[aeio];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
          Simulator Diagram Venn 2 &amp; 3 Lingkaran
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)] max-w-3xl">
          Amati arsiran geometris (wilayah kosong/mustahil) dan penempatan tanda{' '}
          <strong className="font-semibold text-[var(--ink)]">X</strong> (minimal satu anggota) untuk memverifikasi validitas argumen deduktif.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Mode Diagram Venn"
          className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
        >
          <button
            type="button"
            onClick={() => setMode('2')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === '2'
                ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            2 Lingkaran (Proposisi A, E, I, O)
          </button>
          <button
            type="button"
            onClick={() => setMode('3')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === '3'
                ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            3 Lingkaran (Silogisme)
          </button>
        </div>
      </div>

      {/* Sub-Controls */}
      {mode === '2' ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih Proposisi Kategorikal">
          {(['A', 'E', 'I', 'O'] as AeioType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setAeio(key)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                aeio === key
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {VENN2_DATA[key].short}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih Modus Silogisme">
            {(Object.keys(VENN3_DATA) as SyllogismKey[]).map((key) => {
              const item = VENN3_DATA[key];
              const isSelected = sylKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSylKey(key);
                    setStep(3);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
            role="group"
            aria-label="Tahapan Pembuktian Venn"
          >
            {([1, 2, 3] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStep(s)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  step === s
                    ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {s === 1
                  ? 'Langkah 1: Premis 1'
                  : s === 2
                    ? 'Langkah 2: + Premis 2'
                    : 'Langkah 3: Cek Kesimpulan'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-stretch">
        {/* Left: Interactive SVG Stage */}
        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-5">
          {mode === '2' ? (
            <svg
              viewBox="0 0 420 320"
              className="mx-auto w-full max-w-[440px] h-auto"
              role="img"
              aria-label={`Diagram Venn 2 lingkaran untuk proposisi ${aeio}`}
            >
              <defs>
                <pattern
                  id="venn-hatch-2"
                  width="8"
                  height="8"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="8" height="8" fill="var(--ink-muted)" fillOpacity="0.08" />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="8"
                    stroke="var(--ink-muted)"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                </pattern>
                <mask id="mask-s-only">
                  <rect width="420" height="320" fill="black" />
                  <circle cx="155" cy="168" r="92" fill="white" />
                  <circle cx="265" cy="168" r="92" fill="black" />
                </mask>
                <clipPath id="clip-s2">
                  <circle cx="155" cy="168" r="92" />
                </clipPath>
              </defs>

              {aeio === 'A' && (
                <rect
                  width="420"
                  height="320"
                  fill="url(#venn-hatch-2)"
                  mask="url(#mask-s-only)"
                />
              )}
              {aeio === 'E' && (
                <circle
                  cx="265"
                  cy="168"
                  r="92"
                  fill="url(#venn-hatch-2)"
                  clipPath="url(#clip-s2)"
                />
              )}

              <circle
                cx="155"
                cy="168"
                r="92"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
              />
              <circle
                cx="265"
                cy="168"
                r="92"
                fill="none"
                stroke="var(--valid)"
                strokeWidth="2.5"
              />

              {aeio === 'I' && (
                <g>
                  <circle cx="210" cy="168" r="20" fill="var(--invalid-soft)" />
                  <text
                    x="210"
                    y="177"
                    textAnchor="middle"
                    fontSize="28"
                    fontWeight="800"
                    fill="var(--invalid)"
                  >
                    X
                  </text>
                </g>
              )}
              {aeio === 'O' && (
                <g>
                  <circle cx="116" cy="168" r="20" fill="var(--invalid-soft)" />
                  <text
                    x="116"
                    y="177"
                    textAnchor="middle"
                    fontSize="28"
                    fontWeight="800"
                    fill="var(--invalid)"
                  >
                    X
                  </text>
                </g>
              )}

              <text
                x="112"
                y="58"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="var(--accent)"
              >
                S (Subjek)
              </text>
              <text
                x="308"
                y="58"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="var(--valid)"
              >
                P (Predikat)
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 420 330"
              className="mx-auto w-full max-w-[440px] h-auto"
              role="img"
              aria-label={`Diagram Venn 3 lingkaran untuk ${syl.title}`}
            >
              <defs>
                <pattern
                  id="venn-hatch-3"
                  width="7"
                  height="7"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="7" height="7" fill="var(--ink-muted)" fillOpacity="0.1" />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="7"
                    stroke="var(--ink-muted)"
                    strokeOpacity="0.48"
                    strokeWidth="1.9"
                  />
                </pattern>

                {/* Exact Circle Clips */}
                <clipPath id="cM">
                  <circle cx="210" cy="122" r="82" />
                </clipPath>
                <clipPath id="cS">
                  <circle cx="158" cy="208" r="82" />
                </clipPath>
                <clipPath id="cP">
                  <circle cx="262" cy="208" r="82" />
                </clipPath>

                {/* Exact Geometric Region Masks (R1..R7) */}
                {/* R1: S \ (M ∪ P) */}
                <mask id="mR1">
                  <rect width="420" height="330" fill="black" />
                  <circle cx="158" cy="208" r="82" fill="white" />
                  <circle cx="210" cy="122" r="82" fill="black" />
                  <circle cx="262" cy="208" r="82" fill="black" />
                </mask>
                {/* R2: (S ∩ M) \ P */}
                <mask id="mR2">
                  <rect width="420" height="330" fill="black" />
                  <g clipPath="url(#cS)">
                    <circle cx="210" cy="122" r="82" fill="white" />
                    <circle cx="262" cy="208" r="82" fill="black" />
                  </g>
                </mask>
                {/* R3: S ∩ M ∩ P */}
                <mask id="mR3">
                  <rect width="420" height="330" fill="black" />
                  <g clipPath="url(#cS)">
                    <g clipPath="url(#cM)">
                      <circle cx="262" cy="208" r="82" fill="white" />
                    </g>
                  </g>
                </mask>
                {/* R4: (S ∩ P) \ M */}
                <mask id="mR4">
                  <rect width="420" height="330" fill="black" />
                  <g clipPath="url(#cS)">
                    <circle cx="262" cy="208" r="82" fill="white" />
                    <circle cx="210" cy="122" r="82" fill="black" />
                  </g>
                </mask>
                {/* R5: M \ (S ∪ P) */}
                <mask id="mR5">
                  <rect width="420" height="330" fill="black" />
                  <circle cx="210" cy="122" r="82" fill="white" />
                  <circle cx="158" cy="208" r="82" fill="black" />
                  <circle cx="262" cy="208" r="82" fill="black" />
                </mask>
                {/* R6: (M ∩ P) \ S */}
                <mask id="mR6">
                  <rect width="420" height="330" fill="black" />
                  <g clipPath="url(#cM)">
                    <circle cx="262" cy="208" r="82" fill="white" />
                    <circle cx="158" cy="208" r="82" fill="black" />
                  </g>
                </mask>
                {/* R7: P \ (S ∪ M) */}
                <mask id="mR7">
                  <rect width="420" height="330" fill="black" />
                  <circle cx="262" cy="208" r="82" fill="white" />
                  <circle cx="158" cy="208" r="82" fill="black" />
                  <circle cx="210" cy="122" r="82" fill="black" />
                </mask>
              </defs>

              {/* Shaded geometric regions */}
              {Array.from(activeShades).map((r) => (
                <rect
                  key={r}
                  width="420"
                  height="330"
                  fill="url(#venn-hatch-3)"
                  mask={`url(#m${r})`}
                />
              ))}

              {/* Circle Outlines */}
              <circle
                cx="210"
                cy="122"
                r="82"
                fill="none"
                stroke="var(--warn)"
                strokeWidth="2.5"
              />
              <circle
                cx="158"
                cy="208"
                r="82"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
              />
              <circle
                cx="262"
                cy="208"
                r="82"
                fill="none"
                stroke="var(--valid)"
                strokeWidth="2.5"
              />

              {/* Region Labels (hidden if X occupies that center) */}
              {(Object.entries(REGION_LABEL_POS) as [RegionId, [number, number]][]).map(
                ([r, [cx, cy]]) => {
                  const hideForX =
                    step >= 2 &&
                    syl.xPos &&
                    Math.hypot(syl.xPos.x - cx, syl.xPos.y - cy) < 22;
                  if (hideForX) return null;
                  return (
                    <text
                      key={r}
                      x={cx}
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                      fill="var(--ink-muted)"
                    >
                      {r}
                    </text>
                  );
                }
              )}

              {/* X Existential Marker */}
              {step >= 2 && syl.xPos && (
                <g>
                  <circle
                    cx={syl.xPos.x}
                    cy={syl.xPos.y}
                    r="16"
                    fill="var(--surface)"
                    fillOpacity="0.92"
                    stroke="var(--invalid)"
                    strokeWidth={syl.xPos.onBoundary ? '2' : '1.5'}
                    strokeDasharray={syl.xPos.onBoundary ? '3 2' : undefined}
                  />
                  <text
                    x={syl.xPos.x}
                    y={syl.xPos.y + 8}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="800"
                    fill="var(--invalid)"
                  >
                    X
                  </text>
                </g>
              )}

              {/* Set Titles */}
              <text
                x="210"
                y="26"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="var(--warn)"
              >
                M (Term Tengah)
              </text>
              <text
                x="72"
                y="308"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="var(--accent)"
              >
                S (Minor)
              </text>
              <text
                x="348"
                y="308"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="var(--valid)"
              >
                P (Mayor)
              </text>
            </svg>
          )}

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-4 rounded-xs border border-[var(--ink-muted)]/50 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,var(--ink-muted)_2px,var(--ink-muted)_3px)] opacity-60" />
              Arsiran = Wilayah kosong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <strong className="font-mono font-bold text-[var(--invalid)]">X</strong>
              = Minimal 1 anggota
            </span>
          </div>
        </div>

        {/* Right: Concept & Step Deck */}
        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
          {mode === '2' ? (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium text-[var(--ink-muted)]">
                  Bentuk Standar Proposisi Kategorikal
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--ink)]">
                  {aeioInfo.name}
                </h3>
              </div>

              <dl className="space-y-3 border-y border-[var(--border-hairline)] py-4 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Notasi Kuantor</dt>
                  <dd className="math-inline text-base font-medium text-[var(--ink)]">
                    {aeioInfo.notasi}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Distribusi Term</dt>
                  <dd className="text-[var(--ink)]">{aeioInfo.dist}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Inferensi Langsung</dt>
                  <dd className="text-[var(--ink)] leading-relaxed">{aeioInfo.inf}</dd>
                </div>
              </dl>

              <div className="rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-4 text-sm text-[var(--ink)] leading-relaxed">
                {aeioInfo.desc}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                  {syl.title}
                </h3>
                {step === 3 ? (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      syl.valid ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
                    }`}
                  >
                    {syl.valid ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Terbukti Valid</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Tidak Valid / Gugur</span>
                      </>
                    )}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--warn)]">
                    <Info className="h-4 w-4" aria-hidden="true" />
                    <span>Tahap Menggambar Premis</span>
                  </span>
                )}
              </div>

              <ol className="space-y-3 border-y border-[var(--border-hairline)] py-4 text-sm">
                <li className="text-[var(--ink)]">
                  <span className="font-mono text-xs font-semibold text-[var(--ink-muted)] mr-2">
                    01.
                  </span>
                  {syl.p1}
                </li>
                <li
                  className={`transition-opacity ${
                    step >= 2 ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] opacity-45'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[var(--ink-muted)] mr-2">
                    02.
                  </span>
                  {syl.p2}
                </li>
              </ol>

              <div
                className={`rounded-lg border p-4 text-sm leading-relaxed transition-opacity ${
                  step === 3 ? 'opacity-100' : 'opacity-50'
                } ${
                  syl.valid
                    ? 'border-[var(--valid)]/30 bg-[var(--valid-soft)] text-[var(--ink)]'
                    : 'border-[var(--invalid)]/30 bg-[var(--invalid-soft)] text-[var(--ink)]'
                }`}
              >
                <div className="font-semibold mb-1">Verifikasi Kesimpulan</div>
                <p className="m-0">{syl.conc}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
