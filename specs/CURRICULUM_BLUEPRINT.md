# `etherloom.org` — Master 5-Track Curriculum Blueprint

**Subtitle (`EN`):** *From Zero to Network Engineer & White-Hat Analyst (Starting with Zero Terminal Fear)*  
**Subtitle (`RO`):** *De la zero la inginer de rețea și analist de securitate white-hat (Fără teamă de linia de comandă)*  
**Scope:** Track 00 (6 Chapters) + Tracks 01–04 (4 × 5 Chapters) = **26 Chapters per Language** (**52 Complete MDX Lessons** across `/` and `/ro/`)  
**Target Depth per Chapter:** `1,500–2,500` words per language (`1,700–2,500` words in Track 00; strict structure per `specs/EDITORIAL_STYLE_GUIDE.md`)

---

## 1. Pedagogical Progression & Frontmatter Schema

```mermaid
flowchart LR
  T0["Track 00: Unix, Linux & BSD\n00-unix-and-terminal\nShell • / Hierarchy • vi/ee • Pipes • Processes • Sockets"] --> T1["Track 01: First Principles\n01-foundations\nBits • Frames • Switches • ARP • DHCP/DNS"]
  T1 --> T2["Track 02: Core Engineering\n02-engineering\nCIDR • Routing • 802.1Q VLANs • NAT • TCP"]
  T2 --> T3["Track 03: Systems & Internet\n03-systems-and-routing\nOpenBSD pf • CARP/pfsync • eBGP • WireGuard • 9P2000"]
  T3 --> T4["Track 04: Security & White-Hat\n04-security-and-whitehat\nMethodology • L2 MITM • TCP Hijack • Recon/IDS • BGP Hijack"]
```

### 1.1 Astro Content Collection Frontmatter Schema (`src/content.config.ts`)
Every chapter in `src/content/learn/{en,ro}/<track>/<slug>.mdx` validates against:
```ts
z.object({
  track: z.enum([
    '00-unix-and-terminal',
    '01-foundations',
    '02-engineering',
    '03-systems-and-routing',
    '04-security-and-whitehat',
  ]),
  chapterOrder: z.number().int().min(1).max(6),
  title: z.string(),
  subtitle: z.string(),
  difficulty: z.enum(['Absolute Beginner', 'Beginner', 'Intermediate', 'Advanced']),
  estimatedMinutes: z.number().int().min(10).max(60),
  linkedLabId: z.string().optional(),
})
```

---

## 2. Complete Track & Chapter Matrix (Quick Overview)

| # | Track / Slug | English Title (`EN`) | Romanian Title (`RO`) | MDX Widgets | Linked Lab(s) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **0.1** | `00-unix-and-terminal/01-demystifying-the-black-screen` | Conquering Terminal Fear — UNIX, Linux, BSD & How They Differ from Windows and macOS | Fără teamă de ecranul negru — UNIX, Linux, BSD și diferențele față de Windows și macOS | `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **0.2** | `00-unix-and-terminal/02-filesystem-navigation-and-permissions` | Everything Is a File — Navigating `/` & Mastering Permissions | Totul este un fișier — Navigarea în `/` și stăpânirea permisiunilor | `UnixRosetta`, `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **0.3** | `00-unix-and-terminal/03-writing-and-editing-files` | Reading, Creating & Editing Text Without Getting Trapped in `vi` | Citirea, crearea și editarea fișierelor text fără să rămâi blocat în `vi` | `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **0.4** | `00-unix-and-terminal/04-streams-redirection-and-pipes` | The UNIX Superpower — Streams, Redirection & Pipelines | Superputerea UNIX — Fluxuri standard, redirecționare și înlănțuiri (`pipes`) | `PipelineVisualizer`, `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **0.5** | `00-unix-and-terminal/05-processes-signals-and-logs` | Inside the Living System — Processes, Signals & Reading Logs | În interiorul sistemului viu — Procese, semnale și citirea jurnalelor (`logs`) | `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **0.6** | `00-unix-and-terminal/06-network-visibility-from-the-shell` | Seeing the Network From the Shell (Bridge to Track 01) | Cum vezi rețeaua din `shell` (Puntea către Modulul 01) | `UnderTheHood`, `EtherloomLabCard` | `lab-00-unix-terminal-sandbox` |
| **1.1** | `01-foundations/01-bits-frames-and-wires` | Signals, Ethernet II Frames, and MAC Addresses | Semnale, cadre Ethernet II și adrese MAC | `PacketXRay(ethernet)`, `UnderTheHood`, `EtherloomLabCard` | `01-ethernet-hubs-switches-arp` |
| **1.2** | `01-foundations/02-hubs-switches-and-broadcasts` | Shared Media vs. L2 Switching & MAC Learning | Medii partajate vs. comutare L2 și învățarea adreselor MAC | `PacketXRay(ethernet)`, `UnderTheHood`, `EtherloomLabCard` | `01-ethernet-hubs-switches-arp` |
| **1.3** | `01-foundations/03-arp-zero-noise` | Discovering Neighbors with ARP (Zero-Noise Look via FreeDOS & `mTCP`) | Descoperirea vecinilor prin ARP (Disecție fără zgomot cu FreeDOS și `mTCP`) | `PacketXRay(arp)`, `UnderTheHood`, `EtherloomLabCard` | `06-freedos-mtcp-zero-noise`, `01-ethernet-hubs-switches-arp` |
| **1.4** | `01-foundations/04-ip-packets-and-the-post-office` | Why MACs Aren't Enough — IPv4, IPv6 & Encapsulation | De ce adresele MAC nu sunt suficiente — IPv4, IPv6 și încapsularea | `PacketXRay(ipv4)`, `UnderTheHood`, `EtherloomLabCard` | `02-ip-subnetting-static-routing` |
| **1.5** | `01-foundations/05-cold-boot-dhcp-and-dns` | What Happens the Second You Open Your MacBook (`DORA` & DNS Resolution) | Ce se întâmplă în secunda în care deschizi MacBook-ul (`DORA` și rezoluția DNS) | `PacketXRay(ipv4)`, `UnderTheHood`, `EtherloomLabCard` | `01-ethernet-hubs-switches-arp` *(+ `dhcp_server` & `nat_gateway`)* |
| **2.1** | `02-engineering/01-visual-subnetting-and-cidr` | Binary Without Pain — CIDR, Netmasks & Prefix Math | Binar fără dureri de cap — CIDR, măști de rețea și aritmetica prefixelor | `SubnetVisualizer`, `UnderTheHood`, `EtherloomLabCard` | `02-ip-subnetting-static-routing` |
| **2.2** | `02-engineering/02-routing-from-scratch` | Turning a Plain Linux or BSD Box into a Router (`iproute2`, TTL, ICMP) | Cum transformi un sistem Linux sau BSD într-un router (`iproute2`, TTL, ICMP) | `PacketXRay(ipv4)`, `UnderTheHood`, `EtherloomLabCard` | `02-ip-subnetting-static-routing` |
| **2.3** | `02-engineering/03-vlans-and-8021q-trunking` | Slicing Physical Wires — `802.1Q` VLANs & Router-on-a-Stick with OpenWrt | Partiționarea firelor fizice — VLAN-uri `802.1Q` și Router-on-a-Stick cu OpenWrt | `PacketXRay(vlan)`, `UnderTheHood`, `EtherloomLabCard` | `07-openwrt-8021q-vlans` |
| **2.4** | `02-engineering/04-nat-and-port-forwarding` | How One Public IP Serves a Whole House (SNAT, Masquerade, DNAT & Conntrack) | Cum deservește un singur IP public o întreagă rețea (SNAT, Masquerade, DNAT și Conntrack) | `PacketXRay(tcp)`, `UnderTheHood`, `EtherloomLabCard` | `03-openbsd-pf-stateful-nat` |
| **2.5** | `02-engineering/05-tcp-under-the-microscope` | Handshakes, `SEQ`/`ACK` Math, Sliding Windows & Packet Loss in `tcpflowy` | TCP sub microscop — `Three-Way Handshake`, aritmetica `SEQ`/`ACK`, ferestre glisante și pierderi în `tcpflowy` | `PacketXRay(tcp)`, `UnderTheHood`, `EtherloomLabCard` | `05-tcp-handshakes-window-loss`, `06-freedos-mtcp-zero-noise` |
| **3.1** | `03-systems-and-routing/01-stateful-firewalls-openbsd-pf` | Philosophy & Practice of Stateful Packet Filtering (`OpenBSD pf` & `nftables`) | Filosofia și practica filtrării cu stare a pachetelor (`OpenBSD pf` și `nftables`) | `PacketXRay(tcp)`, `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `03-openbsd-pf-stateful-nat` |
| **3.2** | `03-systems-and-routing/02-high-availability-carp-pfsync` | Immortal Gateways — Sub-Second Failover with `CARP` & `pfsync` | Gateway-uri nemuritoare — Failover sub o secundă cu `CARP` și `pfsync` | `PacketXRay(ipv4)`, `UnderTheHood`, `EtherloomLabCard` | `04-openbsd-carp-pfsync-ha` |
| **3.3** | `03-systems-and-routing/03-autonomous-systems-and-ebgp` | How the Global Internet Routes — Multi-Vendor `eBGP` (MikroTik CHR ↔ OpenBSD) | Cum rutează Internetul global — `eBGP` multi-vendor (MikroTik CHR ↔ OpenBSD) | `PacketXRay(tcp)`, `SubnetVisualizer`, `UnderTheHood`, `EtherloomLabCard` | `08-mikrotik-openbsd-ebgp` |
| **3.4** | `03-systems-and-routing/04-modern-tunnels-wireguard` | Cryptography on the Wire — Point-to-Point & Site-to-Site `WireGuard` | Criptografie pe fir — Tuneluri `WireGuard` punct-la-punct și site-to-site | `PacketXRay(ipv4)`, `UnderTheHood`, `EtherloomLabCard` | `02-ip-subnetting-static-routing` *(WireGuard overlay extension)* |
| **3.5** | `03-systems-and-routing/05-beyond-sockets-plan9-9p` | Everything is a File — Distributed `/net` Stacks with Plan 9 (`9front`) & `9P2000` | Totul este un fișier — Stive `/net` distribuite cu Plan 9 (`9front`) și `9P2000` | `PacketXRay(ninep)`, `UnderTheHood`, `EtherloomLabCard` | `09-plan9-9p2000-remote-net` |
| **4.1** | `04-security-and-whitehat/01-airgapped-offensive-methodology` | Thinking Like an Attacker Safely inside Etherloom's Userspace Fabric | Să gândești ca un atacator în siguranță în arhitectura userspace din Etherloom | `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `10-layer2-arp-mitm-cam-flood` |
| **4.2** | `04-security-and-whitehat/02-layer2-mitm-arp-and-cam` | Owning the Local Wire — ARP Cache Poisoning, CAM Flooding & L2 Defenses | Controlul firului local — Otrăvirea cache-ului ARP, inundarea tabelei CAM și apărări L2 | `PacketXRay(arp)`, `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `10-layer2-arp-mitm-cam-flood` |
| **4.3** | `04-security-and-whitehat/03-tcp-attacks-synflood-and-hijacking` | Weaponizing State — `SYN` Floods, `RST` Injection & `SEQ`/`ACK` Session Hijacking | Exploatarea stării TCP — Atacuri `SYN Flood`, injecție `RST` și deturnarea sesiunilor `SEQ`/`ACK` | `PacketXRay(tcp)`, `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `11-tcp-synflood-rst-hijacking` |
| **4.4** | `04-security-and-whitehat/04-stealth-recon-vs-intrusion-detection` | Nmap Scan Anatomy (`SYN`, `FIN`, `Xmas`) Under Wireshark vs. `pf` & IDS Rules | Anatomia scanărilor Nmap (`SYN`, `FIN`, `Xmas`) în Wireshark vs. reguli `pf` și IDS | `PacketXRay(tcp)`, `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `12-stealth-nmap-recon-pf-ids` |
| **4.5** | `04-security-and-whitehat/05-control-plane-bgp-hijacking` | Hijacking the Internet — Rogue Sub-Prefix BGP Announcements & Route Filtering | Deturnarea Internetului — Anunțuri BGP sub-prefix neautorizate și filtrarea rutelor | `SubnetVisualizer`, `AttackDefenseSplit`, `UnderTheHood`, `EtherloomLabCard` | `13-bgp-subprefix-hijack-filtering` |

---

## 3. Detailed Chapter-by-Chapter Pedagogical Specifications

---

### Track 00 — Unix, Linux & BSD: Conquering the Terminal (`00-unix-and-terminal`)
* **EN Track Title:** Unix, Linux & BSD: Conquering the Terminal
* **RO Track Title:** Unix, Linux și BSD: Îmblânzirea liniei de comandă
* **Target Audience:** Absolute terminal newcomers, Windows/macOS GUI users, students, and career switchers who want rock-solid Linux & BSD CLI fluency before inspecting packets.
* **Chapters (`1,700–2,500` words each in EN & RO):**
  1. `01-demystifying-the-black-screen`: GUI discoverability vs CLI composability, disposable CoW safety net in Etherloom, Terminal vs Shell vs Kernel, Bell Labs UNIX → cohesive BSD (`FreeBSD`/`OpenBSD`/`NetBSD`) vs Linux kernel + GNU/`musl` distributions, Windows (`C:\`, Registry) vs UNIX `/` & macOS Darwin/XNU BSD roots, prompt anatomy (`$` vs `#`), `man` (`/` & `q`), `Tab`, `Up/Down`, `Ctrl+C`.
  2. `02-filesystem-navigation-and-permissions`: `hier(7)` (`/`, `/bin`, `/etc` vs FreeBSD `/usr/local/etc`, `/home`, `/root`, `/tmp`, `/var/log`, `/dev/null`, `/dev/urandom`, `/proc` & `/sys` vs BSD `sysctl`), paths & file ops (`pwd`, `ls -la`, `cd`, `mkdir -p`, `cp -r`, `mv`, `rm -i`, `find`, `ln -s`), `rwx` & octal (`644`/`755`/`600`), `chmod`, `chown`, `UID 0`, `sudo` vs OpenBSD `doas`. Embeds `<UnixRosetta />`.
  3. `03-writing-and-editing-files`: Safe inspection (`cat`, `less`, `head`, `tail`, `wc -l`, `file` magic bytes), prompt file creation (`touch`, `echo >`, single-quoted `'EOF'` Heredocs), modeless `nano` & FreeBSD `ee`, and the 5-minute `vi`/`vim` survival shield (Normal vs Insert `i`, `Esc`, `:w`, `:wq`, `:q!`, `dd`, `/word`).
  4. `04-streams-redirection-and-pipes`: Doug McIlroy's UNIX philosophy, `stdin (0)` / `stdout (1)` / `stderr (2)`, redirection (`>`, `cat a > a` truncation hazard, `>>`, `<`, `2>`, `2>/dev/null`, `2>&1`, `tee` / `sudo tee`), and real log/config pipelines (`grep -i/-v/-E`, `cut`, `awk`, `sed`, `sort`, `uniq -c`, `tr`, `xargs`). Embeds `<PipelineVisualizer />`.
  5. `05-processes-signals-and-logs`: `PID`/`PPID`, `fork()`+`exec()`, `PID 1` (`init`/`openrc`/`systemd`/BSD `rc`), `$?` (`0` = success), `PATH`/`export`/`env`, `ps aux`, `top`/`htop`, job control (`Ctrl+Z`, `bg`, `fg`, `&`, `nohup`, `tmux`), POSIX signals (`SIGTERM 15`, `SIGHUP 1`, `SIGINT 2`, `SIGKILL 9`), `dmesg`, `/var/log/`, `tail -f`, `journalctl` vs `syslogd`.
  6. `06-network-visibility-from-the-shell`: Linux `ip addr`/`ip -br link` vs BSD/macOS `ifconfig` (`LOWER_UP` / `status: active` carrier detection on Etherloom virtual cables), `ip route`/`ip neigh` vs `netstat -rn`/`arp -an`, sockets (`ss -tulnp` vs FreeBSD `sockstat -4 -6 -l`/`-c` vs OpenBSD/NetBSD `netstat -na -f inet` & `fstat`), active probing (`ping`, `nc -vz`/`nc -l`, `curl -v`), and `tcpdump -ni <iface> -w capture.pcap` into Wireshark/`tcpflowy`. Links `<EtherloomLabCard labId="lab-00-unix-terminal-sandbox" />`.

---

### Track 01 — First Principles: How Networks Actually Speak (`01-foundations`)
* **EN Track Title:** First Principles: How Networks Actually Speak
* **RO Track Title:** Principii fundamentale: Cum comunică rețelele în realitate
* **Target Audience:** Complete networking beginners, macOS software developers, CS students, and career switchers.

#### Chapter 1.1 — `01-bits-frames-and-wires`
- **Routes:** `/learn/01-foundations/01-bits-frames-and-wires/` ↔ `/ro/learn/01-foundations/01-bits-frames-and-wires/`
- **EN Title:** Signals, Ethernet II Frames, and MAC Addresses
- **RO Title:** Semnale, cadre Ethernet II și adrese MAC
- **Mental Model:** Two people flashing Morse code down a pipe with no punctuation—why raw bits (`0`/`1`) are meaningless until you agree on where a message starts (Preamble/SFD), who it is for (`Dst MAC`), who sent it (`Src MAC`), and what language is inside (`EtherType`).
- **Learning Objectives:**
  1. Distinguish physical Layer 1 bit signaling from a structured 14-byte Layer 2 Ethernet II header + payload + 4-byte FCS.
  2. Decode any 48-bit MAC address (`52:54:00:10:01:01`), including the **OUI**, the **U/L bit** (universally burned-in vs. locally administered QEMU/macOS randomized MACs), and the **I/G bit** (unicast `0` vs. broadcast/multicast `1`).
  3. Identify key `EtherType` values (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6, `0x8100` `802.1Q` VLAN) directly in hex.
  4. Compare NIC naming across Linux (`eth0`), FreeBSD (`vtnet0`/`em0`), OpenBSD (`vio0`/`em0`), MikroTik (`ether1`), and Plan 9 (`/net/ether0`).
- **Interactive Components:**
  - `<PacketXRay protocol="ethernet" defaultField="dst_mac" />`
  - `<UnderTheHood title="Why Wireshark Rarely Shows Preamble or FCS — and How Etherloom's UDP PacketFabric Carries Frames" tag="QEMU & NIC Hardware" />` (explains NIC hardware stripping of the 8-byte preamble and 4-byte CRC-32 FCS, plus Etherloom's one-Ethernet-II-frame-per-UDP-datagram wire format).
  - `<EtherloomLabCard labId="01-ethernet-hubs-switches-arp" />`
- **CLI & Wire Exercise:** Inspect `ip -d link show eth0` (Alpine) vs. `ifconfig vio0` (OpenBSD) vs. `ifconfig en0` (macOS), then capture a single frame in Live Wireshark and verify byte offsets `0..5`, `6..11`, and `12..13`.

#### Chapter 1.2 — `02-hubs-switches-and-broadcasts`
- **Routes:** `/learn/01-foundations/02-hubs-switches-and-broadcasts/` ↔ `/ro/learn/01-foundations/02-hubs-switches-and-broadcasts/`
- **EN Title:** Shared Media vs. L2 Switching & MAC Learning
- **RO Title:** Medii partajate vs. comutare L2 și învățarea adreselor MAC
- **Mental Model:** Megaphone in an open-plan office (`L1 Hub` repeating every syllable to every desk) vs. an attentive mailroom clerk (`L2 Switch`) who quietly notes which door each sender walked out of—and only shouts to all doors when a letter is addressed to `EVERYONE` (`ff:ff:ff:ff:ff:ff`) or an unknown newcomer.
- **Learning Objectives:**
  1. Contrast an L1 repeater (`l1_hub`) against an IEEE `802.1D` learning bridge (`l2_switch`).
  2. Trace the exact **Source MAC Learning** algorithm (`(VLAN, src_mac) → ingress_port` + 300-second aging timer) vs. **Destination MAC Lookup** (unicast hit vs. unknown-unicast/broadcast/multicast flood).
  3. Prove that an L2 switch **never rewrites** `Src MAC` or `Dst MAC` when forwarding frames.
  4. Understand why a broadcast loop without STP melts a network within milliseconds (broadcast storm).
- **Interactive Components:**
  - `<PacketXRay protocol="ethernet" defaultField="src_mac" />`
  - `<UnderTheHood title="Inside L2SwitchCore: HashMap MAC Tables, 300s Aging & Loop Hop Guards" tag="Rust PacketFabric & Linux bridge" />` (contrasts `src-tauri/src/fabric.rs::L2SwitchCore` against Linux kernel `net/bridge/br_fdb.c`).
  - `<EtherloomLabCard labId="01-ethernet-hubs-switches-arp" highlightLinks={["link-h3-hub"]} />`
- **CLI & Wire Exercise:** Complete Steps 2–3 of **Lab 01**—tap bystander `h3`'s wire while `h1` pings `h2` through `hub-1` (witnessing leaked unicast frames), then re-cable onto `sw-1`, hover the live MAC table badge in Etherloom, and prove `h3`'s wire goes silent for unicast traffic.

#### Chapter 1.3 — `03-arp-zero-noise`
- **Routes:** `/learn/01-foundations/03-arp-zero-noise/` ↔ `/ro/learn/01-foundations/03-arp-zero-noise/`
- **EN Title:** Discovering Neighbors with ARP (Zero-Noise Look via FreeDOS & `mTCP`)
- **RO Title:** Descoperirea vecinilor prin ARP (Disecție fără zgomot cu FreeDOS și `mTCP`)
- **Mental Model:** Why opening Wireshark on your MacBook Wi-Fi looks terrifying (hundreds of mDNS, Bonjour, QUIC, and IPv6 Router Solicitation frames per minute)—and how booting a 32 MB single-tasking 1990s DOS machine (`FreeDOS + mTCP`) turns the wire completely silent (`0` packets!) until you press `Enter`.
- **Learning Objectives:**
  1. Dissect all 28 bytes of an **RFC 826 ARP** payload (`HTYPE=1`, `PTYPE=0x0800`, `OPER=1/2`, `SHA`, `SPA`, `THA`, `TPA`).
  2. Explain the classic Wire vs. Payload subtlety: why an ARP Request sets Ethernet `Dst MAC = ff:ff:ff:ff:ff:ff` (broadcast) while ARP `Target Hardware Address = 00:00:00:00:00:00`, whereas the ARP Reply returns **unicast** directly to the requester!
  3. Count and predict the exact 4-frame sequence (`ARP Req` → `ARP Reply` → `ICMP Echo Req` → `ICMP Echo Reply`) on a cold ARP cache, and why the second `ping` takes only 2 frames.
  4. Understand Gratuitous ARP (`SPA == TPA`) for duplicate IP detection and HA failover (`CARP`).
- **Interactive Components:**
  - `<PacketXRay protocol="arp" defaultField="oper" />`
  - `<UnderTheHood title="Crynwr Packet Drivers (INT 0x60) vs. Linux NAPI & Neighbor State Machines (REACHABLE / STALE / DELAY)" tag="FreeDOS i386 & Linux Neigh" />`
  - `<EtherloomLabCard labId="06-freedos-mtcp-zero-noise" highlightLinks={["link-wire-a"]} />`
- **CLI & Wire Exercise:** Silence IPv6 on `alpine-srv` (`sysctl net.ipv6.conf.eth0.disable_ipv6=1`), load `PCNTPK INT=0x60` on `dos-client` in **Lab 06**, inspect `ip neigh` (Linux) vs. `arp -na` (OpenBSD) vs. `arp -status` (`mTCP`), and capture the pure 4-packet exchange.

#### Chapter 1.4 — `04-ip-packets-and-the-post-office`
- **Routes:** `/learn/01-foundations/04-ip-packets-and-the-post-office/` ↔ `/ro/learn/01-foundations/04-ip-packets-and-the-post-office/`
- **EN Title:** Why MACs Aren't Enough — IPv4, IPv6 & Encapsulation
- **RO Title:** De ce adresele MAC nu sunt suficiente — IPv4, IPv6 și încapsularea
- **Mental Model:** Why a global postal system cannot route letters sorted by people's flat passport serial numbers (`MAC` — tied to hardware, zero geographic hierarchy): you need hierarchical ZIP codes / country-city-street prefixes (`IP`), placed inside fresh local delivery trucks (`Ethernet frames`) at every sorting hub (`router`).
- **Learning Objectives:**
  1. Master **Encapsulation** as nested byte envelopes: `[Ethernet Header | [IP Header | [TCP/UDP/ICMP Header | Payload]]]`.
  2. Understand the golden invariant of routing: **IP addresses are end-to-end (immutable without NAT), while MAC addresses are strictly hop-by-hop (rewritten at every router)!**
  3. Dissect the 20-byte IPv4 header (`Version`, `IHL`, `Total Length`, `DF`/`MF` fragmentation flags, `TTL`, `Protocol`, `Header Checksum`, `Src/Dst IP`) and contrast it with IPv6's streamlined 40-byte fixed header (`0x86DD`, `Hop Limit`, `Next Header`, no in-flight router fragmentation, ICMPv6 Neighbor Discovery replacing ARP).
- **Interactive Components:**
  - `<PacketXRay protocol="ipv4" defaultField="ipv4_ttl" />`
  - `<UnderTheHood title="Zero-Copy Encapsulation in Kernel Memory: Linux sk_buff Headroom vs. BSD mbuf Chains" tag="Kernel Memory" />`
  - `<EtherloomLabCard labId="02-ip-subnetting-static-routing" />`
- **CLI & Wire Exercise:** Inspect both IPv4 and IPv6 link-local (`fe80::` EUI-64 / SLAAC) addresses across Alpine (`ip addr`) and OpenBSD (`ifconfig`), and trace MTU `1500` fragmentation (`ping -s 2000` vs. `DF=1` Path MTU Discovery).

#### Chapter 1.5 — `05-cold-boot-dhcp-and-dns`
- **Routes:** `/learn/01-foundations/05-cold-boot-dhcp-and-dns/` ↔ `/ro/learn/01-foundations/05-cold-boot-dhcp-and-dns/`
- **EN Title:** What Happens the Second You Open Your MacBook (`DORA` & DNS Resolution)
- **RO Title:** Ce se întâmplă în secunda în care deschizi MacBook-ul (`DORA` și rezoluția DNS)
- **Mental Model:** Waking up with amnesia in a foreign hotel lobby (`0.0.0.0`): first shouting for a room badge, map, and directory (`DHCP DORA`), learning the lobby exit door (`ARP` for the default gateway), looking up a restaurant's street address in the phonebook (`DNS`), and finally dispatching a courier (`TCP + TLS`).
- **Learning Objectives:**
  1. Trace the 4-packet **DHCPv4 `DORA`** bootstrap (`DISCOVER` `0.0.0.0:68 → 255.255.255.255:67`, `OFFER`, `REQUEST`, `ACK`) including DHCP magic cookie `63:82:53:63` and Options `1` (Mask), `3` (Router), `6` (DNS), and `51` (Lease Time)—plus IPv6 **ICMPv6 Router Advertisements (`SLAAC` + `RDNSS`)** and **DHCPv6 `SARR`**.
  2. Trace recursive vs. authoritative **DNS resolution** (`UDP/53` query/response IDs, `A`, `AAAA`, `CNAME`, `NS`, and `PTR` records, and fallback to `TCP/53` on truncation `TC=1`).
  3. Synthesize the complete 12-packet cold-boot timeline from `ip link set eth0 up` to `HTTP 200 OK`.
- **Interactive Components:**
  - `<PacketXRay protocol="ipv4" defaultField="src_ip" />` *(highlighting `0.0.0.0 → 255.255.255.255` during DHCP Discover)*
  - `<UnderTheHood title="Inside Etherloom's Zero-VM Dual-Stack DHCPv4/v6 Appliance & Host NAT DNS Proxy" tag="dhcp_appliance.rs & nat_gateway.rs" />`
  - `<EtherloomLabCard labId="01-ethernet-hubs-switches-arp" />` *(paired with dragging Etherloom's built-in `DHCPv4/v6 Server` & `Host NAT Gateway` onto the canvas)*
- **CLI & Wire Exercise:** Drop Etherloom's `Dual-Stack DHCPv4/v6 Server` and `Host NAT Gateway` onto a switch with an Alpine VM, run `udhcpc -i eth0` and `nslookup etherloom.org`, and capture the exact `bootp || dns || arp` bootstrap sequence in Wireshark.

---

### Track 02 — Core Network Engineering (`02-engineering`)
* **EN Track Title:** Core Network Engineering
* **RO Track Title:** Ingineria fundamentală a rețelelor
* **Target Audience:** Learners ready to design subnets, build Linux/BSD routers from scratch, segment switches with `802.1Q` VLANs, configure NAT, and master TCP flow forensics.

#### Chapter 2.1 — `01-visual-subnetting-and-cidr`
- **Routes:** `/learn/02-engineering/01-visual-subnetting-and-cidr/` ↔ `/ro/learn/02-engineering/01-visual-subnetting-and-cidr/`
- **EN Title:** Binary Without Pain — CIDR, Netmasks & Prefix Math
- **RO Title:** Binar fără dureri de cap — CIDR, măști de rețea și aritmetica prefixelor
- **Mental Model:** Why computers never "think in dots (`192.168.1.1`)"—the four dots are purely training wheels for humans reading a single 32-bit unsigned integer (`u32`), and "am I on the same local wire as `Dst IP`?" is literally a single CPU instruction: `(my_ip & mask) == (dst_ip & mask)`.
- **Learning Objectives:**
  1. Convert fluently between dotted-decimal netmasks (`255.255.255.192`), CIDR prefix lengths (`/26`), and 32-bit binary masks without memorizing cheat sheets.
  2. Compute Network Address, Broadcast Address, and Usable Host Range for any prefix (`/8`..`/32`), including **VLSM** subnet carving (splitting a `/24` into `/26` departments and `/30` or **RFC 3021 `/31`** point-to-point router links).
  3. Prove **Longest-Prefix Match (LPM)**—why a `/28` route always beats a `/24` route, which always beats `0.0.0.0/0`, regardless of rule order in `ip route`!
- **Interactive Components:**
  - `<SubnetVisualizer initialIp="10.10.1.42" initialCidr={26} presets={["10.10.1.10/24", "192.168.10.130/26", "172.16.0.1/30", "172.16.0.0/31"]} />`
  - `<UnderTheHood title="How Kernel Routing Tries Do Longest-Prefix Match in Nanoseconds (Linux LC-Trie vs. OpenBSD ART)" tag="Kernel FIB Algorithms" />`
  - `<EtherloomLabCard labId="02-ip-subnetting-static-routing" />`
- **CLI & Wire Exercise:** Test overlapping routes (`/24` vs. `/25` vs. `/32`) with `ip route get <ip>` on Alpine Linux and `route -n get <ip>` on OpenBSD.

#### Chapter 2.2 — `02-routing-from-scratch`
- **Routes:** `/learn/02-engineering/02-routing-from-scratch/` ↔ `/ro/learn/02-engineering/02-routing-from-scratch/`
- **EN Title:** Turning a Plain Linux or BSD Box into a Router (`iproute2`, TTL, ICMP)
- **RO Title:** Cum transformi un sistem Linux sau BSD într-un router (`iproute2`, TTL, ICMP)
- **Mental Model:** There is no magical silicon difference between a "server" and a "router"—a router is simply a multi-NIC computer where you flip a single kernel boolean (`ip_forward = 1`) allowing it to forward packets not addressed to itself instead of dropping them on the floor.
- **Learning Objectives:**
  1. Configure multi-homed IPv4/IPv6 forwarding and static routes on both Linux (`sysctl net.ipv4.ip_forward=1`, `ip route add`) and OpenBSD/FreeBSD (`sysctl net.inet.ip.forwarding=1`, `route add`).
  2. Diagnose the #1 real-world routing bug (**asymmetric / missing return routes**): why `host-a` sending pings to `host-b` fails silently on `host-a`'s screen even when packets successfully reach `host-b`!
  3. Explain how `traceroute` exploits `IPv4 TTL = 1, 2, 3...` to elicit **ICMP Type 11 Code 0 (`Time Exceeded in Transit`)** from each intermediate router.
- **Interactive Components:**
  - `<PacketXRay protocol="ipv4" defaultField="header_checksum" />`
  - `<UnderTheHood title="Incremental Checksum Update (RFC 1624) & Asymmetric Routing Pitfalls with rp_filter" tag="RFC 1624 & Linux sysctl" />`
  - `<EtherloomLabCard labId="02-ip-subnetting-static-routing" highlightLinks={["link-lan1", "link-lan2"]} />`
- **CLI & Wire Exercise:** Complete **Lab 02**—tap both `link-lan1` and `link-lan2` simultaneously, compare the same ICMP packet before and after `rtr-1` (proving `MAC` rewrite + `TTL: 64 → 63` + updated checksum), and trigger ICMP `Time Exceeded` with `ping -t 1` / `traceroute`.

#### Chapter 2.3 — `03-vlans-and-8021q-trunking`
- **Routes:** `/learn/02-engineering/03-vlans-and-8021q-trunking/` ↔ `/ro/learn/02-engineering/03-vlans-and-8021q-trunking/`
- **EN Title:** Slicing Physical Wires — `802.1Q` VLANs & Router-on-a-Stick with OpenWrt
- **RO Title:** Partiționarea firelor fizice — VLAN-uri `802.1Q` și Router-on-a-Stick cu OpenWrt
- **Mental Model:** Running separate physical switches and cables for Engineering, Finance, and Guest Wi-Fi on every floor of a building vs. color-coding envelopes (`VLAN ID 10` cyan, `VLAN ID 20` amber) as they ride down a single shared inter-switch elevator shaft (`802.1Q Trunk`) while end laptops remain completely unaware of the tags (`Access Ports`).
- **Learning Objectives:**
  1. Dissect the 4-byte **IEEE `802.1Q` tag** inserted at Ethernet byte offset `12`: `TPID = 0x8100` (`16b`) + `TCI` (`PCP` `3b`, `DEI` `1b`, `VID` `12b` supporting VLANs `1..4094`).
  2. Configure modern **OpenWrt UCI `bridge-vlan` / Linux DSA** (`eth0:u*`, `eth1:u*`, `eth2:t`—explicitly retiring obsolete `swconfig` habits!) plus `eth0.10` / `eth0.20` sub-interfaces for **Router-on-a-Stick** inter-VLAN routing.
  3. Explain why a single inter-VLAN routed packet appears **twice** on the `802.1Q` trunk wire capture (once tagged `VID=10` going to the router, once tagged `VID=20` with `TTL - 1` returning to the switch!).
- **Interactive Components:**
  - `<PacketXRay protocol="vlan" defaultField="tci_vid" />`
  - `<UnderTheHood title="Native VLAN (PVID) Dangers, Double-Tagging (802.1ad QinQ 0x88a8) & 1518-Byte Baby Giant MTU" tag="IEEE 802.1Q & OpenWrt DSA" />`
  - `<EtherloomLabCard labId="07-openwrt-8021q-vlans" highlightLinks={["link-dot1q-trunk"]} />`
- **CLI & Wire Exercise:** Complete **Lab 07**—verify L2 broadcast isolation on `link-guest-access`, inspect `bridge vlan show` on `openwrt-sw1`, and filter `vlan.id == 10 || vlan.id == 20` in Wireshark on `link-dot1q-trunk`.

#### Chapter 2.4 — `04-nat-and-port-forwarding`
- **Routes:** `/learn/02-engineering/04-nat-and-port-forwarding/` ↔ `/ro/learn/02-engineering/04-nat-and-port-forwarding/`
- **EN Title:** How One Public IP Serves a Whole House (SNAT, Masquerade, DNAT & Conntrack)
- **RO Title:** Cum deservește un singur IP public o întreagă rețea (SNAT, Masquerade, DNAT și Conntrack)
- **Mental Model:** Corporate mailroom extension numbers: 50 employees (`192.168.10.x`) mail letters out using the company's single street address (`203.0.113.1`), so the mailroom clerk stamps a unique outbound reference port (`:61042`) on the envelope and logs `(192.168.10.10:54112 ↔ 203.0.113.1:61042 ↔ 203.0.113.80:80)` so replies reach the right desk—while unsolicited strangers (`WAN → :9999`) have no extension mapping unless reception publishes a public forwarding rule (`DNAT / Port Forwarding`).
- **Learning Objectives:**
  1. Distinguish **SNAT / Masquerading** (outbound private-to-public source rewrite) from **DNAT / Port Forwarding** (inbound public-to-private destination rewrite).
  2. Explain why NAT **must** modify Layer 4 ports (`PAT` / `NAPT`) and recompute **both** Layer 3 IPv4 and Layer 4 TCP/UDP pseudo-header checksums (and how ICMP Echo `Identifier` acts as the "port" for `ping` NAT!).
  3. Compare NAT configuration and live state tables across **OpenBSD `pf`** (`nat-to ($wan_if:0)`, `rdr-to`, `pfctl -ss`) and **Linux `nftables`** (`masquerade`, `dnat to`, `conntrack -L`).
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="src_port" />`
  - `<UnderTheHood title="Why NAT Breaks Peer-to-Peer Protocols: Endpoint-Independent vs. Symmetric NAT, STUN & Hairpinning" tag="RFC 4787 & Conntrack" />`
  - `<EtherloomLabCard labId="03-openbsd-pf-stateful-nat" highlightLinks={["link-lan-pf", "link-pf-wan"]} />`
- **CLI & Wire Exercise:** Capture both `link-lan-pf` and `link-pf-wan` in **Lab 03** and compare the two `.pcap` files side by side in **`tcpflowy`** to prove `wan-srv` never sees `192.168.10.10`.

#### Chapter 2.5 — `05-tcp-under-the-microscope`
- **Routes:** `/learn/02-engineering/05-tcp-under-the-microscope/` ↔ `/ro/learn/02-engineering/05-tcp-under-the-microscope/`
- **EN Title:** Handshakes, `SEQ`/`ACK` Math, Sliding Windows & Packet Loss in `tcpflowy`
- **RO Title:** TCP sub microscop — `Three-Way Handshake`, aritmetica `SEQ`/`ACK`, ferestre glisante și pierderi în `tcpflowy`
- **Mental Model:** Numbering every single byte of a book manuscript before mailing pages across an unreliable ocean—where `SYN` and `FIN` each consume **1 phantom sequence number**, every `ACK = N` means *"I have contiguous bytes through `N - 1`; send byte `N` next"*, and three `Duplicate ACKs` scream *"page `N` fell overboard, resend it now without waiting for a timeout!"*
- **Learning Objectives:**
  1. Compute exact relative and raw 32-bit `SEQ` and `ACK` numbers across the `SYN` → `SYN,ACK` → `ACK` handshake, `PSH,ACK` payload segments, and `FIN`/`RST` teardowns.
  2. Explain **Receive Window (`rwnd`)**, **Window Scaling (`RFC 7323`)**, **Bandwidth-Delay Product (`BDP = BW × RTT`)**, and `ZeroWindow` backpressure.
  3. Contrast **Fast Retransmit (`3× Dup ACK` + `SACK`)** against **Retransmission Timeout (`RTO`)**, and witness **Mathis throughput collapse** (`BW ∝ MSS / (RTT × √p)`) when packet loss rises from `0%` to `5%` to `15%`.
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="tcp_seq" />`
  - `<UnderTheHood title="Congestion Control Evolution: Reno Sawtooth vs. Linux CUBIC vs. Bottleneck Bandwidth & RTT (BBR)" tag="RFC 9293 & TCP Congestion" />`
  - `<EtherloomLabCard labId="05-tcp-handshakes-window-loss" highlightLinks={["link-lossy-wan"]} />`
- **CLI & Wire Exercise:** Run **Lab 05** (`80 ms` latency, `5%` loss) and **Lab 06** (pure `mTCP` byte math), stepping through the interactive **Packet Ladder** in **`tcpflowy`** to inspect `Dup ACKs`, retransmissions, and reconstructed streams.

---

### Track 03 — Systems, Firewalls & Internet Protocols (`03-systems-and-routing`)
* **EN Track Title:** Systems, Firewalls & Internet Protocols
* **RO Track Title:** Sisteme de operare, firewall-uri și protocoale Internet
* **Target Audience:** Engineers stepping into production BSD/Linux security architecture, zero-downtime HA clusters, ISP multi-vendor BGP routing, cryptographic tunnels, and distributed OS design.

#### Chapter 3.1 — `01-stateful-firewalls-openbsd-pf`
- **Routes:** `/learn/03-systems-and-routing/01-stateful-firewalls-openbsd-pf/` ↔ `/ro/learn/03-systems-and-routing/01-stateful-firewalls-openbsd-pf/`
- **EN Title:** Philosophy & Practice of Stateful Packet Filtering (`OpenBSD pf` & `nftables`)
- **RO Title:** Filosofia și practica filtrării cu stare a pachetelor (`OpenBSD pf` și `nftables`)
- **Mental Model:** Stateless ACL bouncer (checking every single word of a conversation against a 500-line clipboard in both directions) vs. a stateful security desk (`pf` / `nftables`) that evaluates your rulebook **only on the initial `SYN`**, stamps an active session badge into a fast in-memory red-black tree, and validates sequence-window bounds on every subsequent packet in `O(log N)` time.
- **Learning Objectives:**
  1. Master **OpenBSD `pf.conf` evaluation semantics**: **last-matching-rule-wins** (vs. `quick` short-circuit), implicit `keep state flags S/SA`, dynamic interface parentheses `($wan_if)`, macros, runtime `table <bruteforce> persist`, and `block drop` (silent blackhole) vs. `block return` (`TCP RST` / `ICMP Unreachable`).
  2. Author clean equivalent stateful rulesets in **Linux `nftables`** (`table inet filter`, `ct state established,related accept`, named sets) and **FreeBSD `pf`** / **NetBSD `npf`**.
  3. Read live binary firewall telemetry via `tcpdump -n -e -ttt -i pflog0` and `pfctl -vvsr` / `pfctl -ss`.
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="flags" />` *(highlighting `flags S/SA` masked evaluation)*
  - `<AttackDefenseSplit title="Out-of-State ACK/FIN Probes vs. Strict Stateful Flag Enforcement (flags S/SA)" vectorTag="Firewall Design" />`
  - `<UnderTheHood title="OpenBSD pf Red-Black State Trees (pf_state_key) vs. Linux nf_conntrack RCU Hash Buckets" tag="OpenBSD sys/net/pf.c" />`
  - `<EtherloomLabCard labId="03-openbsd-pf-stateful-nat" />`
- **CLI & Wire Exercise:** Toggle `set block-policy return` vs. `set block-policy drop` on `pf-gw` in **Lab 03**, probe closed/blocked ports from `wan-srv`, and contrast `RESET (RST)` vs. `SYN_TIMEOUT` in **`tcpflowy`**.

#### Chapter 3.2 — `02-high-availability-carp-pfsync`
- **Routes:** `/learn/03-systems-and-routing/02-high-availability-carp-pfsync/` ↔ `/ro/learn/03-systems-and-routing/02-high-availability-carp-pfsync/`
- **EN Title:** Immortal Gateways — Sub-Second Failover with `CARP` & `pfsync`
- **RO Title:** Gateway-uri nemuritoare — Failover sub o secundă cu `CARP` și `pfsync`
- **Mental Model:** Why having two backup routers is useless if every laptop hardcodes Router A's IP (`10.20.1.2`) **or** if Router B takes over the IP (`10.20.1.1`) with an empty `pf` state table and kills every active SSH/database connection with `TCP RST`! You need **two protocols working in tandem**: **CARP** (virtual IP + virtual MAC ownership) and **`pfsync`** (real-time state-table brain cloning).
- **Learning Objectives:**
  1. Configure **CARP** (`IP Protocol 112` → multicast `224.0.0.18`, virtual MAC `00:00:5e:00:01:<vhid>`) with `advbase`, `advskew` master/backup election, `pass`, and `net.inet.carp.preempt=1` (synchronized group failover across LAN + WAN!).
  2. Configure **`pfsync`** (`IP Protocol 240`) over a dedicated `/30` crossover link (`vio2`) so active TCP sequence numbers and NAT port translations replicate in milliseconds.
  3. Prove on the wire why cutting `fw-master`'s cable mid-download causes **zero `TCP RST`s** and preserves the exact client-to-server TCP stream.
- **Interactive Components:**
  - `<PacketXRay protocol="ipv4" defaultField="protocol" />` *(spotlighting `Protocol = 112 (CARP)` and `Protocol = 240 (pfsync)`)*
  - `<UnderTheHood title="How CARP Was Born Clean-Room in OpenBSD Because Cisco Patented HSRP/VRRP — and HMAC-SHA1 Auth" tag="OpenBSD History & Crypto" />`
  - `<EtherloomLabCard labId="04-openbsd-carp-pfsync-ha" highlightLinks={["link-pfsync", "link-master-lan"]} />`
- **CLI & Wire Exercise:** Execute **Lab 04**—start a multi-second TCP stream across the cluster, click **Cut Cable** on `link-master-lan`, watch `sw-lan` instantly update `00:00:5e:00:01:01` to `fw-backup`'s port via Gratuitous ARP, and verify `COMPLETE (FIN)` survival in **`tcpflowy`**.

#### Chapter 3.3 — `03-autonomous-systems-and-ebgp`
- **Routes:** `/learn/03-systems-and-routing/03-autonomous-systems-and-ebgp/` ↔ `/ro/learn/03-systems-and-routing/03-autonomous-systems-and-ebgp/`
- **EN Title:** How the Global Internet Routes — Multi-Vendor `eBGP` (MikroTik CHR ↔ OpenBSD)
- **RO Title:** Cum rutează Internetul global — `eBGP` multi-vendor (MikroTik CHR ↔ OpenBSD)
- **Mental Model:** There is no "central headquarters" of the Internet—the Internet is ~75,000 independent networks (**Autonomous Systems**, `ASNs`: ISPs, universities, cloud providers, CDNs) signing bilateral business treaties over **TCP port `179`** (`BGP-4`, RFC 4271), where **policy** (`LOCAL_PREF`, `AS_PATH`, filters) always rules over raw shortest distance.
- **Learning Objectives:**
  1. Distinguish **IGPs** (`OSPF`/`IS-IS` inside one organization, optimizing link metric) from **EGP (`eBGP`**, between organizations, enforcing routing policy and loop prevention via `AS_PATH`).
  2. Trace the BGP Finite State Machine (`Idle` → `Connect`/`Active` → `OpenSent` → `OpenConfirm` → `Established`) and dissect all 4 BGP message types (`OPEN`, `UPDATE`, `NOTIFICATION`, 19-byte `KEEPALIVE`) over `TCP/179`.
  3. Configure multi-vendor **RFC 8212-compliant** eBGP peering between **MikroTik RouterOS CHR v7** (`AS 65001`, 1-indexed `ether1..3`, `/routing/bgp/connection` + `/routing/filter/rule`) and **OpenBSD `OpenBGPD`** (`AS 65002`, `/etc/bgpd.conf` `0600`), engineering primary/backup symmetry via `LOCAL_PREF` (inbound) and `AS_PATH` prepending (outbound).
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="dst_port" />` *(examining `TCP/179` carrying 16-byte `0xff..ff` BGP markers)*
  - `<SubnetVisualizer initialIp="172.16.0.1" initialCidr={30} presets={["172.16.0.0/30", "172.16.1.0/30", "192.168.101.0/24"]} />`
  - `<UnderTheHood title="Why RFC 8212 Changed BGP Forever — Default-Deny eBGP Without Explicit Import/Export Policy" tag="RFC 4271 & RFC 8212" />`
  - `<EtherloomLabCard labId="08-mikrotik-openbsd-ebgp" highlightLinks={["link-ebgp-primary", "link-ebgp-backup"]} />`
- **CLI & Wire Exercise:** Complete **Lab 08**—capture `link-ebgp-primary` *before* starting `bgpd`, inspect `OPEN` + `UPDATE` + `KEEPALIVE` turns in **`tcpflowy`**, and cut the primary fiber to watch `holdtime 15` failover onto `172.16.1.0/30`.

#### Chapter 3.4 — `04-modern-tunnels-wireguard`
- **Routes:** `/learn/03-systems-and-routing/04-modern-tunnels-wireguard/` ↔ `/ro/learn/03-systems-and-routing/04-modern-tunnels-wireguard/`
- **EN Title:** Cryptography on the Wire — Point-to-Point & Site-to-Site `WireGuard`
- **RO Title:** Criptografie pe fir — Tuneluri `WireGuard` punct-la-punct și site-to-site
- **Mental Model:** Why legacy VPNs (`IPsec` / `OpenVPN`) turned into 400,000-line cipher-negotiation museums—and how **WireGuard** reimagined a VPN as a dead-simple virtual Layer 3 network card (`wg0`) powered by **Cryptokey Routing**: a tiny table mapping *"which inner IP prefix belongs to which Ed25519/Curve25519 public key"*, encapsulated silently inside outer `UDP/51820` datagrams.
- **Learning Objectives:**
  1. Explain **Cryptokey Routing** (`AllowedIPs` acting simultaneously as outbound route selector + inbound cryptographic source-IP ACL), **Noise_IKpsk2** 1-RTT handshake (`Type 1 Initiation` `148B` → `Type 2 Response` `92B`), and `ChaCha20-Poly1305` `Type 4 Transport Data`.
  2. Calculate exact **Tunnel MTU overhead** (`1500` Ethernet payload − `20` IPv4 / `40` IPv6 − `8` UDP − `32` WireGuard = `1440` IPv4 / **`1420` dual-stack default MTU**), and fix TCP `MSS` clamping issues.
  3. Build an interoperable cross-OS Site-to-Site WireGuard tunnel between **Linux (`ip link add wg0 type wireguard` / `wg`)** and **OpenBSD native kernel `wg0` (`ifconfig wg0 wgkey ... wgpeer ...`)**.
- **Interactive Components:**
  - `<PacketXRay protocol="ipv4" defaultField="total_length" />` *(tracing inner vs. outer IP header encapsulation & `1420` MTU math)*
  - `<UnderTheHood title="Stealth by Silence: Why WireGuard Never Replies to Unauthenticated UDP Probes & Rotates Ephemeral Keys Every 180s" tag="Noise Protocol & Kernel wg(4)" />`
  - `<EtherloomLabCard labId="02-ip-subnetting-static-routing" />` *(extended by replacing `rtr-1`'s cleartext transit with a Linux ↔ OpenBSD `UDP/51820` WireGuard tunnel)*
- **CLI & Wire Exercise:** Tap the transit wire in Wireshark while pinging across `wg0`—proving that an eavesdropper sees only opaque `UDP/51820` high-entropy frames (`SPLT` Shannon entropy `~7.99 bits/byte` in **`tcpflowy`** / packet inspector) while inner `10.10.1.0/24 ↔ 10.10.2.0/24` headers vanish completely.

#### Chapter 3.5 — `05-beyond-sockets-plan9-9p`
- **Routes:** `/learn/03-systems-and-routing/05-beyond-sockets-plan9-9p/` ↔ `/ro/learn/03-systems-and-routing/05-beyond-sockets-plan9-9p/`
- **EN Title:** Everything is a File — Distributed `/net` Stacks with Plan 9 (`9front`) & `9P2000`
- **RO Title:** Totul este un fișier — Stive `/net` distribuite cu Plan 9 (`9front`) și `9P2000`
- **Mental Model:** What if the creators of UNIX (Ken Thompson, Rob Pike, Dave Presotto at Bell Labs) looked at BSD `socket()`, `bind()`, `setsockopt()`, `ioctl()`, NAT, and SSH port-forwarding—and threw them all away? In **Plan 9 (`9front`)**, the TCP/IP stack *is literally a directory of text files* (`/net/tcp/clone`, `ctl`, `data`, `status`), meaning you can mount another machine's network card over the wire (`9P2000`) just like mounting a USB folder!
- **Learning Objectives:**
  1. Dial a live HTTP/TCP connection **without calling `socket()`**—using pure shell file descriptors on `/net/tcp/clone` (`read` connection number `N`, `write "connect 10.0.99.80!8080"` to `/net/tcp/N/ctl`, read/write `/net/tcp/N/data`).
  2. Dissect the **`9P2000` wire protocol** (`TCP/564`): little-endian `size[4]`, `type[1]` (`Tversion`/`Rversion`, `Tattach`/`Rattach`, `Twalk`/`Rwalk`, `Topen`/`Ropen`, `Twrite`/`Rwrite`, `Tread`/`Rread`, `Tclunk`/`Rclunk`, `Rerror`), `tag[2]` request multiplexing, `fid[4]` handles, and 13-byte server `qid`s.
  3. Export a dual-homed `9front` gateway's `/net` tree (`exportfs -r /net`) to an isolated client (`srv tcp!10.0.9.1!564 gw /net`), traversing an unrouted subnet with **zero IP forwarding and zero NAT**!
- **Interactive Components:**
  - `<PacketXRay protocol="ninep" defaultField="ninep_type" />`
  - `<UnderTheHood title="Inside Etherloom's Pure-Rust 9P2000 Dissector (ninep_dissector.rs) vs. Linux virtio-9p (9P2000.L)" tag="Plan 9 & Rust Dissector" />`
  - `<EtherloomLabCard labId="09-plan9-9p2000-remote-net" highlightLinks={["link-wire-a", "link-wire-b"]} />`
- **CLI & Wire Exercise:** Complete **Lab 09**—dissect `link-wire-a` (9P2000 `Twalk ["tcp","clone"]` + `Twrite "connect ..."`) using Etherloom's **`9P2000 Protocol`** tab alongside `link-wire-b` (standard outbound `TCP/8080` in `tcpflowy`).

---

### Track 04 — Traffic Forensics, Exploits & White-Hat Security (`04-security-and-whitehat`)
* **EN Track Title:** Traffic Forensics, Exploits & White-Hat Security
* **RO Track Title:** Criminalistică de rețea, exploatarea protocoalelor și securitate white-hat
* **Target Audience:** Network engineers, SOC/blue-team analysts, and aspiring penetration testers learning how core protocols fail when blindly trusted—and how to harden them at the kernel, switch, and router level.

#### Chapter 4.1 — `01-airgapped-offensive-methodology`
- **Routes:** `/learn/04-security-and-whitehat/01-airgapped-offensive-methodology/` ↔ `/ro/learn/04-security-and-whitehat/01-airgapped-offensive-methodology/`
- **EN Title:** Thinking Like an Attacker Safely inside Etherloom's Userspace Fabric
- **RO Title:** Să gândești ca un atacator în siguranță în arhitectura userspace din Etherloom
- **Mental Model:** Crash-testing cars on a closed proving ground with high-speed cameras on every axle—why classic protocols (Ethernet, ARP, IPv4, TCP, BGP-4) were engineered in the 1970s–1980s for cooperative university labs with **zero cryptographic sender authentication**, and why Etherloom's unprivileged `127.0.0.1` UDP `PacketFabric` gives you a 100% air-gapped proving ground where rogue ARP/SYN/BGP packets can **never** leak onto your home, campus, or corporate Wi-Fi.
- **Learning Objectives:**
  1. Verify architectural air-gapping: why omitting `nat_gateway` guarantees zero host-network egress in `src-tauri/src/fabric.rs`, and how Copy-on-Write `.qcow2` **Reset Lab** restores compromised/misconfigured VMs in `< 1` second.
  2. Map classic protocol trust flaws across Layers 2, 3, 4, and BGP control plane (**Spoofing**, **State Exhaustion**, **Blind Injection**, **Prefix Hijacking**).
  3. Master forensic evidence collection: simultaneous multi-wire `.pcap` taps, `tcpflowy` **SPLT (Sequence of Packet Lengths and Times)** & **Shannon Entropy** profiling, and reading auto-generated **BPF**, **Wireshark**, and **Suricata** signatures.
- **Interactive Components:**
  - `<AttackDefenseSplit title="1980s Implicit Wire Trust vs. Zero-Trust Cryptographic & Stateful Verification" vectorTag="Threat Modeling" />`
  - `<UnderTheHood title="Why Userspace UDP Sockets Beat Bridged Kernel Promiscuous Interfaces for Safe Exploit Labs" tag="Sandbox Security" />`
  - `<EtherloomLabCard labId="10-layer2-arp-mitm-cam-flood" />`
- **CLI & Wire Exercise:** Verify zero host-NIC leakage while crafting raw Ethernet frames on an isolated Alpine/Debian attacker VM (`python3`/Scapy or raw `AF_PACKET` inside the guest), and practice multi-wire forensic timeline correlation.

#### Chapter 4.2 — `02-layer2-mitm-arp-and-cam`
- **Routes:** `/learn/04-security-and-whitehat/02-layer2-mitm-arp-and-cam/` ↔ `/ro/learn/04-security-and-whitehat/02-layer2-mitm-arp-and-cam/`
- **EN Title:** Owning the Local Wire — ARP Cache Poisoning, CAM Flooding & L2 Defenses
- **RO Title:** Controlul firului local — Otrăvirea cache-ului ARP, inundarea tabelei CAM și apărări L2
- **Mental Model:** Forging sticky notes on the office mailroom wall: because ARP is **stateless**—hosts happily accept unsolicited `ARP Reply` (`is-at`) frames even when they never sent an `ARP Request`!—an attacker on Switch Port 3 can tell Alice *"I am the Gateway"* and tell the Gateway *"I am Alice"*, turning a switched unicast network into a transparent **Man-in-the-Middle (`MITM`)** wiretap.
- **Learning Objectives:**
  1. Trace **Bidirectional ARP Cache Poisoning** on the wire: unsolicited `OPER=2` ARP replies rewriting `ip neigh` / `arp -na` tables on both victim and gateway, paired with attacker `ip_forward=1` (and why forgetting `ip_forward=1` turns an eavesdrop into an instant Denial of Service!).
  2. Understand **MAC / CAM / FDB Table Exhaustion**: how flooding thousands of randomized source MACs (`02:xx:xx:xx:xx:xx`) overflows finite switch FDB tables (e.g., Linux/OpenWrt bridge FDB limits or ASIC CAM tables), forcing **fail-open hub-like unicast flooding**—and compare how Etherloom's live MAC table counter exposes the anomaly immediately.
  3. Engineer layered L2 defenses: static ARP entries (`ip neigh replace ... nud permanent` / OpenBSD `arp -s`), `arpwatch` MAC-flip alerting, **802.1Q VLAN segmentation** (limiting blast radius), and **Dynamic ARP Inspection (`DAI`) / Bridge `nftables` MAC-IP anti-spoofing** on an OpenWrt/Linux managed bridge.
- **Interactive Components:**
  - `<PacketXRay protocol="arp" defaultField="sha" />` *(inspecting forged `Sender Hardware Address` vs. victim `Target IP`)*
  - `<AttackDefenseSplit title="Unsolicited ARP Reply MITM & FDB Exhaustion vs. Bridge MAC-IP Pinning (DAI) & Static Neighbors" vectorTag="Layer 2 MITM" />`
  - `<UnderTheHood title="ICMP Redirects (Type 5) During Single-Subnet MITM & How Linux/BSD Kernel arp_ignore / arp_accept Behave" tag="Linux & OpenBSD Neigh" />`
  - `<EtherloomLabCard labId="10-layer2-arp-mitm-cam-flood" />`
- **CLI & Wire Exercise:** Execute **Lab 10**—intercept cleartext HTTP credentials between `victim-host` and `gw-openbsd` across a switch, spot the Wireshark `Duplicate IP address detected!` expert warning, and deploy `nftables bridge` MAC-IP pinning on `sw-managed` to neutralize the attack on the wire.

#### Chapter 4.3 — `03-tcp-attacks-synflood-and-hijacking`
- **Routes:** `/learn/04-security-and-whitehat/03-tcp-attacks-synflood-and-hijacking/` ↔ `/ro/learn/04-security-and-whitehat/03-tcp-attacks-synflood-and-hijacking/`
- **EN Title:** Weaponizing State — `SYN` Floods, `RST` Injection & `SEQ`/`ACK` Session Hijacking
- **RO Title:** Exploatarea stării TCP — Atacuri `SYN Flood`, injecție `RST` și deturnarea sesiunilor `SEQ`/`ACK`
- **Mental Model:** Three ways to break a numbered-page phone call: (1) **SYN Flood** — 10,000 prank callers yell *"Hello?" (`SYN`)* from fake return numbers so reception runs out of sticky notes (`SYN_RCVD` backlog exhaustion) before real customers can connect; (2) **RST Injection** — an on-path eavesdropper reads the current page number (`SEQ`) and yells *"Hang up!" (`RST`)* in the victim's voice; (3) **Session Hijacking** — injecting a forged command (`PSH, ACK`) with the exact expected `SEQ`/`ACK` into an unencrypted Telnet/HTTP/admin stream, triggering a **desynchronized ACK storm**!
- **Learning Objectives:**
  1. Dissect **TCP `SYN` Backlog Exhaustion** (`SYN_RCVD` half-open queue vs. `SYN+ACK` retries) and how **Cryptographic `SYN` Cookies** (`Linux tcp_syncookies=1`) and **OpenBSD `pf synproxy state`** defeat spoofed `SYN` floods with **zero backend socket allocation** until the 3-way handshake completes!
  2. Trace exact byte-window rules (**RFC 5961 Challenge ACKs** vs. exact `RCV.NXT` match) required for a spoofed **`TCP RST`** to tear down an established connection.
  3. Trace **On-Path `SEQ`/`ACK` Payload Injection** in **`tcpflowy`**, identifying the unmistakable post-hijack forensic signature (**retransmission + ACK storm** caused by sequence-number skew between real client and server) and proving why AEAD encryption (`TLS 1.3` / `SSH` / `WireGuard`) makes blind payload injection cryptographically impossible.
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="tcp_ack" />`
  - `<AttackDefenseSplit title="Spoofed SYN Floods & In-Window RST/Data Injection vs. OpenBSD pf synproxy state, modulate state & AEAD" vectorTag="Layer 4 State Exploitation" />`
  - `<UnderTheHood title="How DJB's SYN Cookies Encode MSS + Timestamp + HMAC Inside the 32-Bit Initial Sequence Number (ISN)" tag="Kernel TCP & Cryptography" />`
  - `<EtherloomLabCard labId="11-tcp-synflood-rst-hijacking" />`
- **CLI & Wire Exercise:** Execute **Lab 11**—observe backend `SYN_RCVD` saturation, then enable `pass in on $wan_if proto tcp to $srv port 80 synproxy state` on OpenBSD `pf-fw` and prove on the backend wire (`link-fw-srv`) that **zero spoofed `SYN`s** ever cross the firewall!

#### Chapter 4.4 — `04-stealth-recon-vs-intrusion-detection`
- **Routes:** `/learn/04-security-and-whitehat/04-stealth-recon-vs-intrusion-detection/` ↔ `/ro/learn/04-security-and-whitehat/04-stealth-recon-vs-intrusion-detection/`
- **EN Title:** Nmap Scan Anatomy (`SYN`, `FIN`, `Xmas`) Under Wireshark vs. `pf` & IDS Rules
- **RO Title:** Anatomia scanărilor Nmap (`SYN`, `FIN`, `Xmas`) în Wireshark vs. reguli `pf` și IDS
- **Mental Model:** A burglar testing doorknobs down a hallway without ever stepping inside a room (`nmap -sS` half-open `SYN` → `SYN,ACK` → immediate `RST` before `accept()` logs a connection in the app)—or slipping bizarrely folded notes under doors (`FIN`, `NULL`, `Xmas` `FIN+PSH+URG`) exploiting a 40-year-old RFC 793 quirk where closed ports reply `RST` and open stateless ports stay silent!
- **Learning Objectives:**
  1. Predict and verify exact wire responses for **TCP Connect (`-sT`)**, **Half-Open SYN (`-sS`)**, **FIN/NULL/Xmas (`-sF`/`-sN`/`-sX`)**, **ACK Firewall Rule Mapping (`-sA`)**, and **UDP (`-sU` → `ICMP Type 3 Code 3 Port Unreachable`)** scans.
  2. Contrast **OS Stack Fingerprinting** differences on the wire (initial `TTL` `64` Linux/BSD vs. `255` Solaris/Cisco, default window size, TCP option ordering, and why OpenBSD `pf` stateful `flags S/SA` + `scrub` silently drops `FIN`/`Xmas`/`NULL` scans cold!).
  3. Write both **proactive OpenBSD `pf` rate-limiting & auto-banning rules** (`max-src-conn-rate 10/5, overload <scanners> flush global`) and **Suricata / `tcpflowy` detection signatures** (`flags:FPU;`, `threshold: type both, track by_src`).
- **Interactive Components:**
  - `<PacketXRay protocol="tcp" defaultField="flags" />` *(comparing `0x02 SYN`, `0x00 NULL`, `0x01 FIN`, and `0x29 Xmas FIN+PSH+URG`)*
  - `<AttackDefenseSplit title="Half-Open SYN & RFC 793 Xmas/FIN Reconnaissance vs. pf Stateful Scrub, Auto-Ban Tables & Suricata Rules" vectorTag="Reconnaissance & IDS" />`
  - `<UnderTheHood title="Passive OS Fingerprinting (p0f) & How OpenBSD pf scrub Normalizes IP IDs, DF Bits & TCP Timestamps" tag="OpenBSD pf scrub & IDS" />`
  - `<EtherloomLabCard labId="12-stealth-nmap-recon-pf-ids" />`
- **CLI & Wire Exercise:** Execute **Lab 12**—run `nmap` scan profiles against an unprotected vs. `pf`-protected server, inspect the resulting `RESET (RST)` / `UNANSWERED` bursts and **auto-synthesized Suricata/Wireshark signatures** inside **`tcpflowy`**, and watch `<scanners>` auto-quarantine the scanner IP.

#### Chapter 4.5 — `05-control-plane-bgp-hijacking`
- **Routes:** `/learn/04-security-and-whitehat/05-control-plane-bgp-hijacking/` ↔ `/ro/learn/04-security-and-whitehat/05-control-plane-bgp-hijacking/`
- **EN Title:** Hijacking the Internet — Rogue Sub-Prefix BGP Announcements & Route Filtering
- **RO Title:** Deturnarea Internetului — Anunțuri BGP sub-prefix neautorizate și filtrarea rutelor
- **Mental Model:** How Pakistan Telecom accidentally swallowed global YouTube traffic in 2008—and how cryptocurrency DNS hijackers still reroute ISP traffic today: because **Longest-Prefix Match (`/24` > `/23`)** beats **every single BGP path attribute** (even a `LOCAL_PREF` of `1,000` or a shorter `AS_PATH`!), any unfiltered peer announcing a more-specific `/24` inside a victim's `/23` pulls global Internet packets into a blackhole or impostor server!
- **Learning Objectives:**
  1. Reconstruct the exact mechanics of **Exact-Prefix (`AS_PATH` race)** vs. **Sub-Prefix (`LPM` `/24` beating legitimate `/23`)** BGP hijacks across a 3-AS topology (`Legitimate Origin AS 65002`, `Transit ISP AS 65001`, `Rogue AS 65066`).
  2. Prove on the wire (`TCP/179` `BGP UPDATE` + data-plane `traceroute`) why `Transit ISP` diverts `198.51.100.0/24` traffic to `Rogue AS 65066` while `Legitimate AS 65002` only originates `198.51.100.0/23`.
  3. Implement multi-layered ISP route security (**MANRS**): strict **inbound customer prefix-list filters** (`allow from $cust prefix ...`), **max-prefix limits**, **`/24` Internet DFZ minimum prefix length rules**, and **Cryptographic Origin Validation (`RPKI ROA`, RFC 6811 `roa-set`)** in OpenBSD `OpenBGPD` and MikroTik RouterOS v7!
- **Interactive Components:**
  - `<SubnetVisualizer initialIp="198.51.100.10" initialCidr={23} presets={["198.51.100.0/23", "198.51.100.0/24", "198.51.101.0/24"]} />` *(visually proving how `/23` splits into two `/24` sub-prefixes)*
  - `<AttackDefenseSplit title="Unfiltered Rogue /24 Sub-Prefix BGP Hijack vs. Strict Customer Prefix Filters & RPKI ROA Origin Validation" vectorTag="Control-Plane Security" />`
  - `<UnderTheHood title="Why RPKI Stops Accidental Origin Hijacks — and Why Forged-Origin AS_PATH Attacks Still Need BGPsec / ASPA" tag="RFC 6811 RPKI & BGPsec" />`
  - `<EtherloomLabCard labId="13-bgp-subprefix-hijack-filtering" />`
- **CLI & Wire Exercise:** Execute **Lab 13**—watch live customer HTTP traffic silently flip from legitimate `AS 65002` to rogue `AS 65066` the instant the `/24` `UPDATE` lands on `TCP/179`, then deploy strict prefix + `roa-set` `ovs invalid` rejection rules to drop the hijack immediately (`bgpctl show rib ovs`).
