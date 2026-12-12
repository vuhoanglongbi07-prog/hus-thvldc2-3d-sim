#!/usr/bin/env node
/**
 * Opaque-box 4-tier E2E verification suite for lab_01 (Sóng dừng trên dây Lecher).
 * Zero external dependencies: uses Node 24 native WebSocket + fetch, Vite preview,
 * headless Chrome/Edge CDP, and Python 3.14 (tests/verify_pdfs.py).
 *
 * Usage:
 *   node tests/e2e_lab01.mjs [--tier 1|2|3|4|all] [--skip-build] [--port <num>] [--timeout-ms <num>] [--self-test]
 */

import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const PDF_NAMES = [
  'lab_01_bao_cao_hoan_chinh.pdf',
  'lab_01_audit_va_vandap.pdf',
  'oral_exam_review.pdf',
];

const LOCKED_BANG2_GROUPS = [
  ['5,30', '5.30'], ['8,70', '8.70'], ['7,00', '7.00'],
  ['18,30', '18.30'], ['27,80', '27.80'], ['23,05', '23.05'],
  ['35,90', '35.90'], ['43,70', '43.70'], ['39,80', '39.80'],
  ['52,30', '52.30'], ['61,80', '61.80'], ['57,05', '57.05'],
  ['67,60', '67.60'], ['77,40', '77.40'], ['72,50', '72.50'],
  ['88,20', '88.20'],
];

const LOCKED_BANG3_GROUPS = [
  ['0,00', '0.00'], ['9,85', '9.85'], ['4,93', '4.93', '4,925', '4.925'],
  ['15,90', '15.90'], ['29,30', '29.30'], ['22,60', '22.60'],
  ['34,30', '34.30'], ['43,20', '43.20'], ['38,75', '38.75'],
  ['50,30', '50.30'], ['59,30', '59.30'], ['54,80', '54.80'],
  ['67,60', '67.60'], ['76,30', '76.30'], ['71,95', '71.95'],
  ['88,20', '88.20'],
];

const LOCKED_RESULTS_GROUPS = [
  ['433,92', '433.92'],
  ['65,3', '65.3'], ['0,6', '0.6'], ['1,6', '1.6'],
  ['66,3', '66.3'], ['0,4', '0.4'], ['1,2', '1.2'],
  ['65,8', '65.8'], ['0,5', '0.5'],
  ['2,83', '2.83'], ['2,88', '2.88'], ['2,86', '2.86'],
  ['5,45', '5.45'], ['3,98', '3.98'], ['4,71', '4.71'],
  ['69,09', '69.09'],
  ['16,3314', '16.3314', '16,331', '16.331'],
  ['16,5850', '16.5850', '16,5843', '16.5843', '16,585', '16.585', '16,584', '16.584'],
];

function parseArgs(argv) {
  const opts = {
    tier: 'all',
    skipBuild: false,
    port: null,
    timeoutMs: 30000,
    selfTest: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--tier' && argv[i + 1]) {
      opts.tier = argv[++i];
    } else if (arg === '--skip-build') {
      opts.skipBuild = true;
    } else if (arg === '--port' && argv[i + 1]) {
      opts.port = Number(argv[++i]);
    } else if (arg === '--timeout-ms' && argv[i + 1]) {
      opts.timeoutMs = Number(argv[++i]);
    } else if (arg === '--self-test') {
      opts.selfTest = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node tests/e2e_lab01.mjs [--tier 1|2|3|4|all] [--skip-build] [--port <num>] [--timeout-ms <num>] [--self-test]'
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  if (!['1', '2', '3', '4', 'all'].includes(opts.tier)) {
    throw new Error(`Invalid --tier value "${opts.tier}". Expected 1|2|3|4|all.`);
  }
  return opts;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : null;
      srv.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not locate Chrome or Edge executable on Windows.');
}

function makeScratchProfileDir() {
  const base = path.join(os.homedir(), '.gemini', 'antigravity', 'scratch', 'teamwork_tmp');
  fs.mkdirSync(base, { recursive: true });
  const dir = path.join(base, `e2e_lab01_${process.pid}_${Date.now()}`);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function killProcessTree(proc) {
  if (!proc || proc.exitCode !== null) return;
  if (process.platform === 'win32') {
    try {
      spawnSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
    } catch {
      // ignore
    }
  } else {
    try {
      proc.kill('SIGKILL');
    } catch {
      // ignore
    }
  }
}

function waitForExit(proc, timeoutMs = 1500) {
  if (!proc || proc.exitCode !== null) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, timeoutMs);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

class CdpClient {
  constructor(wsUrl, timeoutMs = 30000) {
    this.wsUrl = wsUrl;
    this.timeoutMs = timeoutMs;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ws = null;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        reject(new Error(`CDP WebSocket connect timeout (${this.timeoutMs}ms)`));
      }, this.timeoutMs);

      ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      ws.addEventListener('error', (ev) => {
        clearTimeout(timer);
        reject(new Error(`CDP WebSocket error: ${ev?.message || 'connection failed'}`));
      });
      ws.addEventListener('message', (ev) => {
        let msg;
        try {
          msg = JSON.parse(String(ev.data));
        } catch {
          return;
        }
        if (msg.id !== undefined && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej, timer: t } = this.pending.get(msg.id);
          clearTimeout(t);
          this.pending.delete(msg.id);
          if (msg.error) {
            rej(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
          } else {
            res(msg.result);
          }
        } else if (msg.method) {
          const handlers = this.listeners.get(msg.method) || [];
          for (const h of handlers) {
            try {
              h(msg.params);
            } catch {
              // ignore handler errors
            }
          }
        }
      });
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error(`CDP WebSocket not open when sending ${method}`));
    }
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP command timed out: ${method}`));
      }, this.timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res?.exceptionDetails) {
      const desc =
        res.exceptionDetails.exception?.description ||
        res.exceptionDetails.text ||
        'Unknown evaluation exception';
      throw new Error(`Browser eval exception: ${desc}`);
    }
    return res?.result?.value;
  }

  close() {
    for (const { reject, timer } of this.pending.values()) {
      clearTimeout(timer);
      reject(new Error('CDP connection closed'));
    }
    this.pending.clear();
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
    }
  }
}

async function startVitePreview(port, timeoutMs) {
  const distIndex = path.join(ROOT, 'dist', 'index.html');
  if (!fs.existsSync(distIndex)) {
    throw new Error(`Missing build output: ${distIndex}`);
  }
  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(viteBin)) {
    throw new Error(`Missing Vite binary: ${viteBin}`);
  }

  const logs = [];
  const proc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    }
  );
  proc.stdout.on('data', (d) => logs.push(d.toString()));
  proc.stderr.on('data', (d) => logs.push(d.toString()));

  const baseUrl = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + Math.min(timeoutMs, 15000);
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`vite preview exited early (${proc.exitCode}): ${logs.join('')}`);
    }
    try {
      const resp = await fetch(`${baseUrl}/`);
      if (resp.status === 200) {
        return { proc, baseUrl, logs };
      }
    } catch {
      // retry
    }
    await sleep(150);
  }
  killProcessTree(proc);
  throw new Error(`Timed out waiting for vite preview at ${baseUrl}: ${logs.join('')}`);
}

async function launchChromeSession(timeoutMs) {
  const exe = findBrowserExecutable();
  const userDataDir = makeScratchProfileDir();
  const proc = spawn(
    exe,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu-sandbox',
      '--enable-webgl',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    }
  );

  const activePortFile = path.join(userDataDir, 'DevToolsActivePort');
  const deadline = Date.now() + Math.min(timeoutMs, 15000);
  let debugPort = null;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`Headless browser exited prematurely with code ${proc.exitCode}`);
    }
    if (fs.existsSync(activePortFile)) {
      const lines = fs.readFileSync(activePortFile, 'utf-8').trim().split(/\r?\n/);
      if (lines[0] && /^\d+$/.test(lines[0].trim())) {
        debugPort = Number(lines[0].trim());
        break;
      }
    }
    await sleep(100);
  }
  if (!debugPort) {
    killProcessTree(proc);
    throw new Error('Timed out waiting for Chrome DevToolsActivePort');
  }

  let pageTarget = null;
  const targetDeadline = Date.now() + 8000;
  while (Date.now() < targetDeadline) {
    try {
      const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json());
      pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (pageTarget) break;
    } catch {
      // retry
    }
    await sleep(100);
  }
  if (!pageTarget) {
    killProcessTree(proc);
    throw new Error('Could not find CDP page target in /json/list');
  }

  const cdp = new CdpClient(pageTarget.webSocketDebuggerUrl, timeoutMs);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('DOM.enable');
  await cdp.send('Network.enable');

  const runtimeErrors = [];
  const consoleErrors = [];
  const httpErrors = [];

  cdp.on('Runtime.exceptionThrown', (params) => {
    const desc =
      params?.exceptionDetails?.exception?.description ||
      params?.exceptionDetails?.text ||
      'Runtime exception';
    runtimeErrors.push(desc);
  });
  cdp.on('Console.messageAdded', (params) => {
    if (params?.message?.level === 'error') {
      consoleErrors.push(params.message.text || 'console.error');
    }
  });
  cdp.on('Runtime.consoleAPICalled', (params) => {
    if (params?.type === 'error') {
      const text = (params.args || [])
        .map((a) => a.value ?? a.description ?? '')
        .filter(Boolean)
        .join(' ');
      consoleErrors.push(text || 'console.error');
    }
  });
  cdp.on('Network.responseReceived', (params) => {
    const status = params?.response?.status;
    const url = params?.response?.url || '';
    if (status >= 400 && url.startsWith('http://127.0.0.1:')) {
      httpErrors.push(`${status} ${url}`);
    }
  });

  async function close() {
    try {
      await Promise.race([cdp.send('Browser.close'), sleep(1200)]);
    } catch {
      // ignore
    }
    cdp.close();
    await waitForExit(proc, 1500);
    killProcessTree(proc);
    await sleep(300);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 15, retryDelay: 200 });
    } catch {
      if (process.platform === 'win32') {
        spawnSync(
          'powershell',
          ['-NoProfile', '-Command', `Remove-Item -LiteralPath '${userDataDir}' -Recurse -Force -ErrorAction SilentlyContinue`],
          { stdio: 'ignore', windowsHide: true }
        );
      }
    }
  }

  return {
    proc,
    cdp,
    userDataDir,
    runtimeErrors,
    consoleErrors,
    httpErrors,
    close,
  };
}

class TestRecorder {
  constructor() {
    this.results = [];
  }

  async runCheck(id, description, fn) {
    try {
      const detail = await fn();
      this.results.push({ id, description, passed: true, detail: detail || '' });
      console.log(`[PASS] ${id}: ${description}${detail ? ` (${detail})` : ''}`);
    } catch (err) {
      const msg = err?.message || String(err);
      this.results.push({ id, description, passed: false, detail: msg });
      console.error(`[FAIL] ${id}: ${description} -> ${msg}`);
    }
  }

  summary() {
    const passed = this.results.filter((r) => r.passed).length;
    const failed = this.results.length - passed;
    console.log(`\n=== Summary: ${passed}/${this.results.length} passed, ${failed} failed ===`);
    return failed === 0;
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function containsAnyGroup(text, groups) {
  const normalized = text.replace(/\{,\}/g, ',');
  const missing = [];
  for (const alts of groups) {
    if (!alts.some((tok) => normalized.includes(tok))) {
      missing.push(alts[0]);
    }
  }
  return missing;
}

function stripHtmlVisibleText(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

function collectJsonProseStrings(node, parentKey = '', out = []) {
  if (typeof node === 'string') {
    const skipKey = /^(id|key|terminalId|from|to|color|type|xKey|yKey|uncertaintyKey|recommendedQuestionId|probeType|mode|terminationMode|activeProbe)$/i.test(
      parentKey
    );
    if (!skipKey) out.push(node);
  } else if (Array.isArray(node)) {
    for (const item of node) collectJsonProseStrings(item, parentKey, out);
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      collectJsonProseStrings(v, k, out);
    }
  }
  return out;
}

function scanJsxFileForVietnameseErrorWord(filePath) {
  const src = fs.readFileSync(filePath, 'utf-8');
  const violations = [];
  const vnRegex = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

  const stringRegex = /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|(?<=>)[^<>{}]+(?=<)/g;
  let m;
  while ((m = stringRegex.exec(src)) !== null) {
    const raw = m[0];
    const inner =
      raw.startsWith("'") || raw.startsWith('"') || raw.startsWith('`')
        ? raw.slice(1, -1)
        : raw;
    if (/\berror\b/i.test(inner) && vnRegex.test(inner)) {
      violations.push(inner.trim().slice(0, 80));
    }
  }
  return violations;
}

function runVerifyPdfsJson() {
  const py = spawnSync('python', [path.join(__dirname, 'verify_pdfs.py'), '--json'], {
    cwd: ROOT,
    encoding: 'utf-8',
  });
  let parsed = null;
  try {
    parsed = JSON.parse(py.stdout || '{}');
  } catch {
    parsed = null;
  }
  return { status: py.status, parsed, stdout: py.stdout, stderr: py.stderr };
}

async function navigateAndWaitForLab01(cdp, baseUrl, timeoutMs, viewport = { width: 1440, height: 900 }) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
    mobile: viewport.width < 768,
  });
  await cdp.send('Page.navigate', { url: `${baseUrl}/` });
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const ready = await cdp.eval(`(() => {
      const sel = document.querySelector('#lab-selector');
      const canvas = document.querySelector('canvas');
      const text = document.body?.innerText || '';
      return {
        hasSelector: Boolean(sel),
        selectedVal: sel ? sel.value : null,
        hasCanvas: Boolean(canvas),
        textLen: text.length,
        hasTitle: text.includes('Sóng dừng trên dây Lecher'),
        isFallback: text.includes('Chờ Khung 2') || text.includes('mô phỏng mẫu'),
      };
    })()`);
    if (ready?.hasSelector && ready?.hasCanvas && ready?.hasTitle && ready?.textLen > 100) {
      return ready;
    }
    await sleep(200);
  }
  throw new Error('Timed out waiting for Lab01 UI + <canvas> to mount');
}

async function ensureLab01Ready(state, opts) {
  await state.ensureBrowser();
  const mounted = await state.browser.cdp.eval(
    'Boolean(document.querySelector("#lab-selector") && document.querySelector("canvas") && (document.body?.innerText || "").includes("Sóng dừng trên dây Lecher"))'
  );
  if (!mounted) {
    await navigateAndWaitForLab01(state.browser.cdp, state.preview.baseUrl, opts.timeoutMs);
  } else {
    // Close study drawer if left open by a prior check
    await state.browser.cdp.eval(`(() => {
      const closeBtn = document.querySelector('[role="dialog"] button[aria-label="Đóng bảng ôn thi"]');
      if (closeBtn) closeBtn.click();
    })()`);
    await sleep(80);
  }
}

async function clickButtonByPattern(cdp, patternSource, flags = 'i', testId = null) {
  return cdp.eval(`(() => {
    const testId = ${JSON.stringify(testId)};
    if (testId) {
      const byId = document.querySelector('[data-testid="' + testId + '"]');
      if (byId) { byId.click(); return byId.innerText || byId.getAttribute('aria-label') || testId; }
    }
    const re = new RegExp(${JSON.stringify(patternSource)}, ${JSON.stringify(flags)});
    const btns = Array.from(document.querySelectorAll('button, [role="button"]'));
    const target = btns.find((b) => {
      const txt = (b.innerText || b.textContent || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '');
      return re.test(txt) && !b.disabled;
    });
    if (!target) return null;
    target.click();
    return (target.innerText || target.getAttribute('aria-label') || '').trim();
  })()`);
}

async function setControlValue(cdp, { testId, labelPattern, minVal, maxVal, value }) {
  const res = await cdp.eval(`(() => {
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    let input = ${testId ? `document.querySelector('[data-testid="${testId}"]')` : 'null'};
    if (!input) {
      const re = new RegExp(${JSON.stringify(labelPattern)}, 'i');
      const candidates = Array.from(document.querySelectorAll('input[type="range"], input[type="number"]'));
      for (const el of candidates) {
        const min = Number(el.min);
        const max = Number(el.max);
        const label = (el.getAttribute('aria-label') || '') + ' ' + (el.closest('label,div')?.innerText || '');
        const matchRange = ${minVal !== undefined ? `min === ${minVal} && max === ${maxVal}` : 'true'};
        if (matchRange && re.test(label)) { input = el; break; }
      }
    }
    if (!input) return { found: false };
    nativeSetter.call(input, String(${JSON.stringify(value)}));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return { found: true, valueAfter: Number(input.value), min: Number(input.min), max: Number(input.max) };
  })()`);
  await sleep(60);
  if (res?.found) {
    const reRead = await cdp.eval(`(() => {
      let input = ${testId ? `document.querySelector('[data-testid="${testId}"]')` : 'null'};
      if (!input) {
        const re = new RegExp(${JSON.stringify(labelPattern)}, 'i');
        const candidates = Array.from(document.querySelectorAll('input[type="range"], input[type="number"]'));
        for (const el of candidates) {
          const min = Number(el.min);
          const max = Number(el.max);
          const label = (el.getAttribute('aria-label') || '') + ' ' + (el.closest('label,div')?.innerText || '');
          const matchRange = ${minVal !== undefined ? `min === ${minVal} && max === ${maxVal}` : 'true'};
          if (matchRange && re.test(label)) { input = el; break; }
        }
      }
      return input ? Number(input.value) : null;
    })()`);
    if (reRead !== null) res.valueAfter = reRead;
  }
  return res;
}

async function readMetersAndStatus(cdp) {
  return cdp.eval(`(() => {
    const bodyText = document.body.innerText || '';
    const badges = ['Ổn định', 'Mất tín hiệu', 'Quá thang', 'Đảo cực', 'Nhiễu / Sai chốt']
      .filter((b) => bodyText.includes(b));

    const analogReadings = [];
    const analogSvgs = Array.from(document.querySelectorAll('svg[viewBox="0 0 240 130"]'));
    for (const svg of analogSvgs) {
      const card = svg.closest('.rounded-xl');
      if (!card) continue;
      const readoutEl = Array.from(card.querySelectorAll('.font-mono')).find((el) => {
        const t = (el.innerText || '').trim();
        return t === '---' || t === 'OL' || /^-?\\d+(?:[.,]\\d+)?/.test(t);
      });
      if (readoutEl) {
        const raw = (readoutEl.innerText || '').trim();
        const m = raw.match(/^(-?\\d+(?:[.,]\\d+)?)/);
        if (m) analogReadings.push({ raw, num: Number(m[1].replace(',', '.')), kind: 'analog' });
      }
    }

    const digitalReadings = [];
    const digitalEls = Array.from(document.querySelectorAll('.text-2xl.font-mono'));
    for (const el of digitalEls) {
      const raw = (el.innerText || '').trim();
      const m = raw.match(/^(-?\\d+(?:[.,]\\d+)?)/);
      if (m) digitalReadings.push({ raw, num: Number(m[1].replace(',', '.')), kind: 'digital' });
    }

    const allDash = Array.from(document.querySelectorAll('.font-mono')).some(
      (el) => (el.innerText || '').trim() === '---'
    );
    const numericReadings = [...analogReadings, ...digitalReadings];

    return {
      badges,
      hasDash: allDash,
      analogReadings,
      digitalReadings,
      numericReadings,
      bodyText,
    };
  })()`);
}

async function runTier1(rec, opts, state) {
  await rec.runCheck('T1-01', 'Clean production build & dist/exports/*.pdf output', async () => {
    if (!opts.skipBuild) {
      const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
      const res = spawnSync(process.execPath, [viteBin, 'build'], {
        cwd: ROOT,
        encoding: 'utf-8',
      });
      assert(res.status === 0, `vite build failed (${res.status}): ${res.stderr || res.stdout}`);
    }
    const distIndex = path.join(ROOT, 'dist', 'index.html');
    assert(fs.existsSync(distIndex), 'dist/index.html missing');
    for (const name of PDF_NAMES) {
      const srcPdf = path.join(ROOT, 'exports', name);
      const distPdf = path.join(ROOT, 'dist', 'exports', name);
      assert(fs.existsSync(srcPdf), `Missing exports/${name}`);
      assert(fs.existsSync(distPdf), `Missing dist/exports/${name}`);
      assert(
        fs.statSync(srcPdf).size === fs.statSync(distPdf).size,
        `Size mismatch between exports/${name} and dist/exports/${name}`
      );
    }
    return opts.skipBuild ? 'verified dist/ with --skip-build' : 'vite build exit 0 + 3 PDFs in dist/exports/';
  });

  await rec.runCheck('T1-02', 'Verify 3 exported PDFs (structure, TNR 16pt, zero error, locked data)', async () => {
    const { status, parsed, stderr } = runVerifyPdfsJson();
    state.pdfVerify = parsed;
    assert(
      status === 0 && parsed?.allPassed === true,
      `verify_pdfs.py failed: ${stderr || JSON.stringify(parsed?.pdfs?.map((p) => p.errors))}`
    );
    return `${parsed.pdfs.length} PDFs verified`;
  });

  await rec.runCheck('T1-03', 'Specs, PROJECT_STATE.md, HTML 299 792 458 & Lab01 registration', async () => {
    const psPath = path.join(ROOT, 'shared_state', 'PROJECT_STATE.md');
    const oralPath = path.join(ROOT, 'specs', 'oral_exam_review.md');
    const htmlPath = path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.html');
    const lab01Path = path.join(ROOT, 'src', 'labs', 'Lab01.jsx');

    assert(fs.existsSync(lab01Path), 'Missing src/labs/Lab01.jsx');
    const psText = fs.readFileSync(psPath, 'utf-8');
    const lab01Line = psText.split(/\r?\n/).find((l) => l.includes('`lab_01`')) || '';
    assert(
      lab01Line && !/Chưa bắt đầu|Chờ dựng|chờ đồng bộ/i.test(lab01Line),
      `PROJECT_STATE.md lab_01 row still marks incomplete stages: "${lab01Line}"`
    );

    const oralText = fs.readFileSync(oralPath, 'utf-8').replace(/\{,\}/g, ',');
    for (const tok of ['433,92', '65,3', '66,3', '69,09', '88,20']) {
      assert(
        oralText.includes(tok) || oralText.includes(tok.replace(',', '.')),
        `specs/oral_exam_review.md missing ${tok}`
      );
    }
    assert(/8\s*[–-]\s*13\s*cm/i.test(oralText), 'specs/oral_exam_review.md missing 8–13 cm dark-zone note');

    const htmlText = fs.readFileSync(htmlPath, 'utf-8');
    assert(
      /299(?:\s|&nbsp;|\u00a0)+792(?:\s|&nbsp;|\u00a0)+458/.test(htmlText),
      'HTML missing "299 792 458" spacing'
    );
    assert(!htmlText.includes('299.792.458'), 'HTML still contains old "299.792.458" format');
    return 'PROJECT_STATE, oral_exam_review, HTML spacing & Lab01.jsx verified';
  });

  await rec.runCheck('T1-04', 'Boot Lab01 in headless Chrome via vite preview with zero errors', async () => {
    await state.ensureBrowser();
    const boot = await navigateAndWaitForLab01(state.browser.cdp, state.preview.baseUrl, opts.timeoutMs);
    assert(boot.selectedVal === 'lab_01', `Expected default #lab-selector=lab_01, got ${boot.selectedVal}`);
    assert(!boot.isFallback, 'App rendered BenchPreviewLab fallback instead of Lab01');

    const box = await state.browser.cdp.eval(`(() => {
      const c = document.querySelector('canvas');
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { width: r.width, height: r.height };
    })()`);
    assert(box && box.width > 200 && box.height > 200, `Invalid <canvas> dimensions: ${JSON.stringify(box)}`);
    assert(state.browser.runtimeErrors.length === 0, `Uncaught page errors: ${state.browser.runtimeErrors.join('; ')}`);
    assert(state.browser.consoleErrors.length === 0, `Console errors: ${state.browser.consoleErrors.join('; ')}`);
    assert(state.browser.httpErrors.length === 0, `HTTP >=400 responses: ${state.browser.httpErrors.join('; ')}`);
    return `canvas ${Math.round(box.width)}x${Math.round(box.height)}, 0 errors`;
  });
}

async function runTier2(rec, opts, state) {
  await rec.runCheck('T2-01', '100% locked raw & regression data cross-check across specs, PDFs, code & HUD', async () => {
    const simPath = path.join(ROOT, 'specs', 'lab_01_sim.json');
    const mdPath = path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.md');
    const studyPath = path.join(ROOT, 'src', 'data', 'lab01StudyData.js');
    const lab01Path = path.join(ROOT, 'src', 'labs', 'Lab01.jsx');

    for (const p of [simPath, mdPath, studyPath, lab01Path]) {
      assert(fs.existsSync(p), `Missing required file: ${path.relative(ROOT, p)}`);
    }

    const simText = fs.readFileSync(simPath, 'utf-8');
    const mdText = fs.readFileSync(mdPath, 'utf-8');
    const studyText = fs.readFileSync(studyPath, 'utf-8');
    const lab01Text = fs.readFileSync(lab01Path, 'utf-8');

    const allGroups = [...LOCKED_BANG2_GROUPS, ...LOCKED_BANG3_GROUPS, ...LOCKED_RESULTS_GROUPS];
    for (const [label, txt] of [
      ['lab_01_sim.json', simText],
      ['lab_01_bao_cao_hoan_chinh.md', mdText],
      ['lab01StudyData.js', studyText],
    ]) {
      const missing = containsAnyGroup(txt, allGroups);
      assert(missing.length === 0, `${label} missing locked values: ${missing.join(', ')}`);
      assert(txt.includes('không hình thành sóng đứng'), `${label} missing Trường hợp 3 note`);
    }

    const lab01HasInlineOrImport =
      /lab01StudyData|labSpec/i.test(lab01Text) || containsAnyGroup(lab01Text, LOCKED_BANG2_GROUPS).length === 0;
    assert(lab01HasInlineOrImport, 'Lab01.jsx neither references lab01StudyData/labSpec nor contains locked Bảng 2 data');

    const pdfRes = state.pdfVerify || runVerifyPdfsJson().parsed;
    assert(pdfRes?.allPassed === true, 'PDF verification failed during locked data cross-check');

    await ensureLab01Ready(state, opts);
    const hudText = await state.browser.cdp.eval('document.body.innerText');
    const hudMissing = containsAnyGroup(hudText, [...LOCKED_BANG2_GROUPS, ...LOCKED_BANG3_GROUPS]);
    assert(hudMissing.length === 0, `Rendered Lab01 HUD missing locked table values: ${hudMissing.join(', ')}`);

    await clickButtonByPattern(state.browser.cdp, 'Ôn thi 8 mục');
    await sleep(200);
    await clickButtonByPattern(state.browser.cdp, 'Báo cáo đã sửa');
    await sleep(200);
    const reportText = await state.browser.cdp.eval('document.querySelector("article.report-paper")?.innerText || ""');
    const repMissing = containsAnyGroup(reportText, allGroups);
    assert(repMissing.length === 0, `Rendered Report tab missing locked values: ${repMissing.join(', ')}`);
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');

    return '100% locked data verified across JSON, MD, PDFs, studyData, HUD & Report';
  });

  await rec.runCheck('T2-02', 'Static dual-layer \\berror\\b scan (docs, HTML, JSON, JS/JSX Vietnamese literals)', async () => {
    const docPaths = [
      path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.md'),
      path.join(ROOT, 'specs', 'lab_01_audit.md'),
      path.join(ROOT, 'specs', 'oral_exam_review.md'),
      path.join(ROOT, 'specs', 'oral_exam_style_hus.md'),
    ];
    for (const p of docPaths) {
      assert(fs.existsSync(p), `Missing doc: ${path.relative(ROOT, p)}`);
      const txt = fs.readFileSync(p, 'utf-8');
      const m = txt.match(/\berror\b/gi);
      assert(!m, `${path.basename(p)} contains forbidden word "error": ${m?.length}`);
    }

    const htmlVis = stripHtmlVisibleText(
      fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.html'), 'utf-8')
    );
    assert(!/\berror\b/i.test(htmlVis), 'lab_01_bao_cao_hoan_chinh.html visible text contains "error"');

    const simJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_sim.json'), 'utf-8'));
    const proseStrings = collectJsonProseStrings(simJson);
    const simErrs = proseStrings.filter((s) => /\berror\b/i.test(s));
    assert(simErrs.length === 0, `lab_01_sim.json prose contains "error": ${simErrs.join(' | ')}`);

    const codeFiles = [
      path.join(ROOT, 'src', 'data', 'lab01StudyData.js'),
      path.join(ROOT, 'src', 'labs', 'Lab01.jsx'),
      path.join(ROOT, 'src', 'components', 'hud', 'OralExamTrainer.jsx'),
      path.join(ROOT, 'src', 'components', 'hud', 'LabStudyDrawer.jsx'),
    ];
    for (const f of codeFiles) {
      assert(fs.existsSync(f), `Missing source file for terminology scan: ${path.relative(ROOT, f)}`);
      const v = scanJsxFileForVietnameseErrorWord(f);
      assert(v.length === 0, `${path.basename(f)} has Vietnamese UI string containing "error": ${v.join(' | ')}`);
    }
    return '0 \\berror\\b violations across docs, specs & Vietnamese literals';
  });

  await rec.runCheck('T2-03', 'Runtime DOM \\berror\\b scan across HUD, faults, drawer tabs & oral feedback', async () => {
    await ensureLab01Ready(state, opts);

    const checkNoErrorWord = async (ctx) => {
      const txt = await state.browser.cdp.eval('document.body.innerText || ""');
      const m = txt.match(/.{0,20}\berror\b.{0,20}/i);
      assert(!m, `Rendered DOM (${ctx}) contains standalone word "error": "${m?.[0]}"`);
    };

    await checkNoErrorWord('initial HUD');
    await clickButtonByPattern(state.browser.cdp, 'Tạo sự cố', 'i', 'btn-trigger-fault');
    await sleep(150);
    await checkNoErrorWord('active fault HUD');
    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(100);
    await clickButtonByPattern(state.browser.cdp, 'Ôn thi 8 mục');
    await sleep(150);
    await checkNoErrorWord('drawer tab 8 items');
    await clickButtonByPattern(state.browser.cdp, 'Báo cáo đã sửa');
    await sleep(150);
    await checkNoErrorWord('drawer tab report');
    await clickButtonByPattern(state.browser.cdp, 'Vấn đáp');
    await sleep(150);
    await checkNoErrorWord('drawer tab oral');
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    return '0 standalone "error" occurrences in rendered DOM';
  });

  await rec.runCheck('T2-04', 'Boundary physics (short/open at 88.20 & 0.00, coilAngle 0 vs 90, freq bounds, power/cw off)', async () => {
    await ensureLab01Ready(state, opts);

    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(150);

    await clickButtonByPattern(state.browser.cdp, 'Đoản mạch|Ngắn mạch', 'i', 'mode-short');
    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 88.2 });
    await sleep(150);

    await clickButtonByPattern(state.browser.cdp, 'Đầu dò dòng|Cuộn cảm', 'i', 'probe-current');
    await sleep(150);
    const shortCurrentEnd = await readMetersAndStatus(state.browser.cdp);
    assert(shortCurrentEnd.numericReadings.length > 0 && !shortCurrentEnd.hasDash, 'Expected active reading in short+current@88.20');

    await clickButtonByPattern(state.browser.cdp, 'Đầu dò (điện )?áp|Hai chân', 'i', 'probe-voltage');
    await sleep(150);
    const shortVoltageEnd = await readMetersAndStatus(state.browser.cdp);
    assert(shortVoltageEnd.numericReadings.length > 0, 'Expected reading in short+voltage@88.20');

    const curValShort = shortCurrentEnd.numericReadings[0].num;
    const voltValShort = shortVoltageEnd.numericReadings[0].num;
    assert(curValShort > voltValShort, `Short@88.20 expected current (${curValShort}) > voltage (${voltValShort})`);

    await clickButtonByPattern(state.browser.cdp, 'Hở mạch', 'i', 'mode-open');
    await sleep(150);
    const openVoltageEnd = await readMetersAndStatus(state.browser.cdp);
    await clickButtonByPattern(state.browser.cdp, 'Đầu dò dòng|Cuộn cảm', 'i', 'probe-current');
    await sleep(150);
    const openCurrentEnd = await readMetersAndStatus(state.browser.cdp);
    const curValOpen = openCurrentEnd.numericReadings[0].num;
    const voltValOpen = openVoltageEnd.numericReadings[0].num;
    assert(voltValOpen > curValOpen, `Open@88.20 expected voltage (${voltValOpen}) > current (${curValOpen})`);

    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 0 });
    await sleep(120);
    const atZero = await readMetersAndStatus(state.browser.cdp);
    assert(atZero.numericReadings.every((r) => Number.isFinite(r.num)), 'Non-finite reading at s_cm=0');

    await clickButtonByPattern(state.browser.cdp, 'Đoản mạch|Ngắn mạch', 'i', 'mode-short');
    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 88.2 });
    const angleSet0 = await setControlValue(state.browser.cdp, { labelPattern: 'Góc cuộn|coilAngle|Góc đặt', minVal: 0, maxVal: 90, value: 0 });
    assert(angleSet0.found, 'Missing coilAngleDeg (0..90) control');
    await sleep(150);
    const angle0 = await readMetersAndStatus(state.browser.cdp);
    await setControlValue(state.browser.cdp, { labelPattern: 'Góc cuộn|coilAngle|Góc đặt', minVal: 0, maxVal: 90, value: 90 });
    await sleep(150);
    const angle90 = await readMetersAndStatus(state.browser.cdp);
    assert(
      angle0.numericReadings[0].num < 0.15 && angle90.numericReadings[0].num > angle0.numericReadings[0].num,
      `coilAngle=0 (${angle0.numericReadings[0].num}) did not collapse compared to 90 (${angle90.numericReadings[0].num})`
    );

    const f430 = await setControlValue(state.browser.cdp, { labelPattern: 'Tần số|freq|MHz', minVal: 430, maxVal: 440, value: 430 });
    assert(f430.found, 'Missing freqMHz (430..440) control');
    await setControlValue(state.browser.cdp, { labelPattern: 'Tần số|freq|MHz', minVal: 430, maxVal: 440, value: 440 });
    await setControlValue(state.browser.cdp, { labelPattern: 'Tần số|freq|MHz', minVal: 430, maxVal: 440, value: 433.92 });

    const toggledPower = await clickButtonByPattern(state.browser.cdp, 'Nguồn 220V|Công tắc nguồn|Bật nguồn', 'i', 'toggle-power-220v');
    assert(toggledPower, 'Missing 220V power toggle button');
    await sleep(150);
    const powOff = await readMetersAndStatus(state.browser.cdp);
    assert(powOff.hasDash || powOff.badges.includes('Mất tín hiệu'), 'Power off did not produce --- / Mất tín hiệu');
    await clickButtonByPattern(state.browser.cdp, 'Nguồn 220V|Công tắc nguồn|Bật nguồn', 'i', 'toggle-power-220v');
    await sleep(120);

    return 'all physics boundary transitions verified';
  });

  await rec.runCheck('T2-05', 'Boundary input clamping for s_cm [0..88.2], freqMHz [430..440], coilAngle [0..90]', async () => {
    await ensureLab01Ready(state, opts);
    const sLow = await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: -15 });
    const sHigh = await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 150 });
    const fLow = await setControlValue(state.browser.cdp, { labelPattern: 'Tần số|freq|MHz', minVal: 430, maxVal: 440, value: 300 });
    const fHigh = await setControlValue(state.browser.cdp, { labelPattern: 'Tần số|freq|MHz', minVal: 430, maxVal: 440, value: 600 });
    const aLow = await setControlValue(state.browser.cdp, { labelPattern: 'Góc cuộn|coilAngle|Góc đặt', minVal: 0, maxVal: 90, value: -30 });
    const aHigh = await setControlValue(state.browser.cdp, { labelPattern: 'Góc cuộn|coilAngle|Góc đặt', minVal: 0, maxVal: 90, value: 180 });

    assert(sLow.found && sLow.valueAfter >= 0 && sHigh.valueAfter <= 88.2, `s_cm failed clamping: ${JSON.stringify([sLow, sHigh])}`);
    assert(fLow.found && fLow.valueAfter >= 430 && fHigh.valueAfter <= 440, `freqMHz failed clamping: ${JSON.stringify([fLow, fHigh])}`);
    assert(aLow.found && aLow.valueAfter >= 0 && aHigh.valueAfter <= 90, `coilAngle failed clamping: ${JSON.stringify([aLow, aHigh])}`);
    return 's_cm [0..88.2], freqMHz [430..440], coilAngle [0..90] clamped';
  });
}

async function runTier3(rec, opts, state) {
  await rec.runCheck('T3-01', 'Live HTTP GET /exports/*.pdf returns 200, application/pdf & exact bytes', async () => {
    await state.ensurePreview();
    for (const name of PDF_NAMES) {
      const url = `${state.preview.baseUrl}/exports/${name}`;
      const resp = await fetch(url);
      assert(resp.status === 200, `GET ${url} returned HTTP ${resp.status}`);
      const ct = resp.headers.get('content-type') || '';
      assert(ct.toLowerCase().includes('application/pdf'), `GET ${url} content-type "${ct}" is not application/pdf`);
      const fetched = Buffer.from(await resp.arrayBuffer());
      const disk = fs.readFileSync(path.join(ROOT, 'exports', name));
      assert(fetched.subarray(0, 5).toString('ascii') === '%PDF-', `${name} missing %PDF- header`);
      assert(Buffer.compare(fetched, disk) === 0, `${name} HTTP response bytes differ from exports/${name}`);
    }
    return '3/3 HTTP 200 exact byte-for-byte matches';
  });

  await rec.runCheck('T3-02', 'Default lab_01, 5 camera presets, wire removal -> --- & restore via Nối chuẩn mẫu', async () => {
    await ensureLab01Ready(state, opts);

    const selVal = await state.browser.cdp.eval('document.querySelector("#lab-selector")?.value');
    assert(selVal === 'lab_01', `Expected #lab-selector=lab_01, got ${selVal}`);

    const presets = ['Toàn cảnh', 'Máy phát UHF', 'Dây Lecher', 'Đầu cuối', 'Cận cảnh'];
    for (const label of presets) {
      const clicked = await clickButtonByPattern(state.browser.cdp, label);
      assert(clicked, `Missing camera preset button matching "${label}"`);
      await sleep(80);
    }

    const cleared = await clickButtonByPattern(state.browser.cdp, 'Tháo.*dây|Xóa.*dây', 'i', 'btn-clear-wires');
    assert(cleared, 'Missing wire removal/clear button');
    await sleep(180);
    const openState = await readMetersAndStatus(state.browser.cdp);
    assert(openState.hasDash || openState.badges.includes('Mất tín hiệu'), 'Removing wires did not trigger --- / Mất tín hiệu');

    const restored = await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    assert(restored, 'Missing standard wiring button');
    await sleep(180);
    const restoredState = await readMetersAndStatus(state.browser.cdp);
    assert(!restoredState.hasDash && restoredState.badges.includes('Ổn định'), 'Standard wiring did not restore Ổn định');
    return '5 presets + wire disconnect/restore verified';
  });

  await rec.runCheck('T3-03', '3 action buttons (Nối chuẩn mẫu, Nhiễu & sai số, Tạo sự cố) update HUD & warnings', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(120);
    const clean = await readMetersAndStatus(state.browser.cdp);
    assert(clean.badges.includes('Ổn định'), 'Expected Ổn định after Nối chuẩn mẫu');

    const noiseBtn = await clickButtonByPattern(state.browser.cdp, 'Nhiễu\\s*&\\s*sai số', 'i', 'btn-toggle-noise');
    assert(noiseBtn, 'Missing "Nhiễu & sai số thực tế" button');
    await sleep(150);

    const faultBtn = await clickButtonByPattern(state.browser.cdp, 'Tạo sự cố', 'i', 'btn-trigger-fault');
    assert(faultBtn, 'Missing "Tạo sự cố trên lab" button');
    await sleep(180);
    const faultState = await readMetersAndStatus(state.browser.cdp);
    assert(
      faultState.badges.some((b) => b !== 'Ổn định') || /cảnh báo|sự cố|lỏng|chạm|song song|tay người/i.test(faultState.bodyText),
      'Triggering fault did not change status badge or display circuit fault warning'
    );

    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(120);
    return 'all 3 action buttons verified';
  });

  await rec.runCheck('T3-04', 'Read-only locked Bảng 2 & Bảng 3 + Trường hợp 3 in 2D HUD', async () => {
    await ensureLab01Ready(state, opts);
    const tableAudit = await state.browser.cdp.eval(`(() => {
      const tables = Array.from(document.querySelectorAll('table'));
      const lockedTables = tables.filter((t) => {
        const txt = t.innerText || '';
        return txt.includes('5,30') || txt.includes('5.30') || txt.includes('9,85') || txt.includes('9.85');
      });
      const editableCount = lockedTables.reduce((acc, t) => {
        return acc + t.querySelectorAll('input, textarea, [contenteditable="true"]').length;
      }, 0);
      return {
        lockedTableCount: lockedTables.length,
        editableCount,
        combinedText: lockedTables.map((t) => t.innerText).join('\\n'),
        hasCase3: (document.body.innerText || '').includes('không hình thành sóng đứng'),
      };
    })()`);
    assert(tableAudit.lockedTableCount >= 2, `Expected >=2 locked tables in HUD, found ${tableAudit.lockedTableCount}`);
    assert(tableAudit.editableCount === 0, `Locked tables contain ${tableAudit.editableCount} editable elements`);
    assert(tableAudit.hasCase3, 'HUD missing Trường hợp 3 observation');
    const missing2 = containsAnyGroup(tableAudit.combinedText, LOCKED_BANG2_GROUPS);
    const missing3 = containsAnyGroup(tableAudit.combinedText, LOCKED_BANG3_GROUPS);
    assert(missing2.length === 0 && missing3.length === 0, `Missing locked cells: ${[...missing2, ...missing3].join(', ')}`);
    return `${tableAudit.lockedTableCount} read-only locked tables verified`;
  });

  await rec.runCheck('T3-05', 'Recharts SVG scatter + dashed trendline + integer ticks 0..100 + R²', async () => {
    await ensureLab01Ready(state, opts);
    const chartAudit = await state.browser.cdp.eval(`(() => {
      const containers = Array.from(document.querySelectorAll('.recharts-responsive-container'));
      const svgs = containers.map((c) => c.querySelector('svg')).filter(Boolean);
      const dashedLines = svgs.flatMap((s) => Array.from(s.querySelectorAll('path[stroke-dasharray], line[stroke-dasharray]')));
      const scatterDots = svgs.flatMap((s) => Array.from(s.querySelectorAll('.recharts-scatter-symbol, circle')));
      const tickTexts = svgs.flatMap((s) =>
        Array.from(s.querySelectorAll('.recharts-yAxis .recharts-cartesian-axis-tick-value')).map((t) => t.textContent?.trim())
      );
      const bodyText = document.body.innerText || '';
      return {
        containerCount: containers.length,
        svgCount: svgs.length,
        dashedCount: dashedLines.length,
        scatterDotCount: scatterDots.length,
        tickTexts,
        hasR2: /R²\\s*=\\s*0[.,]999[78]/.test(bodyText),
      };
    })()`);
    assert(chartAudit.svgCount >= 2, `Expected >=2 Recharts SVGs (wave + S̄(N)), found ${chartAudit.svgCount}`);
    assert(chartAudit.dashedCount >= 1, 'Missing dashed regression trendline');
    assert(chartAudit.scatterDotCount >= 6, `Expected scatter points on S̄(N) chart, found ${chartAudit.scatterDotCount}`);
    assert(
      chartAudit.tickTexts.some((t) => t === '100') && chartAudit.tickTexts.some((t) => t === '0'),
      `Expected integer Y ticks 0..100, got ${JSON.stringify(chartAudit.tickTexts)}`
    );
    assert(chartAudit.hasR2, 'Missing R² equation badge on regression chart');
    return `${chartAudit.svgCount} charts, dashed trendline & integer ticks verified`;
  });

  await rec.runCheck('T3-06', 'LabStudyDrawer: 8 items, TNR 16px report via getComputedStyle & 3 PDF download links', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, 'Ôn thi 8 mục');
    await sleep(200);

    const eightInfo = await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return null;
      const headings = Array.from(dlg.querySelectorAll('h3')).map((h) => h.innerText.trim());
      return { headings };
    })()`);
    assert(eightInfo && eightInfo.headings.length === 8, `Expected 8 study sections, got ${eightInfo?.headings?.length}`);

    await clickButtonByPattern(state.browser.cdp, 'Báo cáo đã sửa');
    await sleep(200);

    const reportInfo = await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      const art = dlg?.querySelector('article.report-paper');
      if (!art) return null;
      const cs = window.getComputedStyle(art);
      const links = Array.from(dlg.querySelectorAll('a[href$=".pdf"], a[download]')).map((a) => ({
        href: a.getAttribute('href'),
        fullHref: a.href,
        download: a.getAttribute('download'),
        text: (a.innerText || '').trim(),
      }));
      return {
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        textLen: (art.innerText || '').trim().length,
        links,
      };
    })()`);

    assert(reportInfo && reportInfo.textLen > 500, 'Report tab content missing or too short');
    assert(/Times New Roman/i.test(reportInfo.fontFamily), `Expected Times New Roman, got "${reportInfo.fontFamily}"`);
    assert(reportInfo.fontSize === '16px', `Expected fontSize 16px, got "${reportInfo.fontSize}"`);
    for (const name of PDF_NAMES) {
      assert(
        reportInfo.links.some((l) => l.href?.includes(name) && l.download !== null),
        `Missing <a download> link for ${name}`
      );
    }
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    return `8 items, TNR ${reportInfo.fontSize}, 3 <a download> PDF links`;
  });

  await rec.runCheck('T3-07', 'OralExamTrainer: 5/3-tier questions, local rubric without API key, BYOK UI & copyable prompt', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, 'Ôn thi 8 mục');
    await sleep(150);
    await clickButtonByPattern(state.browser.cdp, 'Vấn đáp');
    await sleep(200);

    const uiCheck = await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return null;
      const txt = dlg.innerText || '';
      const hasTextarea = Boolean(dlg.querySelector('textarea'));
      const hasApiInput = Boolean(dlg.querySelector('input[type="password"], input[placeholder*="API" i], input[placeholder*="key" i], [data-testid="oral-byok-key"]'));
      const hasProvider = /Gemini/i.test(txt) && /OpenAI/i.test(txt);
      const hasCopyPrompt = Array.from(dlg.querySelectorAll('button')).some((b) => /prompt|hệ thống/i.test(b.innerText || ''));
      return { hasTextarea, hasApiInput, hasProvider, hasCopyPrompt, txtLen: txt.length };
    })()`);

    assert(uiCheck?.hasTextarea, 'OralExamTrainer missing student answer textarea');
    assert(uiCheck?.hasApiInput && uiCheck?.hasProvider, 'OralExamTrainer missing BYOK Gemini/OpenAI API key UI');
    assert(uiCheck?.hasCopyPrompt, 'OralExamTrainer missing copyable system prompt button');

    await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      const ta = dlg.querySelector('[data-testid="oral-answer-input"], textarea');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
      setter.call(ta, 'Em đo thấy đèn tắt rồi ghi số lại.');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      ta.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    await sleep(100);
    const submitted = await clickButtonByPattern(state.browser.cdp, 'Chấm|Kiểm tra|Đánh giá|Nộp bài', 'i', 'oral-submit-local');
    assert(submitted, 'Missing local rubric submit button in OralExamTrainer');
    await sleep(150);

    const feedback = await state.browser.cdp.eval('document.querySelector("[role=\\"dialog\\"]")?.innerText || ""');
    assert(/thiếu|cần bổ sung/i.test(feedback), 'Local rubric did not flag missing required concepts');
    assert(/bẫy|lỗi/i.test(feedback), 'Local rubric did not surface HUS trap');
    assert(/gợi ý|trả lời/i.test(feedback), 'Local rubric did not provide natural student answer suggestion');
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    return 'local rubric + BYOK UI + copyable prompt verified';
  });

  await rec.runCheck('T3-08', 'Active 3D fault launches OralExamTrainer primed with active fault context', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, 'Tạo sự cố', 'i', 'btn-trigger-fault');
    await sleep(150);
    const drillBtn = await clickButtonByPattern(state.browser.cdp, 'Vấn đáp sự cố|Hỏi đáp sự cố|Ôn sự cố', 'i', 'btn-oral-from-fault');
    assert(drillBtn, 'Missing HUD button to launch Oral Exam from active 3D fault');
    await sleep(200);

    const dlgState = await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return null;
      const txt = dlg.innerText || '';
      return {
        isOpen: true,
        hasTextarea: Boolean(dlg.querySelector('textarea')),
        hasFaultContext: /sự cố|cảnh báo|điện dung|song song|lỏng|cầu nối|chập|sai chốt/i.test(txt),
      };
    })()`);
    assert(dlgState?.isOpen && dlgState?.hasTextarea && dlgState?.hasFaultContext, `Fault-linked Oral Exam did not open primed: ${JSON.stringify(dlgState)}`);
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(120);
    return 'fault-to-oral-exam context wiring verified';
  });

  await rec.runCheck('T3-09', 'Responsive layout at 375x812 (mobile) and 1440x900 (desktop)', async () => {
    await state.ensureBrowser();
    await navigateAndWaitForLab01(state.browser.cdp, state.preview.baseUrl, opts.timeoutMs, { width: 1440, height: 900 });
    const desk = await state.browser.cdp.eval('({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })');
    assert(desk.sw <= desk.iw, `Desktop horizontal overflow: scrollWidth=${desk.sw} > innerWidth=${desk.iw}`);

    await state.browser.cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sleep(200);
    await clickButtonByPattern(state.browser.cdp, 'Đồng hồ.*HUD');
    await sleep(150);
    const mobHud = await state.browser.cdp.eval('({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, hasTable: Boolean(document.querySelector("table")) })');
    assert(mobHud.sw <= mobHud.iw, `Mobile HUD horizontal overflow: scrollWidth=${mobHud.sw} > innerWidth=${mobHud.iw}`);
    assert(mobHud.hasTable, 'Mobile HUD switch did not reveal data tables');

    await clickButtonByPattern(state.browser.cdp, 'Bàn thí nghiệm 3D');
    await sleep(150);
    const mob3d = await state.browser.cdp.eval('({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })');
    assert(mob3d.sw <= mob3d.iw, `Mobile 3D horizontal overflow: scrollWidth=${mob3d.sw} > innerWidth=${mob3d.iw}`);

    await state.browser.cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    return '0 overflow on 375x812 & 1440x900';
  });
}

async function runTier4(rec, opts, state) {
  await rec.runCheck('T4-01', 'Workflow 1: Standard wiring -> sweep short & open & matched -> live charts respond', async () => {
    await state.ensureBrowser();
    await navigateAndWaitForLab01(state.browser.cdp, state.preview.baseUrl, opts.timeoutMs);
    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(120);

    await clickButtonByPattern(state.browser.cdp, 'Đoản mạch|Ngắn mạch', 'i', 'mode-short');
    await clickButtonByPattern(state.browser.cdp, 'Đầu dò dòng|Cuộn cảm', 'i', 'probe-current');
    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 7.0 });
    await sleep(120);
    const shortNode = await readMetersAndStatus(state.browser.cdp);

    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 23.05 });
    await sleep(120);
    const shortAntinode = await readMetersAndStatus(state.browser.cdp);
    assert(
      shortAntinode.numericReadings[0].num > shortNode.numericReadings[0].num,
      `Short current antinode@23.05 (${shortAntinode.numericReadings[0].num}) should exceed node@7.00 (${shortNode.numericReadings[0].num})`
    );

    await clickButtonByPattern(state.browser.cdp, 'Hở mạch', 'i', 'mode-open');
    await sleep(120);
    const openAt23 = await readMetersAndStatus(state.browser.cdp);
    assert(openAt23.numericReadings.length > 0, 'Missing reading in open mode');

    await clickButtonByPattern(state.browser.cdp, 'Điện trở|Phối hợp|R = Z', 'i', 'mode-matched');
    await sleep(120);
    const matched7 = await readMetersAndStatus(state.browser.cdp);
    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 23.05 });
    await sleep(120);
    const matched23 = await readMetersAndStatus(state.browser.cdp);
    assert(matched7.numericReadings[0].num > 0 && matched23.numericReadings[0].num > 0, 'Matched load should remain lit along rail');
    return 'short/open/matched physics workflow verified';
  });

  await rec.runCheck('T4-02', 'Workflow 2: Noise jitter sampling + fault trigger + clean recovery', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await clickButtonByPattern(state.browser.cdp, 'Đoản mạch|Ngắn mạch', 'i', 'mode-short');
    await setControlValue(state.browser.cdp, { labelPattern: 'Vị trí|s_cm|Con trượt|Đầu dò', minVal: 0, maxVal: 88.2, value: 23.05 });
    await sleep(120);

    await clickButtonByPattern(state.browser.cdp, 'Nhiễu\\s*&\\s*sai số', 'i', 'btn-toggle-noise');
    const samples = [];
    for (let i = 0; i < 4; i += 1) {
      await sleep(350);
      const st = await readMetersAndStatus(state.browser.cdp);
      const target = st.digitalReadings[0] || st.numericReadings[0];
      if (target) samples.push(target.num);
    }
    const uniqueSamples = new Set(samples);
    assert(uniqueSamples.size >= 2, `Expected time-varying jitter samples when noise ON, got ${JSON.stringify(samples)}`);

    await clickButtonByPattern(state.browser.cdp, 'Tạo sự cố', 'i', 'btn-trigger-fault');
    await sleep(150);
    const faulted = await readMetersAndStatus(state.browser.cdp);
    assert(faulted.badges.some((b) => b !== 'Ổn định'), 'Fault did not alter meter status');

    await clickButtonByPattern(state.browser.cdp, '(Nối|Kết nối)\\s*chuẩn mẫu', 'i', 'btn-standard-wiring');
    await sleep(150);
    const recovered = await readMetersAndStatus(state.browser.cdp);
    assert(recovered.badges.includes('Ổn định'), 'Standard wiring recovery did not restore Ổn định');
    return `jitter samples ${JSON.stringify(samples)} + fault + recovery`;
  });

  await rec.runCheck('T4-03', 'Workflow 3: Fault-to-Oral-Exam rubric discrimination (incomplete vs complete)', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, 'Tạo sự cố', 'i', 'btn-trigger-fault');
    await sleep(150);
    const drillBtn = await clickButtonByPattern(state.browser.cdp, 'Vấn đáp sự cố|Hỏi đáp sự cố|Ôn sự cố', 'i', 'btn-oral-from-fault');
    assert(drillBtn, 'Missing HUD button to launch Oral Exam from active fault');
    await sleep(200);

    const submitAnswer = async (text) => {
      await state.browser.cdp.eval(`(() => {
        const dlg = document.querySelector('[role="dialog"]');
        const ta = dlg.querySelector('[data-testid="oral-answer-input"], textarea');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
        setter.call(ta, ${JSON.stringify(text)});
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        ta.dispatchEvent(new Event('change', { bubbles: true }));
      })()`);
      await sleep(80);
      await clickButtonByPattern(state.browser.cdp, 'Chấm|Kiểm tra|Đánh giá|Nộp bài', 'i', 'oral-submit-local');
      await sleep(150);
      return state.browser.cdp.eval('document.querySelector("[role=\\"dialog\\"]")?.innerText || ""');
    };

    const fbBad = await submitAnswer('Đèn tối đi.');
    assert(/thiếu/i.test(fbBad) && !/\berror\b/i.test(fbBad), 'Incomplete answer rubric check failed');

    const fbGood = await submitAnswer(
      'Khi chạm tay hoặc đặt vật dẫn gần dây Lecher sẽ tạo điện dung ký sinh và làm nhiễu trường điện từ, gây lệch cộng hưởng và sụt tín hiệu. Cần cầm đúng phần cách điện, kiểm tra cầu nối đoản mạch, chốt cắm 4 mm, góc cuộn cảm vuông góc với dây, và quét hai chiều S1 S2 lấy trung bình (S1+S2)/2 để khử vùng tối 8-13 cm.'
    );
    assert(!/\berror\b/i.test(fbGood), 'Complete answer rubric feedback contained forbidden word "error"');
    const scoreBadMatch = fbBad.match(/(\d+)\s*\/\s*(\d+)/);
    const scoreGoodMatch = fbGood.match(/(\d+)\s*\/\s*(\d+)/);
    if (scoreBadMatch && scoreGoodMatch) {
      assert(
        Number(scoreGoodMatch[1]) > Number(scoreBadMatch[1]),
        `Complete answer score (${scoreGoodMatch[0]}) should exceed incomplete (${scoreBadMatch[0]})`
      );
    }
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    return 'rubric discriminated incomplete vs complete answers';
  });

  await rec.runCheck('T4-04', 'Workflow 4: Report review + fetch all 3 DOM PDF download links + 0 session errors', async () => {
    await ensureLab01Ready(state, opts);
    await clickButtonByPattern(state.browser.cdp, 'Ôn thi 8 mục');
    await sleep(150);
    await clickButtonByPattern(state.browser.cdp, 'Báo cáo đã sửa');
    await sleep(150);

    const domLinks = await state.browser.cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      return Array.from(dlg.querySelectorAll('a[href$=".pdf"]')).map((a) => a.href);
    })()`);
    assert(domLinks.length >= 3, `Expected >=3 PDF links in Report drawer, found ${domLinks.length}`);
    for (const name of PDF_NAMES) {
      const link = domLinks.find((h) => h.includes(name));
      assert(link, `Missing DOM href for ${name}`);
      const resp = await fetch(link);
      assert(resp.status === 200, `DOM link ${link} returned HTTP ${resp.status}`);
      const buf = Buffer.from(await resp.arrayBuffer());
      const disk = fs.readFileSync(path.join(ROOT, 'exports', name));
      assert(Buffer.compare(buf, disk) === 0, `DOM link ${link} bytes mismatch exports/${name}`);
    }
    await clickButtonByPattern(state.browser.cdp, 'Đóng bảng ôn thi');
    assert(state.browser.runtimeErrors.length === 0, `Session runtime errors: ${state.browser.runtimeErrors.join('; ')}`);
    assert(state.browser.consoleErrors.length === 0, `Session console errors: ${state.browser.consoleErrors.join('; ')}`);
    assert(state.browser.httpErrors.length === 0, `Session HTTP errors: ${state.browser.httpErrors.join('; ')}`);
    return '3/3 DOM PDF links verified + 0 session errors';
  });
}

async function runSelfTest(opts) {
  const rec = new TestRecorder();
  let preview = null;
  let browser = null;

  try {
    await rec.runCheck('SELF-01', 'Run verify_pdfs.py --self-test', async () => {
      const py = spawnSync('python', [path.join(__dirname, 'verify_pdfs.py'), '--self-test'], {
        cwd: ROOT,
        encoding: 'utf-8',
      });
      assert(py.status === 0, `verify_pdfs.py --self-test failed: ${py.stderr || py.stdout}`);
      return py.stdout.trim();
    });

    await rec.runCheck('SELF-02', 'Verify locked data & zero \\berror\\b invariants on existing specs/lab_01_*', async () => {
      const simText = fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_sim.json'), 'utf-8');
      const mdText = fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.md'), 'utf-8');
      const htmlText = fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_bao_cao_hoan_chinh.html'), 'utf-8');
      const auditText = fs.readFileSync(path.join(ROOT, 'specs', 'lab_01_audit.md'), 'utf-8');

      for (const [label, txt] of [
        ['lab_01_sim.json', simText],
        ['lab_01_bao_cao_hoan_chinh.md', mdText],
      ]) {
        const missing = containsAnyGroup(txt, [...LOCKED_BANG2_GROUPS, ...LOCKED_BANG3_GROUPS, ...LOCKED_RESULTS_GROUPS]);
        assert(missing.length === 0, `${label} missing locked values: ${missing.join(', ')}`);
      }
      assert(!/\berror\b/i.test(mdText), 'lab_01_bao_cao_hoan_chinh.md contains "error"');
      assert(!/\berror\b/i.test(auditText), 'lab_01_audit.md contains "error"');
      assert(!/\berror\b/i.test(stripHtmlVisibleText(htmlText)), 'lab_01_bao_cao_hoan_chinh.html visible text contains "error"');
      const simProse = collectJsonProseStrings(JSON.parse(simText));
      assert(simProse.every((s) => !/\berror\b/i.test(s)), 'lab_01_sim.json prose contains "error"');
      return 'specs/lab_01_* locked data & zero-error verified';
    });

    await rec.runCheck('SELF-03', 'Smoke-test vite preview + Chrome CDP + Windows cleanup on existing dist/', async () => {
      const port = opts.port || (await getFreePort());
      preview = await startVitePreview(port, opts.timeoutMs);
      browser = await launchChromeSession(opts.timeoutMs);
      await browser.cdp.send('Page.navigate', { url: `${preview.baseUrl}/` });
      await sleep(800);
      const info = await browser.cdp.eval(
        '({ title: document.title, hasRoot: Boolean(document.getElementById("root")), sel: document.querySelector("#lab-selector")?.value })'
      );
      assert(info?.hasRoot && info?.sel === 'lab_01', `Unexpected app boot state: ${JSON.stringify(info)}`);
      return `vite preview :${port} + Chrome CDP ok (title="${info.title}")`;
    });
  } finally {
    if (browser) await browser.close();
    if (preview) killProcessTree(preview.proc);
  }

  const ok = rec.summary();
  return ok ? 0 : 1;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.selfTest) {
    const code = await runSelfTest(opts);
    process.exit(code);
  }

  const rec = new TestRecorder();
  const state = {
    preview: null,
    browser: null,
    pdfVerify: null,
    async ensurePreview() {
      if (!this.preview) {
        const port = opts.port || (await getFreePort());
        this.preview = await startVitePreview(port, opts.timeoutMs);
      }
      return this.preview;
    },
    async ensureBrowser() {
      await this.ensurePreview();
      if (!this.browser) {
        this.browser = await launchChromeSession(opts.timeoutMs);
      }
      return this.browser;
    },
  };

  const cleanup = async () => {
    if (state.browser) {
      const b = state.browser;
      state.browser = null;
      await b.close();
    }
    if (state.preview) {
      const p = state.preview;
      state.preview = null;
      killProcessTree(p.proc);
    }
  };

  process.on('SIGINT', async () => {
    await cleanup();
    process.exit(130);
  });
  process.on('SIGTERM', async () => {
    await cleanup();
    process.exit(143);
  });

  try {
    const runAll = opts.tier === 'all';
    if (runAll || opts.tier === '1') await runTier1(rec, opts, state);
    if (runAll || opts.tier === '2') await runTier2(rec, opts, state);
    if (runAll || opts.tier === '3') await runTier3(rec, opts, state);
    if (runAll || opts.tier === '4') await runTier4(rec, opts, state);
  } finally {
    await cleanup();
  }

  const ok = rec.summary();
  process.exit(ok ? 0 : 1);
}

main().catch((err) => {
  console.error(`[FATAL] ${err?.stack || err}`);
  process.exit(1);
});
