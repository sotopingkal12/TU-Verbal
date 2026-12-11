import test from 'node:test';
import assert from 'node:assert/strict';
import modulesData from '../data/modules.json';
import modulesInduktifData from '../data/modulesInduktif.json';
import modulesAnalitisData from '../data/modulesAnalitis.json';
import type { ModuleItem } from '../types';
import {
  countSectionProgress,
  countTotalCoreProgress,
  getSectionModules,
  searchModules,
  stripHtmlToSearchText,
} from './logicEngine';

const ALL_MODULES: ModuleItem[] = [
  ...(modulesData as unknown as ModuleItem[]).map((m) => ({
    ...m,
    section: 'deduktif' as const,
  })),
  ...[
    ...(modulesInduktifData as unknown as Omit<ModuleItem, 'searchText'>[]),
    ...(modulesAnalitisData as unknown as Omit<ModuleItem, 'searchText'>[]),
  ].map((m) => ({
    ...m,
    section: 'induktif-analitis' as const,
    searchText: `${m.plainTitle} ${stripHtmlToSearchText(m.html)}`,
  })),
];

test('curriculum sub-sections remain strictly separated with zero overlap', () => {
  const deduktif = getSectionModules(ALL_MODULES, 'deduktif');
  const ia = getSectionModules(ALL_MODULES, 'induktif-analitis');

  assert.equal(deduktif.length, 8);
  assert.equal(ia.length, 6);

  const deduktifIds = new Set(deduktif.map((m) => m.id));
  for (const mod of ia) {
    assert.equal(deduktifIds.has(mod.id), false);
    assert.ok(mod.id >= 8 && mod.id <= 13);
  }
});

test('per-section and total core progress ignore reference glossary item', () => {
  const done = [0, 2, 7, 8, 11, 13]; // includes id 7 (Glosarium reference)
  const p1 = countSectionProgress(ALL_MODULES, done, 'deduktif');
  const p2 = countSectionProgress(ALL_MODULES, done, 'induktif-analitis');
  const total = countTotalCoreProgress(ALL_MODULES, done);

  assert.deepEqual(p1, { done: 2, total: 7, pct: 29 });
  assert.deepEqual(p2, { done: 3, total: 6, pct: 50 });
  assert.deepEqual(total, { done: 5, total: 13, pct: 38 });
});

test('cross-section search locates terms in both curriculum tracks', () => {
  const dagHits = searchModules(ALL_MODULES, 'Directed Acyclic Graph');
  assert.ok(dagHits.length >= 1);
  assert.ok(dagHits.every((h) => h.module.section === 'induktif-analitis'));

  const dukcapilHits = searchModules(ALL_MODULES, 'Dukcapil');
  assert.ok(dukcapilHits.some((h) => h.module.section === 'induktif-analitis'));

  const bayesHits = searchModules(ALL_MODULES, 'Bayes');
  assert.ok(bayesHits.some((h) => h.module.section === 'deduktif'));
});

test('all 6 master units have clean HTML, 7 TOC sections, repaired tables, and zero raw LaTeX/Markdown leaks', () => {
  const ia = getSectionModules(ALL_MODULES, 'induktif-analitis');
  assert.equal(ia.length, 6);

  for (const unit of ia) {
    assert.equal(unit.toc?.length, 7, `Expected 7 TOC entries in ${unit.unitCode}`);
    assert.equal(
      /\\(rightarrow|neg|land|lor|in|notin|le|ge|neq|emptyset|subseteq|equiv|sum|max|binom|text|mathbf|times|xrightarrow)/.test(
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
    assert.ok(
      unit.html.includes('<details class="det-box">'),
      `Missing collapsible verification key in ${unit.unitCode}`
    );
  }

  // Verify repaired tables in Unit 4 (Modul 2A)
  const unit4 = ia.find((u) => u.id === 11);
  assert.ok(unit4);
  assert.ok(unit4.html.includes('uji kontradiksi'));
  assert.ok(unit4.html.includes('L4 ∥ L8'));
  assert.ok(unit4.html.includes('|S<sub>P</sub>| = |S|'));
});
