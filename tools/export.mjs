// Copies the single-file build into dist/ for static hosting: index.html is the game, LUMIERE-DES-CEDRES.html is the download.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './server.mjs';
const src = path.join(ROOT, 'LUMIERE-DES-CEDRES.html'), dist = path.join(ROOT, 'dist');
if (!fs.existsSync(src)) throw new Error('LUMIERE-DES-CEDRES.html not found, run the build first');
fs.mkdirSync(dist, { recursive: true });
for (const name of ['index.html', 'LUMIERE-DES-CEDRES.html']) fs.copyFileSync(src, path.join(dist, name));
console.log('dist ready', `${(fs.statSync(src).size / 1e6).toFixed(2)} MB`);
