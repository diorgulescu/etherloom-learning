# Etherloom Learning Portal — Master Site & Technical Architecture Specification

**Status:** Phase 0/1 Canonical Blueprint  
**Target Deployment:** GitHub Organization Pages subpath (`https://<org>.github.io/learn/` via `ASTRO_BASE=/learn`, English `/learn/` • Romanian `/learn/ro/`) and local root dev (`/`, `/ro/`)  
**Companion Desktop Studio:** [Etherloom](https://github.com/diorgulescu/etherloom) (`io.etherloom.studio`, macOS 13+ Apple Silicon `HVF` & Multi-Arch `QEMU`, `GPL-3.0-or-later`)  
**Brand Assets:** Authentic raster & vector artwork synced from the main `etherloom` repository (`public/brand/*` & `public/screenshots/*`)  
**License:** Code `GPL-3.0-or-later` • Curriculum & Diagrams `CC BY-SA 4.0`

---

## 1. Architectural Vision & Non-Negotiable Constraints

**`etherloom.org`** is simultaneously:
1. **An Interactive Networking & Security Textbook**: Taking learners from gentle UNIX/BSD/Linux terminal literacy (`Track 00`) and physical voltage transitions / Ethernet II frames (`Track 01`) to multi-vendor `eBGP`, OpenBSD `pf` + `CARP`/`pfsync` clusters, Plan 9 synthetic `/net` filesystems (`9P2000`), and air-gapped white-hat protocol exploitation (`Track 04`).
2. **A Guided Multi-OS Lab Portal**: Publishing 14 declarative, wire-verifiable labs (`Lab 00` + `Labs 01–13`) synchronized directly with Etherloom's Rust `PacketFabric`, `topology.toml` / `lab.toml` schemas, live Wireshark FIFO taps, `tcpflowy` TCP flow ladders, and pure-Rust `9P2000` dissector.
3. **A First-Class Bilingual Engineering Resource**: Delivering 100% 1:1 structural and pedagogical parity between **English** (`/`) and **idiomatic technical Romanian** (`/ro/`).

### 1.1 Zero-Bloat, Zero-Tracking, Static-First Mandate
- **100% Static Build Artifacts (`dist/`)**: Every route compiles at build time into pure static HTML, CSS, inline SVG, self-hosted WOFF2 variable fonts, downloadable `.toml` lab manifests, and pre-built Pagefind WASM search shards. It must deploy cleanly to any static file host (GitHub Pages, Cloudflare Pages, Nginx, or OpenBSD `httpd`) with zero Node/SSR runtime, zero databases, and zero external API dependencies.
- **Strict Privacy & Zero External Requests**:
  - **Zero cookies** (`Set-Cookie` / `document.cookie` are never touched).
  - **Zero third-party trackers, telemetry scripts, or external CDNs** (no Google Fonts, no unpkg/jsdelivr, no analytics beacons).
  - **Strict Content-Security-Policy (CSP)** compatible via HTTP headers or `<meta>` tags: `default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; object-src 'none'`. (`'wasm-unsafe-eval'` permits local Pagefind WASM instantiation without enabling arbitrary JS `eval`.)
- **Performance Budget**:
  - Zero client-side JavaScript shipped for static prose, CLI blocks, callouts, or topology SVGs.
  - Interactive MDX learning widgets (`<PacketXRay />`, `<SubnetVisualizer />`) hydrate lazily (`client:visible`) as lightweight, self-contained islands (`< 12 KB` gzipped combined).
  - Initial HTML + CSS + critical font preload targets `< 45 KB` transferred on cold load and sub-50 ms interaction latency.

---

## 2. Technology Stack & Planned Repository Layout

| Layer | Technology | Architectural Role |
| :--- | :--- | :--- |
| **Static Site Generator** | **Astro 5** (`output: 'static'`) | Zero-JS-by-default static HTML compilation, Astro Content Layer API (Zod-validated schemas), built-in `i18n` routing |
| **Authoring Format** | **MDX (`@astrojs/mdx`)** | Long-form textbook prose interleaved with interactive protocol components and typed code blocks |
| **Styling System** | **Tailwind CSS** + CSS Custom Properties | Semantic theme tokens mirroring Etherloom Studio's `tailwind.config.js` (`loom.*`) across Dark and Warm Paper Light modes |
| **Syntax Highlighting** | **Shiki** (Dual CSS-Variable Themes) | Build-time zero-JS highlighting for `sh`, `pf`/`conf`, `routeros`, `rust`, `c`, `toml`, `wireshark`, and `rc` (Plan 9), plus `node=<id>` serial metadata headers |
| **Static Full-Text Search** | **Pagefind** (Rust → WASM) | Post-build static search indexer with automatic `html[lang]` per-locale index partitioning (`en` vs. `ro`) and Romanian diacritic normalization |
| **Typography** | Self-hosted WOFF2 Variable Fonts | `Space Grotesk` (headings), `Inter` (long-form prose), `JetBrains Mono` (`tabular-nums` for hex, binary, CLI, and packet tables) |
| **Schema Validation** | **Zod** + Custom Build Checks | Enforces frontmatter completeness, lab `topology.toml` referential integrity, and strict 1:1 `EN` ↔ `RO` slug parity at build time |

### 2.1 Planned Repository Structure (`etherloom-learning/`)

```text
etherloom-learning/
├── specs/                              # Phase 0 Master Architecture & Pedagogical Blueprints
│   ├── SITE_ARCHITECTURE.md            # Technical stack, routing, themes & interactive MDX specs
│   ├── EDITORIAL_STYLE_GUIDE.md        # Pedagogical voice, anti-stub mandate & EN↔RO glossary
│   ├── CURRICULUM_BLUEPRINT.md         # 4 Tracks × 5 Chapters (20 chapters × 2 locales = 40 lessons)
│   └── LABS_BLUEPRINT.md               # 13 Guided Labs (Labs 01–09 desktop + Labs 10–13 white-hat)
├── astro.config.mjs                    # Astro 5 static output, MDX, Tailwind, i18n & Shiki config
├── tailwind.config.mjs                 # Synchronized Etherloom Dark + Warm Paper Light tokens
├── package.json                        # Build, typecheck, i18n-parity check & Pagefind postbuild
├── public/
│   ├── fonts/                          # Self-hosted WOFF2 variable fonts (latin + latin-ext)
│   │   ├── SpaceGrotesk-Variable.woff2
│   │   ├── Inter-Variable.woff2
│   │   └── JetBrainsMono-Variable.woff2
│   ├── downloads/
│   │   └── labs/                       # Static downloadable .toml files per labId
│   │       └── <lab-id>/
│   │           ├── topology.toml       # Standalone Etherloom TopologyDocument (schema_version = 1)
│   │           └── lab.toml            # Full Academy RawLabManifest with steps & highlights
│   └── brand/                          # Etherloom SVG marks, favicons & OG cards
├── scripts/
│   ├── verify-i18n-parity.mjs          # Fails CI if any EN/RO route, slug, or lab is missing
│   └── export-lab-tomls.mjs            # Validates & generates public/downloads/labs/<id>/*.toml
└── src/
    ├── content.config.ts               # Astro 5 Content Layer collections (learn, labs, docs)
    ├── data/
    │   ├── protocols/                  # Canonical byte/bit header definitions for <PacketXRay />
    │   │   ├── ethernet.ts
    │   │   ├── arp.ts
    │   │   ├── vlan.ts
    │   │   ├── ipv4.ts
    │   │   ├── tcp.ts
    │   │   └── ninep.ts
    │   ├── labs/                       # Canonical typed topology/node/link definitions (Labs 01–13)
    │   └── os-catalog.ts               # Metadata for Etherloom's 15 guest OSes & 4 fabric appliances
    ├── i18n/
    │   ├── ui.ts                       # Chrome, navigation, widget & accessibility strings (en / ro)
    │   └── routes.ts                   # Deterministic counterpart path resolver (never drops to /)
    ├── styles/
    │   └── global.css                  # @font-face rules, CSS custom properties, prose & print styles
    ├── layouts/
    │   ├── BaseLayout.astro            # <html lang>, zero-FOUC theme init, hreflang, Cmd+K search
    │   ├── LessonLayout.astro          # 3-column textbook shell (Track Nav • 70ch Prose • On-This-Page TOC)
    │   ├── LabLayout.astro             # Topology hero, OS requirements, steps & wire verification
    │   └── DocsLayout.astro            # Technical reference layout for Etherloom desktop docs
    ├── components/
    │   ├── chrome/                     # Header, ThemeToggle, LanguageSwitcher, SearchModal, Footer
    │   └── mdx/                        # Pedagogical MDX components
    │       ├── PacketXRay.astro        # + interactive island controller
    │       ├── SubnetVisualizer.astro  # + reactive CIDR bit-math island
    │       ├── UnderTheHood.astro      # Zero-JS <details> kernel/RFC deep-dive block
    │       ├── EtherloomLabCard.astro  # Inline SVG Patchbay topology + download + deep-link
    │       └── AttackDefenseSplit.astro# Side-by-side Offensive Wire View vs. Defensive Mitigation
    ├── content/
    │   ├── learn/
    │   │   ├── en/<track>/<slug>.mdx   # 20 English textbook chapters
    │   │   └── ro/<track>/<slug>.mdx   # 20 Romanian textbook chapters (exact 1:1 slugs)
    │   ├── labs/
    │   │   ├── en/<lab-id>.mdx         # 13 English guided lab guides
    │   │   └── ro/<lab-id>.mdx         # 13 Romanian guided lab guides (exact 1:1 lab IDs)
    │   └── docs/
    │       ├── en/<slug>.mdx           # English Etherloom Studio technical docs
    │       └── ro/<slug>.mdx           # Romanian Etherloom Studio technical docs
    └── pages/
        ├── index.astro                 # EN Homepage (/)
        ├── learn/
        │   ├── index.astro             # EN Syllabus overview (/learn/)
        │   └── [track]/[slug].astro    # EN Chapter route (/learn/<track>/<slug>/)
        ├── labs/
        │   ├── index.astro             # EN Labs catalog (/labs/)
        │   └── [slug].astro            # EN Lab page (/labs/<slug>/)
        ├── docs/
        │   ├── index.astro             # EN Docs overview (/docs/)
        │   └── [slug].astro            # EN Doc page (/docs/<slug>/)
        └── ro/                         # Exact 1:1 Romanian route mirror
            ├── index.astro             # RO Homepage (/ro/)
            ├── learn/
            │   ├── index.astro         # RO Syllabus overview (/ro/learn/)
            │   └── [track]/[slug].astro# RO Chapter route (/ro/learn/<track>/<slug>/)
            ├── labs/
            │   ├── index.astro         # RO Labs catalog (/ro/labs/)
            │   └── [slug].astro        # RO Lab page (/ro/labs/<slug>/)
            └── docs/
                ├── index.astro         # RO Docs overview (/ro/docs/)
                └── [slug].astro        # RO Doc page (/ro/docs/<slug>/)
```

---

## 3. Typography & Self-Hosted Font Engineering

All three typefaces are self-hosted as WOFF2 variable fonts in `public/fonts/` with **mandatory `latin` + `latin-ext` Unicode range coverage** (`U+0000-024F`, explicitly including Romanian comma-below characters `Ă ă Â â Î î Ș ș Ț ț` — `U+0102/0103`, `U+00C2/00E2`, `U+00CE/00EE`, `U+0218/0219`, `U+021A/021B`).

| Role | Typeface | Weights & OpenType Features | Typographic Sizing & Rules |
| :--- | :--- | :--- | :--- |
| **Headings & UI Chrome** | **`Space Grotesk` Variable** | `400..700`, `font-feature-settings: "ss01" 1` | Tight tracking (`-0.02em` on `h1`/`h2`), crisp geometric silhouette echoing hardware rack Silk-screen labels |
| **Long-Form Textbook Prose** | **`Inter` Variable** | `400..700`, `"cv02" 1, "cv03" 1, "cv04" 1, "cv11" 1` (disambiguated `I`/`l`/`1` and single-story `a` options) | `1.0625rem` (`17px`) desktop body size, `1.72` line-height, constrained to `68ch` max column width for effortless 2,000-word reading |
| **Hex, Binary, CLI & Packet Tables** | **`JetBrains Mono` Variable** | `400..700`, `font-variant-numeric: tabular-nums zero; font-variant-ligatures: none` | Strict fixed-width alignment for 32-bit RFC bit rulers, hex dumps, CIDR masks, MAC addresses (`52:54:00:10:01:01`), and `tcpflowy` sequence numbers |

> [!IMPORTANT]
> Programming ligatures (`calt` / `liga`) **must be disabled** (`font-variant-ligatures: none`) inside `<PacketXRay />`, `<SubnetVisualizer />`, hex dumps, and OpenBSD `pf.conf` / RouterOS blocks so operators like `->`, `::`, `!=`, and bit pipes never collapse or distort byte column widths.

---

## 4. Dual Reading Themes & Color Token Specification

`etherloom.org` ships two purpose-built reading themes controlled via `<html data-theme="dark|light">`:
1. **Etherloom Dark (`data-theme="dark"`, Default)**: Directly matches Etherloom Studio's *"Woven Patchbay"* macOS UI (`tailwind.config.js`), creating seamless visual continuity when switching between the browser and the desktop simulator.
2. **Warm Paper Light (`data-theme="light"`, Long-Form Reading Mode)**: Engineered like a classic printed systems textbook (`#FAF9F6` warm archival paper + `#111827` crisp ink) to eliminate pure-white `#FFFFFF` glare during multi-hour study sessions while maintaining strict **WCAG 2.1 AA/AAA** contrast ratios (`>= 4.5:1` for normal text, `>= 7:1` for body prose).

### 4.1 Complete Semantic CSS Custom Property Matrix

| Semantic Token | Etherloom Dark (Default) | Warm Paper Light (Reading Mode) | Usage Across Site & Diagrams |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0D1321` | `#FAF9F6` | Page background & topology canvas backdrop |
| `--bg-panel` | `#111827` | `#EFECE6` | Sticky header, left syllabus rail, right TOC rail |
| `--bg-card` | `#162032` | `#F3F1EC` | Interactive MDX widgets, `<EtherloomLabCard />`, callouts, inline code |
| `--bg-card-hover` | `#1E2B42` | `#E8E4DC` | Interactive packet field hover, card hover states |
| `--bg-terminal` | `#090E18` | `#181F2C` *(or `#F3F1EC` for inline)* | Fenced CLI / `pf.conf` / hex dump blocks (dark slate in dark mode; warm recessed `#F3F1EC` with `#D6D1C7` border in light mode) |
| `--border-subtle` | `#1E2D45` | `#DDD8CE` | Card borders, bit-grid hairlines, table dividers |
| `--text-primary` | `#F1F5F9` | `#111827` | Headings and primary textbook body prose (`14.8:1` dark / `16.9:1` light) |
| `--text-secondary` | `#94A3B8` | `#475569` | Captions, metadata, byte offsets, inactive tabs (`>= 5.3:1` in both modes) |
| `--accent-cyan` | `#22D3EE` *(Stream Cyan)* | `#0E7490` *(Deep Cyan)* | Active links, selected packet fields, network prefix bits, L2 active wires |
| `--accent-emerald` | `#10B981` *(HVF Emerald)* | `#047857` *(Deep Emerald)* | Defensive mitigations, `pf` `pass` states, host bits, HVF hardware accel |
| `--accent-indigo` | `#6366F1` *(Loom Indigo)* | `#4338CA` *(Deep Indigo)* | `<UnderTheHood>` kernel notes, L3/BGP control plane, Plan 9 `9P2000` |
| `--accent-amber` | `#F59E0B` *(Amber)* | `#B45309` *(Deep Amber)* | Broadcast/ARP floods, link latency/loss impairments, RFC caveats |
| `--accent-rose` | `#F43F5E` *(Rose)* | `#BE123C` *(Deep Rose)* | Offensive exploit mechanics, `TCP RST` / `pf block`, cable cuts |

### 4.2 Zero-FOUC Pre-Paint Theme Bootstrap
A tiny synchronous inline script (`< 300 bytes`) in `<head>` reads `localStorage.getItem('etherloom-theme')`:
- If `'light'` or `'dark'` is explicitly stored, it sets `document.documentElement.dataset.theme` before first paint.
- Otherwise, it defaults deterministically to `'dark'` (**Etherloom Dark**).
- Toggling the theme updates `dataset.theme`, updates `aria-pressed` on the toggle button, and writes only the `'etherloom-theme'` key to `localStorage` (zero cookies, zero network calls).

---

## 5. Bilingual URL Routing, `i18n` Parity & Pagefind Partitioning

### 5.1 Astro `i18n` Configuration
```js
// astro.config.mjs (routing specification)
i18n: {
  defaultLocale: 'en',
  locales: ['en', 'ro'],
  routing: {
    prefixDefaultLocale: false,
  },
}
```

### 5.2 Canonical Bilingual Route Map (Strict 1:1 Structural Parity)

Every single English route has an **exact structural mirror** under `/ro/` using **identical URL slugs** (ASCII kebab-case slugs remain stable across both languages so CLI references, lab IDs, and counterpart switching are 100% deterministic, while `<title>`, `<h1>`, prose, UI chrome, and search metadata are fully localized):

| Section | English Route (`lang="en"`) | Romanian Route (`lang="ro"`) | Content Collection Source |
| :--- | :--- | :--- | :--- |
| **Landing Portal** | `/` | `/ro/` | `src/pages/index.astro` ↔ `src/pages/ro/index.astro` |
| **Curriculum Hub** | `/learn/` | `/ro/learn/` | `src/pages/learn/index.astro` ↔ `src/pages/ro/learn/index.astro` |
| **Curriculum Lesson** | `/learn/<track>/<slug>/` | `/ro/learn/<track>/<slug>/` | `src/content/learn/en/<track>/<slug>.mdx` ↔ `.../ro/<track>/<slug>.mdx` |
| **Guided Labs Hub** | `/labs/` | `/ro/labs/` | `src/pages/labs/index.astro` ↔ `src/pages/ro/labs/index.astro` |
| **Guided Lab Page** | `/labs/<slug>/` | `/ro/labs/<slug>/` | `src/content/labs/en/<slug>.mdx` ↔ `.../ro/<slug>.mdx` |
| **Desktop Docs Hub** | `/docs/` | `/ro/docs/` | `src/pages/docs/index.astro` ↔ `src/pages/ro/docs/index.astro` |
| **Desktop Doc Page** | `/docs/<slug>/` | `/ro/docs/<slug>/` | `src/content/docs/en/<slug>.mdx` ↔ `.../ro/<slug>.mdx` |

### 5.3 Counterpart Language Switcher Contract (Zero Homepage Fallbacks)
- **Deterministic Counterpart Resolution (`getCounterpartUrl(pathname, targetLocale)`)**:
  - From any English path `P` (e.g. `/learn/02-engineering/03-vlans-and-8021q-trunking/`), switching to `RO` navigates directly to `/ro/learn/02-engineering/03-vlans-and-8021q-trunking/`.
  - From any Romanian path `/ro` + `P` (e.g. `/ro/labs/08-mikrotik-openbsd-ebgp/`), switching to `EN` navigates directly to `/labs/08-mikrotik-openbsd-ebgp/`.
  - **Never** link the language switcher to `/` or `/ro/` when viewing an inner page.
- **SEO & Accessibility Metadata**:
  - Every page renders `<html lang="en">` or `<html lang="ro">`.
  - Every `<head>` emits bidirectional `<link rel="alternate" hreflang="en" href="..." />`, `<link rel="alternate" hreflang="ro" href="..." />`, and `<link rel="alternate" hreflang="x-default" href="<en-url>" />`.
- **Build-Time Parity Gate (`scripts/verify-i18n-parity.mjs`)**:
  - Executed automatically in `npm run build` prior to `astro build`.
  - Asserts that `learn/en`, `labs/en`, and `docs/en` entry sets equal `learn/ro`, `labs/ro`, and `docs/ro` entry sets 1:1, and verifies that each pair invokes the same `<EtherloomLabCard />` and `<PacketXRay />` components.

### 5.4 Pagefind Per-Locale Static Full-Text Search
- **Post-Build Indexing**: `npx pagefind --site dist` runs immediately after `astro build`.
- **Automatic Locale Isolation**: Because English pages set `<html lang="en">` and Romanian pages set `<html lang="ro">`, Pagefind automatically compiles **two completely separate WASM/fragment indexes** inside `dist/pagefind/` (`en` index vs. `ro` index).
- **Client Query Behavior**:
  - Opening the search modal (`⌘K` / `Ctrl+K` or clicking the header search bar) initializes Pagefind against `document.documentElement.lang`.
  - Searching on any `/ro/*` page loads **only** the Romanian index and returns **only** `/ro/*` lessons, labs, and docs (supporting queries both with and without Romanian diacritics, e.g. `rutare` and `tabelă de rutare`).
  - Searching on any `/*` English page loads **only** the English index and returns **only** English results.
- **Index Scoping (`data-pagefind-body`)**:
  - `<main data-pagefind-body>` indexes only the lesson/lab/doc content, excluding repeated navigation chrome and footers (`data-pagefind-ignore`) so search snippets remain razor-sharp.
  - Facet tags (`data-pagefind-filter="type:Lesson|Lab|Docs"`, `data-pagefind-filter="track:01|02|03|04"`) enable instant filtering inside the search modal.

---

## 6. Interactive Pedagogical MDX Components Specification

All five custom MDX components are locale-aware (automatically reading `Astro.currentLocale` / `lang` to render UI labels in English or Romanian) and theme-aware (using `--bg-card`, `--accent-*` tokens).

---

### 6.1 `<PacketXRay />` — Interactive Byte & Bit Protocol Header Inspector

Renders an RFC-style 32-bit-wide (4-byte row) interactive bit/byte grid paired with a live wire hex strip and an inspection drawer.

#### TypeScript Props Interface
```ts
export type PacketProtocol = 'ethernet' | 'arp' | 'vlan' | 'ipv4' | 'tcp' | 'ninep';

export interface PacketXRayProps {
  /** Canonical protocol schema to load from src/data/protocols/<protocol>.ts */
  protocol: PacketProtocol;
  /** Optional field ID pre-selected on initial render (e.g. "ethertype", "flags_syn", "tci_vid") */
  defaultField?: string;
  /** Optional custom wire capture hex string override (defaults to authentic Etherloom lab frame) */
  sampleHex?: string;
  /** Optional caption contextualizing which Etherloom lab/wire produced this frame */
  caption?: string;
}
```

#### Canonical Field & Schema Contract (`PacketFieldSpec`)
Every field inside `src/data/protocols/<protocol>.ts` defines:
- `id`: Stable string identifier (e.g. `dst_mac`, `vlan_tpid`, `ipv4_ttl`, `tcp_seq`, `ninep_type`).
- `name`: `{ en: string; ro: string }` (e.g. `{ en: "Time to Live (TTL)", ro: "Durată de viață (TTL)" }`).
- `bitOffset`: Start bit offset from header start (`0`-indexed).
- `bitLength`: Exact length in bits (e.g. `48` for MAC, `3` for PCP, `1` for DEI, `12` for VID, `6` or `8` for TCP flags, `32` for 9P `size[4]`).
- `hexSlice`: Exact wire hex bytes from the canonical example frame (e.g. `52 54 00 20 02 20` or `81 00 00 0a`).
- `decodedValue`: `{ en: string; ro: string }` (e.g. `"0x8100 (IEEE 802.1Q Tag)"`, `"64 → 63 hops"`).
- `meaning`: `{ en: string; ro: string }` — Clear, jargon-free explanation of why this field exists and which device reads/mutates it.
- `filters`:
  - `wireshark`: Exact Wireshark display filter (e.g. `vlan.id == 10`, `arp.opcode == 1`, `ip.ttl <= 1`, `tcp.flags.syn == 1 && tcp.flags.ack == 0`, `9p.msgtype == 110`).
  - `bpfOrTcpflowy`: Exact `tcpdump`/BPF capture expression or `tcpflowy` inspector cue (e.g. `ether proto 0x8100`, `tcp[tcpflags] & tcp-syn != 0`, `9P2000 Tab -> Twalk (tag 1)`).

#### Supported Protocols Matrix
1. **`ethernet`** (14-byte Ethernet II header + 4-byte hardware FCS context): Destination MAC (`48b`), Source MAC (`48b`, highlighting I/G multicast bit & U/L locally administered bit on `52:54:00:...`), EtherType (`16b`: `0x0800`, `0x0806`, `0x86DD`, `0x8100`), Payload (`46–1500B` / `9216B` jumbo in `PacketFabric`), FCS (`32b` stripped before QEMU UDP socket delivery).
2. **`arp`** (28-byte IPv4-over-Ethernet ARP payload inside 42-byte frame, RFC 826): Hardware Type (`0x0001`), Protocol Type (`0x0800`), HLEN (`6`), PLEN (`4`), Operation (`1` Request vs. `2` Reply), Sender HA (`48b`), Sender PA (`32b`), Target HA (`00:00:00:00:00:00` on wire vs. `ff:ff:ff:ff:ff:ff` in Ethernet Dst MAC!), Target PA (`32b`).
3. **`vlan`** (18-byte IEEE 802.1Q tagged Ethernet header, matching Lab 07 `link-dot1q-trunk`): Dst MAC (`48b`), Src MAC (`48b`), TPID (`16b = 0x8100`), TCI (`3b` PCP + `1b` DEI + `12b` VID `1..4094`), encapsulated inner EtherType (`16b = 0x0800`).
4. **`ipv4`** (20-byte RFC 791 base header): Version (`4b`), IHL (`4b`), DSCP (`6b`), ECN (`2b`), Total Length (`16b`), Identification (`16b`), Flags (`3b`: Reserved, `DF`, `MF`), Fragment Offset (`13b`), TTL (`8b`), Protocol (`8b`: `1` ICMP, `6` TCP, `17` UDP, `112` CARP, `240` pfsync), Header Checksum (`16b`), Source IP (`32b`), Destination IP (`32b`).
5. **`tcp`** (20-byte RFC 9293 header + 12-byte SYN Options example): Source Port (`16b`), Destination Port (`16b`), Sequence Number (`32b`), Acknowledgment Number (`32b`), Data Offset (`4b`), Reserved (`4b`), Flags (`8b`: `CWR`, `ECE`, `URG`, `ACK`, `PSH`, `RST`, `SYN`, `FIN`), Window (`16b`), Checksum (`16b`), Urgent Pointer (`16b`), Options (`MSS`, `Window Scale`, `SACK Permitted`).
6. **`ninep`** (Plan 9 `9P2000` message header + `Twalk`/`Rwalk` body, matching `src-tauri/src/ninep_dissector.rs`): Little-endian `size[4]` (`32b` inclusive byte count), `type[1]` (`8b`: `100` `Tversion` .. `110` `Twalk` / `111` `Rwalk` .. `118` `Twrite`), `tag[2]` (`16b` multiplexing tag, `0xFFFF` `NOTAG`), `fid[4]` (`32b`), `newfid[4]` (`32b`), `nwname[2]` + `wname[s]` (`["tcp", "clone"]`), and decoded 13-byte `qid` (`qtype[1]`, `vers[4]`, `path[8]`).

#### Interaction & Accessibility Behavior
- Clicking or pressing `Enter`/`Space` (with `ArrowLeft`/`ArrowRight` roving tabindex) on any header cell highlights BOTH the bit-diagram cell AND the corresponding byte slice in the raw wire hex bar simultaneously.
- Renders a 1-click **"Copy Wireshark Filter"** button (`navigator.clipboard.writeText(...)`) with localized visual confirmation (`Copied!` / `Copiat!`).
- Without JavaScript (or when printed to PDF), defaults cleanly to displaying the `defaultField` summary table below the SVG/grid diagram.

---

### 6.2 `<SubnetVisualizer />` — Real-Time IPv4 & CIDR Bit-Boundary Explorer

Eliminates "subnetting memorization tables" by letting learners drag the prefix boundary across 32 live binary bits and immediately see why masks, network IDs, and broadcast addresses behave the way they do.

#### TypeScript Props Interface
```ts
export interface SubnetVisualizerProps {
  /** Initial IPv4 address shown on load (default: "192.168.10.42") */
  initialIp?: string;
  /** Initial CIDR prefix length 8..32 (default: 24) */
  initialCidr?: number;
  /** Optional preset quick-select chips for the chapter (e.g. ["10.10.1.10/24", "172.16.0.1/30", "192.168.1.130/26"]) */
  presets?: string[];
}
```

#### Functional & Visual Requirements
- **Inputs**:
  - Validated IPv4 text input (`tabular-nums`, inline validation highlight if an octet exceeds `255`) + CIDR range slider (`/8` through `/32`) + `-1` / `+1` prefix stepper buttons + optional preset chips.
- **32-Bit Binary Strip**:
  - Displays all 32 bits grouped into four 8-bit octets (`xxxxxxxx . xxxxxxxx . xxxxxxxx . xxxxxxxx`) with power-of-two place-value labels (`128 64 32 16 8 4 2 1`) above each octet.
  - **Network Bits (`0 .. cidr-1`)** tinted in **Stream Cyan (`--accent-cyan`)**; **Host Bits (`cidr .. 31`)** tinted in **HVF Emerald (`--accent-emerald`)**, with a bold draggable/visual vertical CIDR wall between bit `cidr - 1` and bit `cidr`.
  - Clicking any individual bit (`0` ↔ `1`) flips that bit and recomputes the decimal IPv4 address live!
- **Computed Output Readout Table** (all rendered in `JetBrains Mono` `tabular-nums`):
  - **CIDR Notation & Dotted Netmask**: e.g. `/26` → `255.255.255.192` + Wildcard Mask `0.0.0.63`.
  - **Network Address** (all host bits = `0`): e.g. `192.168.10.0`.
  - **Broadcast Address** (all host bits = `1`): e.g. `192.168.10.63` *(explicitly marked `N/A — Point-to-Point RFC 3021` on `/31` and `Single Host Route` on `/32`!)*.
  - **Usable Host Range & Count**:
    - `/8`..`/30`: `2^(32 - cidr) - 2` usable hosts (`First = net + 1`, `Last = bcast - 1`).
    - `/31`: `2` usable point-to-point router endpoints per **RFC 3021** (explaining why ISP eBGP transit links use `/31` or `/30`, referencing Lab 08).
    - `/32`: `1` exact host route (`lo` loopback / BGP router-id / WireGuard peer).

---

### 6.3 `<UnderTheHood />` — Progressive-Disclosure Kernel & RFC Deep-Dive

Keeps the primary reading column welcoming for beginners and career switchers while giving systems programmers and BSD/Linux engineers authentic kernel data structures and RFC edge cases right in context.

#### TypeScript Props Interface
```ts
export interface UnderTheHoodProps {
  /** Concise deep-dive title (localized in the MDX source per language) */
  title: string;
  /** Optional subsystem badge (e.g. "Linux sk_buff", "OpenBSD pf / mbuf", "RFC 8212", "QEMU PacketFabric") */
  tag?: string;
  /** Default collapsed (false) to preserve approachable main reading flow */
  defaultOpen?: boolean;
}
```

#### Structural & Visual Design
- Built on native semantic `<details>` + `<summary>` (**zero JavaScript required**, keyboard-accessible out of the box, searchable when expanded, and force-expanded via `@media print` for PDF study).
- Styled with a left `3px` **Loom Indigo (`--accent-indigo`)** accent bar, a subtle Indigo badge (`KERNEL / RFC INTERNALS` in EN, `DETALII INTERNE KERNEL / RFC` in RO), and smooth chevron rotation.
- Typical contents: `struct sk_buff` (`head`/`data`/`tail` pointer arithmetic during `skb_push` encapsulation in Linux), BSD `struct mbuf` chains (`m_prepend`), OpenBSD `sys/net/pf.c` state-key trees (`pf_state_key`), Plan 9 `Dev` function tables (`#I` IP device), or Etherloom `src-tauri/src/fabric.rs` UDP datagram mechanics.

---

### 6.4 `<EtherloomLabCard />` — Interactive Topology Preview & Desktop Deep-Link Card

Bridges textbook theory directly into hands-on packet capture inside the **Etherloom** macOS desktop app.

#### TypeScript Props Interface
```ts
export interface EtherloomLabCardProps {
  /** Canonical lab slug matching specs/LABS_BLUEPRINT.md (e.g. "03-openbsd-pf-stateful-nat") */
  labId: string;
  /** Optional specific link IDs to illuminate in Stream Cyan/Amber inside the SVG preview */
  highlightLinks?: string[];
  /** Compact inline mode (inside chapters) vs. full hero mode (on /labs/<slug>/) */
  variant?: 'inline' | 'hero';
}
```

#### Rendered Anatomy
1. **Header Metadata Bar**:
   - Lab Number & Localized Title (`Lab 03` / `Laboratorul 03`), Difficulty pill (`Beginner` / `Începător`, `Intermediate` / `Intermediar`, `Advanced` / `Avansat`), Estimated Time (`~30 min`), and Node/Wire counts.
2. **Inline Static SVG "Woven Patchbay" Topology Preview**:
   - Deterministic build-time SVG generated directly from `src/data/labs/<labId>.ts` (`topology.nodes` coordinates, `ports`, and `links`).
   - Renders authentic Etherloom node cards (VM, `L2 Switch`, `L1 Hub`, `DHCP Server`, `Host NAT`), Ring-Jack port handles with exact guest interface names (`eth0`, `vio0`, `ether1`, `/net/ether0`, `PCNTPK 0x60`), IP labels, and impairment callouts (`80ms • 5% loss` on Lab 05; `TCP/179` on Lab 08; `Cut Cable` target on Lab 04).
3. **Required OS Catalog Badges**:
   - Displays exact Etherloom OS Library profile pills (`alpine-linux` `aarch64 HVF`, `openbsd` `aarch64 HVF`, `mikrotik-chr` `aarch64 HVF`, `openwrt` `aarch64 HVF`, `9front` `x86_64 SeaBIOS`, `freedos` `i386 32MB TCG`) with RAM footprint indicators so learners know whether the lab runs effortlessly on an 8 GB MacBook Air.
4. **Action Bar & Deep-Link Contract**:
   - **Primary CTA — Open in Etherloom (`etherloom://open-lab?id=<labId>`)**:
     - Invokes custom URL scheme `etherloom://open-lab?id=<labId>` (designed to trigger `academy_instantiate_lab` inside `io.etherloom.studio` for Labs 01–09, or import/instantiate Labs 10–13).
     - Includes a graceful, non-intrusive helper popover ("Don't have Etherloom installed or using an older build? Download `topology.toml` below or open **Academy → Lab XX** in Etherloom.app").
   - **Secondary CTA — Download `topology.toml`** (`/downloads/labs/<labId>/topology.toml`): Valid `TopologyDocument` (`schema_version = 1`) ready to open via **Open Project…** in Etherloom Studio (`workspace.rs::open_project_bundle`).
   - **Tertiary CTA — Full Lab Guide** (`/labs/<labId>/` or `/ro/labs/<labId>/`).

---

### 6.5 `<AttackDefenseSplit />` — Structured Offensive Wire vs. Defensive Engineering View

Used heavily in **Track 04 (`04-security-and-whitehat`)** and Labs 10–13 (and selectively in firewall/VLAN/BGP chapters) to teach white-hat security responsibly: every offensive technique is strictly paired with its verifiable kernel, switch, or routing-policy mitigation.

#### TypeScript Props Interface
```ts
export interface AttackDefenseSplitProps {
  /** Concise scenario title (e.g. "Gratuitous ARP Cache Poisoning vs. Static Neighbor / Bridge Filtering") */
  title: string;
  /** Optional attack classification tag (e.g. "Layer 2 MITM", "TCP State Exhaustion", "Sub-Prefix BGP Hijack") */
  vectorTag?: string;
  /** Optional custom labels overriding defaults ("Offensive Mechanics" / "Defensive Engineering") */
  attackTitle?: string;
  defenseTitle?: string;
}
```

#### Slot & Layout Contract
- Uses two named Astro slots (`slot="attack"` and `slot="defense"`):
  - **Left Column (`slot="attack"`, Rose `--accent-rose` top border & icon)**:
    - **Offensive Mechanics (Wire & Exploit View)** / **Mecanismul ofensiv (Perspectiva pe fir)**: Explains the protocol trust assumption being abused, shows the crafted packet fields or `scapy`/`arpspoof`/`nmap`/rogue-`bgpd` command inside Etherloom's air-gapped `PacketFabric`, and highlights the exact `.pcap` / `tcpflowy` forensic indicator.
  - **Right Column (`slot="defense"`, Emerald `--accent-emerald` top border & icon)**:
    - **Defensive Engineering (Mitigation & Detection)** / **Inginerie defensivă (Mitigare și detecție)**: Shows the concrete, copy-pasteable production fix across OpenBSD `pf` (`synproxy state`, `antispoof quick for vio0`, `max-src-conn-rate`), Linux `nftables` (`bridge` family MAC-IP pinning, `ct state`), OpenWrt `bridge-vlan` isolation, or `OpenBGPD` / RouterOS v7 prefix-length + RPKI ROA filters—followed by how to prove on the wire that the exploit now fails!
- Responsive layout: `grid-cols-1 lg:grid-cols-2 gap-6` with synchronized header heights and print-friendly page-break protection.

---

### 6.6 `<PipelineVisualizer />` — Interactive UNIX Streams & Pipe Simulator

**Purpose:** Visually demystifies UNIX standard file descriptors (`fd 0 stdin` in Indigo `#6366F1`, `fd 1 stdout` in Cyan `#22D3EE`, `fd 2 stderr` in Rose `#F43F5E`), shell redirection (`>` overwrite vs `>>` append, `2>/dev/null`, `2>&1`), and multi-stage pipelines (`|`) in Track 00 (`04-streams-redirection-and-pipes`).

#### Props & Behavior Contract
- `lang?: 'en' | 'ro'` (auto-detected from route if omitted) and `initialPreset?: string`.
- Curated interactive presets (`cat access.log | grep "404" | awk '{print $1}' | sort | uniq -c`, `>` truncate vs `>>` append, `2>/dev/null` error isolation, `2>&1 | tee` combined capture).
- Clicking any pipeline stage highlights the exact lines entering `fd 0 (stdin)`, how the command filters/transforms them, what exits `fd 1 (stdout)` into the next pipe buffer, and what leaves via `fd 2 (stderr)` or lands on disk.

---

### 6.7 `<UnixRosetta />` — Interactive Cross-OS CLI & Filesystem Translator

**Purpose:** Filterable side-by-side Rosetta Stone in Track 00 (`02-filesystem-navigation-and-permissions`) bridging **Windows (`cmd` / PowerShell / Explorer) & macOS Finder** ↔ **Linux (`Alpine` / `Debian` — GNU/musl + `iproute2` / `systemd` / `openrc`)** ↔ **BSD Family (`FreeBSD`, `OpenBSD`, `NetBSD`)**.

#### Props & Behavior Contract
- `lang?: 'en' | 'ro'` and `initialCategory?: 'all' | 'paths' | 'packages' | 'privilege' | 'services' | 'network'`.
- Covers file hierarchy paths (`C:\Users\...` vs `/Users/...` vs `/home/...` & `/usr/local/etc`), package managers (`apk`, `apt`, `pkg`, `pkg_add`), privilege escalation (`sudo` vs OpenBSD `doas`), service supervision (`systemctl` / `rc-service` vs `service` / `rcctl`), and socket/network inspection (`ss -tulnp` vs `sockstat -4l` / `netstat -na` / `fstat`).

---

## 7. Enhanced Code Blocks & Wire-Capture Conventions

To mirror Etherloom Studio's built-in `guide.md` experience:
1. **Target Node Badges (`node=<node-id>`)**: Code fences annotated with ` ```sh node=node-pf-gw title="Load /etc/pf.conf" ` render a crisp terminal top bar displaying the target VM badge (`pf-gw • OpenBSD aarch64`), the command title, and a localized 1-click **Copy Commands** button.
2. **Dual-Wire Diff Callouts**: Whenever a lesson traces a packet across a router, NAT gateway, VLAN trunk, or Plan 9 `9P2000` gateway, prose and diagrams explicitly label **Wire A (Ingress)** vs. **Wire B (Egress)** so learners see exactly which header bytes mutated (`Src/Dst MAC`, `802.1Q TCI`, `IPv4 TTL`, `Header Checksum`, `NAT Src IP:Port`) and which remained immutable.
