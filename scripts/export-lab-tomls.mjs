import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const mainRepoLabs = path.resolve(root, '..', 'etherloom', 'labs');
const customBundlesDir = path.join(root, 'lab-bundles');
const outDownloadsBase = path.join(root, 'public', 'downloads', 'labs');
const outTopologiesBase = path.join(root, 'public', 'topologies');

fs.mkdirSync(outDownloadsBase, { recursive: true });
fs.mkdirSync(outTopologiesBase, { recursive: true });

const BUILTIN_META = [
  {
    id: '01-ethernet-hubs-switches-arp',
    number: '01',
    title: 'Ethernet, Hubs vs. Switches & ARP Under the Microscope',
    difficulty: 'Beginner',
    minutes: 20,
    osProfiles: ['alpine-linux'],
    summary:
      'Compare shared-medium L1 Hub frame flooding against IEEE 802.1D L2 Switch MAC learning and broadcast ARP resolution.',
  },
  {
    id: '02-ip-subnetting-static-routing',
    number: '02',
    title: 'IP Subnetting & Static Routing From Scratch',
    difficulty: 'Beginner',
    minutes: 25,
    osProfiles: ['alpine-linux'],
    summary:
      'Bridge two /24 subnets through a dual-homed router, fix asymmetric return routes, and verify L2 MAC rewrites + IPv4 TTL decrements.',
  },
  {
    id: '03-openbsd-pf-stateful-nat',
    number: '03',
    title: 'Stateful Firewalls & NAT with OpenBSD pf',
    difficulty: 'Intermediate',
    minutes: 30,
    osProfiles: ['openbsd', 'alpine-linux'],
    summary:
      'Author /etc/pf.conf from scratch with default-deny filtering, nat-to masquerading, rdr-to port forwarding, and dual-wire tcpflowy verification.',
  },
  {
    id: '04-openbsd-carp-pfsync-ha',
    number: '04',
    title: 'High-Availability Failover with OpenBSD CARP + pfsync',
    difficulty: 'Advanced',
    minutes: 35,
    osProfiles: ['openbsd', 'alpine-linux'],
    summary:
      'Build an active/backup OpenBSD gateway cluster (IP proto 112 CARP + IP proto 240 pfsync) that survives a live cable cut mid-TCP-stream.',
  },
  {
    id: '05-tcp-handshakes-window-loss',
    number: '05',
    title: 'Dissecting TCP: Handshakes, Window Scaling & Packet Loss',
    difficulty: 'Intermediate',
    minutes: 30,
    osProfiles: ['alpine-linux'],
    summary:
      'Stream TCP across an impaired WAN wire (80ms latency, 5% packet loss) to inspect 3x Dup ACKs, Fast Retransmit, and SACK in tcpflowy.',
  },
  {
    id: '06-freedos-mtcp-zero-noise',
    number: '06',
    title: 'Zero-Noise ARP & TCP Dissection with FreeDOS (mTCP)',
    difficulty: 'Beginner',
    minutes: 20,
    osProfiles: ['freedos', 'alpine-linux'],
    summary:
      'Pair 32-bit FreeDOS + Crynwr PCNTPK (INT 0x60) + mTCP with an IPv6-quieted Linux responder to observe the exact 4 pure frames of ARP + ping.',
  },
  {
    id: '07-openwrt-8021q-vlans',
    number: '07',
    title: '802.1Q VLAN Segmentation, Trunking & Router-on-a-Stick on OpenWrt',
    difficulty: 'Intermediate',
    minutes: 35,
    osProfiles: ['openwrt', 'alpine-linux'],
    summary:
      'Configure modern OpenWrt UCI bridge-vlan / DSA filtering, verify L2 broadcast isolation, and inspect 0x8100 tagged trunk frames in Wireshark.',
  },
  {
    id: '08-mikrotik-openbsd-ebgp',
    number: '08',
    title: 'Multi-Vendor eBGP Peering & Failover: MikroTik CHR v7 ↔ OpenBSD',
    difficulty: 'Advanced',
    minutes: 35,
    osProfiles: ['mikrotik-chr', 'openbsd', 'alpine-linux'],
    summary:
      'Peer AS 65001 (RouterOS v7) with AS 65002 (OpenBGPD) under RFC 8212 default-deny policies, dissect TCP/179, and test fiber-cut failover.',
  },
  {
    id: '09-plan9-9p2000-remote-net',
    number: '09',
    title: 'Everything is a File: Plan 9 (9P2000) & Importing a Remote /net Stack',
    difficulty: 'Intermediate',
    minutes: 30,
    osProfiles: ['9front', 'alpine-linux'],
    summary:
      'Dial TCP without BSD socket() via /net/tcp/clone and mount a dual-homed 9front gateway /net stack over 9P2000 (TCP/564) with zero NAT.',
  },
];

const WHITEHAT_META = [
  {
    id: '10-layer2-arp-mitm-cam-flood',
    number: 10,
    title: 'Layer-2 Neighbor Verification, Bridge FDB Limits & Dynamic ARP Inspection',
    subtitle:
      'Audit L2 switch MAC learning quotas, inspect neighbor caches in tcpflowy, and deploy nftables bridge MAC-IP pinning (DAI).',
    difficulty: 'Intermediate',
    estimated_minutes: 30,
    tags: ['Layer 2', 'ARP Forensics', 'OpenWrt Bridge', 'DAI'],
    required_os_profiles: ['debian-linux', 'openwrt', 'openbsd', 'alpine-linux'],
    steps: [
      {
        id: 'step-1',
        title: 'Configure 3-Port Managed Bridge & Endpoints',
        summary: 'Bring up br-lan on sw-managed and configure 10.100.10.0/24 interfaces.',
        highlight_links: ['link-victim-sw', 'link-attacker-sw', 'link-sw-gw'],
      },
      {
        id: 'step-2',
        title: 'Verify Switched Unicast Isolation in tcpflowy',
        summary: 'Confirm eth1 sees broadcast ARP requests while unicast HTTP stays isolated.',
        highlight_links: ['link-attacker-sw'],
      },
      {
        id: 'step-3',
        title: 'Enforce Bridge FDB Port MAC Quotas',
        summary: 'Inspect bridge fdb show and cap learned dynamic MACs per access port.',
        highlight_links: ['link-attacker-sw'],
      },
      {
        id: 'step-4',
        title: 'Deploy Bridge nftables MAC-IP Pinning (DAI) & Static ARP',
        summary: 'Lock (port, Ethernet MAC, ARP IP) tuples at bridge ingress and pin gateway ARP.',
        highlight_links: ['link-victim-sw', 'link-sw-gw'],
      },
    ],
  },
  {
    id: '11-tcp-synflood-rst-hijacking',
    number: 11,
    title: 'TCP Backlog Resilience, SYN Cookies & OpenBSD pf synproxy state',
    subtitle:
      'Protect DMZ TCP listeners from half-open backlog saturation and sequence-window anomalies using OpenBSD pf synproxy state and RFC 5961.',
    difficulty: 'Advanced',
    estimated_minutes: 35,
    tags: ['TCP State', 'SYN Cookies', 'OpenBSD synproxy', 'RFC 5961'],
    required_os_profiles: ['debian-linux', 'openbsd', 'alpine-linux'],
    steps: [
      {
        id: 'step-1',
        title: 'Configure WAN Clients, OpenBSD pf-fw & DMZ Server',
        summary: 'Bring up 198.51.100.0/24 WAN, 10.110.20.0/24 DMZ, and :8080 HTTP listener.',
        highlight_links: ['link-legit-wan', 'link-fw-dmz'],
      },
      {
        id: 'step-2',
        title: 'Enable OpenBSD pf synproxy state & modulate state',
        summary: 'Complete inbound 3-way TCP handshakes at the firewall edge before opening backend sockets.',
        highlight_links: ['link-fw-wan', 'link-fw-dmz'],
      },
      {
        id: 'step-3',
        title: 'Compare WAN vs. DMZ Wires in tcpflowy',
        summary: 'Prove half-open WAN connections never traverse link-fw-dmz.',
        highlight_links: ['link-fw-wan', 'link-fw-dmz'],
      },
      {
        id: 'step-4',
        title: 'Verify Linux RFC 5961 Challenge ACKs & SYN Cookies',
        summary: 'Inspect kernel sysctl safeguards and cryptographic transport protections.',
        highlight_links: ['link-fw-dmz'],
      },
    ],
  },
  {
    id: '12-stealth-nmap-recon-pf-ids',
    number: 12,
    title: 'TCP Flag Normalization, pflog0 Telemetry & Connection Rate Limiting',
    subtitle:
      'Enforce strict RFC 9293 TCP flag transitions (flags S/SA), scrub IPv4 headers, inspect pflog0, and quarantine bursts via overload <scanners>.',
    difficulty: 'Intermediate',
    estimated_minutes: 30,
    tags: ['TCP Flags', 'OpenBSD pflog0', 'Packet Scrub', 'IDS Telemetry'],
    required_os_profiles: ['debian-linux', 'openbsd', 'alpine-linux'],
    steps: [
      {
        id: 'step-1',
        title: 'Configure External Tester, pf-sensor & App Target',
        summary: 'Bring up 203.0.113.0/24 ingress and 10.120.1.10:80 DMZ responder.',
        highlight_links: ['link-recon-pf', 'link-pf-target'],
      },
      {
        id: 'step-2',
        title: 'Load Stateful scrub, flags S/SA & Dynamic <scanners> Table',
        summary: 'Normalize transit headers and configure max-src-conn-rate quarantine thresholds.',
        highlight_links: ['link-recon-pf'],
      },
      {
        id: 'step-3',
        title: 'Correlate pflog0 Telemetry with Dual-Wire Captures',
        summary: 'Contrast permitted :80 sessions with blocked :8080 attempts in tcpflowy.',
        highlight_links: ['link-recon-pf', 'link-pf-target'],
      },
      {
        id: 'step-4',
        title: 'Manage Runtime Quarantine Tables & IDS Filters',
        summary: 'Inspect pfctl -t scanners and export Wireshark/BPF/Suricata filters.',
        highlight_links: ['link-recon-pf'],
      },
    ],
  },
  {
    id: '13-bgp-subprefix-hijack-filtering',
    number: 13,
    title: 'BGP Route Origin Validation (RPKI roa-set) & MANRS Prefix Filtering',
    subtitle:
      'Understand Longest-Prefix Match (/24 vs /23) precedence in eBGP and secure transit routers with MANRS prefix sets and RFC 6811 RPKI roa-set.',
    difficulty: 'Advanced',
    estimated_minutes: 35,
    tags: ['eBGP Security', 'RPKI ROA', 'MANRS', 'OpenBGPD'],
    required_os_profiles: ['mikrotik-chr', 'openbsd', 'alpine-linux'],
    steps: [
      {
        id: 'step-1',
        title: 'Establish Baseline eBGP Between Origin AS 65002 & ISP AS 65001',
        summary: 'Originate 198.51.100.0/23 from MikroTik CHR v7 to OpenBSD OpenBGPD.',
        highlight_links: ['link-eye-isp', 'link-isp-legit'],
      },
      {
        id: 'step-2',
        title: 'Compare /24 vs. /23 Longest-Prefix Match in the FIB',
        summary: 'Observe how an unfiltered /24 announcement takes FIB precedence over /23.',
        highlight_links: ['link-isp-rogue', 'link-eye-isp'],
      },
      {
        id: 'step-3',
        title: 'Deploy RPKI roa-set (ovs invalid) & Per-Neighbor Prefix Lists',
        summary: 'Enforce cryptographic origin validation and strict MANRS customer prefix sets.',
        highlight_links: ['link-isp-legit', 'link-isp-rogue'],
      },
      {
        id: 'step-4',
        title: 'Verify ovs: invalid Rejection & Clean FIB Convergence',
        summary: 'Confirm bgpctl show rib detail rejects unauthorized sub-prefixes and restores routing.',
        highlight_links: ['link-eye-isp', 'link-isp-legit'],
      },
    ],
  },
];

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipArchive(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf-8');
    const rawBuf = Buffer.isBuffer(entry.data)
      ? entry.data
      : Buffer.from(entry.data, 'utf-8');
    const compressed = zlib.deflateRawSync(rawBuf, { level: 9 });
    const crc = crc32(rawBuf);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(8, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0x5886, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0x5886, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralSize = centralParts.reduce((acc, b) => acc + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, ...centralParts, eocd]);
}

function extractStandaloneTopology(labTomlText) {
  const idx = labTomlText.indexOf('\n[topology]');
  if (idx === -1) return labTomlText;
  const body = labTomlText
    .slice(idx + '\n[topology]'.length)
    .trim()
    .replace(/^\[\[topology\.nodes\.ports\]\]/gm, '[[nodes.ports]]')
    .replace(/^\[\[topology\.nodes\]\]/gm, '[[nodes]]')
    .replace(/^\[\[topology\.links\]\]/gm, '[[links]]')
    .replace(/^\[topology\.links\.impairments\]/gm, '[links.impairments]');

  return `# Etherloom Network Topology (GPL-3.0-or-later)\n# Open directly in Etherloom Studio via Open Project…\n\n${body}\n`;
}

function parseTopologySummary(tomlText) {
  const nodes = [];
  const links = [];
  const sections = tomlText.split(/^(?=\[\[(?:nodes\.ports|nodes|links)\]\])/m);

  let currentNode = null;
  for (const sec of sections) {
    const trimmed = sec.trim();
    if (trimmed.startsWith('[[nodes]]')) {
      const id = /id\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? '';
      const name = /name\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? id;
      const kind = /kind\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? 'vm';
      const osProfile = /os_profile_id\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? kind;
      const ram = /memory_mb\s*=\s*(\d+)/.exec(trimmed)?.[1];
      currentNode = { id, name, kind, osProfile, ram: ram ? `${ram} MB` : 'Fabric', ports: [] };
      nodes.push(currentNode);
    } else if (trimmed.startsWith('[[nodes.ports]]') && currentNode) {
      const label = /label\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? 'p0';
      const mac = /mac\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? '-';
      const ip = /ip_label\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? 'L2 / Dynamic';
      currentNode.ports.push({ label, mac, ip });
    } else if (trimmed.startsWith('[[links]]')) {
      const id = /id\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? 'link';
      const src = /source_node\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? '';
      const dst = /target_node\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? '';
      const notes = /notes\s*=\s*"([^"]+)"/.exec(trimmed)?.[1] ?? '';
      links.push({ id, src, dst, notes });
    }
  }
  return { nodes, links };
}

function buildTopologyReadme({ id, number, title, difficulty, minutes, osProfiles, summary, topologyToml }) {
  const parsed = parseTopologySummary(topologyToml);
  const nodeRows = parsed.nodes
    .map((n) => {
      const portsDesc =
        n.ports.length > 0
          ? n.ports.map((p) => `\`${p.label}\` (\`${p.mac}\` • \`${p.ip}\`)`).join('<br/>')
          : '-';
      return `| \`${n.name}\` | \`${n.osProfile}\` | ${n.ram} | ${portsDesc} |`;
    })
    .join('\n');

  const linkRows = parsed.links
    .map((l) => `| \`${l.id}\` | \`${l.src}\` ↔ \`${l.dst}\` | ${l.notes || 'Clean virtual Ethernet II wire'} |`)
    .join('\n');

  return `# Lab ${number} — ${title}

- **Lab ID**: \`${id}\`
- **Difficulty**: \`${difficulty}\` • **Estimated Time**: \`~${minutes} min\`
- **Required OS Catalog Profiles**: ${osProfiles.map((p) => `\`${p}\``).join(', ')}
- **Summary**: ${summary}

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run \`open "etherloom://open-lab?id=${id}"\` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example \`/Volumes/T7/Etherloom/projects/${id}.etherloom/\`).
   - Place \`topology.toml\` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
${nodeRows}

## Virtual Wires (\`PacketFabric\`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
${linkRows}

## Bilingual Walkthroughs
- **English Guide**: \`/labs/${id}/\`
- **Ghid în limba română**: \`/ro/labs/${id}/\`
`;
}

function buildGuidedLabManifest(meta, standaloneTomlBody) {
  const nestedTopology = standaloneTomlBody
    .trim()
    .replace(/^\[\[nodes\.ports\]\]/gm, '[[topology.nodes.ports]]')
    .replace(/^\[\[nodes\]\]/gm, '[[topology.nodes]]')
    .replace(/^\[\[links\]\]/gm, '[[topology.links]]')
    .replace(/^\[links\.impairments\]/gm, '[topology.links.impairments]');

  const stepsToml = meta.steps
    .map(
      (s) =>
        `[[steps]]\nid = ${JSON.stringify(s.id)}\ntitle = ${JSON.stringify(s.title)}\nsummary = ${JSON.stringify(s.summary)}\nhighlight_links = ${JSON.stringify(s.highlight_links)}`
    )
    .join('\n\n');

  return `# Etherloom Guided Academy Lab Manifest (GPL-3.0-or-later)
schema_version = 1
id = ${JSON.stringify(meta.id)}
number = ${meta.number}
title = ${JSON.stringify(meta.title)}
subtitle = ${JSON.stringify(meta.subtitle)}
difficulty = ${JSON.stringify(meta.difficulty)}
estimated_minutes = ${meta.estimated_minutes}
tags = ${JSON.stringify(meta.tags)}
required_os_profiles = ${JSON.stringify(meta.required_os_profiles)}

${stepsToml}

[topology]
${nestedTopology}
`;
}

let written = 0;
let bundles = 0;

// 0. Export Lab 00 (Track 00 Prequel Sandbox: Alpine Linux <-> FreeBSD)
const LAB_00_META = {
  id: 'lab-00-unix-terminal-sandbox',
  number: 0,
  title: 'Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side',
  subtitle:
    'Zero-stress Copy-on-Write practice: explore /, edit files in ee/nano/vi, build log pipes, inspect ss -tulnp vs sockstat -4l, and stream messages over Netcat.',
  difficulty: 'Beginner',
  estimated_minutes: 25,
  tags: ['track-00', 'unix', 'terminal', 'alpine', 'freebsd', 'pipes', 'sockets'],
  required_os_profiles: ['alpine-linux', 'freebsd'],
  steps: [
    {
      id: 'step-1-explore-hier',
      title: 'Explore / Side-by-Side (Linux vs FreeBSD)',
      summary:
        'Compare pwd, ls -la /, /etc vs /usr/local/etc, and /proc/cpuinfo vs sysctl hw.model across alpine-box and freebsd-box.',
      highlight_links: ['link-unix-wire'],
    },
    {
      id: 'step-2-edit-files',
      title: 'Create & Edit Text Safely (Heredoc, ee/nano & vi)',
      summary:
        'Generate /tmp/access.log with a single-quoted Heredoc and edit /tmp/greeting.txt in FreeBSD ee and POSIX vi without fear.',
      highlight_links: ['link-unix-wire'],
    },
    {
      id: 'step-3-pipes-and-sockets',
      title: 'Build a Log Pipeline & Stream Messages Over Netcat (:8080)',
      summary:
        'Filter /tmp/access.log with grep | awk | sort | uniq -c, launch nc -l 8080, inspect PIDs via ss -tulnp and sockstat -4l, watch tail -f, and send SIGTERM.',
      highlight_links: ['link-unix-wire'],
    },
  ],
};

const LAB_00_TOPOLOGY_BODY = `schema_version = 1
name = "Lab 00 — Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side"
notes = "Track 00 Copy-on-Write Sandbox: Practice shell navigation, vi/ee editing, pipes, processes, and ss vs sockstat safely"

[[nodes]]
id = "node-alpine-box"
name = "alpine-box"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "serial"
notes = "Alpine Linux (musl + BusyBox + iproute2) — eth0 10.0.0.10/24"
position = { x = 140.0, y = 175.0 }

[[nodes.ports]]
id = "node-alpine-box-p0"
index = 0
label = "eth0"
mac = "52:54:00:00:00:10"
ip_label = "10.0.0.10/24"

[[nodes]]
id = "node-freebsd-box"
name = "freebsd-box"
kind = "vm"
guest_family = "freebsd"
os_profile_id = "freebsd"
disk_size_gb = 12
vcpus = 1
memory_mb = 512
display_mode = "serial"
notes = "FreeBSD RELEASE (integrated BSD base + ee + sockstat) — vtnet0 10.0.0.20/24"
position = { x = 560.0, y = 175.0 }

[[nodes.ports]]
id = "node-freebsd-box-p0"
index = 0
label = "vtnet0"
mac = "52:54:00:00:00:20"
ip_label = "10.0.0.20/24"

[[links]]
id = "link-unix-wire"
source_node = "node-alpine-box"
source_port = "node-alpine-box-p0"
target_node = "node-freebsd-box"
target_port = "node-freebsd-box-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Direct virtual Ethernet cable (10.0.0.0/24) between Alpine eth0 and FreeBSD vtnet0"`;

{
  const dlDir = path.join(outDownloadsBase, LAB_00_META.id);
  const topoDir = path.join(outTopologiesBase, LAB_00_META.id);
  fs.mkdirSync(dlDir, { recursive: true });
  fs.mkdirSync(topoDir, { recursive: true });

  const topologyToml = `# Etherloom Network Topology (GPL-3.0-or-later)\n# Open directly in Etherloom Studio via Open Project…\n\n${LAB_00_TOPOLOGY_BODY}\n`;
  const labToml = buildGuidedLabManifest(LAB_00_META, LAB_00_TOPOLOGY_BODY);
  const readme = buildTopologyReadme({
    id: LAB_00_META.id,
    number: '00',
    title: LAB_00_META.title,
    difficulty: 'Absolute Beginner',
    minutes: LAB_00_META.estimated_minutes,
    osProfiles: LAB_00_META.required_os_profiles,
    summary: LAB_00_META.subtitle,
    topologyToml,
  });

  for (const dir of [dlDir, topoDir]) {
    fs.writeFileSync(path.join(dir, 'topology.toml'), topologyToml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'lab.toml'), labToml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'README.md'), readme, 'utf-8');
  }
  written++;
}

// 1. Export Labs 01–09 into both public/topologies/<id>/ and public/downloads/labs/<id>/
for (const meta of BUILTIN_META) {
  const dlDir = path.join(outDownloadsBase, meta.id);
  const topoDir = path.join(outTopologiesBase, meta.id);
  fs.mkdirSync(dlDir, { recursive: true });
  fs.mkdirSync(topoDir, { recursive: true });

  const srcLabToml = path.join(mainRepoLabs, meta.id, 'lab.toml');
  const srcGuide = path.join(mainRepoLabs, meta.id, 'guide.md');

  let standalone = '';
  if (fs.existsSync(srcLabToml)) {
    const raw = fs.readFileSync(srcLabToml, 'utf-8');
    standalone = extractStandaloneTopology(raw);
    fs.writeFileSync(path.join(dlDir, 'lab.toml'), raw, 'utf-8');
    fs.writeFileSync(path.join(topoDir, 'lab.toml'), raw, 'utf-8');
    if (fs.existsSync(srcGuide)) {
      fs.copyFileSync(srcGuide, path.join(dlDir, 'guide.md'));
    }
  } else if (fs.existsSync(path.join(dlDir, 'topology.toml'))) {
    standalone = fs.readFileSync(path.join(dlDir, 'topology.toml'), 'utf-8');
  }

  if (standalone) {
    const readme = buildTopologyReadme({
      ...meta,
      topologyToml: standalone,
    });
    fs.writeFileSync(path.join(dlDir, 'topology.toml'), standalone, 'utf-8');
    fs.writeFileSync(path.join(dlDir, 'README.md'), readme, 'utf-8');
    fs.writeFileSync(path.join(topoDir, 'topology.toml'), standalone, 'utf-8');
    fs.writeFileSync(path.join(topoDir, 'README.md'), readme, 'utf-8');
    written++;
  }
}

// 2. Export Labs 10–13 into both public/topologies/<id>/ and public/downloads/labs/<id>/
const blueprintPath = path.join(root, 'specs', 'LABS_BLUEPRINT.md');
if (fs.existsSync(blueprintPath)) {
  const md = fs.readFileSync(blueprintPath, 'utf-8');
  const blocks = [...md.matchAll(/```toml\n([\s\S]*?)```/g)].map((m) => m[1]);

  WHITEHAT_META.forEach((meta, idx) => {
    if (!blocks[idx]) return;
    const dlDir = path.join(outDownloadsBase, meta.id);
    const topoDir = path.join(outTopologiesBase, meta.id);
    fs.mkdirSync(dlDir, { recursive: true });
    fs.mkdirSync(topoDir, { recursive: true });

    const topologyToml = `# Etherloom Network Topology (GPL-3.0-or-later)\n# Air-gapped Track 04 Security & Forensics Lab (${meta.id})\n\n${blocks[idx].trim()}\n`;
    const labToml = buildGuidedLabManifest(meta, blocks[idx]);
    const readme = buildTopologyReadme({
      id: meta.id,
      number: String(meta.number),
      title: meta.title,
      difficulty: meta.difficulty,
      minutes: meta.estimated_minutes,
      osProfiles: meta.required_os_profiles,
      summary: meta.subtitle,
      topologyToml,
    });

    const guideEnSrc = path.join(customBundlesDir, meta.id, 'guide.md');
    const guideRoSrc = path.join(customBundlesDir, meta.id, 'guide.ro.md');
    const guideEn = fs.existsSync(guideEnSrc) ? fs.readFileSync(guideEnSrc, 'utf-8') : '';
    const guideRo = fs.existsSync(guideRoSrc) ? fs.readFileSync(guideRoSrc, 'utf-8') : '';

    for (const dir of [dlDir, topoDir]) {
      fs.writeFileSync(path.join(dir, 'topology.toml'), topologyToml, 'utf-8');
      fs.writeFileSync(path.join(dir, 'lab.toml'), labToml, 'utf-8');
      fs.writeFileSync(path.join(dir, 'README.md'), readme, 'utf-8');
      if (guideEn) fs.writeFileSync(path.join(dir, 'guide.md'), guideEn, 'utf-8');
      if (guideRo) fs.writeFileSync(path.join(dir, 'guide.ro.md'), guideRo, 'utf-8');
    }

    const zipEntries = [
      { name: `${meta.id}/lab.toml`, data: labToml },
      { name: `${meta.id}/topology.toml`, data: topologyToml },
      { name: `${meta.id}/README.md`, data: readme },
    ];
    if (guideEn) zipEntries.push({ name: `${meta.id}/guide.md`, data: guideEn });
    if (guideRo) zipEntries.push({ name: `${meta.id}/guide.ro.md`, data: guideRo });

    const zipBuf = buildZipArchive(zipEntries);
    fs.writeFileSync(path.join(dlDir, `${meta.id}-bundle.zip`), zipBuf);
    fs.writeFileSync(path.join(topoDir, `${meta.id}-bundle.zip`), zipBuf);

    written++;
    bundles++;
  });
}

console.log(
  `Exported ${written} lab topologies + READMEs to public/topologies/ and ${bundles} Track 04 .zip bundles.`
);
