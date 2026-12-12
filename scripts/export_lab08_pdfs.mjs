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
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function findMatchingBrace(str, openIdx) {
  if (str[openIdx] !== '{') return -1;
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function replaceCommandOneArg(str, cmdName, renderFn) {
  let out = str;
  const token = `\\${cmdName}{`;
  let guard = 0;
  while (out.includes(token) && guard < 40) {
    guard += 1;
    const idx = out.indexOf(token);
    const openIdx = idx + token.length - 1;
    const closeIdx = findMatchingBrace(out, openIdx);
    if (closeIdx === -1) break;
    const arg = out.slice(openIdx + 1, closeIdx);
    out = out.slice(0, idx) + renderFn(arg) + out.slice(closeIdx + 1);
  }
  return out;
}

function replaceFrac(str) {
  let out = str;
  let guard = 0;
  while (/\\d?frac\{/.test(out) && guard < 40) {
    guard += 1;
    const m = out.match(/\\d?frac\{/);
    if (!m) break;
    const idx = m.index;
    const open1 = idx + m[0].length - 1;
    const close1 = findMatchingBrace(out, open1);
    if (close1 === -1 || out[close1 + 1] !== '{') break;
    const open2 = close1 + 1;
    const close2 = findMatchingBrace(out, open2);
    if (close2 === -1) break;
    const num = out.slice(open1 + 1, close1);
    const den = out.slice(open2 + 1, close2);
    const html = `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
    out = out.slice(0, idx) + html + out.slice(close2 + 1);
  }
  return out;
}

function cleanMathExpr(expr) {
  let out = expr.trim();
  if (out.includes('\\\\')) {
    return out
      .split('\\\\')
      .map((part) => cleanMathExpr(part))
      .join('<br />');
  }

  const symbols = [
    ['\\alpha', 'α'],
    ['\\mu', 'μ'],
    ['\\tau', 'τ'],
    ['\\omega', 'ω'],
    ['\\varphi', 'φ'],
    ['\\varepsilon', 'ε'],
    ['\\beta', 'β'],
    ['\\Sigma', 'Σ'],
    ['\\delta', 'δ'],
    ['\\Delta', 'Δ'],
    ['\\sigma', 'σ'],
    ['\\pi', 'π'],
    ['\\Omega', 'Ω'],
    ['\\times', '×'],
    ['\\div', '÷'],
    ['\\cdot', '·'],
    ['\\pm', '±'],
    ['\\approx', '≈'],
    ['\\neq', '≠'],
    ['\\ne', '≠'],
    ['\\le', '≤'],
    ['\\ge', '≥'],
    ['\\infty', '∞'],
    ['\\parallel', '∥'],
    ['\\propto', '∝'],
    ['\\in', '∈'],
    ['\\sin', '<span class="math-text">sin</span>'],
    ['\\cos', '<span class="math-text">cos</span>'],
    ['\\implies', '⇒'],
    ['\\Longrightarrow', '⇒'],
    ['\\Rightarrow', '⇒'],
    ['\\rightarrow', '→'],
    ['\\to', '→'],
    ['\\left(', '('],
    ['\\right)', ')'],
    ['\\qquad', '&nbsp;&nbsp;&nbsp;&nbsp;'],
    ['\\quad', '&nbsp;&nbsp;'],
    ['\\!', ''],
    ['\\,', ' '],
    ['\\;', ' '],
    ['\\ ', ' '],
    ['\\dots', '…'],
    ['\\circ', '°'],
  ];
  for (const [pat, rep] of symbols) {
    out = out.replaceAll(pat, rep);
  }

  for (let pass = 0; pass < 4; pass += 1) {
    out = replaceFrac(out);
    out = replaceCommandOneArg(
      out,
      'sqrt',
      (inner) => `<span class="sqrt"><span class="rad">√</span><span class="radicand">${inner}</span></span>`
    );
    out = replaceCommandOneArg(out, 'text', (inner) => `<span class="math-text">${inner}</span>`);
    out = replaceCommandOneArg(out, 'bar', (inner) => `${inner}&#772;`);
    out = replaceCommandOneArg(out, 'vec', (inner) => `<span class="vec">${inner}</span>`);
  }

  out = out.replace(/\{,\}/g, ',');
  out = out.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  out = out.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  out = out.replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');
  out = out.replace(/\^([A-Za-z0-9])/g, '<sup>$1</sup>');
  out = out.replace(/[{}]/g, '');
  out = out.replace(/\\/g, '');
  return out;
}

function formatInline(text) {
  let s = escapeHtml(text);
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => `<div class="formula-box">${cleanMathExpr(expr)}</div>`);
  s = s.replace(/\$([^$]+)\$/g, (_, expr) => `<span class="math">${cleanMathExpr(expr)}</span>`);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let inList = null;

  const closeList = () => {
    if (inList) {
      out.push(`</${inList}>`);
      inList = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      closeList();
      continue;
    }
    if (trimmed === '---') {
      closeList();
      out.push('<hr />');
      continue;
    }
    if (trimmed.startsWith('> ')) {
      closeList();
      out.push(`<blockquote>${formatInline(trimmed.slice(2))}</blockquote>`);
      continue;
    }
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeList();
      const rows = [trimmed];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
        i += 1;
        rows.push(lines[i].trim());
      }
      const parsed = rows
        .map((r) =>
          r
            .slice(1, -1)
            .split('|')
            .map((c) => c.trim())
        )
        .filter((cells) => !cells.every((c) => /^:?-{2,}:?$/.test(c)));
      if (parsed.length > 0) {
        out.push('<table>');
        out.push(
          `<thead><tr>${parsed[0].map((c) => `<th>${formatInline(c)}</th>`).join('')}</tr></thead>`
        );
        if (parsed.length > 1) {
          out.push('<tbody>');
          for (let r = 1; r < parsed.length; r += 1) {
            out.push(`<tr>${parsed[r].map((c) => `<td>${formatInline(c)}</td>`).join('')}</tr>`);
          }
          out.push('</tbody>');
        }
        out.push('</table>');
      }
      continue;
    }
    if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
      closeList();
      out.push(`<div class="formula-box">${cleanMathExpr(trimmed.slice(2, -2))}</div>`);
      continue;
    }
    if (trimmed.startsWith('$$')) {
      closeList();
      const buf = [trimmed.slice(2)];
      while (i + 1 < lines.length) {
        i += 1;
        const nxt = lines[i].trim();
        if (nxt.endsWith('$$')) {
          buf.push(nxt.slice(0, -2));
          break;
        }
        buf.push(nxt);
      }
      out.push(`<div class="formula-box">${cleanMathExpr(buf.join(' '))}</div>`);
      continue;
    }

    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      closeList();
      const lvl = hMatch[1].length;
      out.push(`<h${lvl}>${formatInline(hMatch[2])}</h${lvl}>`);
      continue;
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (inList !== 'ul') {
        closeList();
        inList = 'ul';
        out.push('<ul>');
      }
      out.push(`<li>${formatInline(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inList !== 'ol') {
        closeList();
        inList = 'ol';
        out.push('<ol>');
      }
      out.push(`<li>${formatInline(olMatch[1])}</li>`);
      continue;
    }

    closeList();
    out.push(`<p>${formatInline(trimmed)}</p>`);
  }
  closeList();
  return out.join('\n');
}

function wrapAcademicHtml(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4; margin: 2cm 2cm 2cm 3cm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Times New Roman", Times, serif;
      font-size: 16pt;
      line-height: 1.5;
      color: #111111;
      background: #ffffff;
      margin: 0 auto;
    }
    h1 { font-size: 18pt; text-align: center; text-transform: uppercase; margin: 6pt 0 12pt; break-after: avoid; }
    h2 { font-size: 16pt; margin: 14pt 0 6pt; padding-bottom: 2pt; border-bottom: 1px solid #cbd5e1; break-after: avoid; }
    h3 { font-size: 16pt; margin: 10pt 0 4pt; break-after: avoid; }
    p, li { margin: 4pt 0; text-align: justify; }
    ul, ol { margin: 4pt 0 8pt 22pt; padding: 0; }
    blockquote { margin: 6pt 0; padding: 6pt 10pt; border-left: 3pt solid #334155; background: #f8fafc; font-size: 15pt; }
    hr { border: none; border-top: 1px solid #cbd5e1; margin: 10pt 0; }
    code { font-family: "Times New Roman", Times, serif; font-size: 15pt; background: #f1f5f9; padding: 0 3pt; }
    table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 14.5pt; }
    th, td { border: 1px solid #334155; padding: 4pt 6pt; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; text-align: center; font-weight: bold; }
    .math { font-style: italic; }
    .math-text { font-style: normal; }
    .vec { text-decoration: overline; }
    .frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      margin: 0 2pt;
      line-height: 1.08;
      font-size: 0.9em;
    }
    .frac .num { padding: 0 3pt 1pt 3pt; border-bottom: 1px solid #111111; }
    .frac .den { padding: 1pt 3pt 0 3pt; }
    .sqrt { display: inline-flex; align-items: baseline; vertical-align: middle; }
    .sqrt .rad { font-style: normal; margin-right: 1pt; }
    .sqrt .radicand { border-top: 1px solid #111111; padding: 0 2pt; }
    .formula-box {
      border: 1px solid #475569;
      background: #fafafa;
      padding: 7pt 12pt;
      margin: 8pt 0;
      text-align: center;
      font-style: italic;
      line-height: 1.7;
      break-inside: avoid;
    }
  </style>
</head>
<body>${bodyHtml}</body>
</html>`;
}

function renderPdfWithChrome(chromePath, htmlFilePath, outPdfPath) {
  fs.mkdirSync(path.dirname(outPdfPath), { recursive: true });
  const fileUrl = pathToFileURL(htmlFilePath).href;
  execFileSync(
    chromePath,
    ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${outPdfPath}`, fileUrl],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );
  if (!fs.existsSync(outPdfPath) || fs.statSync(outPdfPath).size === 0) {
    throw new Error(`Xuất PDF thất bại: ${outPdfPath}`);
  }
}

function verifyPdfsWithPython() {
  const pyCode = `
import os, re
from pypdf import PdfReader

checks = [
    (
        'exports/lab_08_bao_cao_hoan_chinh.pdf',
        ['2396,63', '2355,80', '1178,00', '1147,00', '33,3', '1100,0', '185,7', '135,3', '90,0']
    ),
    (
        'exports/lab_08_audit_va_vandap.pdf',
        ['2396,63', '2355,80', '1178,00', '1147,00', '33,3', '1100,0', '185,7', '135,3', '90,0']
    ),
]
for path, required_tokens in checks:
    reader = PdfReader(path)
    num_pages = len(reader.pages)
    assert num_pages >= 1
    fonts = set()
    texts = []
    for p in reader.pages:
        texts.append(p.extract_text() or '')
        res = p.get('/Resources')
        if res and '/Font' in res:
            fdict = res['/Font'].get_object()
            for k in fdict:
                bf = str(fdict[k].get_object().get('/BaseFont', ''))
                if bf:
                    fonts.add(bf)
    joined = '\\n'.join(texts)
    assert any('TimesNewRoman' in f for f in fonts), f'{path}: missing TimesNewRoman ({fonts})'
    assert not re.findall(r'\\berror\\b', joined, flags=re.I), f'{path}: contains forbidden word'
    assert '$' not in joined, f'{path}: leaked $ character'
    for tok in required_tokens:
        assert tok in joined, f'{path}: missing locked token {tok}'
    print(f'OK {path}: {num_pages} pages, {os.path.getsize(path)} bytes, fonts={sorted(fonts)}')
`;
  const res = spawnSync('python', ['-c', pyCode], { cwd: ROOT_DIR, encoding: 'utf8' });
  if (res.status !== 0) {
    throw new Error(`Verification failed:\n${res.stdout}\n${res.stderr}`);
  }
  process.stdout.write(res.stdout);
}

function main() {
  const chromePath = findChromePath();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hus-lab08-pdf-'));
  try {
    renderPdfWithChrome(
      chromePath,
      path.join(SPECS_DIR, 'lab_08_bao_cao_hoan_chinh.html'),
      path.join(EXPORTS_DIR, 'lab_08_bao_cao_hoan_chinh.pdf')
    );

    const auditMd = fs.readFileSync(path.join(SPECS_DIR, 'lab_08_audit.md'), 'utf8');
    const auditHtml = wrapAcademicHtml(
      'Bài 8: Cộng hưởng điện trong mạch xoay chiều — Kiểm định & Ôn thi vấn đáp HUS',
      markdownToHtml(auditMd)
    );
    const auditTmp = path.join(tmpDir, 'lab_08_audit_va_vandap.html');
    fs.writeFileSync(auditTmp, auditHtml, 'utf8');
    renderPdfWithChrome(chromePath, auditTmp, path.join(EXPORTS_DIR, 'lab_08_audit_va_vandap.pdf'));

    verifyPdfsWithPython();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
