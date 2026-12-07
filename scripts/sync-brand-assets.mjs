import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const learningRoot = path.resolve(__dirname, '..');
const mainRepoRoot = path.resolve(learningRoot, '..', 'etherloom');

const brandDest = path.join(learningRoot, 'public', 'brand');
const shotsDest = path.join(learningRoot, 'public', 'screenshots');

fs.mkdirSync(brandDest, { recursive: true });
fs.mkdirSync(shotsDest, { recursive: true });

const brandCopies = [
  ['public/brand/logo.png', 'logo.png'],
  ['public/brand/logo-text.png', 'logo-text.png'],
  ['public/brand/banner.png', 'banner.png'],
  ['public/brand/ornament.png', 'ornament.png'],
  ['artwork/promo-artwork.png', 'promo-artwork.png'],
  ['artwork/logo-simple.png', 'logo-simple.png'],
];

const shotCopies = [
  ['docs/screenshots/studio-patchbay-tcpflowy.png', 'studio-patchbay-tcpflowy.png'],
  ['docs/screenshots/activity-monitor.png', 'activity-monitor.png'],
  ['docs/screenshots/fabric-nat-gateway.png', 'fabric-nat-gateway.png'],
  ['docs/screenshots/os-library-catalog.png', 'os-library-catalog.png'],
];

let copied = 0;
for (const [srcRel, dstName] of brandCopies) {
  const src = path.join(mainRepoRoot, srcRel);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(brandDest, dstName));
    copied++;
  }
}

for (const [srcRel, dstName] of shotCopies) {
  const src = path.join(mainRepoRoot, srcRel);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(shotsDest, dstName));
    copied++;
  }
}

console.log(`Synced ${copied} artwork & screenshot assets from ${mainRepoRoot}`);
