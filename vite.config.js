import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function serveAndCopyExports() {
  let rootDir = process.cwd();
  let outDir = path.resolve(rootDir, 'dist');

  function createExportsMiddleware(candidateDirs) {
    return (req, res) => {
      const method = (req.method || 'GET').toUpperCase();
      if (method !== 'GET' && method !== 'HEAD') {
        res.statusCode = 405;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Method Not Allowed');
        return;
      }

      const rawUrl = (req.url || '/').split('?')[0];
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(rawUrl);
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Bad Request');
        return;
      }

      const cleanRel = decodedPath.replace(/^\/+/, '');
      if (
        !cleanRel ||
        cleanRel.includes('..') ||
        cleanRel.includes('/') ||
        cleanRel.includes('\\') ||
        !cleanRel.toLowerCase().endsWith('.pdf')
      ) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('PDF not found');
        return;
      }

      for (const dir of candidateDirs) {
        const baseDir = path.resolve(dir);
        const resolved = path.resolve(baseDir, cleanRel);
        if (!resolved.startsWith(baseDir + path.sep)) continue;
        if (fs.existsSync(resolved)) {
          const stat = fs.statSync(resolved);
          if (stat.isFile()) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Length', String(stat.size));
            res.setHeader('Cache-Control', 'no-cache');
            if (method === 'HEAD') {
              res.end();
              return;
            }
            fs.createReadStream(resolved).pipe(res);
            return;
          }
        }
      }

      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('PDF not found');
    };
  }

  return {
    name: 'serve-and-copy-exports',
    configResolved(config) {
      rootDir = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(
        '/exports',
        createExportsMiddleware([path.join(rootDir, 'exports')])
      );
    },
    configurePreviewServer(server) {
      server.middlewares.use(
        '/exports',
        createExportsMiddleware([
          path.join(outDir, 'exports'),
          path.join(rootDir, 'exports'),
        ])
      );
    },
    closeBundle() {
      const srcExportsDir = path.join(rootDir, 'exports');
      if (!fs.existsSync(srcExportsDir)) return;
      const destExportsDir = path.join(outDir, 'exports');
      fs.mkdirSync(destExportsDir, { recursive: true });
      for (const entry of fs.readdirSync(srcExportsDir)) {
        if (!entry.toLowerCase().endsWith('.pdf')) continue;
        fs.copyFileSync(
          path.join(srcExportsDir, entry),
          path.join(destExportsDir, entry)
        );
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), serveAndCopyExports()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          recharts: ['recharts'],
        },
      },
    },
  },
});
