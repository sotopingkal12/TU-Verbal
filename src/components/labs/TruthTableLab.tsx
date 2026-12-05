import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { evaluateEquivalences, evaluateTruthRow } from '../../utils/logicEngine';

const ALL_ASSIGNMENTS: [boolean, boolean][] = [
  [true, true],
  [true, false],
  [false, true],
  [false, false],
];

const fmtBool = (v: boolean) => (v ? 'B' : 'S');

export function TruthTableLab() {
  const [p, setP] = useState(true);
  const [q, setQ] = useState(true);

  const equiv = evaluateEquivalences(p, q);

  const explanation =
    p && !q
      ? {
          title: 'Satu-satunya kondisi SALAH untuk P → Q',
          body: 'Syarat P ("dapat nilai 90") bernilai Benar, tetapi akibat Q ("dapat bonus") bernilai Salah. Janji formal resmi dilanggar.',
          tone: 'invalid' as const,
        }
      : !p
        ? {
            title: 'Vacuous Truth (Benar secara hampa)',
            body: 'Karena syarat P ("dapat nilai 90") tidak terpenuhi (P = S), janji "Jika P maka Q" tidak pernah dilanggar—nilainya otomatis Benar.',
            tone: 'accent' as const,
          }
        : {
            title: 'Janji terpenuhi sepenuhnya',
            body: 'P Benar dan Q Benar, sehingga konjungsi, disjungsi inklusif, kondisional, dan bikondisional semuanya bernilai Benar (hanya XOR yang Salah).',
            tone: 'valid' as const,
          };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
          Playground Tabel Kebenaran &amp; Kondisional Material
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)] max-w-3xl">
          Ubah nilai <strong className="text-[var(--ink)]">P</strong> dan{' '}
          <strong className="text-[var(--ink)]">Q</strong>—atau klik langsung baris mana pun pada tabel—untuk menguji{' '}
          <em>Vacuous Truth</em>, Hukum De Morgan, dan Kontraposisi.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5">
          <span className="text-sm text-[var(--ink)]">
            Nilai <strong>P</strong> (&ldquo;Dapat nilai 90&rdquo;):
          </span>
          <button
            type="button"
            onClick={() => setP((prev) => !prev)}
            aria-pressed={p}
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
              p
                ? 'bg-[var(--valid)] text-white'
                : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)]'
            }`}
          >
            {p ? 'BENAR (B)' : 'SALAH (S)'}
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5">
          <span className="text-sm text-[var(--ink)]">
            Nilai <strong>Q</strong> (&ldquo;Dapat bonus&rdquo;):
          </span>
          <button
            type="button"
            onClick={() => setQ((prev) => !prev)}
            aria-pressed={q}
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
              q
                ? 'bg-[var(--valid)] text-white'
                : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)]'
            }`}
          >
            {q ? 'BENAR (B)' : 'SALAH (S)'}
          </button>
        </div>
      </div>

      {/* Contextual Explanation */}
      <div
        className={`rounded-xl border p-4 text-sm leading-relaxed ${
          explanation.tone === 'invalid'
            ? 'border-[var(--invalid)]/30 bg-[var(--invalid-soft)]'
            : explanation.tone === 'valid'
              ? 'border-[var(--valid)]/30 bg-[var(--valid-soft)]'
              : 'border-[var(--accent)]/25 bg-[var(--accent-soft)]'
        }`}
      >
        <div className="font-semibold text-[var(--ink)]">{explanation.title}</div>
        <p className="mt-1 text-[var(--ink)]">{explanation.body}</p>
      </div>

      {/* Interactive Truth Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]">
        <table className="w-full border-collapse text-sm tabular-nums">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-left font-mono text-xs font-semibold text-[var(--ink)]">
              <th className="px-4 py-3">P</th>
              <th className="px-4 py-3">Q</th>
              <th className="px-4 py-3">¬P</th>
              <th className="px-4 py-3">P ∧ Q</th>
              <th className="px-4 py-3">P ∨ Q</th>
              <th className="px-4 py-3">P → Q</th>
              <th className="px-4 py-3">P ↔ Q</th>
              <th className="px-4 py-3">P ⊕ Q (XOR)</th>
            </tr>
          </thead>
          <tbody>
            {ALL_ASSIGNMENTS.map(([rp, rq]) => {
              const row = evaluateTruthRow(rp, rq);
              const isActive = rp === p && rq === q;
              return (
                <tr
                  key={`${rp}-${rq}`}
                  onClick={() => {
                    setP(rp);
                    setQ(rq);
                  }}
                  className={`border-b border-[var(--border-hairline)] last:border-b-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-soft)] font-semibold text-[var(--ink)]'
                      : 'hover:bg-[var(--surface-subtle)]/70 text-[var(--ink-muted)]'
                  }`}
                >
                  <td className="px-4 py-3 font-mono">{fmtBool(row.p)}</td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.q)}</td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.notP)}</td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.and)}</td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.or)}</td>
                  <td className="px-4 py-3 font-mono">
                    <span
                      className={
                        !row.implies ? 'font-bold text-[var(--invalid)]' : undefined
                      }
                    >
                      {fmtBool(row.implies)}
                    </span>
                    {row.isVacuous && (
                      <span className="ml-1.5 font-sans text-xs text-[var(--ink-muted)]">
                        (vakum)
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.iff)}</td>
                  <td className="px-4 py-3 font-mono">{fmtBool(row.xor)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Live Equivalence Proofs */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-5">
        <h3 className="font-display text-sm font-bold text-[var(--ink)] mb-3">
          Verifikasi Ekuivalensi pada Baris Aktif (P = {fmtBool(p)}, Q = {fmtBool(q)})
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-sm">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--valid)] mb-1">
              <span>Hukum De Morgan 1</span>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="font-mono text-xs text-[var(--ink)]">
              ¬(P ∧ Q) = <strong>{fmtBool(equiv.deMorganLeft)}</strong> ≡ (¬P ∨ ¬Q) ={' '}
              <strong>{fmtBool(equiv.deMorganRight)}</strong>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--valid)] mb-1">
              <span>Kontraposisi (Sah)</span>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="font-mono text-xs text-[var(--ink)]">
              (P → Q) = <strong>{fmtBool(equiv.implication)}</strong> ≡ (¬Q → ¬P) ={' '}
              <strong>{fmtBool(equiv.contrapositive)}</strong>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5">
            <div
              className={`flex items-center justify-between text-xs font-semibold mb-1 ${
                equiv.converseDiffersHere ? 'text-[var(--invalid)]' : 'text-[var(--warn)]'
              }`}
            >
              <span>Konvers (Jebakan)</span>
              {equiv.converseDiffersHere ? (
                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : null}
            </div>
            <div className="font-mono text-xs text-[var(--ink)]">
              (Q → P) = <strong>{fmtBool(equiv.converse)}</strong>{' '}
              {equiv.converseDiffersHere
                ? '≠ (P → Q) — bukti tak ekuivalen'
                : '(kebetulan sama di baris ini)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
