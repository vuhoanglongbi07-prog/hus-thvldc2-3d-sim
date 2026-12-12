import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function run(cmd, opts = {}) {
  execSync(cmd, { cwd: ROOT_DIR, stdio: 'inherit', ...opts });
}

function main() {
  const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
  }).trim();

  const repoName = path.basename(remoteUrl, '.git');
  const basePath = process.env.VITE_BASE_PATH || `/${repoName}/`;
  console.log(`==> Building with VITE_BASE_PATH=${basePath}`);
  run('npm run build', { env: { ...process.env, VITE_BASE_PATH: basePath } });

  // GitHub Pages: tránh Jekyll bỏ qua file và hỗ trợ SPA fallback
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');
  fs.copyFileSync(path.join(DIST_DIR, 'index.html'), path.join(DIST_DIR, '404.html'));

  const tmpRepo = fs.mkdtempSync(path.join(os.tmpdir(), 'hus-gh-pages-'));
  try {
    fs.cpSync(DIST_DIR, tmpRepo, { recursive: true });
    execFileSync('git', ['init', '-b', 'gh-pages'], { cwd: tmpRepo, stdio: 'inherit' });
    execFileSync('git', ['add', '-A'], { cwd: tmpRepo, stdio: 'inherit' });
    execFileSync('git', ['commit', '-m', 'Deploy production build to GitHub Pages'], {
      cwd: tmpRepo,
      stdio: 'inherit',
    });
    execFileSync('git', ['push', '--force', remoteUrl, 'HEAD:gh-pages'], {
      cwd: tmpRepo,
      stdio: 'inherit',
    });
    console.log('==> Deployed cleanly to gh-pages!');
  } finally {
    fs.rmSync(tmpRepo, { recursive: true, force: true });
  }
}

main();
