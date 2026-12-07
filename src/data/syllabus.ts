import type { Locale } from '../i18n/routes';

export interface ChapterMeta {
  track: string;
  order: number;
  globalOrder: number;
  slug: string;
  difficulty: 'Absolute Beginner' | 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  linkedLabId: string;
  osBadges: string[];
  en: {
    title: string;
    shortTitle: string;
    summary: string;
  };
  ro: {
    title: string;
    shortTitle: string;
    summary: string;
  };
}

export interface TrackMeta {
  id:
    | '00-unix-and-terminal'
    | '01-foundations'
    | '02-engineering'
    | '03-systems-and-routing'
    | '04-security-and-whitehat';
  number: string;
  accent: 'amber' | 'cyan' | 'emerald' | 'indigo' | 'rose';
  en: {
    title: string;
    tagline: string;
    description: string;
  };
  ro: {
    title: string;
    tagline: string;
    description: string;
  };
  chapters: ChapterMeta[];
}

export const CURRICULUM_TRACKS: TrackMeta[] = [
  {
    id: '00-unix-and-terminal',
    number: '00',
    accent: 'amber',
    en: {
      title: 'Unix, Linux & BSD: Conquering the Terminal',
      tagline: 'Zero prior Linux/CLI experience required • Fearless entry ramp',
      description:
        'Never touched a terminal or feel intimidated by the black screen? Demystify shells, the / filesystem, permissions, vi/ee/nano, streams & pipes, processes, and socket inspection inside disposable Copy-on-Write VMs.',
    },
    ro: {
      title: 'Unix, Linux și BSD: Îmblânzirea liniei de comandă',
      tagline: 'Zero experiență anterioară necesară • Rampa blândă de intrare',
      description:
        'Nu ai mai folosit niciodată Linux sau te intimidează ecranul negru? Înțelege natural shell-ul, ierarhia /, permisiunile, editoarele vi/ee/nano, fluxurile și pipe-urile, procesele și inspecția socket-urilor în VM-uri resetabile.',
    },
    chapters: [
      {
        track: '00-unix-and-terminal',
        order: 1,
        globalOrder: 0,
        slug: '01-demystifying-the-black-screen',
        difficulty: 'Absolute Beginner',
        estimatedMinutes: 20,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['macOS', 'Alpine', 'FreeBSD', 'OpenBSD'],
        en: {
          title: 'Conquering Terminal Fear — UNIX, Linux, BSD & How They Differ from Windows and macOS',
          shortTitle: 'Demystifying the Black Screen',
          summary: 'Why terminals beat GUIs at composability, how BSD and Linux relate to macOS and Windows, and how to read your first prompt without fear.',
        },
        ro: {
          title: 'Fără teamă de ecranul negru — UNIX, Linux, BSD și diferențele față de Windows și macOS',
          shortTitle: 'Demistificarea terminalului',
          summary: 'De ce linia de comandă excelează prin compozabilitate, legătura dintre BSD, Linux, macOS și Windows și anatomia primului prompt.',
        },
      },
      {
        track: '00-unix-and-terminal',
        order: 2,
        globalOrder: 0,
        slug: '02-filesystem-navigation-and-permissions',
        difficulty: 'Absolute Beginner',
        estimatedMinutes: 24,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['Alpine', 'Debian', 'FreeBSD', 'OpenBSD'],
        en: {
          title: 'Everything Is a File — Navigating / & Mastering Permissions',
          shortTitle: 'Navigating / & Permissions',
          summary: 'Tour hier(7) (/etc vs /usr/local/etc, /dev/null, /proc vs sysctl), navigate paths effortlessly, and master rwx octal permissions, sudo, and doas.',
        },
        ro: {
          title: 'Totul este un fișier — Navigarea în / și stăpânirea permisiunilor',
          shortTitle: 'Ierarhia / și permisiunile rwx',
          summary: 'Explorează hier(7) (/etc vs /usr/local/etc, /dev/null, /proc vs sysctl), căile relative/absolute și permisiunile octale rwx, sudo și doas.',
        },
      },
      {
        track: '00-unix-and-terminal',
        order: 3,
        globalOrder: 0,
        slug: '03-writing-and-editing-files',
        difficulty: 'Absolute Beginner',
        estimatedMinutes: 20,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['Alpine', 'FreeBSD', 'OpenBSD'],
        en: {
          title: 'Reading, Creating & Editing Text Without Getting Trapped in vi',
          shortTitle: 'Reading & Editing Files (nano, ee, vi)',
          summary: 'Read huge files safely with less, generate configs with single-quoted Heredocs, use nano/ee, and master the 5-minute vi survival shield.',
        },
        ro: {
          title: 'Citirea, crearea și editarea fișierelor text fără să rămâi blocat în vi',
          shortTitle: 'Citirea și editarea textului (nano, ee, vi)',
          summary: 'Citește fișiere mari cu less, scrie configurații prin Heredoc, folosește nano/ee și stăpânește scutul de supraviețuire de 5 minute pentru vi.',
        },
      },
      {
        track: '00-unix-and-terminal',
        order: 4,
        globalOrder: 0,
        slug: '04-streams-redirection-and-pipes',
        difficulty: 'Absolute Beginner',
        estimatedMinutes: 24,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['POSIX Shell', 'Linux', 'BSD'],
        en: {
          title: 'The UNIX Superpower — Streams, Redirection & Pipelines',
          shortTitle: 'Streams, Redirection & Pipes',
          summary: 'Visualize stdin (0), stdout (1), and stderr (2), avoid the > truncation trap, split streams with tee, and chain grep, awk, sort, and uniq.',
        },
        ro: {
          title: 'Superputerea UNIX — Fluxuri standard, redirecționare și înlănțuiri (pipes)',
          shortTitle: 'Fluxuri, redirecționare și pipe-uri',
          summary: 'Vizualizează stdin (0), stdout (1) și stderr (2), evită capcana suprascrierii cu >, folosește tee și înlănțuie grep, awk, sort și uniq.',
        },
      },
      {
        track: '00-unix-and-terminal',
        order: 5,
        globalOrder: 0,
        slug: '05-processes-signals-and-logs',
        difficulty: 'Beginner',
        estimatedMinutes: 23,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['Alpine', 'Debian', 'FreeBSD', 'OpenBSD'],
        en: {
          title: 'Inside the Living System — Processes, Signals & Reading Logs',
          shortTitle: 'Processes, Signals & Logs',
          summary: 'Understand PIDs, exit codes ($?), ps aux, top, background jobs, polite SIGTERM (15) vs SIGKILL (9), and real-time log tailing with tail -f.',
        },
        ro: {
          title: 'În interiorul sistemului viu — Procese, semnale și citirea jurnalelor (logs)',
          shortTitle: 'Procese, semnale și jurnale',
          summary: 'Înțelege PID-urile, codul de ieșire ($?), ps aux, top, procesele în fundal, SIGTERM (15) vs SIGKILL (9) și urmărirea live cu tail -f.',
        },
      },
      {
        track: '00-unix-and-terminal',
        order: 6,
        globalOrder: 0,
        slug: '06-network-visibility-from-the-shell',
        difficulty: 'Beginner',
        estimatedMinutes: 25,
        linkedLabId: 'lab-00-unix-terminal-sandbox',
        osBadges: ['Linux ip/ss', 'FreeBSD sockstat', 'OpenBSD fstat'],
        en: {
          title: 'Seeing the Network From the Shell (Bridge to Track 01)',
          shortTitle: 'Network Visibility From the Shell',
          summary: 'Compare Linux ip/ss against BSD ifconfig/sockstat/netstat/fstat, test ports with Netcat (nc), and capture your first .pcap with tcpdump.',
        },
        ro: {
          title: 'Cum vezi rețeaua din shell (Puntea către Modulul 01)',
          shortTitle: 'Vizibilitatea rețelei din shell',
          summary: 'Compară comenzile Linux ip/ss cu BSD ifconfig/sockstat/netstat/fstat, testează porturi cu Netcat (nc) și capturează pachete cu tcpdump.',
        },
      },
    ],
  },
  {
    id: '01-foundations',
    number: '01',
    accent: 'cyan',
    en: {
      title: 'First Principles: How Networks Actually Speak',
      tagline: 'Tailored for beginners, Mac users & career switchers',
      description:
        'Start at physical bit transitions and Ethernet II frames, contrast shared hubs with learning switches, capture zero-noise ARP on FreeDOS, and trace every packet emitted when your MacBook wakes up.',
    },
    ro: {
      title: 'Principii fundamentale: Cum comunică rețelele în realitate',
      tagline: 'Conceput pentru începători, utilizatori macOS și reconversie profesională',
      description:
        'Pornim de la semnale și cadre Ethernet II, comparăm hub-urile L1 cu switch-urile cu învățare MAC, disecăm ARP fără zgomot de fundal pe FreeDOS și urmărim fiecare pachet emis când deschizi MacBook-ul.',
    },
    chapters: [
      {
        track: '01-foundations',
        order: 1,
        globalOrder: 1,
        slug: '01-bits-frames-and-wires',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        linkedLabId: '01-ethernet-hubs-switches-arp',
        osBadges: ['Alpine', 'OpenBSD', 'macOS'],
        en: {
          title: 'Signals, Ethernet II Frames, and MAC Addresses',
          shortTitle: 'Bits, Frames & MACs',
          summary: 'Decode 14-byte Ethernet II headers, OUI / locally-administered MAC bits, and EtherTypes on the wire.',
        },
        ro: {
          title: 'Semnale, cadre Ethernet II și adrese MAC',
          shortTitle: 'Biți, cadre și adrese MAC',
          summary: 'Decodifică antetele Ethernet II de 14 octeți, biții U/L și I/G din adresele MAC și valorile EtherType.',
        },
      },
      {
        track: '01-foundations',
        order: 2,
        globalOrder: 2,
        slug: '02-hubs-switches-and-broadcasts',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        linkedLabId: '01-ethernet-hubs-switches-arp',
        osBadges: ['Alpine', 'L1 Hub', 'L2 Switch'],
        en: {
          title: 'Shared Media vs. L2 Switching & MAC Learning',
          shortTitle: 'Hubs, Switches & Broadcasts',
          summary: 'Contrast L1 repeater flooding against IEEE 802.1D source-MAC learning and unicast port isolation.',
        },
        ro: {
          title: 'Medii partajate vs. comutare L2 și învățarea adreselor MAC',
          shortTitle: 'Hub-uri, switch-uri și broadcast',
          summary: 'Compară inundarea pe hub-uri L1 cu învățarea adreselor MAC (IEEE 802.1D) și izolarea traficului unicast.',
        },
      },
      {
        track: '01-foundations',
        order: 3,
        globalOrder: 3,
        slug: '03-arp-zero-noise',
        difficulty: 'Beginner',
        estimatedMinutes: 22,
        linkedLabId: '06-freedos-mtcp-zero-noise',
        osBadges: ['FreeDOS + mTCP', 'Alpine'],
        en: {
          title: 'Discovering Neighbors with ARP (Zero-Noise Look via FreeDOS & mTCP)',
          shortTitle: 'Zero-Noise ARP (FreeDOS)',
          summary: 'Silence background OS chatter completely and inspect the exact 4 frames of ARP + ICMP on a 32 MB DOS stack.',
        },
        ro: {
          title: 'Descoperirea vecinilor prin ARP (Disecție fără zgomot cu FreeDOS și mTCP)',
          shortTitle: 'ARP fără zgomot (FreeDOS)',
          summary: 'Elimină complet zgomotul de fundal al sistemelor moderne și observă cele 4 cadre exacte ARP + ICMP.',
        },
      },
      {
        track: '01-foundations',
        order: 4,
        globalOrder: 4,
        slug: '04-ip-packets-and-the-post-office',
        difficulty: 'Beginner',
        estimatedMinutes: 24,
        linkedLabId: '02-ip-subnetting-static-routing',
        osBadges: ['Alpine', 'OpenBSD'],
        en: {
          title: "Why MACs Aren't Enough — IPv4, IPv6 & Encapsulation",
          shortTitle: 'IP Packets & Encapsulation',
          summary: 'Understand why end-to-end IP hierarchy sits inside hop-by-hop Ethernet frames, plus MTU & fragmentation.',
        },
        ro: {
          title: 'De ce adresele MAC nu sunt suficiente — IPv4, IPv6 și încapsularea',
          shortTitle: 'Pachete IP și încapsulare',
          summary: 'Înțelege de ce adresarea ierarhică IP călătorește în interiorul cadrelor Ethernet rescrise la fiecare hop.',
        },
      },
      {
        track: '01-foundations',
        order: 5,
        globalOrder: 5,
        slug: '05-cold-boot-dhcp-and-dns',
        difficulty: 'Beginner',
        estimatedMinutes: 25,
        linkedLabId: '01-ethernet-hubs-switches-arp',
        osBadges: ['Alpine', 'DHCPv4/v6', 'Host NAT'],
        en: {
          title: 'What Happens the Second You Open Your MacBook (DORA & DNS Resolution)',
          shortTitle: 'Cold Boot: DHCP & DNS',
          summary: 'Trace DHCPv4 DORA, IPv6 SLAAC Router Advertisements, ARP gateway discovery, and UDP/53 DNS queries.',
        },
        ro: {
          title: 'Ce se întâmplă în secunda în care deschizi MacBook-ul (DORA și rezoluția DNS)',
          shortTitle: 'Pornire la rece: DHCP și DNS',
          summary: 'Urmărește secvența DHCPv4 DORA, SLAAC în IPv6, descoperirea gateway-ului prin ARP și interogările DNS.',
        },
      },
    ],
  },
  {
    id: '02-engineering',
    number: '02',
    accent: 'emerald',
    en: {
      title: 'Core Network Engineering',
      tagline: 'Subnets, Linux/BSD routing, 802.1Q VLANs, NAT & TCP internals',
      description:
        'Master binary prefix math visually, turn Linux and BSD VMs into routers, slice physical links with OpenWrt 802.1Q trunks, verify NAT across dual wires, and dissect TCP loss in tcpflowy.',
    },
    ro: {
      title: 'Ingineria fundamentală a rețelelor',
      tagline: 'Subrețele CIDR, rutare Linux/BSD, VLAN-uri 802.1Q, NAT și TCP în profunzime',
      description:
        'Stăpânește vizual aritmetica binară CIDR, construiește routere pe Linux și BSD, segmentează cabluri cu trunk-uri 802.1Q în OpenWrt, verifică NAT pe două fire și disecă TCP în tcpflowy.',
    },
    chapters: [
      {
        track: '02-engineering',
        order: 1,
        globalOrder: 6,
        slug: '01-visual-subnetting-and-cidr',
        difficulty: 'Beginner',
        estimatedMinutes: 25,
        linkedLabId: '02-ip-subnetting-static-routing',
        osBadges: ['Alpine', 'OpenBSD'],
        en: {
          title: 'Binary Without Pain — CIDR, Netmasks & Prefix Math',
          shortTitle: 'Visual Subnetting & CIDR',
          summary: 'Explore bitwise AND netmask math, /8../32 CIDR boundaries, RFC 3021 /31 links, and Longest-Prefix Match.',
        },
        ro: {
          title: 'Binar fără dureri de cap — CIDR, măști de rețea și aritmetica prefixelor',
          shortTitle: 'Subrețele vizuale și CIDR',
          summary: 'Explorează interactiv operațiile pe biți, granițele CIDR /8../32, legăturile /31 și regula Longest-Prefix Match.',
        },
      },
      {
        track: '02-engineering',
        order: 2,
        globalOrder: 7,
        slug: '02-routing-from-scratch',
        difficulty: 'Beginner',
        estimatedMinutes: 25,
        linkedLabId: '02-ip-subnetting-static-routing',
        osBadges: ['Alpine', 'FreeBSD', 'OpenBSD'],
        en: {
          title: 'Turning a Plain Linux or BSD Box into a Router (iproute2, TTL, ICMP)',
          shortTitle: 'Routing From Scratch',
          summary: 'Enable kernel IP forwarding, fix asymmetric return routes, and verify MAC rewrites & TTL decrements.',
        },
        ro: {
          title: 'Cum transformi un sistem Linux sau BSD într-un router (iproute2, TTL, ICMP)',
          shortTitle: 'Rutare statică de la zero',
          summary: 'Activează IP forwarding în kernel, depanează rutele de întoarcere și verifică rescrierea MAC și scăderea TTL.',
        },
      },
      {
        track: '02-engineering',
        order: 3,
        globalOrder: 8,
        slug: '03-vlans-and-8021q-trunking',
        difficulty: 'Intermediate',
        estimatedMinutes: 30,
        linkedLabId: '07-openwrt-8021q-vlans',
        osBadges: ['OpenWrt', 'Alpine'],
        en: {
          title: 'Slicing Physical Wires — 802.1Q VLANs & Router-on-a-Stick with OpenWrt',
          shortTitle: '802.1Q VLANs & Trunking',
          summary: 'Configure modern UCI bridge-vlan filtering, capture 0x8100 tags on trunk wires, and isolate guest subnets.',
        },
        ro: {
          title: 'Partiționarea firelor fizice — VLAN-uri 802.1Q și Router-on-a-Stick cu OpenWrt',
          shortTitle: 'VLAN-uri 802.1Q și Trunking',
          summary: 'Configurează bridge-vlan în OpenWrt UCI, capturează etichete 0x8100 pe legătura trunk și izolează subrețelele.',
        },
      },
      {
        track: '02-engineering',
        order: 4,
        globalOrder: 9,
        slug: '04-nat-and-port-forwarding',
        difficulty: 'Intermediate',
        estimatedMinutes: 28,
        linkedLabId: '03-openbsd-pf-stateful-nat',
        osBadges: ['OpenBSD pf', 'Linux nftables'],
        en: {
          title: 'How One Public IP Serves a Whole House (SNAT, Masquerade, DNAT & Conntrack)',
          shortTitle: 'NAT & Port Forwarding',
          summary: 'Trace 5-tuple state translation, port rewriting, checksum updates, and dual-wire NAT proofs.',
        },
        ro: {
          title: 'Cum deservește un singur IP public o întreagă rețea (SNAT, Masquerade, DNAT și Conntrack)',
          shortTitle: 'NAT și Port Forwarding',
          summary: 'Urmărește translatarea stărilor 5-tuple, rescrierea porturilor, sumele de control și dovezile pe două fire.',
        },
      },
      {
        track: '02-engineering',
        order: 5,
        globalOrder: 10,
        slug: '05-tcp-under-the-microscope',
        difficulty: 'Intermediate',
        estimatedMinutes: 32,
        linkedLabId: '05-tcp-handshakes-window-loss',
        osBadges: ['Alpine', 'FreeDOS', 'tcpflowy'],
        en: {
          title: 'Handshakes, SEQ/ACK Math, Sliding Windows & Packet Loss in tcpflowy',
          shortTitle: 'TCP Under the Microscope',
          summary: 'Step through 3-way handshakes, window scaling, 3× Dup ACKs, Fast Retransmits, and Mathis throughput collapse.',
        },
        ro: {
          title: 'TCP sub microscop — Three-Way Handshake, aritmetica SEQ/ACK, ferestre glisante și pierderi în tcpflowy',
          shortTitle: 'TCP sub microscop',
          summary: 'Analizează inițierea în trei pași, scalarea ferestrei, confirmările duplicate și retransmiterile în tcpflowy.',
        },
      },
    ],
  },
  {
    id: '03-systems-and-routing',
    number: '03',
    accent: 'indigo',
    en: {
      title: 'Systems, Firewalls & Internet Protocols',
      tagline: 'OpenBSD pf, CARP/pfsync HA, multi-vendor eBGP, WireGuard & Plan 9',
      description:
        'Build production stateful firewalls, sub-second failover gateways, RFC 8212 multi-vendor eBGP peering between MikroTik CHR and OpenBSD, WireGuard tunnels, and Plan 9 synthetic /net filesystems.',
    },
    ro: {
      title: 'Sisteme de operare, firewall-uri și protocoale Internet',
      tagline: 'OpenBSD pf, clustere CARP/pfsync, eBGP multi-vendor, WireGuard și Plan 9',
      description:
        'Construiește firewall-uri cu stare în OpenBSD pf, clustere HA cu failover sub o secundă, sesiuni eBGP multi-vendor (MikroTik CHR ↔ OpenBSD), tuneluri WireGuard și stive /net distribuite în Plan 9.',
    },
    chapters: [
      {
        track: '03-systems-and-routing',
        order: 1,
        globalOrder: 11,
        slug: '01-stateful-firewalls-openbsd-pf',
        difficulty: 'Intermediate',
        estimatedMinutes: 30,
        linkedLabId: '03-openbsd-pf-stateful-nat',
        osBadges: ['OpenBSD', 'Debian', 'NetBSD'],
        en: {
          title: 'Philosophy & Practice of Stateful Packet Filtering (OpenBSD pf & nftables)',
          shortTitle: 'Stateful Firewalls (pf & nft)',
          summary: 'Master last-match-wins vs. quick rules, red-black state tables, pflog0 telemetry, and nftables sets.',
        },
        ro: {
          title: 'Filosofia și practica filtrării cu stare a pachetelor (OpenBSD pf și nftables)',
          shortTitle: 'Firewall-uri cu stare (pf & nft)',
          summary: 'Stăpânește evaluarea regulilor în OpenBSD pf, tabelele de stare, telemetria pflog0 și echivalentele nftables.',
        },
      },
      {
        track: '03-systems-and-routing',
        order: 2,
        globalOrder: 12,
        slug: '02-high-availability-carp-pfsync',
        difficulty: 'Advanced',
        estimatedMinutes: 35,
        linkedLabId: '04-openbsd-carp-pfsync-ha',
        osBadges: ['OpenBSD', 'Alpine'],
        en: {
          title: 'Immortal Gateways — Sub-Second Failover with CARP & pfsync',
          shortTitle: 'HA Failover: CARP & pfsync',
          summary: 'Pair virtual MAC/IP election (IP proto 112) with live TCP state replication (IP proto 240) across cable cuts.',
        },
        ro: {
          title: 'Gateway-uri nemuritoare — Failover sub o secundă cu CARP și pfsync',
          shortTitle: 'Failover HA: CARP și pfsync',
          summary: 'Combină adresele virtuale CARP (proto 112) cu replicarea stărilor TCP prin pfsync (proto 240) fără întreruperi.',
        },
      },
      {
        track: '03-systems-and-routing',
        order: 3,
        globalOrder: 13,
        slug: '03-autonomous-systems-and-ebgp',
        difficulty: 'Advanced',
        estimatedMinutes: 35,
        linkedLabId: '08-mikrotik-openbsd-ebgp',
        osBadges: ['MikroTik CHR v7', 'OpenBSD'],
        en: {
          title: 'How the Global Internet Routes — Multi-Vendor eBGP (MikroTik CHR ↔ OpenBSD)',
          shortTitle: 'Autonomous Systems & eBGP',
          summary: 'Peer AS 65001 and AS 65002 over TCP/179, author RFC 8212 filters, and engineer LOCAL_PREF / AS_PATH failover.',
        },
        ro: {
          title: 'Cum rutează Internetul global — eBGP multi-vendor (MikroTik CHR ↔ OpenBSD)',
          shortTitle: 'Sisteme Autonome și eBGP',
          summary: 'Conectează AS 65001 și AS 65002 pe TCP/179, aplică politica RFC 8212 și controlează failover-ul prin LOCAL_PREF.',
        },
      },
      {
        track: '03-systems-and-routing',
        order: 4,
        globalOrder: 14,
        slug: '04-modern-tunnels-wireguard',
        difficulty: 'Intermediate',
        estimatedMinutes: 28,
        linkedLabId: '02-ip-subnetting-static-routing',
        osBadges: ['Debian', 'OpenBSD'],
        en: {
          title: 'Cryptography on the Wire — Point-to-Point & Site-to-Site WireGuard',
          shortTitle: 'Modern Tunnels: WireGuard',
          summary: 'Understand Cryptokey Routing, Noise_IKpsk2 handshakes, 1420-byte tunnel MTU math, and cross-OS wg0 links.',
        },
        ro: {
          title: 'Criptografie pe fir — Tuneluri WireGuard punct-la-punct și site-to-site',
          shortTitle: 'Tuneluri moderne: WireGuard',
          summary: 'Înțelege Cryptokey Routing, protocolul Noise, calculul exact al MTU-ului de 1420 octeți și interoperabilitatea Linux ↔ OpenBSD.',
        },
      },
      {
        track: '03-systems-and-routing',
        order: 5,
        globalOrder: 15,
        slug: '05-beyond-sockets-plan9-9p',
        difficulty: 'Intermediate',
        estimatedMinutes: 32,
        linkedLabId: '09-plan9-9p2000-remote-net',
        osBadges: ['9front (Plan 9)', 'Alpine'],
        en: {
          title: 'Everything is a File — Distributed /net Stacks with Plan 9 (9front) & 9P2000',
          shortTitle: 'Beyond Sockets: Plan 9 & 9P',
          summary: 'Dial TCP without BSD socket() via /net/tcp/clone and mount a remote gateway stack over 9P2000 (TCP/564).',
        },
        ro: {
          title: 'Totul este un fișier — Stive /net distribuite cu Plan 9 (9front) și 9P2000',
          shortTitle: 'Dincolo de socket-uri: Plan 9 & 9P',
          summary: 'Deschide conexiuni TCP fără apelul socket() prin /net/tcp/clone și importă o stivă /net la distanță prin 9P2000.',
        },
      },
    ],
  },
  {
    id: '04-security-and-whitehat',
    number: '04',
    accent: 'rose',
    en: {
      title: 'Traffic Forensics, Exploits & White-Hat Security',
      tagline: 'Air-gapped offensive mechanics paired with kernel & router hardening',
      description:
        'Investigate how classic protocols break under untrusted inputs—ARP poisoning, CAM floods, SYN exhaustion, TCP session hijacking, stealth Nmap scans, and sub-prefix BGP hijacks—and engineer verifiable defenses.',
    },
    ro: {
      title: 'Criminalistică de rețea, exploatarea protocoalelor și securitate white-hat',
      tagline: 'Mecanisme ofensive izolate, dublate de întărirea kernelului și a routerelor',
      description:
        'Analizează pe fir cum pot fi exploatate protocoalele clasice — otrăvire ARP, inundare CAM, SYN flood, deturnare TCP, scanări discrete Nmap și deturnări BGP sub-prefix — și implementează măsuri defensive verificabile.',
    },
    chapters: [
      {
        track: '04-security-and-whitehat',
        order: 1,
        globalOrder: 16,
        slug: '01-airgapped-offensive-methodology',
        difficulty: 'Intermediate',
        estimatedMinutes: 25,
        linkedLabId: '10-layer2-arp-mitm-cam-flood',
        osBadges: ['Debian', 'OpenBSD', 'tcpflowy'],
        en: {
          title: "Thinking Like an Attacker Safely inside Etherloom's Userspace Fabric",
          shortTitle: 'Air-Gapped White-Hat Methodology',
          summary: 'Threat-model 1980s protocol trust assumptions safely inside unprivileged UDP sandboxes with SPLT forensics.',
        },
        ro: {
          title: 'Să gândești ca un atacator în siguranță în arhitectura userspace din Etherloom',
          shortTitle: 'Metodologie white-hat izolată',
          summary: 'Modelează ipotezele de încredere ale protocoalelor clasice într-un mediu 100% izolat și colectează probe .pcap.',
        },
      },
      {
        track: '04-security-and-whitehat',
        order: 2,
        globalOrder: 17,
        slug: '02-layer2-mitm-arp-and-cam',
        difficulty: 'Intermediate',
        estimatedMinutes: 30,
        linkedLabId: '10-layer2-arp-mitm-cam-flood',
        osBadges: ['Debian', 'OpenWrt', 'OpenBSD'],
        en: {
          title: 'Owning the Local Wire — ARP Cache Poisoning, CAM Flooding & L2 Defenses',
          shortTitle: 'L2 MITM: ARP & CAM Defenses',
          summary: 'Execute unsolicited ARP MITM and bridge FDB floods, then lock ports down with nftables bridge DAI.',
        },
        ro: {
          title: 'Controlul firului local — Otrăvirea cache-ului ARP, inundarea tabelei CAM și apărări L2',
          shortTitle: 'MITM L2: ARP, CAM și apărări',
          summary: 'Demonstrează interpunerea ARP și epuizarea FDB pe switch, apoi blochează atacul prin reguli nftables bridge (DAI).',
        },
      },
      {
        track: '04-security-and-whitehat',
        order: 3,
        globalOrder: 18,
        slug: '03-tcp-attacks-synflood-and-hijacking',
        difficulty: 'Advanced',
        estimatedMinutes: 35,
        linkedLabId: '11-tcp-synflood-rst-hijacking',
        osBadges: ['Debian', 'OpenBSD pf', 'Alpine'],
        en: {
          title: 'Weaponizing State — SYN Floods, RST Injection & SEQ/ACK Session Hijacking',
          shortTitle: 'TCP Attacks & pf synproxy',
          summary: 'Exhaust SYN_RCVD queues, dissect post-hijack ACK storms, and shield servers with OpenBSD pf synproxy state.',
        },
        ro: {
          title: 'Exploatarea stării TCP — Atacuri SYN Flood, injecție RST și deturnarea sesiunilor SEQ/ACK',
          shortTitle: 'Atacuri TCP și pf synproxy',
          summary: 'Epuizează coada SYN_RCVD, observă furtuna de confirmări după deturnare și protejează serverul cu pf synproxy state.',
        },
      },
      {
        track: '04-security-and-whitehat',
        order: 4,
        globalOrder: 19,
        slug: '04-stealth-recon-vs-intrusion-detection',
        difficulty: 'Intermediate',
        estimatedMinutes: 30,
        linkedLabId: '12-stealth-nmap-recon-pf-ids',
        osBadges: ['Debian', 'OpenBSD pf', 'Suricata'],
        en: {
          title: 'Nmap Scan Anatomy (SYN, FIN, Xmas) Under Wireshark vs. pf & IDS Rules',
          shortTitle: 'Stealth Recon vs. pf & IDS',
          summary: 'Dissect half-open and Xmas 0x29 flag scans, synthesize Suricata signatures, and auto-ban scanners in pf.',
        },
        ro: {
          title: 'Anatomia scanărilor Nmap (SYN, FIN, Xmas) în Wireshark vs. reguli pf și IDS',
          shortTitle: 'Scanări Nmap vs. pf și IDS',
          summary: 'Disecă sondele SYN și Xmas (0x29), extrage semnături Suricata în tcpflowy și blochează automat scanerele în pf.',
        },
      },
      {
        track: '04-security-and-whitehat',
        order: 5,
        globalOrder: 20,
        slug: '05-control-plane-bgp-hijacking',
        difficulty: 'Advanced',
        estimatedMinutes: 35,
        linkedLabId: '13-bgp-subprefix-hijack-filtering',
        osBadges: ['MikroTik CHR v7', 'OpenBSD'],
        en: {
          title: 'Hijacking the Internet — Rogue Sub-Prefix BGP Announcements & Route Filtering',
          shortTitle: 'BGP Hijacking & RPKI Defense',
          summary: 'Divert live Autonomous System traffic with a rogue /24 sub-prefix and defeat it with RPKI roa-set validation.',
        },
        ro: {
          title: 'Deturnarea Internetului — Anunțuri BGP sub-prefix neautorizate și filtrarea rutelor',
          shortTitle: 'Deturnări BGP și validare RPKI',
          summary: 'Deturnează traficul inter-AS printr-un sub-prefix /24 neautorizat și oprește atacul prin filtre stricte și RPKI roa-set.',
        },
      },
    ],
  },
];

export function getAllChaptersFlat(): ChapterMeta[] {
  return CURRICULUM_TRACKS.flatMap((t) => t.chapters);
}

export function getTrackById(trackId: string): TrackMeta | undefined {
  return CURRICULUM_TRACKS.find((t) => t.id === trackId);
}

export function getAdjacentChapters(trackId: string, slug: string): {
  prev?: ChapterMeta;
  next?: ChapterMeta;
  current?: ChapterMeta;
} {
  const all = getAllChaptersFlat();
  const idx = all.findIndex((c) => c.track === trackId && c.slug === slug);
  if (idx === -1) return {};
  return {
    current: all[idx],
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
  };
}

export function getChapterTitle(ch: ChapterMeta, locale: Locale): string {
  return ch[locale].title;
}
