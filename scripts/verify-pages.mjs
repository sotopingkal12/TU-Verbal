import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const rootIndexPath = path.join(rootDir, 'index.html');
const distIndexPath = path.join(rootDir, 'dist', 'index.html');
const rootAssetsDir = path.join(rootDir, 'assets');
const distAssetsDir = path.join(rootDir, 'dist', 'assets');
const nojekyllPath = path.join(rootDir, '.nojekyll');

const errors = [];

if (!fs.existsSync(nojekyllPath)) {
  errors.push('Missing /.nojekyll at repository root (required so GitHub Pages skips Jekyll).');
}

if (!fs.existsSync(rootIndexPath)) {
  errors.push('Missing /index.html at repository root.');
}

if (!fs.existsSync(distIndexPath)) {
  errors.push('Missing /dist/index.html. Run `npm run build` first.');
}

if (fs.existsSync(rootIndexPath) && fs.existsSync(distIndexPath)) {
  const rootHtml = fs.readFileSync(rootIndexPath, 'utf8');
  const distHtml = fs.readFileSync(distIndexPath, 'utf8');

  if (rootHtml !== distHtml) {
    errors.push(
      '/index.html does NOT match /dist/index.html byte-for-byte. Write /index.html verbatim from /dist/index.html!'
    );
  }

  if (rootHtml.includes('/src/main.tsx') || rootHtml.includes('src="/src/')) {
    errors.push('/index.html contains dev-only /src/ script path (will cause white screen on GitHub Pages!).');
  }

  // Extract every ./assets/... reference from /index.html
  const refMatches = [...rootHtml.matchAll(/(?:src|href)="\.\/assets\/([^"]+)"/g)].map(
    (m) => m[1]
  );

  if (refMatches.length === 0) {
    errors.push('/index.html does not reference any built ./assets/* bundles.');
  }

  const referencedSet = new Set(refMatches);

  for (const filename of referencedSet) {
    const rootAssetPath = path.join(rootAssetsDir, filename);
    const distAssetPath = path.join(distAssetsDir, filename);
    if (!fs.existsSync(rootAssetPath)) {
      errors.push(`Missing referenced asset in /assets/: ${filename} (will cause 404 white screen on GitHub Pages!).`);
    } else if (fs.existsSync(distAssetPath)) {
      const a = fs.readFileSync(rootAssetPath);
      const b = fs.readFileSync(distAssetPath);
      if (!a.equals(b)) {
        errors.push(`Asset content mismatch between /assets/${filename} and /dist/assets/${filename}.`);
      }
    }
  }

  if (fs.existsSync(rootAssetsDir)) {
    const existingFiles = fs
      .readdirSync(rootAssetsDir)
      .filter((f) => fs.statSync(path.join(rootAssetsDir, f)).isFile() && /\.(js|css)$/.test(f));

    for (const file of existingFiles) {
      if (!referencedSet.has(file)) {
        errors.push(`Stale unreferenced bundle in /assets/: ${file}. Delete it via delete_file!`);
      }
    }
  } else {
    errors.push('Missing /assets/ directory at repository root.');
  }
}

if (errors.length > 0) {
  console.error('GitHub Pages verification FAILED:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('GitHub Pages verification PASSED: /index.html, /.nojekyll, and all /assets/* bundles are 100% in sync.');
