import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

function githubPagesSingleFileSync(): Plugin {
  return {
    name: 'github-pages-singlefile-sync',
    configureServer(server) {
      // During dev on port 3000, serve app.html (source entry) for root requests
      // so root index.html remains a pure standalone GitHub Pages bundle.
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const distApp = path.resolve(process.cwd(), 'dist/app.html');
      const distIndex = path.resolve(process.cwd(), 'dist/index.html');
      const rootIndex = path.resolve(process.cwd(), 'index.html');

      if (fs.existsSync(distApp)) {
        const html = fs.readFileSync(distApp, 'utf8');
        fs.writeFileSync(distIndex, html, 'utf8');
        fs.writeFileSync(rootIndex, html, 'utf8');
        fs.unlinkSync(distApp);
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    githubPagesSingleFileSync(),
  ],
  build: {
    rollupOptions: {
      input: path.resolve(process.cwd(), 'app.html'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
