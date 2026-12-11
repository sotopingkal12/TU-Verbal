import type { ModuleTocItem } from '../types';

export interface ParsedMarkdownUnit {
  title: string;
  html: string;
  toc: ModuleTocItem[];
  wordCount: number;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function stripTagsToPlain(html: string): string {
  return html
    .replace(/<\/?(?:p|div|li|h[1-6]|tr|td|th|br|hr|ul|ol|table|thead|tbody|details|summary)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Convert the subset of LaTeX math used across the 6 TIU CPNS 2026 curriculum units
 * into crisp semantic HTML without requiring a heavy external runtime.
 */
export function renderLatexToHtml(rawLatex: string): string {
  let s = rawLatex.trim();

  // Escape HTML angle brackets first (before injecting our own span/sub/sup tags)
  s = escapeHtml(s);

  // \xrightarrow{\text{...}} or \xrightarrow{...}
  s = s.replace(/\\xrightarrow\{(?:\\text\{([^}]*)\}|([^}]*))\}/g, (_, t1, t2) => {
    const label = (t1 ?? t2 ?? '').trim();
    return `<span class="m-xarrow"><span class="m-xarrow-lbl">${label}</span><span class="m-xarrow-sym">⟶</span></span>`;
  });

  // \binom{n}{k}
  s = s.replace(/\\binom\{([^}]*)\}\{([^}]*)\}/g, (_, top, bot) => {
    return `<span class="m-binom"><span class="m-binom-paren">(</span><span class="m-binom-vals"><span>${top}</span><span>${bot}</span></span><span class="m-binom-paren">)</span></span>`;
  });

  // \sum_{...} and \max_{...}
  s = s.replace(/\\sum_\{([^}]*)\}/g, (_, sub) => {
    return `<span class="m-op"><span class="m-op-sym">∑</span><span class="m-op-sub">${renderLatexToHtml(sub)}</span></span>`;
  });
  s = s.replace(/\\max_\{([^}]*)\}/g, (_, sub) => {
    return `<span class="m-op"><span class="m-op-sym">max</span><span class="m-op-sub">${renderLatexToHtml(sub)}</span></span>`;
  });

  // \mathbf{...} and \text{...}
  s = s.replace(/\\mathbf\{([^}]*)\}/g, (_, inner) => `<strong>${renderLatexToHtml(inner)}</strong>`);
  s = s.replace(/\\text\{([^}]*)\}/g, (_, inner) => `<span class="m-text">${inner}</span>`);

  // Standard logical & set operators
  const replacements: [RegExp, string][] = [
    [/\\rightarrow\b/g, '→'],
    [/\\to\b/g, '→'],
    [/\\neg\s*/g, '¬'],
    [/\\land\b/g, '∧'],
    [/\\lor\b/g, '∨'],
    [/\\notin\b/g, '∉'],
    [/\\in\b/g, '∈'],
    [/\\subseteq\b/g, '⊆'],
    [/\\emptyset\b/g, '∅'],
    [/\\equiv\b/g, '≡'],
    [/\\neq\b/g, '≠'],
    [/\\le\b/g, '≤'],
    [/\\ge\b/g, '≥'],
    [/\\times\b/g, '×'],
    [/\\dots\b/g, '…'],
    [/\\max\b/g, 'max'],
    [/\\sum\b/g, '∑'],
  ];
  for (const [pattern, sym] of replacements) {
    s = s.replace(pattern, sym);
  }

  // Subscripts & superscripts: X_{abc}, X_1, X^{n}, X^2
  s = s.replace(/([A-Za-z0-9)\]])_\{([^}]+)\}/g, '$1<sub>$2</sub>');
  s = s.replace(/([A-Za-z0-9)\]])_([A-Za-z0-9])/g, '$1<sub>$2</sub>');
  s = s.replace(/([A-Za-z0-9)\]])\^\{([^}]+)\}/g, '$1<sup>$2</sup>');
  s = s.replace(/([A-Za-z0-9)\]])\^([A-Za-z0-9])/g, '$1<sup>$2</sup>');

  // Remove any leftover bare braces used for LaTeX grouping outside HTML tags
  s = s.replace(/\\([{}])/g, '$1');

  return s;
}

/**
 * Render inline Markdown (code spans, inline math, bold/italic, escapes) cleanly.
 */
export function renderInlineMarkdown(raw: string): string {
  const tokens: string[] = [];
  const stash = (html: string): string => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000${idx}\uE001`;
  };

  let s = raw;

  // 1. Protect inline code spans `...` first
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    return stash(`<code>${escapeHtml(code)}</code>`);
  });

  // 2. Protect inline display math $$...$$ if it occurs inline
  s = s.replace(/\$\$(.+?)\$\$/g, (_, math) => {
    return stash(`<span class="math-inline">${renderLatexToHtml(math)}</span>`);
  });

  // 3. Protect inline math $...$ (avoid matching currency like "$5")
  s = s.replace(/\$([^$\n]+?)\$/g, (full, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return full;
    // Skip if clearly plain currency with leading space or trailing space
    if (/^\s|\s$/.test(inner)) return full;
    return stash(`<span class="math-inline">${renderLatexToHtml(trimmed)}</span>`);
  });

  // 4. Escape raw HTML in normal prose
  s = escapeHtml(s);

  // 5. Unescape Markdown backslash-escaped punctuation (\[, \], \~, \*, \_, \-, \\)
  s = s.replace(/\\([\[\]~*_\-|])/g, '$1');

  // 6. Bold + Italic ***...***
  s = s.replace(/\*\*\*([^*]+?)\*\*\*/g, '<strong><em>$1</em></strong>');

  // 7. Bold **...** (allowing inner stashed tokens or single asterisks)
  s = s.replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, '<strong>$1</strong>');

  // 8. Italic *...* (require non-space after opening * and before closing *)
  s = s.replace(/(^|[^*])\*([^*\s](?:[^*]*?[^*\s])?)\*(?!\*)/g, '$1<em>$2</em>');

  // 9. Restore stashed tokens
  s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)] ?? '');

  return s;
}

/**
 * Repair known Pandoc pipe-export truncation artifacts in Unit 4 markdown tables
 * so every row preserves full 4-column semantic integrity.
 */
export function repairKnownSourceTableArtifacts(markdown: string): string {
  let out = markdown;

  // Unit 4 Section 3.3 table rows where unescaped | inside $|S_P| = |S|$ truncated columns in Pandoc export
  out = out.replace(
    /^\|\s*\*\*Pasti Benar\*\*\s*\|.*S_P\s*\|\s*=\s*\|\s*$/m,
    '| **Pasti Benar** | Benar pada seluruh solusi sah ($|S_P| = |S|$) | Buktikan lewat **uji kontradiksi** (andaikan $\\neg P$, tunjukkan melanggar aturan $C$) atau verifikasi seluruh cabang solusi sah. | Cukup bangun **1 contoh susunan sah** di mana $P$ bernilai salah. |'
  );
  out = out.replace(
    /^\|\s*\*\*Pasti Salah \/ Tidak Mungkin Benar\*\*\s*\|.*S_P\s*\|\s*=\s*0.*\|\s*$/m,
    '| **Pasti Salah / Tidak Mungkin Benar** | Salah pada seluruh solusi sah ($|S_P| = 0$) | Andaikan $P$ benar lalu tunjukkan kontradiksi langsung terhadap syarat dan batasan di $C$. | Cukup bangun **1 contoh susunan sah** di mana $P$ bernilai benar. |'
  );
  out = out.replace(
    /^\|\s*\*\*Mungkin Benar \(Inklusif \/ \*Could Be True\*\)\*\*\s*\|.*S_P\s*\|.*\|\s*$/m,
    '| **Mungkin Benar (Inklusif / *Could Be True*)** | Benar pada minimal 1 solusi sah ($|S_P| \\ge 1$; memuat *Pasti Benar* & *Kontingen*) | Cukup bangun **1 contoh susunan sah** yang memenuhi seluruh aturan di $C$ sekaligus membuat $P$ benar. | Buktikan $P$ **Pasti Salah** (andaikan $P$ benar lalu tunjukkan kontradiksi pada $C$). |'
  );

  // Unit 4 Section 5.4 table row where `L4 || L8` broke Pandoc pipes
  out = out.replace(
    /^\|\s*\*\*Linear 2 Baris\*\*\s*\|.*L4\s*\|\s*\|\s*$/m,
    '| **Linear 2 Baris** | Tabel $2 \\times 4$ (Kiri vs. Kanan; Depan ke Belakang) | Entitas yang barisnya eksplisit + pasangan bersebelahan antarbaris (`L4 ∥ L8`). | Tertukar baris kiri dan baris kanan; tidak mengecek apakah kedua baris searah atau saling berhadapan. |'
  );

  return out;
}

/**
 * Split a Markdown table row safely without splitting on `|` inside `$...$` or `` `...` ``.
 */
function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);

  const cells: string[] = [];
  let current = '';
  let inCode = false;
  let inMath = false;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length) {
      current += ch + trimmed[i + 1];
      i++;
      continue;
    }
    if (ch === '`') {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (ch === '$' && !inCode) {
      inMath = !inMath;
      current += ch;
      continue;
    }
    if (ch === '|' && !inCode && !inMath) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c.trim()));
}

function getIndent(line: string): number {
  let count = 0;
  for (const ch of line) {
    if (ch === ' ') count++;
    else if (ch === '\t') count += 2;
    else break;
  }
  return count;
}

function isUnorderedItem(line: string): RegExpMatchArray | null {
  return line.match(/^(\s*)[*-]\s+(.*)$/);
}

function isOrderedItem(line: string): RegExpMatchArray | null {
  return line.match(/^(\s*)\d+\.\s+(.*)$/);
}

/**
 * Render an array of markdown lines into HTML blocks.
 * Supports headings (recording TOC entries), display math, tables, nested lists,
 * blockquotes (including exam premises with bullet rules and A–E options), and disclosures.
 */
function renderBlocks(
  lines: string[],
  options: {
    unitPrefix: string;
    toc: ModuleTocItem[];
    headingCounter: { count: number };
    insideBlockquote?: boolean;
  }
): string {
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank line
    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule ---
    if (/^-{3,}$/.test(trimmed) || /^\*{3,}$/.test(trimmed)) {
      if (!options.insideBlockquote) {
        out.push('<hr class="mod-divider" />');
      }
      i++;
      continue;
    }

    // Display Math block $$...$$
    if (trimmed.startsWith('$$')) {
      const mathLines: string[] = [];
      if (trimmed.length > 2 && trimmed.endsWith('$$')) {
        mathLines.push(trimmed.slice(2, -2).trim());
        i++;
      } else {
        const firstPart = trimmed.slice(2).trim();
        if (firstPart) mathLines.push(firstPart);
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i].trim());
          i++;
        }
        if (i < lines.length) {
          const lastPart = lines[i].trim().slice(0, -2).trim();
          if (lastPart) mathLines.push(lastPart);
          i++;
        }
      }
      out.push(`<div class="math-display">${renderLatexToHtml(mathLines.join(' '))}</div>`);
      continue;
    }

    // Headings (# .. ####)
    const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch && !options.insideBlockquote) {
      const level = headingMatch[1].length;
      const rawTitle = headingMatch[2].trim();

      // Special case: "#### Kunci Verifikasi Mandiri..." -> collapsible <details class="det-box">
      if (level >= 3 && /^Kunci Verifikasi Mandiri/i.test(rawTitle)) {
        const summaryHtml = renderInlineMarkdown(rawTitle);
        i++;
        const innerLines: string[] = [];
        while (i < lines.length) {
          const nextHeading = lines[i].match(/^(#{1,2})\s+/);
          if (nextHeading) break;
          innerLines.push(lines[i]);
          i++;
        }
        const innerHtml = renderBlocks(innerLines, options);
        out.push(
          `<details class="det-box"><summary>${summaryHtml}</summary><div class="det-body">${innerHtml}</div></details>`
        );
        continue;
      }

      const renderedTitle = renderInlineMarkdown(rawTitle);
      const plainLabel = stripTagsToPlain(renderedTitle);

      if (level === 2) {
        options.headingCounter.count++;
        const id = `${options.unitPrefix}-sec-${options.headingCounter.count}`;
        options.toc.push({ id, label: plainLabel, level: 2 });
        out.push(`<h2 id="${id}">${renderedTitle}</h2>`);
      } else if (level === 3) {
        options.headingCounter.count++;
        const id = `${options.unitPrefix}-sec-${options.headingCounter.count}`;
        options.toc.push({ id, label: plainLabel, level: 3 });
        out.push(`<h3 id="${id}">${renderedTitle}</h3>`);
      } else if (level === 4) {
        out.push(`<h4>${renderedTitle}</h4>`);
      } else {
        // Level 1 is handled as article title outside body
        out.push(`<h2>${renderedTitle}</h2>`);
      }
      i++;
      continue;
    }

    // Blockquote (> ...)
    if (trimmed.startsWith('>')) {
      const bqLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        const stripped = lines[i].trim().replace(/^>\s?/, '');
        bqLines.push(stripped);
        i++;
      }

      const firstNonEmpty = bqLines.find((l) => l.trim().length > 0) ?? '';
      const isCurriculumMeta = /^\*\*Posisi dalam Peta Kurikulum\*\*/i.test(firstNonEmpty.trim());
      const innerHtml = renderBlocks(bqLines, {
        ...options,
        insideBlockquote: true,
      });

      const cls = isCurriculumMeta ? 'callout callout-note' : 'callout callout-soal';
      out.push(`<div class="${cls}">${innerHtml}</div>`);
      continue;
    }

    // Markdown Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headerCells = splitTableRow(lines[i]);
      i += 2; // skip header + separator
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(splitTableRow(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headerCells
        .map((c) => `<th>${renderInlineMarkdown(c)}</th>`)
        .join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows
        .map(
          (row) =>
            `<tr>${headerCells
              .map((_, colIdx) => `<td>${renderInlineMarkdown(row[colIdx] ?? '')}</td>`)
              .join('')}</tr>`
        )
        .join('')}</tbody>`;

      out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Lists (ordered or unordered, supporting nested sub-lists and continuation lines)
    if (isUnorderedItem(line) || isOrderedItem(line)) {
      const { html, nextIndex } = parseListBlock(lines, i, options);
      out.push(html);
      i = nextIndex;
      continue;
    }

    // Exam option block inside blockquote: lines starting with "A. ", "B. ", "C. ", "D. ", "E. "
    if (options.insideBlockquote && /^[A-E]\.\s+/.test(trimmed)) {
      const opts: { letter: string; text: string }[] = [];
      while (i < lines.length && /^[A-E]\.\s+/.test(lines[i].trim())) {
        const m = lines[i].trim().match(/^([A-E])\.\s+(.*)$/);
        if (m) {
          opts.push({ letter: m[1], text: m[2] });
        }
        i++;
      }
      const listHtml = opts
        .map(
          (o) =>
            `<li class="soal-opt-item"><span class="soal-opt-key">${o.letter}.</span><span>${renderInlineMarkdown(o.text)}</span></li>`
        )
        .join('');
      out.push(`<ul class="soal-opts">${listHtml}</ul>`);
      continue;
    }

    // Standard Paragraph (collect consecutive text lines until a block boundary)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (!curTrim) break;
      if (/^-{3,}$/.test(curTrim) || /^\*{3,}$/.test(curTrim)) break;
      if (curTrim.startsWith('$$')) break;
      if (!options.insideBlockquote && /^#{1,4}\s+/.test(cur)) break;
      if (curTrim.startsWith('>')) break;
      if (curTrim.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) break;
      if (isUnorderedItem(cur) || isOrderedItem(cur)) break;
      if (options.insideBlockquote && /^[A-E]\.\s+/.test(curTrim)) break;

      paraLines.push(curTrim);
      i++;
    }

    if (paraLines.length > 0) {
      out.push(`<p>${renderInlineMarkdown(paraLines.join(' '))}</p>`);
    }
  }

  return out.join('\n');
}

function parseListBlock(
  lines: string[],
  startIndex: number,
  options: {
    unitPrefix: string;
    toc: ModuleTocItem[];
    headingCounter: { count: number };
    insideBlockquote?: boolean;
  }
): { html: string; nextIndex: number } {
  const firstLine = lines[startIndex];
  const baseIndent = getIndent(firstLine);
  const isOrdered = Boolean(isOrderedItem(firstLine));
  const tag = isOrdered ? 'ol' : 'ul';

  const items: string[] = [];
  let i = startIndex;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      // Look ahead across blank lines to see if the list continues at same or deeper indent
      let look = i + 1;
      while (look < lines.length && !lines[look].trim()) look++;
      if (look >= lines.length) {
        i = look;
        break;
      }
      const nextLine = lines[look];
      const nextIndent = getIndent(nextLine);
      const sameTypeNext = isOrdered
        ? Boolean(isOrderedItem(nextLine)) && nextIndent === baseIndent
        : Boolean(isUnorderedItem(nextLine)) && nextIndent === baseIndent;
      if (sameTypeNext) {
        i = look;
        continue;
      }
      // Check if next line is an indented continuation paragraph or nested sub-list belonging to the previous item
      if (nextIndent > baseIndent && items.length > 0) {
        i = look;
        continue;
      }
      break;
    }

    const indent = getIndent(line);
    const match = isOrdered ? isOrderedItem(line) : isUnorderedItem(line);

    if (match && indent === baseIndent) {
      // Start a new item
      const itemChunks: string[] = [renderInlineMarkdown(match[2].trim())];
      i++;

      // Gather continuation lines, nested lists, or indented display math belonging to this item
      while (i < lines.length) {
        const subLine = lines[i];
        const subTrim = subLine.trim();

        if (!subTrim) {
          // Check if what follows blank line belongs to this item (deeper indent)
          let look = i + 1;
          while (look < lines.length && !lines[look].trim()) look++;
          if (look < lines.length && getIndent(lines[look]) > baseIndent) {
            i = look;
            continue;
          }
          break;
        }

        const subIndent = getIndent(subLine);
        if (subIndent <= baseIndent) {
          // Sibling item or outer block
          if (isUnorderedItem(subLine) || isOrderedItem(subLine)) break;
          if (/^#{1,4}\s+/.test(subLine) || subTrim.startsWith('>') || subTrim.startsWith('|')) {
            break;
          }
          if (/^-{3,}$/.test(subTrim) || subTrim.startsWith('$$')) break;
          // Wrapped plain text continuation of current bullet without indentation
          if (subIndent === 0 && !options.insideBlockquote) break;
          itemChunks.push(' ' + renderInlineMarkdown(subTrim));
          i++;
          continue;
        }

        // Deeper indent -> nested list, display math, or continuation paragraph
        if (isUnorderedItem(subLine) || isOrderedItem(subLine)) {
          const nested = parseListBlock(lines, i, options);
          itemChunks.push(nested.html);
          i = nested.nextIndex;
          continue;
        }

        if (subTrim.startsWith('$$') && subTrim.endsWith('$$') && subTrim.length > 4) {
          itemChunks.push(
            `<div class="math-display">${renderLatexToHtml(subTrim.slice(2, -2).trim())}</div>`
          );
          i++;
          continue;
        }

        // Indented continuation paragraph inside the list item
        itemChunks.push(`<p class="li-cont">${renderInlineMarkdown(subTrim)}</p>`);
        i++;
      }

      items.push(`<li>${itemChunks.join('')}</li>`);
    } else if (indent > baseIndent && items.length > 0) {
      // Nested list or indented continuation attached to the last item
      if (isUnorderedItem(line) || isOrderedItem(line)) {
        const nested = parseListBlock(lines, i, options);
        items[items.length - 1] = items[items.length - 1].replace(
          /<\/li>$/,
          `${nested.html}</li>`
        );
        i = nested.nextIndex;
      } else if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
        const mathHtml = `<div class="math-display">${renderLatexToHtml(trimmed.slice(2, -2).trim())}</div>`;
        items[items.length - 1] = items[items.length - 1].replace(/<\/li>$/, `${mathHtml}</li>`);
        i++;
      } else {
        const paraHtml = `<p class="li-cont">${renderInlineMarkdown(trimmed)}</p>`;
        items[items.length - 1] = items[items.length - 1].replace(/<\/li>$/, `${paraHtml}</li>`);
        i++;
      }
    } else {
      break;
    }
  }

  return {
    html: `<${tag}>${items.join('')}</${tag}>`,
    nextIndex: i,
  };
}

/**
 * Parse a full curriculum unit Markdown document into clean semantic HTML + full TOC + wordCount.
 * Preserves 100% of prose without truncation.
 */
export function parseCurriculumMarkdown(
  rawMarkdown: string,
  unitPrefix: string
): ParsedMarkdownUnit {
  const repaired = repairKnownSourceTableArtifacts(rawMarkdown.replace(/\r\n/g, '\n'));
  const allLines = repaired.split('\n');

  let title = '';
  const bodyLines: string[] = [];
  let titleCaptured = false;

  for (const line of allLines) {
    if (!titleCaptured && /^#\s+/.test(line)) {
      title = stripTagsToPlain(renderInlineMarkdown(line.replace(/^#\s+/, '').trim()));
      titleCaptured = true;
      continue;
    }
    bodyLines.push(line);
  }

  const toc: ModuleTocItem[] = [];
  const html = renderBlocks(bodyLines, {
    unitPrefix,
    toc,
    headingCounter: { count: 0 },
  });

  const plainText = `${title} ${stripTagsToPlain(html)}`;
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;

  return { title, html, toc, wordCount };
}
