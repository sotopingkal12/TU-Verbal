import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseCurriculumMarkdown,
  renderInlineMarkdown,
  renderLatexToHtml,
} from './markdownToHtml';

test('renderLatexToHtml converts logical, set, binomial, summation, and arrow notation cleanly', () => {
  assert.equal(renderLatexToHtml('P \\rightarrow Q'), 'P → Q');
  assert.equal(renderLatexToHtml('\\neg(B \\land C) \\equiv \\neg B \\lor \\neg C'), '¬(B ∧ C) ≡ ¬B ∨ ¬C');
  assert.equal(renderLatexToHtml('|S_P| = |S|'), '|S<sub>P</sub>| = |S|');
  assert.ok(renderLatexToHtml('\\binom{n}{k}').includes('m-binom'));
  assert.ok(renderLatexToHtml('J(X) = \\sum_{Y \\rightarrow X} J(Y)').includes('∑'));
  assert.ok(renderLatexToHtml('\\xrightarrow{\\text{Aturan 1}}').includes('Aturan 1'));
});

test('renderInlineMarkdown preserves inline code, bold, italic, and inline math without leaks', () => {
  const html = renderInlineMarkdown(
    'Gunakan **kontraposisi** (*modus tollens*) $\\neg Q \\to \\neg P$ dan notasi `pos(F) ∈ {1, 6}`.'
  );
  assert.ok(html.includes('<strong>kontraposisi</strong>'));
  assert.ok(html.includes('<em>modus tollens</em>'));
  assert.ok(html.includes('<span class="math-inline">¬Q → ¬P</span>'));
  assert.ok(html.includes('<code>pos(F) ∈ {1, 6}</code>'));
});

test('parseCurriculumMarkdown formats blockquote bullet rules and A-E options cleanly (never mangling into <em>)', () => {
  const sample = [
    '# Modul Test',
    '',
    '## 1. Kasus Uji',
    '',
    '> **Premis**: Enam proyek dijadwalkan:',
    '> * Proyek R lebih awal dari V.',
    '> * Proyek S tepat sebelum T.',
    '>',
    '> **Pertanyaan**: Manakah yang benar?',
    '> A. Proyek Q di urutan 3.',
    '> B. Proyek R di urutan 5.',
    '> C. Proyek S di urutan 2.',
    '',
    '#### Kunci Verifikasi Mandiri (Bagian 1)',
    '',
    '1. Jawaban yang tepat adalah **Opsi B**.',
    '',
    '## 2. Penutup',
    '',
    'Selesai.',
  ].join('\n');

  const parsed = parseCurriculumMarkdown(sample, 'utest');
  assert.equal(parsed.title, 'Modul Test');
  assert.equal(parsed.toc.length, 2);
  assert.equal(parsed.toc[0].label, '1. Kasus Uji');
  assert.equal(parsed.toc[0].level, 2);

  // Bullet rules inside blockquote must be real <ul><li>, NEVER <em>
  assert.ok(parsed.html.includes('<ul><li>Proyek R lebih awal dari V.</li><li>Proyek S tepat sebelum T.</li></ul>'));
  assert.equal(parsed.html.includes('<em> Proyek R'), false);

  // Exam options A-C must be structured option list items
  assert.ok(parsed.html.includes('<ul class="soal-opts">'));
  assert.ok(parsed.html.includes('<span class="soal-opt-key">A.</span>'));
  assert.ok(parsed.html.includes('<span class="soal-opt-key">B.</span>'));

  // Verification key must be collapsible disclosure before Section 2
  assert.ok(parsed.html.includes('<details class="det-box"><summary>Kunci Verifikasi Mandiri (Bagian 1)</summary>'));
  assert.ok(parsed.html.includes('<h2 id="utest-sec-2">2. Penutup</h2>'));
});

test('parseCurriculumMarkdown extracts full untruncated H2 and H3 TOC entries', () => {
  const sample = [
    '# Modul Lengkap',
    '## 1. Judul Bab Pertama yang Sangat Panjang Sekali Tanpa Boleh Dipotong Elipsis',
    '### 1.1. Sub-Bab Rinci Mengenai Epistemologi Dunia Terbuka',
    'Isi paragraf.',
  ].join('\n');

  const parsed = parseCurriculumMarkdown(sample, 'u9');
  assert.equal(parsed.toc.length, 2);
  assert.equal(
    parsed.toc[0].label,
    '1. Judul Bab Pertama yang Sangat Panjang Sekali Tanpa Boleh Dipotong Elipsis'
  );
  assert.equal(parsed.toc[0].level, 2);
  assert.equal(parsed.toc[1].label, '1.1. Sub-Bab Rinci Mengenai Epistemologi Dunia Terbuka');
  assert.equal(parsed.toc[1].level, 3);
});
