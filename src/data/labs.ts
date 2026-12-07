export interface LabSvgNode {
  id: string;
  name: string;
  sublabel: string;
  role: 'host' | 'router' | 'switch' | 'hub' | 'attacker';
  /** Center X in 680x210 viewBox */
  x: number;
  /** Center Y in 680x210 viewBox */
  y: number;
}

export interface LabSvgWire {
  id: string;
  from: string;
  to: string;
  label?: string;
  tone?: 'cyan' | 'emerald' | 'indigo' | 'amber' | 'rose';
  dashed?: boolean;
}

export interface LabOsBadge {
  label: string;
  detail?: string;
  tone: 'cyan' | 'emerald' | 'indigo' | 'amber' | 'rose';
}

export interface LabBlueprint {
  id: string;
  number: string;
  track:
    | '00-unix-and-terminal'
    | '01-foundations'
    | '02-engineering'
    | '03-systems-and-routing'
    | '04-security-and-whitehat';
  difficulty: 'Absolute Beginner' | 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  ramSummary: string;
  osBadges: LabOsBadge[];
  en: {
    title: string;
    subtitle: string;
    wireSignature: string;
  };
  ro: {
    title: string;
    subtitle: string;
    wireSignature: string;
  };
  nodes: LabSvgNode[];
  wires: LabSvgWire[];
}

export const LABS_CATALOG: LabBlueprint[] = [
  {
    id: 'lab-00-unix-terminal-sandbox',
    number: '00',
    track: '00-unix-and-terminal',
    difficulty: 'Absolute Beginner',
    estimatedMinutes: 25,
    ramSummary: '768 MB HVF',
    osBadges: [
      { label: 'Alpine Linux', detail: 'eth0', tone: 'cyan' },
      { label: 'FreeBSD', detail: 'vtnet0', tone: 'emerald' },
    ],
    en: {
      title: 'Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side',
      subtitle:
        'Zero-stress Copy-on-Write practice: explore /, edit files with ee/nano/vi, build log pipes, inspect ss -tulnp vs sockstat -4l, and stream messages over Netcat.',
      wireSignature:
        'Wire proof: Watch live TCP port 8080 chat lines flow across link-unix-wire in tail -f, tcpdump, and tcpflowy, then close cleanly via SIGTERM.',
    },
    ro: {
      title: 'Laborator UNIX fără stres: Alpine Linux ↔ FreeBSD față în față',
      subtitle:
        'Antrenament Copy-on-Write fără niciun risc: explorează /, editează cu ee/nano/vi, construiește pipe-uri, compară ss -tulnp cu sockstat -4l și comunică prin Netcat.',
      wireSignature:
        'Dovadă pe fir: Urmărește mesajele TCP pe portul 8080 traversând link-unix-wire în tail -f, tcpdump și tcpflowy, apoi închide procesul curat cu SIGTERM.',
    },
    nodes: [
      {
        id: 'alpinebox',
        name: 'alpine-box',
        sublabel: 'eth0 • 10.0.0.10/24',
        role: 'host',
        x: 165,
        y: 105,
      },
      {
        id: 'freebsdbox',
        name: 'freebsd-box',
        sublabel: 'vtnet0 • 10.0.0.20/24',
        role: 'host',
        x: 515,
        y: 105,
      },
    ],
    wires: [
      {
        id: 'link-unix-wire',
        from: 'alpinebox',
        to: 'freebsdbox',
        label: '10.0.0.0/24 • TCP :8080',
        tone: 'amber',
      },
    ],
  },
  {
    id: '01-ethernet-hubs-switches-arp',
    number: '01',
    track: '01-foundations',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    ramSummary: '768 MB HVF',
    osBadges: [
      { label: 'Alpine Linux', detail: 'aarch64', tone: 'cyan' },
      { label: 'L1 Hub', detail: 'PacketFabric', tone: 'amber' },
      { label: 'L2 Switch', detail: '802.1D', tone: 'emerald' },
    ],
    en: {
      title: 'Ethernet, Hubs vs. Switches & ARP Under the Microscope',
      subtitle:
        'Compare shared-medium L1 Hub flooding against IEEE 802.1D L2 Switch MAC learning and broadcast ARP.',
      wireSignature: 'Wireshark: Bystander h3 sees unicast ICMP on hub-1, but ONLY ff:ff:ff:ff:ff:ff ARP Req on sw-1.',
    },
    ro: {
      title: 'Ethernet, hub-uri vs. switch-uri și ARP sub microscop',
      subtitle:
        'Compară inundarea cadrelor pe un hub L1 cu învățarea adreselor MAC pe un switch L2 (802.1D) și difuzarea ARP.',
      wireSignature: 'Wireshark: Nodul martor h3 vede cadre unicast pe hub-1, dar DOAR cererea broadcast ARP pe sw-1.',
    },
    nodes: [
      { id: 'h1', name: 'h1', sublabel: 'eth0 • 10.0.1.1/24', role: 'host', x: 115, y: 42 },
      { id: 'h2', name: 'h2', sublabel: 'eth0 • 10.0.1.2/24', role: 'host', x: 115, y: 105 },
      { id: 'h3', name: 'h3 (observer)', sublabel: 'eth0 • 10.0.1.3/24', role: 'host', x: 115, y: 168 },
      { id: 'hub1', name: 'hub-1', sublabel: 'L1 Repeater (p1..p4)', role: 'hub', x: 470, y: 65 },
      { id: 'sw1', name: 'sw-1', sublabel: '802.1D MAC Table', role: 'switch', x: 470, y: 148 },
    ],
    wires: [
      { id: 'link-h1-hub', from: 'h1', to: 'hub1', tone: 'cyan' },
      { id: 'link-h2-hub', from: 'h2', to: 'hub1', tone: 'cyan' },
      { id: 'link-h3-hub', from: 'h3', to: 'hub1', label: 'Tap Flood', tone: 'amber' },
      { id: 'link-recable', from: 'h3', to: 'sw1', label: 'Step 3 Re-cable', tone: 'emerald', dashed: true },
    ],
  },
  {
    id: '02-ip-subnetting-static-routing',
    number: '02',
    track: '02-engineering',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    ramSummary: '768 MB HVF',
    osBadges: [{ label: 'Alpine Linux ×3', detail: 'iproute2', tone: 'emerald' }],
    en: {
      title: 'IP Subnetting & Static Routing From Scratch',
      subtitle:
        'Bridge two isolated /24 subnets with a dual-homed Linux router and verify L2 MAC rewrites & IPv4 TTL decrements.',
      wireSignature: 'Dual-wire diff: Src/Dst IP stay intact while Src/Dst MAC flip and IPv4 TTL drops 64 → 63.',
    },
    ro: {
      title: 'Subrețele IP și rutare statică de la zero',
      subtitle:
        'Conectează două subrețele /24 izolate printr-un router Linux cu două interfețe și verifică rescrierea MAC și scăderea TTL.',
      wireSignature: 'Comparație pe două fire: IP sursă/destinație rămân intacte, MAC-urile se rescriu, iar TTL scade 64 → 63.',
    },
    nodes: [
      { id: 'ha', name: 'host-a', sublabel: 'eth0 • 10.10.1.10/24', role: 'host', x: 110, y: 105 },
      { id: 'rtr1', name: 'rtr-1', sublabel: '.1.1/24 ↔ .2.1/24', role: 'router', x: 340, y: 105 },
      { id: 'hb', name: 'host-b', sublabel: 'eth0 • 10.10.2.20/24', role: 'host', x: 570, y: 105 },
    ],
    wires: [
      { id: 'link-lan1', from: 'ha', to: 'rtr1', label: 'TTL=64', tone: 'cyan' },
      { id: 'link-lan2', from: 'rtr1', to: 'hb', label: 'TTL=63', tone: 'emerald' },
    ],
  },
  {
    id: '03-openbsd-pf-stateful-nat',
    number: '03',
    track: '03-systems-and-routing',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    ramSummary: '1.0 GB HVF',
    osBadges: [
      { label: 'OpenBSD', detail: 'pf.conf', tone: 'indigo' },
      { label: 'Alpine Linux ×2', detail: 'LAN & WAN', tone: 'cyan' },
    ],
    en: {
      title: 'Stateful Firewalls & NAT with OpenBSD pf',
      subtitle:
        'Write /etc/pf.conf from scratch: default-deny policy, nat-to masquerading, rdr-to port forwarding, and tcpflowy proof.',
      wireSignature: 'tcpflowy: LAN 192.168.10.10 masquerades as 203.0.113.1 on WAN; unauthorized port :9999 hits RESET (RST).',
    },
    ro: {
      title: 'Firewall-uri cu stare și NAT cu OpenBSD pf',
      subtitle:
        'Scrie de la zero /etc/pf.conf: politică default-deny, nat-to masquerading, port forwarding (rdr-to) și verificare în tcpflowy.',
      wireSignature: 'tcpflowy: LAN 192.168.10.10 devine 203.0.113.1 pe WAN; portul neautorizat :9999 primește RESET (RST).',
    },
    nodes: [
      { id: 'lan', name: 'lan-host', sublabel: '192.168.10.10/24', role: 'host', x: 110, y: 105 },
      { id: 'pfgw', name: 'pf-gw (OpenBSD)', sublabel: 'vio0 LAN • vio1 WAN', role: 'router', x: 340, y: 105 },
      { id: 'wan', name: 'wan-srv', sublabel: '203.0.113.80/24', role: 'host', x: 570, y: 105 },
    ],
    wires: [
      { id: 'link-lan-pf', from: 'lan', to: 'pfgw', label: 'RFC1918 LAN', tone: 'emerald' },
      { id: 'link-pf-wan', from: 'pfgw', to: 'wan', label: 'nat-to / rdr-to', tone: 'indigo' },
    ],
  },
  {
    id: '04-openbsd-carp-pfsync-ha',
    number: '04',
    track: '03-systems-and-routing',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    ramSummary: '1.5 GB HVF',
    osBadges: [
      { label: 'OpenBSD ×2', detail: 'CARP + pfsync', tone: 'indigo' },
      { label: 'Alpine ×2', detail: 'Endpoints', tone: 'cyan' },
      { label: 'L2 Switch ×2', detail: 'Multicast', tone: 'emerald' },
    ],
    en: {
      title: 'High-Availability Failover with OpenBSD CARP + pfsync',
      subtitle:
        'Build an active/backup OpenBSD cluster replicating live TCP states over pfsync—then cut the master cable mid-stream!',
      wireSignature: 'IP Proto 112 (CARP 224.0.0.18) + Proto 240 (pfsync); active TCP transfer survives cable cut with 0 RSTs.',
    },
    ro: {
      title: 'Înaltă disponibilitate și failover cu OpenBSD CARP + pfsync',
      subtitle:
        'Construiește un cluster activ/rezervă OpenBSD cu replicarea stărilor TCP prin pfsync și taie cablul nodului master în timpul transferului!',
      wireSignature: 'IP Proto 112 (CARP) + Proto 240 (pfsync); conexiunea TCP activă supraviețuiește tăierii cablului fără niciun RST.',
    },
    nodes: [
      { id: 'cli', name: 'lan-client', sublabel: 'gw 10.20.1.1', role: 'host', x: 80, y: 105 },
      { id: 'swl', name: 'sw-lan', sublabel: 'VIP .1.1', role: 'switch', x: 215, y: 105 },
      { id: 'fwm', name: 'fw-master', sublabel: 'OpenBSD advskew 10', role: 'router', x: 350, y: 42 },
      { id: 'fwb', name: 'fw-backup', sublabel: 'OpenBSD advskew 100', role: 'router', x: 350, y: 168 },
      { id: 'sww', name: 'sw-wan', sublabel: 'VIP .100.1', role: 'switch', x: 485, y: 105 },
      { id: 'srv', name: 'wan-srv', sublabel: '198.51.100.80', role: 'host', x: 605, y: 105 },
    ],
    wires: [
      { id: 'link-client-lan', from: 'cli', to: 'swl', tone: 'cyan' },
      { id: 'link-master-lan', from: 'swl', to: 'fwm', label: 'Cut Cable!', tone: 'rose' },
      { id: 'link-backup-lan', from: 'swl', to: 'fwb', tone: 'emerald' },
      { id: 'link-pfsync', from: 'fwm', to: 'fwb', label: 'pfsync', tone: 'indigo', dashed: true },
      { id: 'link-master-wan', from: 'fwm', to: 'sww', tone: 'cyan' },
      { id: 'link-backup-wan', from: 'fwb', to: 'sww', tone: 'emerald' },
      { id: 'link-srv-wan', from: 'sww', to: 'srv', tone: 'cyan' },
    ],
  },
  {
    id: '05-tcp-handshakes-window-loss',
    number: '05',
    track: '02-engineering',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    ramSummary: '512 MB HVF',
    osBadges: [
      { label: 'Alpine Linux ×2', detail: 'TCP Stack', tone: 'cyan' },
      { label: 'tcpflowy', detail: 'Packet Ladder', tone: 'amber' },
    ],
    en: {
      title: 'Dissecting TCP: Handshakes, Window Scaling & Packet Loss',
      subtitle:
        'Stream 128 KB across a pre-impaired WAN wire (80ms latency, 5% packet loss) and inspect Fast Retransmits in tcpflowy.',
      wireSignature: 'tcpflowy Ladder: 160ms RTT SYN/WS=7 handshake, 3× Dup ACKs, SACK blocks, and Mathis throughput collapse.',
    },
    ro: {
      title: 'Disecția protocolului TCP: Handshake, scalarea ferestrei și pierderi de pachete',
      subtitle:
        'Transmite 128 KB pe un fir WAN afectat (latență 80ms, pierderi 5%) și analizează Fast Retransmit în tcpflowy.',
      wireSignature: 'Scară tcpflowy: RTT 160ms, opțiune WS=7, 3× Dup ACK, retransmiteri rapide și degradarea debitului (Mathis).',
    },
    nodes: [
      { id: 'tc', name: 'tcp-client', sublabel: 'eth0 • 10.50.0.10/24', role: 'host', x: 145, y: 105 },
      { id: 'ts', name: 'tcp-server', sublabel: 'eth0 • 10.50.0.20/24', role: 'host', x: 535, y: 105 },
    ],
    wires: [
      {
        id: 'link-lossy-wan',
        from: 'tc',
        to: 'ts',
        label: '80ms Delay • 5% Loss (160ms RTT)',
        tone: 'amber',
        dashed: true,
      },
    ],
  },
  {
    id: '06-freedos-mtcp-zero-noise',
    number: '06',
    track: '01-foundations',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    ramSummary: '288 MB (32MB DOS!)',
    osBadges: [
      { label: 'FreeDOS + mTCP', detail: 'i386 • 32MB', tone: 'amber' },
      { label: 'Alpine Linux', detail: 'IPv6-quieted', tone: 'cyan' },
    ],
    en: {
      title: 'Zero-Noise ARP & TCP Dissection with FreeDOS (mTCP)',
      subtitle:
        'Eliminate background OS multicast chatter completely using Crynwr PCNTPK INT 0x60 + mTCP to capture 4 exact frames.',
      wireSignature: '0 idle packets on Wireshark! 1 ping = exact 4 frames (ARP Req, ARP Reply, Echo Req, Echo Reply).',
    },
    ro: {
      title: 'Disecție ARP și TCP fără zgomot de fundal cu FreeDOS (mTCP)',
      subtitle:
        'Elimină complet traficul parazit al sistemelor moderne folosind driverul PCNTPK INT 0x60 și stiva mTCP în 32 MB RAM.',
      wireSignature: '0 pachete în repaus! O comandă ping produce exact cele 4 cadre de manual (ARP Req/Reply + ICMP Req/Reply).',
    },
    nodes: [
      { id: 'dos', name: 'dos-client (FreeDOS)', sublabel: 'PCNTPK 0x60 • 10.0.60.10', role: 'host', x: 155, y: 105 },
      { id: 'alp', name: 'alpine-srv', sublabel: 'eth0 • 10.0.60.1 (:8080)', role: 'host', x: 525, y: 105 },
    ],
    wires: [
      { id: 'link-wire-a', from: 'dos', to: 'alp', label: 'Zero-Noise Wire (0 idle pkts)', tone: 'emerald' },
    ],
  },
  {
    id: '07-openwrt-8021q-vlans',
    number: '07',
    track: '02-engineering',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    ramSummary: '768 MB HVF',
    osBadges: [
      { label: 'OpenWrt ×2', detail: 'UCI bridge-vlan', tone: 'emerald' },
      { label: 'Alpine ×2', detail: 'VLAN 10 & 20', tone: 'cyan' },
    ],
    en: {
      title: '802.1Q VLAN Segmentation, Trunking & Inter-VLAN Routing on OpenWrt',
      subtitle:
        'Configure modern UCI bridge-vlan filtering, capture double-traversing 0x8100 trunk tags, and isolate zones with fw4.',
      wireSignature: 'link-dot1q-trunk: Cross-VLAN packet appears twice—EtherType 0x8100 VID=10 (TTL 64) then VID=20 (TTL 63).',
    },
    ro: {
      title: 'Segmentare VLAN 802.1Q, legături trunk și rutare inter-VLAN pe OpenWrt',
      subtitle:
        'Configurează filtrarea modernă UCI bridge-vlan, capturează etichetele 0x8100 pe trunk și izolează zonele cu fw4/nftables.',
      wireSignature: 'link-dot1q-trunk: Pachetul inter-VLAN traversează trunk-ul de două ori — VID=10 (TTL 64) apoi VID=20 (TTL 63).',
    },
    nodes: [
      { id: 'eng', name: 'host-eng', sublabel: 'VLAN 10 • 10.10.10.10', role: 'host', x: 105, y: 55 },
      { id: 'gst', name: 'host-guest', sublabel: 'VLAN 20 • 10.10.20.20', role: 'host', x: 105, y: 155 },
      { id: 'sw', name: 'openwrt-sw1', sublabel: '10u* • 20u* • Trunk', role: 'switch', x: 345, y: 105 },
      { id: 'rtr', name: 'openwrt-rtr', sublabel: 'eth0.10 / eth0.20 + fw4', role: 'router', x: 575, y: 105 },
    ],
    wires: [
      { id: 'link-eng-access', from: 'eng', to: 'sw', label: 'Untagged 10', tone: 'cyan' },
      { id: 'link-guest-access', from: 'gst', to: 'sw', label: 'Untagged 20', tone: 'amber' },
      { id: 'link-dot1q-trunk', from: 'sw', to: 'rtr', label: '802.1Q 0x8100', tone: 'indigo' },
    ],
  },
  {
    id: '08-mikrotik-openbsd-ebgp',
    number: '08',
    track: '03-systems-and-routing',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    ramSummary: '1.25 GB HVF',
    osBadges: [
      { label: 'MikroTik CHR v7', detail: 'AS 65001', tone: 'cyan' },
      { label: 'OpenBSD', detail: 'OpenBGPD AS 65002', tone: 'indigo' },
      { label: 'Alpine ×2', detail: 'Customer LANs', tone: 'emerald' },
    ],
    en: {
      title: 'Multi-Vendor eBGP Peering & Route Failover: MikroTik CHR v7 ↔ OpenBSD (OpenBGPD)',
      subtitle:
        'Establish RFC 8212 eBGP sessions over TCP/179, dissect OPEN/UPDATE/KEEPALIVE in tcpflowy, and cut the primary fiber.',
      wireSignature: 'TCP/179 in tcpflowy: 16B 0xff..ff markers, 4-byte ASN OPEN, 19B KEEPALIVEs, NLRI UPDATEs & 15s hold failover.',
    },
    ro: {
      title: 'Peering eBGP multi-vendor și failover de rute: MikroTik CHR v7 ↔ OpenBSD (OpenBGPD)',
      subtitle:
        'Stabilește sesiuni eBGP conforme RFC 8212 pe TCP/179, disecă mesajele OPEN/UPDATE/KEEPALIVE și testează failover-ul.',
      wireSignature: 'TCP/179 în tcpflowy: marcaj 16B 0xff..ff, capabilități ASN pe 4 octeți, KEEPALIVE de 19B și reconvergență la 15s.',
    },
    nodes: [
      { id: 'lana', name: 'lan-a', sublabel: '192.168.101.10/24', role: 'host', x: 85, y: 105 },
      { id: 'chr', name: 'chr-as65001', sublabel: 'RouterOS v7 • ether1..3', role: 'router', x: 255, y: 105 },
      { id: 'obsd', name: 'obsd-as65002', sublabel: 'OpenBGPD • vio0..2', role: 'router', x: 435, y: 105 },
      { id: 'lanb', name: 'lan-b', sublabel: '192.168.202.10/24', role: 'host', x: 595, y: 105 },
    ],
    wires: [
      { id: 'link-lan-a', from: 'lana', to: 'chr', tone: 'emerald' },
      { id: 'link-ebgp-primary', from: 'chr', to: 'obsd', label: 'TCP/179 Pri (LP 200)', tone: 'cyan' },
      { id: 'link-ebgp-backup', from: 'chr', to: 'obsd', label: 'Backup /30 (LP 100)', tone: 'indigo', dashed: true },
      { id: 'link-lan-b', from: 'obsd', to: 'lanb', tone: 'emerald' },
    ],
  },
  {
    id: '09-plan9-9p2000-remote-net',
    number: '09',
    track: '03-systems-and-routing',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    ramSummary: '2.3 GB MTTCG/HVF',
    osBadges: [
      { label: '9front (Plan 9) ×2', detail: '9P2000 /net', tone: 'indigo' },
      { label: 'Alpine Linux', detail: 'HTTP :8080', tone: 'cyan' },
    ],
    en: {
      title: 'Everything is a File: Plan 9 (9P2000) & Importing a Remote /net Stack',
      subtitle:
        'Dial TCP via /net/tcp/clone without socket(), export /net over 9P2000 (TCP/564), and reach an unrouted subnet with zero NAT.',
      wireSignature: 'Wire A (9P2000 Tab): Twalk ["tcp","clone"] + Twrite "connect 10.0.99.80!8080" → Wire B: real outbound TCP!',
    },
    ro: {
      title: 'Totul este un fișier: Plan 9 (9P2000) și importul unei stive /net la distanță',
      subtitle:
        'Inițiază conexiuni TCP prin /net/tcp/clone fără socket(), exportă /net prin 9P2000 (TCP/564) și traversează un gateway fără NAT.',
      wireSignature: 'Firul A (9P2000): Twalk ["tcp","clone"] + Twrite "connect 10.0.99.80!8080" → Firul B: conexiune TCP nativă!',
    },
    nodes: [
      { id: 'p9c', name: 'p9-client (9front)', sublabel: '/net/ether0 • 10.0.9.2', role: 'host', x: 115, y: 105 },
      { id: 'p9g', name: 'p9-gateway (9front)', sublabel: 'exportfs -r /net (:564)', role: 'router', x: 345, y: 105 },
      { id: 'web', name: 'alpine-web', sublabel: '10.0.99.80:8080', role: 'host', x: 575, y: 105 },
    ],
    wires: [
      { id: 'link-wire-a', from: 'p9c', to: 'p9g', label: 'Wire A: 9P2000 (:564)', tone: 'indigo' },
      { id: 'link-wire-b', from: 'p9g', to: 'web', label: 'Wire B: TCP (:8080)', tone: 'cyan' },
    ],
  },
  {
    id: '10-layer2-arp-mitm-cam-flood',
    number: '10',
    track: '04-security-and-whitehat',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    ramSummary: '1.4 GB Air-Gapped',
    osBadges: [
      { label: 'Debian Auditor', detail: 'AF_PACKET', tone: 'rose' },
      { label: 'OpenWrt Bridge', detail: 'nftables DAI', tone: 'emerald' },
      { label: 'OpenBSD + Alpine', detail: 'Targets', tone: 'indigo' },
    ],
    en: {
      title: 'Layer-2 MITM: ARP Cache Poisoning, Bridge FDB/CAM Flooding & L2 Defenses',
      subtitle:
        'Intercept switched unicast HTTP via unsolicited ARP replies and FDB exhaustion—then neutralize both with nftables bridge DAI.',
      wireSignature: 'Wireshark Alert: [Duplicate IP 10.100.10.1 detected!] + double-hop TTL-1 frames on attacker wire; blocked by bridge DAI.',
    },
    ro: {
      title: 'Atacuri MITM la nivelul 2: Otrăvirea cache-ului ARP, inundarea tabelei FDB/CAM și apărări L2',
      subtitle:
        'Interceptează traficul unicast prin răspunsuri ARP nesolicitate și epuizare FDB, apoi blochează atacul prin nftables bridge DAI.',
      wireSignature: 'Alertă Wireshark: [Duplicate IP 10.100.10.1!] + cadre dublu-hop pe firul atacatorului; oprite complet de regulile DAI.',
    },
    nodes: [
      { id: 'vic', name: 'victim-client', sublabel: '10.100.10.10/24', role: 'host', x: 110, y: 52 },
      { id: 'atk', name: 'attacker-l2', sublabel: '10.100.10.66/24', role: 'attacker', x: 110, y: 158 },
      { id: 'swm', name: 'sw-managed', sublabel: 'OpenWrt br-lan + DAI', role: 'switch', x: 355, y: 105 },
      { id: 'gwo', name: 'gw-openbsd', sublabel: 'vio0 • 10.100.10.1', role: 'router', x: 575, y: 105 },
    ],
    wires: [
      { id: 'link-victim-sw', from: 'vic', to: 'swm', tone: 'cyan' },
      { id: 'link-attacker-sw', from: 'atk', to: 'swm', label: 'Spoof ARP / DAI', tone: 'rose' },
      { id: 'link-sw-gw', from: 'swm', to: 'gwo', tone: 'emerald' },
    ],
  },
  {
    id: '11-tcp-synflood-rst-hijacking',
    number: '11',
    track: '04-security-and-whitehat',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    ramSummary: '1.5 GB Air-Gapped',
    osBadges: [
      { label: 'Debian Auditor', detail: 'SYN / RST Craft', tone: 'rose' },
      { label: 'OpenBSD pf', detail: 'synproxy state', tone: 'emerald' },
      { label: 'Alpine ×2', detail: 'Client & DMZ', tone: 'cyan' },
    ],
    en: {
      title: 'Weaponizing TCP State: SYN Floods, RST Injection & Session Hijacking vs. OpenBSD pf synproxy',
      subtitle:
        'Saturate half-open SYN_RCVD queues, dissect post-hijack ACK desynchronization storms, and shield servers with pf synproxy.',
      wireSignature: 'Dual-wire proof: 100% of spoofed SYNs stop on link-fw-wan under pf synproxy state (0 spoofed SYNs on link-fw-dmz!).',
    },
    ro: {
      title: 'Exploatarea stării TCP: SYN Flood, injecție RST și deturnare de sesiune vs. OpenBSD pf synproxy',
      subtitle:
        'Epuizează cozile SYN_RCVD, analizează furtuna de pachete ACK după injecție și protejează serverul prin pf synproxy state.',
      wireSignature: 'Dovadă pe două fire: 100% din pachetele SYN falsificate sunt oprite de pf synproxy (0 pachete ajung pe link-fw-dmz!).',
    },
    nodes: [
      { id: 'leg', name: 'legit-client', sublabel: '198.51.100.10/24', role: 'host', x: 95, y: 52 },
      { id: 'atkt', name: 'attacker-tcp', sublabel: '198.51.100.66/24', role: 'attacker', x: 95, y: 158 },
      { id: 'sww', name: 'sw-wan', sublabel: 'WAN Switch', role: 'switch', x: 265, y: 105 },
      { id: 'pffw', name: 'pf-fw (OpenBSD)', sublabel: 'synproxy + modulate', role: 'router', x: 430, y: 105 },
      { id: 'dmz', name: 'dmz-srv', sublabel: '10.110.20.80 (:8080)', role: 'host', x: 590, y: 105 },
    ],
    wires: [
      { id: 'link-legit-wan', from: 'leg', to: 'sww', tone: 'cyan' },
      { id: 'link-attacker-wan', from: 'atkt', to: 'sww', label: 'SYN Flood', tone: 'rose' },
      { id: 'link-fw-wan', from: 'sww', to: 'pffw', tone: 'amber' },
      { id: 'link-fw-dmz', from: 'pffw', to: 'dmz', label: 'synproxy Shield', tone: 'emerald' },
    ],
  },
  {
    id: '12-stealth-nmap-recon-pf-ids',
    number: '12',
    track: '04-security-and-whitehat',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    ramSummary: '1.25 GB Air-Gapped',
    osBadges: [
      { label: 'Debian Recon', detail: 'Nmap -sS/-sX', tone: 'rose' },
      { label: 'OpenBSD pf', detail: 'scrub + overload', tone: 'emerald' },
      { label: 'Alpine Target', detail: 'DMZ Services', tone: 'cyan' },
    ],
    en: {
      title: 'Stealth Port Recon (SYN, FIN, Xmas) Under Wireshark & tcpflowy vs. OpenBSD pf & IDS Rules',
      subtitle:
        'Inspect half-open SYN and RFC 793 Xmas (0x29) flag probes, extract Suricata signatures, and auto-quarantine scanners in pf.',
      wireSignature: 'Wireshark: tcp.flags == 0x029 (FIN+PSH+URG) drops cold at pf-sensor vio0; <scanners> auto-bans >8 conn/5s.',
    },
    ro: {
      title: 'Recunoaștere discretă de porturi (SYN, FIN, Xmas) în Wireshark și tcpflowy vs. OpenBSD pf și IDS',
      subtitle:
        'Disecă sondele half-open SYN și Xmas (0x29), extrage reguli Suricata în tcpflowy și izolează automat scanerele în pf.',
      wireSignature: 'Wireshark: tcp.flags == 0x029 (FIN+PSH+URG) este oprit pe vio0 de pf scrub; tabela <scanners> blochează sursa.',
    },
    nodes: [
      { id: 'rec', name: 'recon-box', sublabel: '203.0.113.50 • nmap', role: 'attacker', x: 115, y: 105 },
      { id: 'pfs', name: 'pf-sensor (OpenBSD)', sublabel: 'scrub + pflog0', role: 'router', x: 345, y: 105 },
      { id: 'tgt', name: 'app-target', sublabel: '10.120.1.10 (:22/:80)', role: 'host', x: 575, y: 105 },
    ],
    wires: [
      { id: 'link-recon-pf', from: 'rec', to: 'pfs', label: 'SYN / Xmas 0x29', tone: 'rose' },
      { id: 'link-pf-target', from: 'pfs', to: 'tgt', label: 'flags S/SA Clean', tone: 'emerald' },
    ],
  },
  {
    id: '13-bgp-subprefix-hijack-filtering',
    number: '13',
    track: '04-security-and-whitehat',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    ramSummary: '1.5 GB Air-Gapped',
    osBadges: [
      { label: 'OpenBSD ISP + Rogue', detail: 'OpenBGPD RPKI', tone: 'indigo' },
      { label: 'MikroTik CHR v7', detail: 'Legit AS 65002', tone: 'emerald' },
      { label: 'Alpine Client', detail: 'Eyeball LAN', tone: 'cyan' },
    ],
    en: {
      title: 'Control-Plane Hijack: Rogue Sub-Prefix eBGP Interception & Prefix/RPKI Route Filtering',
      subtitle:
        'Hijack traffic to 198.51.100.80 by announcing a rogue /24 inside a legitimate /23—then reject it with RPKI roa-set ovs invalid!',
      wireSignature: 'TCP/179 UPDATE (NLRI 198.51.100.0/24 AS 65066) wins FIB via LPM until OpenBGPD roa-set marks it ovs: invalid.',
    },
    ro: {
      title: 'Deturnarea planului de control: Interceptare eBGP prin sub-prefix neautorizat și filtrare RPKI',
      subtitle:
        'Deturnează traficul spre 198.51.100.80 anunțând un /24 mai specific decât /23-ul legitim, apoi blochează-l prin RPKI roa-set!',
      wireSignature: 'BGP UPDATE (/24 din AS 65066) câștigă în FIB prin LPM până când politica RPKI roa-set îl respinge ca ovs: invalid.',
    },
    nodes: [
      { id: 'eye', name: 'client-eye', sublabel: '10.130.0.10/24', role: 'host', x: 95, y: 105 },
      { id: 'isp', name: 'isp-as65001', sublabel: 'OpenBGPD + RPKI', role: 'router', x: 320, y: 105 },
      { id: 'legit', name: 'legit-as65002 (CHR)', sublabel: 'Origin 198.51.100.0/23', role: 'router', x: 565, y: 52 },
      { id: 'rogue', name: 'rogue-as65066', sublabel: 'Hijack 198.51.100.0/24', role: 'attacker', x: 565, y: 158 },
    ],
    wires: [
      { id: 'link-eye-isp', from: 'eye', to: 'isp', tone: 'cyan' },
      { id: 'link-isp-legit', from: 'isp', to: 'legit', label: 'Valid /23 (ROA)', tone: 'emerald' },
      { id: 'link-isp-rogue', from: 'isp', to: 'rogue', label: 'Rogue /24 Hijack', tone: 'rose', dashed: true },
    ],
  },
];

const LAB_ALIASES: Record<string, string> = {
  '00-unix-terminal-sandbox': 'lab-00-unix-terminal-sandbox',
  'lab-00-unix-sandbox': 'lab-00-unix-terminal-sandbox',
  'lab-01-hubs-switches-arp': '01-ethernet-hubs-switches-arp',
  'lab-02-subnetting-routing': '02-ip-subnetting-static-routing',
  'lab-02-static-routing': '02-ip-subnetting-static-routing',
  'lab-03-openbsd-pf-nat': '03-openbsd-pf-stateful-nat',
  'lab-04-openbsd-carp-pfsync': '04-openbsd-carp-pfsync-ha',
  'lab-04-openbsd-carp-ha': '04-openbsd-carp-pfsync-ha',
  'lab-05-tcp-window-loss': '05-tcp-handshakes-window-loss',
  'lab-05-tcp-dissection': '05-tcp-handshakes-window-loss',
  'lab-06-freedos-zero-noise': '06-freedos-mtcp-zero-noise',
  'lab-07-openwrt-vlans': '07-openwrt-8021q-vlans',
  'lab-08-mikrotik-openbsd-ebgp': '08-mikrotik-openbsd-ebgp',
  'lab-09-plan9-9p2000': '09-plan9-9p2000-remote-net',
  'lab-09-plan9-distributed-net': '09-plan9-9p2000-remote-net',
  'lab-10-layer2-arp-mitm': '10-layer2-arp-mitm-cam-flood',
  'lab-11-tcp-synflood-hijack': '11-tcp-synflood-rst-hijacking',
  'lab-12-stealth-nmap-recon': '12-stealth-nmap-recon-pf-ids',
  'lab-13-bgp-subprefix-hijack': '13-bgp-subprefix-hijack-filtering',
};

export type GuestOsFilter =
  | 'Alpine'
  | 'FreeBSD'
  | 'OpenBSD'
  | 'NetBSD'
  | 'OpenWrt'
  | 'MikroTik CHR'
  | '9front'
  | 'FreeDOS';

export const GUEST_OS_FILTERS: GuestOsFilter[] = [
  'Alpine',
  'FreeBSD',
  'OpenBSD',
  'NetBSD',
  'OpenWrt',
  'MikroTik CHR',
  '9front',
  'FreeDOS',
];

const LAB_GUEST_OS_TAGS: Record<string, GuestOsFilter[]> = {
  'lab-00-unix-terminal-sandbox': ['Alpine', 'FreeBSD'],
  '01-ethernet-hubs-switches-arp': ['Alpine'],
  '02-ip-subnetting-static-routing': ['Alpine', 'FreeBSD', 'NetBSD'],
  '03-openbsd-pf-stateful-nat': ['OpenBSD', 'Alpine', 'NetBSD'],
  '04-openbsd-carp-pfsync-ha': ['OpenBSD', 'Alpine'],
  '05-tcp-handshakes-window-loss': ['Alpine', 'FreeBSD'],
  '06-freedos-mtcp-zero-noise': ['FreeDOS', 'Alpine'],
  '07-openwrt-8021q-vlans': ['OpenWrt', 'Alpine'],
  '08-mikrotik-openbsd-ebgp': ['MikroTik CHR', 'OpenBSD', 'Alpine'],
  '09-plan9-9p2000-remote-net': ['9front', 'Alpine'],
  '10-layer2-arp-mitm-cam-flood': ['OpenWrt', 'OpenBSD', 'Alpine'],
  '11-tcp-synflood-rst-hijacking': ['OpenBSD', 'Alpine'],
  '12-stealth-nmap-recon-pf-ids': ['OpenBSD', 'Alpine'],
  '13-bgp-subprefix-hijack-filtering': ['MikroTik CHR', 'OpenBSD', 'Alpine'],
};

export function getLabGuestOsTags(labId: string): GuestOsFilter[] {
  return LAB_GUEST_OS_TAGS[labId] ?? ['Alpine'];
}

export function getLabById(labId: string): LabBlueprint | undefined {
  const clean = labId.trim();
  const mapped = LAB_ALIASES[clean] ?? clean;
  const exact = LABS_CATALOG.find((l) => l.id === mapped);
  if (exact) return exact;

  // Fallback by 2-digit lab number prefix (e.g. "lab-06-..." or "06-...")
  const numMatch = /^(?:lab-)?(\d{2})\b/i.exec(clean);
  if (numMatch) {
    return LABS_CATALOG.find((l) => l.number === numMatch[1]);
  }
  return undefined;
}
