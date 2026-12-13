import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function githubPagesStaticSync(): Plugin {
  return {
    name: 'github-pages-static-sync',
    configureServer(server) {
      // During dev on port 3000, serve app.html (source entry) for root requests
      // so root index.html remains the prebuilt static entry for GitHub Pages.
      server.middlewares.use((req, _res, next) => {
        const pathname = req.url?.split('?')[0];
        if (pathname === '/' || pathname === '/index.html') {
          const query = req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
          req.url = `/app.html${query}`;
        }
        next();
      });
    },
    closeBundle() {
      const rootDir = process.cwd();
      const distApp = path.resolve(rootDir, 'dist/app.html');
      const distIndex = path.resolve(rootDir, 'dist/index.html');
      const rootIndex = path.resolve(rootDir, 'index.html');
      const distAssets = path.resolve(rootDir, 'dist/assets');
      const rootAssets = path.resolve(rootDir, 'assets');

      if (fs.existsSync(distApp)) {
        const html = fs.readFileSync(distApp, 'utf8');
        fs.writeFileSync(distIndex, html, 'utf8');
        fs.writeFileSync(rootIndex, html, 'utf8');
        fs.unlinkSync(distApp);
      }

      if (fs.existsSync(distAssets)) {
        fs.mkdirSync(rootAssets, { recursive: true });
        // Remove stale JS/CSS bundles in root assets/ so GitHub Pages never retains old builds
        for (const existing of fs.readdirSync(rootAssets)) {
          const existingPath = path.join(rootAssets, existing);
          if (fs.statSync(existingPath).isFile() && /\.(js|css)$/.test(existing)) {
            fs.unlinkSync(existingPath);
          }
        }
        for (const entry of fs.readdirSync(distAssets)) {
          const srcPath = path.join(distAssets, entry);
          if (fs.statSync(srcPath).isFile() && /\.(js|css)$/.test(entry)) {
            fs.copyFileSync(srcPath, path.join(rootAssets, entry));
          }
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    githubPagesStaticSync(),
  ],
  build: {
    rollupOptions: {
      input: path.resolve(process.cwd(), 'app.html'),
      output: {
        entryFileNames: 'assets/app-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? '';
          if (name.endsWith('.css')) {
            return 'assets/app-[hash].css';
          }
          return 'assets/[name]-[hash][extname]';
        },
        manualChunks(id) {
          if (id.includes('@firebase/firestore') || id.includes('firebase/firestore')) {
            return 'vendor-firestore';
          }
          if (id.includes('@firebase/auth') || id.includes('firebase/auth')) {
            return 'vendor-auth';
          }
          if (id.includes('@firebase/') || id.includes('node_modules/firebase/')) {
            return 'vendor-firebase-core';
          }
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('src/data/modules.json')) {
            return 'data-modules';
          }
          if (id.includes('src/data/modulesInduktif.json')) {
            return 'data-modules-induktif';
          }
          if (id.includes('src/data/modulesAnalitis.json')) {
            return 'data-modules-analitis';
          }
          if (id.includes('src/data/bankSoal.json')) {
            return 'data-soal';
          }
          if (id.includes('src/data/bankSoalSilogismeBaru.json')) {
            return 'data-soal-silogisme-baru';
          }
          if (id.includes('src/data/bankSoalInduktif.json')) {
            return 'data-soal-induktif';
          }
          if (id.includes('src/data/bankSoalAnalitis.json')) {
            return 'data-soal-analitis';
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
