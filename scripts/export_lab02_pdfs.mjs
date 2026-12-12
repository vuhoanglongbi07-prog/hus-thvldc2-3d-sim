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

function cleanMathExpr(expr) {
  let out = expr;
  const greek = {
    '\\\\mu_0': 'μ<sub>0</sub>',
    '\\\\mu': 'μ',
    '\\\\Phi': 'Φ',
    '\\\\theta': 'θ',
    '\\\\delta': 'δ',
    '\\\\Delta': 'Δ',
    '\\\\sigma': 'σ',
    '\\\\pi': 'π',
    '\\\\times': '×',
    '\\\\cdot': '·',
    '\\\\pm': '±',
    '\\\\approx': '≈',
    '\\\\le': '≤',
    '\\\\ge': '≥',
    '\\\\Rightarrow': '⇒',
    '\\\\rightarrow': '→',
    '\\\\propto': '∝',
    '\\\\left\\|': '|',
    '\\\\right\\|': '|',
    '\\\\left\\(': '(',
    '\\\\right\\)': ')',
    '\\\\qquad': '&nbsp;&nbsp;&nbsp;&nbsp;',
    '\\\\quad': '&nbsp;&nbsp;',
    '\\\\,': ' ',
    '\\\\ ': ' ',
  };
  for (const [pat, rep] of Object.entries(greek)) {
    out = out.replace(new RegExp(pat, 'g'), rep);
  }
  // Xử lý \dfrac / \frac đơn giản lồng 1 cấp
  for (let pass = 0; pass < 3; pass += 1) {
    out = out.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
    out = out.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    out = out.replace(/\\text\{([^{}]+)\}/g, '$1');
    out = out.replace(/\\sum\s*/g, 'Σ');
    out = out.replace(/\\hat\{([^{}]+)\}/g, '$1&#770;');
    out = out.replace(/\\vec\{([^{}]+)\}/g, '$1&#8407;');
    out = out.replace(/\\bar\{([^{}]+)\}/g, '$1&#772;');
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
  // Ẩn link markdown giữ nhãn
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Display math $$...$$
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => `<div class="formula-box">${cleanMathExpr(expr)}</div>`);
  // Inline math $...$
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
      line-height: 1.45;
      color: #111111;
      background: #ffffff;
      margin: 0 auto;
    }
    h1 { font-size: 18pt; text-align: center; text-transform: uppercase; margin: 6pt 0 12pt; break-after: avoid; }
    h2 { font-size: 16pt; margin: 14pt 0 6pt; padding-bottom: 2pt; border-bottom: 1px solid #cbd5e1; break-after: avoid; }
    h3 { font-size: 16pt; margin: 10pt 0 4pt; break-after: avoid; }
    p, li { margin: 4pt 0; text-align: justify; }
    ul, ol { margin: 4pt 0 8pt 22pt; padding: 0; }
    hr { border: none; border-top: 1px solid #cbd5e1; margin: 10pt 0; }
    code { font-family: "Times New Roman", Times, serif; font-size: 15pt; background: #f1f5f9; padding: 0 3pt; }
    .math { font-style: italic; }
    .formula-box {
      border: 1px solid #475569;
      background: #fafafa;
      padding: 6pt 10pt;
      margin: 8pt 0;
      text-align: center;
      font-style: italic;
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

files = [
    'exports/lab_02_bao_cao_hoan_chinh.pdf',
    'exports/lab_02_audit_va_vandap.pdf',
]
required_tokens = ['0,2525', '0,1480', '0,1000', '0,2505', '0,1665', '0,0840', '0,5051', '100,4', '0,250']
for path in files:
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
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hus-lab02-pdf-'));
  try {
    renderPdfWithChrome(
      chromePath,
      path.join(SPECS_DIR, 'lab_02_bao_cao_hoan_chinh.html'),
      path.join(EXPORTS_DIR, 'lab_02_bao_cao_hoan_chinh.pdf')
    );

    const auditMd = fs.readFileSync(path.join(SPECS_DIR, 'lab_02_audit.md'), 'utf8');
    const auditHtml = wrapAcademicHtml(
      'Bài 2: Hiện tượng cảm ứng điện từ — 8 hạng mục & Ôn thi vấn đáp HUS',
      markdownToHtml(auditMd)
    );
    const auditTmp = path.join(tmpDir, 'lab_02_audit_va_vandap.html');
    fs.writeFileSync(auditTmp, auditHtml, 'utf8');
    renderPdfWithChrome(chromePath, auditTmp, path.join(EXPORTS_DIR, 'lab_02_audit_va_vandap.pdf'));

    verifyPdfsWithPython();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
