import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function listRelativeMdx(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  function walk(curr) {
    for (const entry of fs.readdirSync(curr, { withFileTypes: true })) {
      const full = path.join(curr, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(md|mdx)$/.test(entry.name)) {
        results.push(path.relative(dir, full).replace(/\\/g, '/'));
      }
    }
  }
  walk(dir);
  return results.sort();
}

for (const collection of ['learn', 'labs', 'docs']) {
  const enDir = path.join(root, 'src', 'content', collection, 'en');
  const roDir = path.join(root, 'src', collection === 'none' ? '' : 'content', collection, 'ro');
  const enFiles = listRelativeMdx(enDir);
  const roFiles = listRelativeMdx(roDir);

  const missingInRo = enFiles.filter((f) => !roFiles.includes(f));
  const missingInEn = roFiles.filter((f) => !enFiles.includes(f));

  if (missingInRo.length > 0 || missingInEn.length > 0) {
    console.error(
      `[i18n-parity] Mismatch in '${collection}':`,
      { missingInRo, missingInEn }
    );
    process.exit(1);
  }
  console.log(`[i18n-parity] '${collection}' OK (${enFiles.length} EN ↔ ${roFiles.length} RO)`);
}
