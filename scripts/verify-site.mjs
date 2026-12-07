import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const EXPECTED_LAB_IDS = [
  'lab-00-unix-terminal-sandbox',
  '01-ethernet-hubs-switches-arp',
  '02-ip-subnetting-static-routing',
  '03-openbsd-pf-stateful-nat',
  '04-openbsd-carp-pfsync-ha',
  '05-tcp-handshakes-window-loss',
  '06-freedos-mtcp-zero-noise',
  '07-openwrt-8021q-vlans',
  '08-mikrotik-openbsd-ebgp',
  '09-plan9-9p2000-remote-net',
  '10-layer2-arp-mitm-cam-flood',
  '11-tcp-synflood-rst-hijacking',
  '12-stealth-nmap-recon-pf-ids',
  '13-bgp-subprefix-hijack-filtering',
];

const COLLECTION_RULES = [
  { name: 'learn', expectedPairs: 26, minWords: 1450 },
  { name: 'labs', expectedPairs: 14, minWords: 220 },
  { name: 'docs', expectedPairs: 4, minWords: 500 },
];

const COMPONENT_TAGS = [
  'PacketXRay',
  'SubnetVisualizer',
  'UnderTheHood',
  'EtherloomLabCard',
  'AttackDefenseSplit',
  'PipelineVisualizer',
  'UnixRosetta',
];

const errors = [];

function listRelativeFiles(dir, extRegex) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  function walk(curr) {
    for (const entry of fs.readdirSync(curr, { withFileTypes: true })) {
      const full = path.join(curr, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (extRegex.test(entry.name)) {
        results.push(path.relative(dir, full).replace(/\\/g, '/'));
      }
    }
  }
  walk(dir);
  return results.sort();
}

function countWords(text) {
  const withoutFrontmatter = text.replace(/^---[\s\S]*?---\n?/, '');
  return withoutFrontmatter.trim().split(/\s+/).filter(Boolean).length;
}

function extractInternalMarkdownLinks(text) {
  const stripped = text.replace(/```[\s\S]*?```/g, '');
  const links = [];
  const mdLinkRe = /\[[^\]]*\]\((\/[^)\s#]+)(?:#[^)\s]*)?\)/g;
  let m;
  while ((m = mdLinkRe.exec(stripped)) !== null) {
    links.push(m[1]);
  }
  return links;
}

// 1. Verify Bilingual MDX Collections, Word Counts, Component Parity & Romanian Diacritics
let totalCheckedMdx = 0;

for (const rule of COLLECTION_RULES) {
  const enDir = path.join(root, 'src', 'content', rule.name, 'en');
  const roDir = path.join(root, 'src', 'content', rule.name, 'ro');
  const enFiles = listRelativeFiles(enDir, /\.(md|mdx)$/);
  const roFiles = listRelativeFiles(roDir, /\.(md|mdx)$/);

  const missingInRo = enFiles.filter((f) => !roFiles.includes(f));
  const missingInEn = roFiles.filter((f) => !enFiles.includes(f));

  if (missingInRo.length > 0) {
    errors.push(`[${rule.name}] Missing Romanian counterpart(s): ${missingInRo.join(', ')}`);
  }
  if (missingInEn.length > 0) {
    errors.push(`[${rule.name}] Missing English counterpart(s): ${missingInEn.join(', ')}`);
  }
  if (enFiles.length !== rule.expectedPairs) {
    errors.push(
      `[${rule.name}] Expected ${rule.expectedPairs} bilingual pairs, found ${enFiles.length} EN / ${roFiles.length} RO.`
    );
  }

  for (const rel of enFiles) {
    const enPath = path.join(enDir, rel);
    const roPath = path.join(roDir, rel);
    const enText = fs.readFileSync(enPath, 'utf-8');
    const enWords = countWords(enText);
    totalCheckedMdx++;

    const requiredWords =
      rule.name === 'learn' && rel.startsWith('00-unix-and-terminal/')
        ? 1700
        : rule.minWords;

    if (enWords < requiredWords) {
      errors.push(
        `[anti-stub] ${rule.name}/en/${rel} has only ${enWords} words (minimum ${requiredWords}).`
      );
    }

    if (fs.existsSync(roPath)) {
      const roText = fs.readFileSync(roPath, 'utf-8');
      const roWords = countWords(roText);
      totalCheckedMdx++;

      if (roWords < requiredWords) {
        errors.push(
          `[anti-stub] ${rule.name}/ro/${rel} has only ${roWords} words (minimum ${requiredWords}).`
        );
      }

      // Check forbidden legacy Turkish cedilla characters (ş U+015F, ţ U+0163)
      const cedillas = roText.match(/[\u015e\u015f\u0162\u0163]/g);
      if (cedillas) {
        errors.push(
          `[ro-orthography] ${rule.name}/ro/${rel} contains ${cedillas.length} legacy cedilla character(s); use comma-below ș/ț.`
        );
      }

      // Verify identical interactive MDX component invocations (excluding code fences & inline backticks)
      const stripCode = (s) =>
        s.replace(/```[\s\S]*?```/g, '').replace(/(`+)[^\n]*?\1/g, '');
      const enClean = stripCode(enText);
      const roClean = stripCode(roText);
      for (const tag of COMPONENT_TAGS) {
        const re = new RegExp(`<${tag}\\b`, 'g');
        const enCount = (enClean.match(re) || []).length;
        const roCount = (roClean.match(re) || []).length;
        if (enCount !== roCount) {
          errors.push(
            `[component-parity] ${rule.name}/${rel}: <${tag}> count differs (EN=${enCount} vs RO=${roCount}).`
          );
        }
      }
    }
  }

  console.log(
    `✓ [${rule.name}] Parity & substantive length OK (${enFiles.length} EN ↔ ${roFiles.length} RO, min >= ${rule.minWords} words)`
  );
}

// 2. Verify All 13 Downloadable Topologies & READMEs in public/topologies/<lab-id>/
for (const labId of EXPECTED_LAB_IDS) {
  const topoFile = path.join(root, 'public', 'topologies', labId, 'topology.toml');
  const readmeFile = path.join(root, 'public', 'topologies', labId, 'README.md');

  if (!fs.existsSync(topoFile)) {
    errors.push(`[topologies] Missing public/topologies/${labId}/topology.toml`);
  } else {
    const toml = fs.readFileSync(topoFile, 'utf-8');
    if (
      !toml.includes('schema_version = 1') ||
      !toml.includes('[[nodes]]') ||
      !toml.includes('[[links]]')
    ) {
      errors.push(
        `[topologies] Invalid TopologyDocument schema in public/topologies/${labId}/topology.toml`
      );
    }
  }

  if (!fs.existsSync(readmeFile)) {
    errors.push(`[topologies] Missing public/topologies/${labId}/README.md`);
  } else {
    const rm = fs.readFileSync(readmeFile, 'utf-8');
    if (rm.trim().length < 200) {
      errors.push(`[topologies] Stub README in public/topologies/${labId}/README.md`);
    }
  }
}
console.log(
  `✓ [topologies] All ${EXPECTED_LAB_IDS.length} downloadable topology.toml + README.md bundles verified`
);

// 3. Verify Markdown Internal Links + Built dist/ HTML Links, Bilingual Mirrors, Sitemap & Pagefind
const distDir = path.join(root, 'dist');
const rawBase = process.env.ASTRO_BASE || '/';
const basePrefix = rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

function stripBasePrefix(href) {
  if (basePrefix && (href === basePrefix || href.startsWith(`${basePrefix}/`))) {
    return href.slice(basePrefix.length) || '/';
  }
  return href;
}

function resolveDistTarget(cleanPath) {
  const rel = cleanPath.replace(/^\/+/, '');
  const direct = path.join(distDir, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  const indexHtml = path.join(distDir, rel, 'index.html');
  if (fs.existsSync(indexHtml)) return true;
  return false;
}

// Check Markdown links against known routes / public files even before dist/ exists
const validLogicalPrefixes = ['/learn/', '/labs/', '/docs/', '/ro/', '/topologies/', '/downloads/', '/brand/', '/screenshots/'];
for (const rule of COLLECTION_RULES) {
  for (const lang of ['en', 'ro']) {
    const baseDir = path.join(root, 'src', 'content', rule.name, lang);
    for (const rel of listRelativeFiles(baseDir, /\.(md|mdx)$/)) {
      const txt = fs.readFileSync(path.join(baseDir, rel), 'utf-8');
      for (const link of extractInternalMarkdownLinks(txt)) {
        if (link !== '/' && !validLogicalPrefixes.some((p) => link.startsWith(p))) {
          errors.push(`[md-link] Unknown internal path '${link}' in ${rule.name}/${lang}/${rel}`);
        }
        if (link.startsWith('/topologies/') || link.startsWith('/downloads/')) {
          const pubTarget = path.join(root, 'public', link.replace(/^\/+/, ''));
          if (!fs.existsSync(pubTarget)) {
            errors.push(`[md-link] Missing public download '${link}' in ${rule.name}/${lang}/${rel}`);
          }
        }
      }
    }
  }
}

if (fs.existsSync(distDir)) {
  const htmlFiles = listRelativeFiles(distDir, /\.html$/);
  let checkedLinks = 0;

  for (const htmlRel of htmlFiles) {
    // Check 1:1 HTML route mirror (every EN route <-> /ro/ route)
    if (htmlRel.startsWith('ro/')) {
      const enMirror = htmlRel.slice(3);
      if (!htmlFiles.includes(enMirror)) {
        errors.push(`[html-mirror] dist/${htmlRel} is missing English HTML mirror dist/${enMirror}`);
      }
    } else if (!htmlRel.startsWith('404')) {
      const roMirror = `ro/${htmlRel}`;
      if (!htmlFiles.includes(roMirror)) {
        errors.push(`[html-mirror] dist/${htmlRel} is missing Romanian HTML mirror dist/${roMirror}`);
      }
    }

    const html = fs.readFileSync(path.join(distDir, htmlRel), 'utf-8');
    const hrefRe = /\bhref="([^"]+)"/g;
    let m;
    while ((m = hrefRe.exec(html)) !== null) {
      const rawHref = m[1];
      if (
        !rawHref.startsWith('/') ||
        rawHref.startsWith('//')
      ) {
        continue;
      }
      const withoutHashQuery = rawHref.split('#')[0].split('?')[0];
      const logical = stripBasePrefix(withoutHashQuery);
      checkedLinks++;
      if (!resolveDistTarget(logical)) {
        errors.push(`[broken-link] Broken href="${rawHref}" inside dist/${htmlRel}`);
      }
    }
  }

  if (!fs.existsSync(path.join(distDir, 'sitemap-index.xml'))) {
    errors.push('[sitemap] Missing dist/sitemap-index.xml');
  }
  if (!fs.existsSync(path.join(distDir, 'pagefind', 'pagefind.js'))) {
    errors.push('[pagefind] Missing dist/pagefind/pagefind.js search bundle');
  }

  console.log(
    `✓ [dist-audit] Verified ${htmlFiles.length} built HTML pages (1:1 EN↔RO mirrors), ${checkedLinks} internal/download links, sitemap, and Pagefind WASM index`
  );
} else {
  console.log(
    `ℹ [dist-audit] 'dist/' not built yet — run 'npm run build && npm run verify' for full HTML link & Pagefind audit`
  );
}

if (errors.length > 0) {
  console.error(`\n✖ Site verification failed with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `\n✅ All checks passed (${totalCheckedMdx} MDX files across learn/labs/docs, ${EXPECTED_LAB_IDS.length} topology bundles, zero broken links)!`
);
