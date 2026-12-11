import test from 'node:test';
import assert from 'node:assert/strict';
import modulesData from '../data/modules.json';
import modulesInduktifData from '../data/modulesInduktif.json';
import modulesAnalitisData from '../data/modulesAnalitis.json';
import type { ModuleItem } from '../types';
import {
  countModuleWords,
  countSectionProgress,
  countTotalCoreProgress,
  findModuleById,
  getSectionModules,
  searchModules,
  stripHtmlToSearchText,
} from './logicEngine';

const ALL_MODULES: ModuleItem[] = [
  ...[
    ...(modulesInduktifData as unknown as Omit<ModuleItem, 'searchText'>[]),
    ...(modulesAnalitisData as unknown as Omit<ModuleItem, 'searchText'>[]),
  ].map((m) => ({
    ...m,
    section: 'induktif-analitis' as const,
    searchText: `${m.plainTitle} ${stripHtmlToSearchText(m.html)}`,
  })),
  ...(modulesData as unknown as ModuleItem[]).map((m) => ({
    ...m,
    section: m.section ?? (m.id >= 6 ? ('probabilitas' as const) : ('deduktif' as const)),
  })),
];

test('curriculum has 3 non-overlapping categories and zero obsolete merged Induktif stub (id 5)', () => {
  const ia = getSectionModules(ALL_MODULES, 'induktif-analitis');
  const deduktif = getSectionModules(ALL_MODULES, 'deduktif');
  const prob = getSectionModules(ALL_MODULES, 'probabilitas');

  assert.equal(ia.length, 6);
  assert.equal(deduktif.length, 5);
  assert.equal(prob.length, 2);
  assert.equal(ALL_MODULES.some((m) => m.id === 5), false);

  const ids = new Set(ALL_MODULES.map((m) => m.id));
  assert.equal(ids.size, 13);

  // Legacy id 5 remaps gracefully to Unit 1 (id 8)
  assert.equal(findModuleById(ALL_MODULES, 5).id, 8);
  assert.equal(findModuleById(ALL_MODULES, 3).id, 3);
  assert.equal(findModuleById(ALL_MODULES, 11).id, 11);
});

test('per-category and total core progress ignore reference glossary item (id 7)', () => {
  const done = [0, 2, 6, 7, 8, 11, 13];
  const pIa = countSectionProgress(ALL_MODULES, done, 'induktif-analitis');
  const pDed = countSectionProgress(ALL_MODULES, done, 'deduktif');
  const pProb = countSectionProgress(ALL_MODULES, done, 'probabilitas');
  const total = countTotalCoreProgress(ALL_MODULES, done);

  assert.deepEqual(pIa, { done: 3, total: 6, pct: 50 });
  assert.deepEqual(pDed, { done: 2, total: 5, pct: 40 });
  assert.deepEqual(pProb, { done: 1, total: 1, pct: 100 });
  assert.deepEqual(total, { done: 6, total: 12, pct: 50 });
});

test('cross-category search locates terms across Induktif/Analitis, Deduktif, and Probabilitas', () => {
  const dagHits = searchModules(ALL_MODULES, 'Directed Acyclic Graph');
  assert.ok(dagHits.length >= 1);
  assert.ok(dagHits.every((h) => h.module.section === 'induktif-analitis'));

  const dukcapilHits = searchModules(ALL_MODULES, 'Dukcapil');
  assert.ok(dukcapilHits.some((h) => h.module.section === 'induktif-analitis'));

  const bayesHits = searchModules(ALL_MODULES, 'Bayes');
  assert.ok(bayesHits.some((h) => h.module.section === 'probabilitas'));

  const silogismeHits = searchModules(ALL_MODULES, 'Silogisme Kategorikal');
  assert.ok(silogismeHits.some((h) => h.module.section === 'deduktif'));
});

test('all 6 Induktif & Analitis units preserve full ~35k words verbatim with untruncated TOC, clean A-E options, and zero leaks', () => {
  const ia = getSectionModules(ALL_MODULES, 'induktif-analitis');
  assert.equal(ia.length, 6);

  let totalWords = 0;

  for (const unit of ia) {
    assert.ok(unit.shortTitle && unit.shortTitle.length > 5, `Missing shortTitle on id ${unit.id}`);
    assert.ok(unit.plainTitle && unit.plainTitle.length > 10, `Missing plainTitle on id ${unit.id}`);
    assert.ok(unit.subGroup && unit.subGroup.length > 3, `Missing subGroup on id ${unit.id}`);
    assert.ok(unit.unitCode && unit.unitCode.length > 3, `Missing unitCode on id ${unit.id}`);

    const words = countModuleWords(unit);
    totalWords += words;
    assert.ok(words >= 3700, `${unit.unitCode} unexpectedly short (${words} words)`);

    // Every unit has all 7 H2 sections + nested H3 sub-babs, with ZERO ellipsis truncation or awkward paren spaces
    const h2Items = (unit.toc ?? []).filter((t) => t.level === 2);
    assert.equal(h2Items.length, 7, `Expected 7 H2 TOC sections in ${unit.unitCode}`);
    for (const tocEntry of unit.toc ?? []) {
      assert.equal(
        tocEntry.label.endsWith('…'),
        false,
        `Found truncated TOC label in ${unit.unitCode}: ${tocEntry.label}`
      );
      assert.equal(
        /\(\s|\s\)/.test(tocEntry.label),
        false,
        `Found awkward space inside parentheses in TOC of ${unit.unitCode}: ${tocEntry.label}`
      );
    }

    // Zero raw LaTeX / Markdown / mangled blockquote bullet leaks
    assert.equal(
      /\\(rightarrow|to|neg|land|lor|in|notin|le|ge|neq|emptyset|subseteq|equiv|sum|max|binom|text|mathbf|times|xrightarrow|dots)\b/.test(
        unit.html
      ),
      false,
      `Found raw LaTeX command in ${unit.unitCode}`
    );
    assert.equal(/\*\*/.test(unit.html), false, `Found raw bold ** in ${unit.unitCode}`);
    assert.equal(
      /\$\$|\$[A-Za-z0-9\\|]/.test(unit.html),
      false,
      `Found raw math dollar delimiter in ${unit.unitCode}`
    );
    assert.equal(
      /<em>\s+(?:Proyek|Materi|Aplikasi|Jika|Dari|Fauzan|Intan|Safira)/.test(unit.html),
      false,
      `Found mangled blockquote bullet <em> in ${unit.unitCode}`
    );

    // Every unit includes structured A-E options and collapsible verification key
    assert.ok(
      unit.html.includes('<ul class="soal-opts">'),
      `Missing structured A-E options in ${unit.unitCode}`
    );
    assert.ok(
      unit.html.includes('<details class="det-box">'),
      `Missing collapsible verification key in ${unit.unitCode}`
    );
  }

  // Full ~33.3k rendered prose words (~35k raw markdown tokens) preserved across all 6 separate units
  assert.ok(
    totalWords >= 33000,
    `Expected >= 33,000 rendered prose words across 6 units, got ${totalWords}`
  );

  // Verify repaired tables in Unit 4 (Modul 2A)
  const unit4 = ia.find((u) => u.id === 11);
  assert.ok(unit4);
  assert.ok(unit4.html.includes('uji kontradiksi'));
  assert.ok(unit4.html.includes('L4 ∥ L8'));
  assert.ok(unit4.html.includes('|S<sub>P</sub>| = |S|'));
});
