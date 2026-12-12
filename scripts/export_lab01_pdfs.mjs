import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SPECS_DIR = path.join(ROOT_DIR, 'specs');
const EXPORTS_DIR = path.join(ROOT_DIR, 'exports');

function findChromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA
      ? path.join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe')
      : null,
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Không tìm thấy Google Chrome để xuất PDF headless.');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function readBracedGroup(src, idx) {
  if (src[idx] !== '{') return null;
  let depth = 0;
  let i = idx;
  while (i < src.length) {
    if (src[i] === '\\' && i + 1 < src.length) {
      i += 2;
      continue;
    }
    if (src[i] === '{') depth += 1;
    else if (src[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        return { content: src.slice(idx + 1, i), next: i + 1 };
      }
    }
    i += 1;
  }
  return { content: src.slice(idx + 1), next: src.length };
}

function readAtomOrGroup(src, idx) {
  let i = idx;
  while (i < src.length && src[i] === ' ') i += 1;
  if (i >= src.length) return { content: '', next: i };
  if (src[i] === '{') return readBracedGroup(src, i);
  if (src[i] === '\\') {
    const m = src.slice(i).match(/^\\[A-Za-z]+/);
    if (m) return { content: m[0], next: i + m[0].length };
  }
  return { content: src[i], next: i + 1 };
}

const GREEK_AND_SYMBOLS = {
  lambda: '&lambda;',
  varepsilon: '&varepsilon;',
  epsilon: '&epsilon;',
  mu: '&mu;',
  omega: '&omega;',
  pi: '&pi;',
  sigma: '&sigma;',
  Delta: '&Delta;',
  delta: '&delta;',
  Gamma: '&Gamma;',
  Omega: '&Omega;',
  varphi: '&varphi;',
  phi: '&phi;',
  theta: '&theta;',
  alpha: '&alpha;',
  times: '&times;',
  cdot: '&middot;',
  pm: '&plusmn;',
  approx: '&approx;',
  ll: '&ll;',
  le: '&le;',
  ge: '&ge;',
  neq: '&ne;',
  Rightarrow: '&rArr;',
  rightarrow: '&rarr;',
  sim: '&sim;',
  dots: '&hellip;',
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  circ: '&deg;',
  lvert: '|',
  rvert: '|',
  vert: '|',
};

function convertLatexExpr(raw) {
  let tex = raw.trim();
  // Normalize 299\,792\,458 before tokenizing
  tex = tex.replace(/299\\,\s*792\\,\s*458/g, '299_SPACE_792_SPACE_458');
  tex = tex.replace(/\{,\}/g, ',');

  let out = '';
  let i = 0;

  while (i < tex.length) {
    const ch = tex[i];

    if (tex.startsWith('299_SPACE_792_SPACE_458', i)) {
      out += '<span class="nowrap">299 792 458</span>';
      i += '299_SPACE_792_SPACE_458'.length;
      continue;
    }

    if (ch === '\\') {
      if (tex[i + 1] === ',') {
        out += '&thinsp;';
        i += 2;
        continue;
      }
      if (tex[i + 1] === ' ') {
        out += '&nbsp;';
        i += 2;
        continue;
      }
      if (
        tex[i + 1] === '{' ||
        tex[i + 1] === '}' ||
        tex[i + 1] === '|' ||
        tex[i + 1] === '%'
      ) {
        out += tex[i + 1];
        i += 2;
        continue;
      }

      const cmdMatch = tex.slice(i).match(/^\\([A-Za-z]+)/);
      if (cmdMatch) {
        const cmd = cmdMatch[1];
        i += cmdMatch[0].length;

        if (cmd === 'left' || cmd === 'right') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const delim = tex[i] || '';
          if (delim === '\\' && (tex[i + 1] === '{' || tex[i + 1] === '}')) {
            out += tex[i + 1];
            i += 2;
          } else if (delim) {
            out += escapeHtml(delim);
            i += 1;
          }
          continue;
        }

        if (cmd === 'quad') {
          out += '&emsp;';
          continue;
        }
        if (cmd === 'qquad') {
          out += '&emsp;&emsp;';
          continue;
        }

        if (cmd === 'text') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const grp = readBracedGroup(tex, i);
          if (grp) {
            out += `<span class="math-text">${escapeHtml(grp.content)}</span>`;
            i = grp.next;
          }
          continue;
        }

        if (cmd === 'frac') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const num = readAtomOrGroup(tex, i);
          i = num.next;
          while (i < tex.length && tex[i] === ' ') i += 1;
          const den = readAtomOrGroup(tex, i);
          i = den.next;
          out += `<span class="frac"><span>${convertLatexExpr(num.content)}</span><span class="den">${convertLatexExpr(den.content)}</span></span>`;
          continue;
        }

        if (cmd === 'sqrt') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const arg = readAtomOrGroup(tex, i);
          i = arg.next;
          out += `&radic;<span class="radicand">${convertLatexExpr(arg.content)}</span>`;
          continue;
        }

        if (cmd === 'bar') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const arg = readAtomOrGroup(tex, i);
          i = arg.next;
          out += `${convertLatexExpr(arg.content)}&#772;`;
          continue;
        }

        if (cmd === 'vec') {
          while (i < tex.length && tex[i] === ' ') i += 1;
          const arg = readAtomOrGroup(tex, i);
          i = arg.next;
          out += `<span class="vec">${convertLatexExpr(arg.content)}</span>`;
          continue;
        }

        if (cmd === 'sum') {
          out += '&Sigma;';
          continue;
        }

        if (GREEK_AND_SYMBOLS[cmd]) {
          out += GREEK_AND_SYMBOLS[cmd];
          continue;
        }

        throw new Error(`Unsupported LaTeX command: \\${cmd} in "${raw}"`);
      }

      out += escapeHtml(ch);
      i += 1;
      continue;
    }

    if (ch === '^' || ch === '_') {
      const tag = ch === '^' ? 'sup' : 'sub';
      i += 1;
      const arg = readAtomOrGroup(tex, i);
      i = arg.next;
      if (tag === 'sup' && arg.content.trim() === '\\circ') {
        out += '&deg;';
      } else {
        out += `<${tag}>${convertLatexExpr(arg.content)}</${tag}>`;
      }
      continue;
    }

    if (ch === '{' || ch === '}') {
      i += 1;
      continue;
    }

    if (ch === '-') {
      out += '&minus;';
      i += 1;
      continue;
    }

    out += escapeHtml(ch);
    i += 1;
  }

  return out;
}

function formatInline(rawText) {
  let text = rawText;

  const placeholders = [];
  const pushPlaceholder = (html) => {
    const token = `@@PH_${placeholders.length}@@`;
    placeholders.push(html);
    return token;
  };

  // Strip file:/// URLs to clean relative paths
  text = text.replace(
    /\[([^\]]+)\]\(file:\/\/\/[^)]*\/(specs\/[^)]+)\)/g,
    (_, _label, relPath) => pushPlaceholder(`<code>${escapeHtml(relPath)}</code>`)
  );
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) =>
    pushPlaceholder(`<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`)
  );

  // Protect inline code spans first
  text = text.replace(/`([^`]+)`/g, (_, code) =>
    pushPlaceholder(`<code>${escapeHtml(code)}</code>`)
  );

  // Protect inline math $...$
  text = text.replace(/\$([^$\n]+)\$/g, (_, expr) =>
    pushPlaceholder(`<span class="math">${convertLatexExpr(expr)}</span>`)
  );

  // Escape any remaining literal &, <, > in plain prose
  text = escapeHtml(text);

  // Bold + italic
  text = text.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

  // Restore placeholders (loop in case nested, though shouldn't be)
  text = text.replace(/@@PH_(\d+)@@/g, (_, idx) => placeholders[Number(idx)]);

  return text;
}

function parseTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let current = '';
  let inMath = false;
  let inCode = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length) {
      if (trimmed[i + 1] === '|' && !inMath) {
        current += '|';
        i += 1;
        continue;
      }
      current += ch + trimmed[i + 1];
      i += 1;
      continue;
    }
    if (ch === '`' && !inMath) {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (ch === '$' && !inCode) {
      inMath = !inMath;
      current += ch;
      continue;
    }
    if (ch === '|' && !inMath && !inCode) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function parseTableAlign(line) {
  const cells = parseTableRow(line);
  return cells.map((c) => {
    if (c.startsWith(':') && c.endsWith(':')) return 'center';
    if (c.endsWith(':')) return 'right';
    return 'left';
  });
}

function isTableSeparator(line) {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function markdownToHtml(mdText) {
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    // Heading
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    // Display math $$...$$
    if (trimmed.startsWith('$$')) {
      let mathLines = [];
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        mathLines.push(trimmed.slice(2, -2));
        i += 1;
      } else {
        const firstPart = trimmed.slice(2);
        if (firstPart) mathLines.push(firstPart);
        i += 1;
        while (i < lines.length) {
          const cur = lines[i].trim();
          if (cur.endsWith('$$')) {
            const lastPart = cur.slice(0, -2);
            if (lastPart) mathLines.push(lastPart);
            i += 1;
            break;
          }
          mathLines.push(cur);
          i += 1;
        }
      }
      blocks.push({ type: 'math', expr: mathLines.join(' ') });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') });
      continue;
    }

    // Pipe Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(lines[i]);
      const aligns = parseTableAlign(lines[i + 1]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', headers, aligns, rows });
      continue;
    }

    // List (ul or ol) including indented sub-items and indented $$...$$ math
    const listStart = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
    if (listStart) {
      const listItems = [];
      while (i < lines.length) {
        const curLine = lines[i];
        const curTrim = curLine.trim();
        if (!curTrim) {
          // Stop list if next non-empty line is not a list item or continuation
          let look = i + 1;
          while (look < lines.length && !lines[look].trim()) look += 1;
          if (
            look < lines.length &&
            /^\s*([-*]|\d+\.)\s+/.test(lines[look])
          ) {
            i = look;
            continue;
          }
          break;
        }

        const itemMatch = curLine.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
        if (itemMatch) {
          const indent = itemMatch[1].length;
          const ordered = /^\d+\./.test(itemMatch[2]);
          listItems.push({
            indent,
            ordered,
            parts: [{ kind: 'text', text: itemMatch[3].trim() }],
          });
          i += 1;
          continue;
        }

        // Indented continuation inside last list item (math or text)
        if (/^\s{2,}/.test(curLine) && listItems.length > 0) {
          const lastItem = listItems[listItems.length - 1];
          if (curTrim.startsWith('$$') && curTrim.endsWith('$$') && curTrim.length > 4) {
            lastItem.parts.push({ kind: 'math', expr: curTrim.slice(2, -2) });
            i += 1;
            continue;
          }
          if (curTrim.startsWith('$$')) {
            const mLines = [curTrim.slice(2)];
            i += 1;
            while (i < lines.length) {
              const ml = lines[i].trim();
              if (ml.endsWith('$$')) {
                mLines.push(ml.slice(0, -2));
                i += 1;
                break;
              }
              mLines.push(ml);
              i += 1;
            }
            lastItem.parts.push({ kind: 'math', expr: mLines.join(' ') });
            continue;
          }
          lastItem.parts.push({ kind: 'cont', text: curTrim });
          i += 1;
          continue;
        }

        break;
      }
      blocks.push({ type: 'list', items: listItems });
      continue;
    }

    // Paragraph (may end with two spaces for line break)
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        !curTrim ||
        /^---+$/.test(curTrim) ||
        /^#{1,4}\s+/.test(curTrim) ||
        curTrim.startsWith('$$') ||
        curTrim.startsWith('>') ||
        (curTrim.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) ||
        /^\s*([-*]|\d+\.)\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'para', text: paraLines.join(' ') });
    }
  }

  return renderBlocks(blocks);
}

function renderListItems(items) {
  let html = '';
  const stack = []; // { ordered, indent }

  function closeToIndent(targetIndent) {
    while (stack.length > 0 && stack[stack.length - 1].indent > targetIndent) {
      const top = stack.pop();
      html += `</li></${top.ordered ? 'ol' : 'ul'}>`;
    }
  }

  for (let idx = 0; idx < items.length; idx += 1) {
    const item = items[idx];
    if (stack.length === 0) {
      stack.push({ ordered: item.ordered, indent: item.indent });
      html += `<${item.ordered ? 'ol' : 'ul'}><li>`;
    } else {
      const top = stack[stack.length - 1];
      if (item.indent > top.indent) {
        stack.push({ ordered: item.ordered, indent: item.indent });
        html += `<${item.ordered ? 'ol' : 'ul'}><li>`;
      } else if (item.indent < top.indent) {
        closeToIndent(item.indent);
        if (stack.length === 0 || stack[stack.length - 1].ordered !== item.ordered) {
          if (stack.length > 0) {
            const old = stack.pop();
            html += `</li></${old.ordered ? 'ol' : 'ul'}>`;
          }
          stack.push({ ordered: item.ordered, indent: item.indent });
          html += `<${item.ordered ? 'ol' : 'ul'}><li>`;
        } else {
          html += '</li><li>';
        }
      } else if (top.ordered !== item.ordered) {
        const old = stack.pop();
        html += `</li></${old.ordered ? 'ol' : 'ul'}>`;
        stack.push({ ordered: item.ordered, indent: item.indent });
        html += `<${item.ordered ? 'ol' : 'ul'}><li>`;
      } else {
        html += '</li><li>';
      }
    }

    const renderedParts = item.parts.map((p) => {
      if (p.kind === 'math') {
        return `<div class="formula-box">${convertLatexExpr(p.expr)}</div>`;
      }
      if (p.kind === 'cont') {
        return `<div class="list-cont">${formatInline(p.text)}</div>`;
      }
      return formatInline(p.text);
    });
    html += renderedParts.join('');
  }

  while (stack.length > 0) {
    const top = stack.pop();
    html += `</li></${top.ordered ? 'ol' : 'ul'}>`;
  }
  return html;
}

function renderBlocks(blocks) {
  const out = [];
  for (let idx = 0; idx < blocks.length; idx += 1) {
    const b = blocks[idx];
    const next = blocks[idx + 1];

    if (b.type === 'hr') {
      // Skip decorative <hr> right before h2 to prevent orphaned divider lines near page breaks
      if (next && next.type === 'heading' && next.level <= 2) {
        continue;
      }
      out.push('<hr />');
      continue;
    }

    if (b.type === 'heading') {
      out.push(`<h${b.level}>${formatInline(b.text)}</h${b.level}>`);
      continue;
    }

    if (b.type === 'blockquote') {
      out.push(`<blockquote class="callout">${formatInline(b.text)}</blockquote>`);
      continue;
    }

    if (b.type === 'math') {
      out.push(`<div class="formula-box">${convertLatexExpr(b.expr)}</div>`);
      continue;
    }

    // Attach table caption paragraph directly to the following table block
    if (
      b.type === 'para' &&
      next &&
      next.type === 'table' &&
      /^\*\*Bảng\s+\d+/.test(b.text)
    ) {
      const tableHtml = renderTable(next, b.text);
      out.push(tableHtml);
      idx += 1;
      continue;
    }

    if (b.type === 'table') {
      out.push(renderTable(b, null));
      continue;
    }

    if (b.type === 'para') {
      const keepNext = next && next.type === 'math';
      const cls = keepNext ? ' class="keep-with-next"' : '';
      out.push(`<p${cls}>${formatInline(b.text)}</p>`);
      continue;
    }

    if (b.type === 'list') {
      out.push(renderListItems(b.items));
      continue;
    }
  }
  return out.join('\n');
}

function renderTable(tableBlock, captionText) {
  const totalChars = tableBlock.rows.reduce(
    (acc, r) => acc + r.join(' ').length,
    0
  );
  const isProseTable = totalChars > 600;
  const keepTogether = tableBlock.rows.length <= 6 && !isProseTable;
  const captionHtml = captionText
    ? `<p class="table-caption">${formatInline(captionText)}</p>`
    : '';

  let colgroupHtml = '';
  if (isProseTable && tableBlock.headers.length === 5) {
    colgroupHtml = `<colgroup>
      <col style="width: 9%;" />
      <col style="width: 22%;" />
      <col style="width: 23%;" />
      <col style="width: 23%;" />
      <col style="width: 23%;" />
    </colgroup>`;
  } else if (isProseTable && tableBlock.headers.length === 3) {
    colgroupHtml = `<colgroup>
      <col style="width: 26%;" />
      <col style="width: 28%;" />
      <col style="width: 46%;" />
    </colgroup>`;
  }

  const ths = tableBlock.headers
    .map((h, colIdx) => {
      const align = tableBlock.aligns[colIdx] || 'center';
      return `<th class="${align}">${formatInline(h)}</th>`;
    })
    .join('');
  const trs = tableBlock.rows
    .map((row) => {
      const tds = row
        .map((cell, colIdx) => {
          const align = tableBlock.aligns[colIdx] || 'left';
          return `<td class="${align}">${formatInline(cell)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');

  const tableClass = isProseTable ? 'data-table prose-table' : 'data-table';
  const inner = `${captionHtml}
<table class="${tableClass}">
  ${colgroupHtml}
  <thead><tr>${ths}</tr></thead>
  <tbody>
    ${trs}
  </tbody>
</table>`;

  return keepTogether ? `<div class="table-block">${inner}</div>` : inner;
}

function wrapAcademicHtml(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page {
      size: A4;
      margin: 2cm 2cm 2cm 3cm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: "Times New Roman", Times, serif;
      font-size: 16pt;
      line-height: 1.45;
      color: #111111;
      background: #ffffff;
      max-width: 21cm;
      margin: 0 auto;
      padding: 2cm 2cm 2cm 3cm;
    }
    .nowrap {
      white-space: nowrap;
    }
    h1 {
      font-size: 18pt;
      text-align: center;
      text-transform: uppercase;
      margin: 6pt 0 12pt;
      letter-spacing: 0.2px;
      break-after: avoid;
      page-break-after: avoid;
    }
    h2 {
      font-size: 16pt;
      margin: 16pt 0 8pt;
      padding-bottom: 2pt;
      border-bottom: 1px solid #cbd5e1;
      font-weight: bold;
      break-after: avoid;
      page-break-after: avoid;
    }
    h3 {
      font-size: 16pt;
      margin: 12pt 0 6pt;
      font-weight: bold;
      break-after: avoid;
      page-break-after: avoid;
    }
    h4 {
      font-size: 16pt;
      margin: 10pt 0 4pt;
      font-weight: bold;
      break-after: avoid;
      page-break-after: avoid;
    }
    p {
      margin: 6pt 0;
      text-align: justify;
    }
    .keep-with-next,
    .table-caption {
      break-after: avoid;
      page-break-after: avoid;
    }
    .table-caption {
      margin: 10pt 0 4pt;
      text-align: left;
    }
    ul, ol {
      margin: 5pt 0 7pt 22pt;
      padding: 0;
    }
    li {
      margin: 4pt 0;
      text-align: justify;
    }
    li > ul, li > ol {
      margin-top: 3pt;
      margin-bottom: 4pt;
    }
    .list-cont {
      margin-top: 3pt;
    }
    hr {
      border: none;
      border-top: 1px solid #cbd5e1;
      margin: 12pt 0;
    }
    blockquote.callout {
      margin: 8pt 0 12pt;
      padding: 7pt 12pt;
      border-left: 3pt solid #334155;
      background: #f8fafc;
      font-size: 15pt;
      text-align: justify;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    code {
      font-family: "Times New Roman", Times, serif;
      font-size: 15pt;
      background: #f1f5f9;
      padding: 0 3pt;
      border-radius: 2pt;
    }
    a {
      color: #1e3a8a;
      text-decoration: none;
    }
    .math {
      font-style: italic;
    }
    .math-text {
      font-style: normal;
    }
    .vec {
      display: inline-block;
      border-top: 1px solid #111;
      line-height: 1.05;
      padding-top: 1pt;
    }
    .radicand {
      border-top: 1px solid #111;
      padding: 0 2pt;
      display: inline-block;
    }
    .frac {
      display: inline-block;
      vertical-align: middle;
      text-align: center;
      font-size: 0.88em;
      margin: 0 2pt;
    }
    .frac > span {
      display: block;
      padding: 0 3pt;
      line-height: 1.15;
    }
    .frac > span.den {
      border-top: 1px solid #111;
    }
    .formula-box {
      border: 1px solid #475569;
      background: #fafafa;
      padding: 7pt 12pt;
      margin: 8pt 0 10pt;
      text-align: center;
      font-style: italic;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .table-block {
      break-inside: avoid;
      page-break-inside: avoid;
      margin: 6pt 0 12pt;
    }
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4pt 0 12pt;
      font-size: 13.5pt;
      line-height: 1.3;
    }
    table.data-table.prose-table {
      table-layout: fixed;
      font-size: 12pt;
      line-height: 1.3;
    }
    table.data-table.prose-table td,
    table.data-table.prose-table th {
      overflow-wrap: break-word;
      word-wrap: break-word;
    }
    table.data-table.prose-table code {
      font-size: 11pt;
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    table.data-table thead {
      display: table-header-group;
    }
    table.data-table tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    table.data-table th,
    table.data-table td {
      border: 1px solid #334155;
      padding: 5pt 6pt;
      vertical-align: middle;
    }
    table.data-table th {
      background: #eef3f8;
      font-weight: bold;
      text-align: center;
    }
    th.center, td.center { text-align: center; }
    th.left, td.left { text-align: left; }
    th.right, td.right { text-align: right; }
    @media print {
      body {
        padding: 0;
        max-width: none;
      }
    }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

function renderPdfWithChrome(chromePath, htmlFilePath, outPdfPath) {
  fs.mkdirSync(path.dirname(outPdfPath), { recursive: true });
  const fileUrl = pathToFileURL(htmlFilePath).href;
  execFileSync(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPdfPath}`,
      fileUrl,
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );
  if (!fs.existsSync(outPdfPath) || fs.statSync(outPdfPath).size === 0) {
    throw new Error(`Xuất PDF thất bại: ${outPdfPath}`);
  }
}

function verifyPdfsWithPython() {
  const pyCode = `
import re, sys
from pypdf import PdfReader

files = [
    'exports/lab_01_bao_cao_hoan_chinh.pdf',
    'exports/lab_01_audit_va_vandap.pdf',
    'exports/oral_exam_review.pdf',
]
required_tokens = [
    '433,92', '88,20', '5,30', '8,70', '7,00',
    '23,05', '39,80', '57,05', '72,50', '4,93',
    '22,60', '38,75', '54,80', '71,95', '65,3',
    '66,3', '69,09', '299 792 458'
]
leak_patterns = [r'\\$', r'\\\\', r'file:///']

for path in files:
    reader = PdfReader(path)
    num_pages = len(reader.pages)
    assert num_pages >= 1, f'{path}: empty page count'
    all_text = []
    fonts = set()
    for idx, page in enumerate(reader.pages, 1):
        txt = page.extract_text() or ''
        assert txt.strip(), f'{path}: page {idx} has empty text'
        all_text.append(txt)
        res = page.get('/Resources')
        if res and '/Font' in res:
            fdict = res['/Font'].get_object()
            for fkey in fdict:
                fobj = fdict[fkey].get_object()
                bf = str(fobj.get('/BaseFont', ''))
                if bf:
                    fonts.add(bf)
    joined = '\\n'.join(all_text)
    assert any('TimesNewRoman' in f for f in fonts), f'{path}: missing TimesNewRoman font ({fonts})'
    err_matches = re.findall(r'\\berror\\b', joined, flags=re.IGNORECASE)
    assert not err_matches, f'{path}: found error word matches: {err_matches}'
    for pat in leak_patterns:
        m = re.findall(pat, joined)
        assert not m, f'{path}: found leak pattern {pat}: {m[:5]}'
    for tok in required_tokens:
        assert tok in joined, f'{path}: missing locked token {tok}'
    import os
    size = os.path.getsize(path)
    print(f'OK {path}: {num_pages} pages, {size} bytes, fonts={sorted(fonts)}')
`;

  const res = spawnSync('python', ['-c', pyCode], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
  });
  if (res.status !== 0) {
    throw new Error(`Python pypdf verification failed:\n${res.stdout}\n${res.stderr}`);
  }
  process.stdout.write(res.stdout);
}

function main() {
  const chromePath = findChromePath();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hus-lab01-pdf-'));

  try {
    // 1. Export lab_01_bao_cao_hoan_chinh.pdf directly from polished HTML
    const reportHtmlPath = path.join(SPECS_DIR, 'lab_01_bao_cao_hoan_chinh.html');
    const reportPdfPath = path.join(EXPORTS_DIR, 'lab_01_bao_cao_hoan_chinh.pdf');
    renderPdfWithChrome(chromePath, reportHtmlPath, reportPdfPath);

    // 2. Export lab_01_audit_va_vandap.pdf from specs/lab_01_audit.md
    const auditMd = fs.readFileSync(path.join(SPECS_DIR, 'lab_01_audit.md'), 'utf8');
    const auditHtml = wrapAcademicHtml(
      'Bài 1: Sóng dừng trên dây Lecher — Bản chuẩn hóa 8 hạng mục & Ôn thi vấn đáp HUS',
      markdownToHtml(auditMd)
    );
    const auditTmpHtml = path.join(tmpDir, 'lab_01_audit_va_vandap.html');
    fs.writeFileSync(auditTmpHtml, auditHtml, 'utf8');
    renderPdfWithChrome(chromePath, auditTmpHtml, path.join(EXPORTS_DIR, 'lab_01_audit_va_vandap.pdf'));

    // 3. Export oral_exam_review.pdf from specs/oral_exam_review.md
    const oralMd = fs.readFileSync(path.join(SPECS_DIR, 'oral_exam_review.md'), 'utf8');
    const oralHtml = wrapAcademicHtml(
      'Biên bản tổng duyệt & Ôn thi vấn đáp — Bài 1: Sóng dừng trên dây Lecher',
      markdownToHtml(oralMd)
    );
    const oralTmpHtml = path.join(tmpDir, 'oral_exam_review.html');
    fs.writeFileSync(oralTmpHtml, oralHtml, 'utf8');
    renderPdfWithChrome(chromePath, oralTmpHtml, path.join(EXPORTS_DIR, 'oral_exam_review.pdf'));

    // 4. Verify all 3 PDFs via pypdf
    verifyPdfsWithPython();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
