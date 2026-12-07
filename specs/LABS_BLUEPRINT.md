# `etherloom.org` — Master 14-Lab Guided Blueprint

**Status:** Phase 0 Canonical Lab Specification  
**Codebase Reference:** Synchronized 1:1 with `/Volumes/T7/proiecte-software/etherloom/src-tauri/src/{workspace.rs, academy.rs, catalog.rs, fabric.rs}` and `labs/01..09/`  
**Scope:** **14 Guided Multi-OS Labs** (`Lab 00` Fearless UNIX Sandbox for Track 00 + `Labs 01–09` mirrored from Etherloom Studio + `Labs 10–13` Advanced White-Hat Security Labs for Track 04), published bilingually at `/labs/<slug>/` (`EN`) and `/ro/labs/<slug>/` (`RO`)

---

## 1. Master 14-Lab Matrix (`EN` & `RO` Parity)

| # | Canonical `labId` / Slug | English Title (`EN`) | Romanian Title (`RO`) | Track(s) | Diff. / Time | Required OS Catalog IDs | Nodes / Wires | Est. Total VM RAM |
| :-: | :--- | :--- | :--- | :---: | :---: | :--- | :-: | :-: |
| **00** | `lab-00-unix-terminal-sandbox` | Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side | Laborator UNIX fără stres: Alpine Linux ↔ FreeBSD față în față | `00` | Absolute Beginner • `25m` | `alpine-linux`, `freebsd` | `2` / `1` | `768 MB` |
| **01** | `01-ethernet-hubs-switches-arp` | Ethernet, Hubs vs. Switches & ARP Under the Microscope | Ethernet, hub-uri vs. switch-uri și ARP sub microscop | `01` | Beginner • `20m` | `alpine-linux` (+ `l1_hub`, `l2_switch`) | `5` / `3` | `768 MB` |
| **02** | `02-ip-subnetting-static-routing` | IP Subnetting & Static Routing From Scratch | Subrețele IP și rutare statică de la zero | `01`, `02`, `03` | Beginner • `25m` | `alpine-linux` | `3` / `2` | `768 MB` |
| **03** | `03-openbsd-pf-stateful-nat` | Stateful Firewalls & NAT with OpenBSD `pf` | Firewall-uri cu stare și NAT cu OpenBSD `pf` | `02`, `03` | Intermediate • `30m` | `openbsd`, `alpine-linux` | `3` / `2` | `1,024 MB` |
| **04** | `04-openbsd-carp-pfsync-ha` | High-Availability Failover with OpenBSD `CARP` + `pfsync` | Înaltă disponibilitate și failover cu OpenBSD `CARP` + `pfsync` | `03` | Advanced • `35m` | `openbsd`, `alpine-linux` (+ `2× l2_switch`) | `6` / `7` | `1,536 MB` |
| **05** | `05-tcp-handshakes-window-loss` | Dissecting TCP: Handshakes, Window Scaling & Packet Loss | Disecția protocolului TCP: Handshake, scalarea ferestrei și pierderi de pachete | `02` | Intermediate • `25m` | `alpine-linux` | `2` / `1` | `512 MB` |
| **06** | `06-freedos-mtcp-zero-noise` | Zero-Noise ARP & TCP Dissection with FreeDOS (`mTCP`) | Disecție ARP și TCP fără zgomot de fundal cu FreeDOS (`mTCP`) | `01`, `02` | Beginner • `20m` | `freedos` (`i386`), `alpine-linux` | `2` / `1` | `288 MB` |
| **07** | `07-openwrt-8021q-vlans` | 802.1Q VLAN Segmentation, Trunking & Inter-VLAN Routing on OpenWrt | Segmentare VLAN 802.1Q, legături `trunk` și rutare inter-VLAN pe OpenWrt | `02` | Intermediate • `30m` | `openwrt`, `alpine-linux` | `4` / `3` | `768 MB` |
| **08** | `08-mikrotik-openbsd-ebgp` | Multi-Vendor eBGP Peering & Route Failover: MikroTik CHR v7 ↔ OpenBSD (`OpenBGPD`) | Peering eBGP multi-vendor și failover de rute: MikroTik CHR v7 ↔ OpenBSD (`OpenBGPD`) | `03` | Advanced • `35m` | `mikrotik-chr`, `openbsd`, `alpine-linux` | `4` / `4` | `1,280 MB` |
| **09** | `09-plan9-9p2000-remote-net` | Everything is a File: Plan 9 (`9P2000`) & Importing a Remote `/net` Stack | Totul este un fișier: Plan 9 (`9P2000`) și importul unei stive `/net` la distanță | `03` | Intermediate • `30m` | `9front` (`x86_64`), `alpine-linux` | `3` / `2` | `2,304 MB` |
| **10** | `10-layer2-arp-mitm-cam-flood` | Layer-2 MITM: ARP Cache Poisoning, Bridge FDB/CAM Flooding & L2 Defenses | Atacuri MITM la nivelul 2: Otrăvirea cache-ului ARP, inundarea tabelei FDB/CAM și apărări L2 | `04` | Intermediate • `30m` | `debian-linux`, `openwrt`, `openbsd`, `alpine-linux` | `4` / `3` | `1,408 MB` |
| **11** | `11-tcp-synflood-rst-hijacking` | Weaponizing TCP State: `SYN` Floods, `RST` Injection & Session Hijacking vs. OpenBSD `pf synproxy` | Exploatarea stării TCP: `SYN Flood`, injecție `RST` și deturnare de sesiune vs. OpenBSD `pf synproxy` | `04` | Advanced • `35m` | `debian-linux`, `openbsd`, `alpine-linux` (+ `l2_switch`) | `5` / `4` | `1,536 MB` |
| **12** | `12-stealth-nmap-recon-pf-ids` | Stealth Port Recon (`SYN`, `FIN`, `Xmas`) Under Wireshark & `tcpflowy` vs. OpenBSD `pf` & IDS Rules | Recunoaștere discretă de porturi (`SYN`, `FIN`, `Xmas`) în Wireshark și `tcpflowy` vs. OpenBSD `pf` și IDS | `04` | Intermediate • `30m` | `debian-linux`, `openbsd`, `alpine-linux` | `3` / `2` | `1,280 MB` |
| **13** | `13-bgp-subprefix-hijack-filtering` | Control-Plane Hijack: Rogue Sub-Prefix `eBGP` Interception & Prefix/RPKI Route Filtering | Deturnarea planului de control: Interceptare `eBGP` prin sub-prefix neautorizat și filtrare RPKI | `04` | Advanced • `35m` | `mikrotik-chr`, `openbsd`, `alpine-linux` | `4` / `3` | `1,536 MB` |

> [!TIP]
> **8 GB MacBook Air Friendly:** Every single one of the 13 labs runs comfortably within `288 MB – 2.3 GB` of guest physical footprint under Apple `Hypervisor.framework` (`-accel hvf`) and multi-threaded TCG! Furthermore, **Labs 10–13 omit `nat_gateway` completely**, guaranteeing 100% air-gapped userspace containment inside Etherloom's loopback UDP `PacketFabric`.

---

## 2. Declarative Schema & Desktop Integration Contracts

Every lab on `etherloom.org` exports **two downloadable artifacts** under `/public/downloads/labs/<labId>/` validated against Etherloom's Rust serde models:

1. **`topology.toml` (`workspace::TopologyDocument`, `schema_version = 1`)**:
   - Directly openable via **Etherloom → Open Project…** (`workspace::open_project_bundle`).
   - Top-level keys: `schema_version = 1`, `name`, `notes`, `[[nodes]]` (with `[[nodes.ports]]`), and `[[links]]` (with `[links.impairments]`).
2. **`lab.toml` (`academy::RawLabManifest`, `schema_version = 1`)**:
   - Drop-in Academy package (`{storage_root}/labs/<labId>/{lab.toml, guide.md}`) supporting interactive step progression, `highlight_links` wire illumination, and auto-template binding (`academy::instantiate_academy_lab`).
   - Top-level keys: `schema_version = 1`, `id`, `number`, `title`, `subtitle`, `difficulty`, `estimated_minutes`, `tags`, `required_catalog_ids`, `required_os_profiles`, `[[steps]]`, and `[topology]` (nesting `[[topology.nodes]]` and `[[topology.links]]`).
3. **Deep-Link Protocol (`etherloom://open-lab?id=<labId>`)**:
   - Triggered by `<EtherloomLabCard labId="..." />`. Resolves `<labId>` against built-in Labs `01–09` or custom/bundled Labs `10–13` inside `io.etherloom.studio`, instantiating a clean Copy-on-Write sandbox (`academy-<labId>.etherloom`).

### 2.1 Mandatory Referential Integrity Rules (`academy::validate_lab_integrity`)
Every `topology.toml` and `lab.toml` generated by `etherloom.org` **must** satisfy:
- Globally unique `node.id`, `port.id`, and `link.id` strings within the topology.
- `link.source_port` belongs to `link.source_node`, and `link.target_port` belongs to `link.target_node`.
- Every `hl` in `steps[].highlight_links` references an existing `link.id`.
- Guest interface `label` matches the node's OS & NIC driver (`eth0` on Linux/OpenWrt `virtio-net-pci`, `vio0` on OpenBSD `virtio-net-pci`, `ether1` 1-indexed on MikroTik CHR, `/net/ether0` on `9front`, `PCNTPK 0x60` on FreeDOS `pcnet`).

---

## 3. Prequel & Built-In Desktop Academy Labs (`Lab 00` + `Labs 01–09`)

---

### Lab 00 — `lab-00-unix-terminal-sandbox`
- **EN Title:** Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side
- **RO Title:** Laborator UNIX fără stres: Alpine Linux ↔ FreeBSD față în față
- **Difficulty:** `Absolute Beginner` (`25m`)
- **OS Profiles:** `["alpine-linux", "freebsd"]`
- **Nodes & Interfaces:**
  - `node-alpine-box` (`alpine-box`, Alpine Linux `aarch64`, `256 MB`): `node-alpine-box-p0` (`eth0`, `52:54:00:00:00:10`, `10.0.0.10/24`)
  - `node-freebsd-box` (`freebsd-box`, FreeBSD `aarch64`, `512 MB`): `node-freebsd-box-p0` (`vtnet0`, `52:54:00:00:00:20`, `10.0.0.20/24`)
- **Wire Connections:**
  - `link-unix-wire`: `node-alpine-box:node-alpine-box-p0` ↔ `node-freebsd-box:node-freebsd-box-p0`
- **Lab Steps:**
  1. Explore `/` (`hier(7)`) side-by-side on `alpine-box` (`/etc`, `/proc`) and `freebsd-box` (`/etc` vs `/usr/local/etc`, `sysctl`).
  2. Create and edit `/tmp/hello.txt` safely using `ee`/`nano` and `vi` (`i`, `Esc`, `:wq`, `:q!`).
  3. Build a pipeline (`grep | awk | sort | uniq -c`) and practice `>` vs `>>` and `2>/dev/null`.
  4. Bring up `eth0` (`10.0.0.10/24`) and `vtnet0` (`10.0.0.20/24`), run a background `nc -l 8080` listener, inspect its `PID` via `ss -tulnp` (Alpine) and `sockstat -4l` (FreeBSD), watch live messages in `tail -f`, and stop it cleanly with `SIGTERM`.

---

### Lab 01 — `01-ethernet-hubs-switches-arp`
- **EN Title:** Ethernet, Hubs vs. Switches & ARP Under the Microscope
- **RO Title:** Ethernet, hub-uri vs. switch-uri și ARP sub microscop
- **OS Profiles:** `["alpine-linux"]` + built-in `PacketFabric` `l1_hub` & `l2_switch`
- **Nodes & Interfaces:**
  - `node-h1` (`h1`, Alpine `aarch64`, `256 MB`): `node-h1-p0` (`eth0`, `52:54:00:10:01:01`, `10.0.1.1/24`)
  - `node-h2` (`h2`, Alpine `aarch64`, `256 MB`): `node-h2-p0` (`eth0`, `52:54:00:10:01:02`, `10.0.1.2/24`)
  - `node-h3` (`h3`, Alpine `aarch64`, `256 MB`): `node-h3-p0` (`eth0`, `52:54:00:10:01:03`, `10.0.1.3/24`)
  - `node-hub1` (`hub-1`, `l1_hub`, 4 ports `p1..p4`, `02:e1:01:00:01:00..03`)
  - `node-sw1` (`sw-1`, `l2_switch`, 6 ports `p1..p6`, `02:e1:01:00:02:00..05`)
- **Initial Wire Connections:**
  - `link-h1-hub`: `node-h1:node-h1-p0` ↔ `node-hub1:node-hub1-p0`
  - `link-h2-hub`: `node-h2:node-h2-p0` ↔ `node-hub1:node-hub1-p1`
  - `link-h3-hub`: `node-h3:node-h3-p0` ↔ `node-hub1:node-hub1-p2`
- **Lab Steps:**
  1. Bring up `eth0` on `h1` (`.1`), `h2` (`.2`), and `h3` (`.3`).
  2. Tap bystander wire `link-h3-hub` while `h1` pings `h2`—witness L1 shared-medium flooding leaking unicast ICMP frames onto `h3`'s cable.
  3. Re-cable `h1..h3` onto `sw-1` ports `p1..p3` and inspect the live IEEE `802.1D` MAC learning badge (`300s` TTL).
  4. Flush ARP caches (`ip neigh flush all`), re-capture on `h3`'s switch wire, and dissect a TCP stream on `h1`'s wire in `tcpflowy`.
- **Packet Capture Signatures:**
  - **Wireshark (`arp || icmp`)**: On `hub-1`, `h3` sees `Dst MAC = 52:54:00:10:01:02` unicast frames; on `sw-1`, `h3` sees **only** the single `Dst MAC = ff:ff:ff:ff:ff:ff` ARP Request (`Who has 10.0.1.2? Tell 10.0.1.1`) and **zero** unicast ARP Replies or ICMP Echo frames!

---

### Lab 02 — `02-ip-subnetting-static-routing`
- **EN Title:** IP Subnetting & Static Routing From Scratch
- **RO Title:** Subrețele IP și rutare statică de la zero
- **OS Profiles:** `["alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-host-a` (`host-a`, Alpine, `256 MB`): `node-host-a-p0` (`eth0`, `52:54:00:20:01:10`, `10.10.1.10/24`)
  - `node-rtr1` (`rtr-1`, Alpine, `256 MB`): `node-rtr1-p0` (`eth0`, `52:54:00:20:01:01`, `10.10.1.1/24`), `node-rtr1-p1` (`eth1`, `52:54:00:20:02:01`, `10.10.2.1/24`)
  - `node-host-b` (`host-b`, Alpine, `256 MB`): `node-host-b-p0` (`eth0`, `52:54:00:20:02:20`, `10.10.2.20/24`)
- **Wire Connections:**
  - `link-lan1`: `node-host-a:node-host-a-p0` ↔ `node-rtr1:node-rtr1-p0` (`10.10.1.0/24`)
  - `link-lan2`: `node-rtr1:node-rtr1-p1` ↔ `node-host-b:node-host-b-p0` (`10.10.2.0/24`)
- **Lab Steps:**
  1. Configure `10.10.1.0/24` and `10.10.2.0/24` interfaces; observe `Network is unreachable` without routes.
  2. Add static route on `host-a` via `10.10.1.1`; compare `link-lan1` vs. `link-lan2` to prove `rtr-1` drops transit packets while `ip_forward=0`.
  3. Enable `sysctl net.ipv4.ip_forward=1` on `rtr-1` and configure the symmetric return route on `host-b` (diagnosing one-way routing!).
  4. Verify L2 MAC rewrite + `TTL` decrement across both wires, elicit `ICMP Time Exceeded` (`TTL=1`), and dissect end-to-end HTTP in `tcpflowy`.
- **Packet Capture Signatures:**
  - **`link-lan1` vs. `link-lan2`**: `Src IP = 10.10.1.10` and `Dst IP = 10.10.2.20` stay identical, while Ethernet headers flip from `52:54:00:20:01:10 → 52:54:00:20:01:01` (`TTL=64`) to `52:54:00:20:02:01 → 52:54:00:20:02:20` (`TTL=63`).

---

### Lab 03 — `03-openbsd-pf-stateful-nat`
- **EN Title:** Stateful Firewalls & NAT with OpenBSD `pf`
- **RO Title:** Firewall-uri cu stare și NAT cu OpenBSD `pf`
- **OS Profiles:** `["openbsd", "alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-lan-host` (`lan-host`, Alpine, `256 MB`): `node-lan-host-p0` (`eth0`, `52:54:00:30:10:10`, `192.168.10.10/24`)
  - `node-pf-gw` (`pf-gw`, OpenBSD `aarch64`, `512 MB`, `2 vCPUs`): `node-pf-gw-p0` (`vio0`, `52:54:00:30:10:01`, `192.168.10.1/24`), `node-pf-gw-p1` (`vio1`, `52:54:00:30:20:01`, `203.0.113.1/24`)
  - `node-wan-srv` (`wan-srv`, Alpine, `256 MB`): `node-wan-srv-p0` (`eth0`, `52:54:00:30:20:80`, `203.0.113.80/24` — **zero route** to `192.168.10.0/24`!)
- **Wire Connections:**
  - `link-lan-pf`: `node-lan-host:node-lan-host-p0` ↔ `node-pf-gw:node-pf-gw-p0`
  - `link-pf-wan`: `node-pf-gw:node-pf-gw-p1` ↔ `node-wan-srv:node-wan-srv-p0`
- **Lab Steps:**
  1. Bring up RFC 1918 LAN (`192.168.10.0/24`), OpenBSD `pf-gw` (`vio0` + `vio1` + `net.inet.ip.forwarding=1`), and RFC 5737 WAN (`203.0.113.0/24`).
  2. Author `/etc/pf.conf` with `block log all`, `set block-policy return`, and dynamic outbound `nat-to ($wan_if:0)`.
  3. Add inbound `rdr-to 192.168.10.10 port 8080` port forwarding while blocking unauthorized WAN ports (`:9999`).
  4. Inspect `pfctl -ss` state bindings and compare `link-lan-pf` vs. `link-pf-wan` captures side-by-side in `tcpflowy`.
- **Packet Capture Signatures:**
  - **`tcpflowy` Dual-Wire Proof**: Outbound flow appears as `192.168.10.10:<ephem> → 203.0.113.80:80` on `link-lan-pf` and `203.0.113.1:<nat_port> → 203.0.113.80:80` on `link-pf-wan`; blocked WAN probe `:9999` shows `RESET (RST)` on `link-pf-wan` and `0` frames on `link-lan-pf`.

---

### Lab 04 — `04-openbsd-carp-pfsync-ha`
- **EN Title:** High-Availability Failover with OpenBSD `CARP` + `pfsync`
- **RO Title:** Înaltă disponibilitate și failover cu OpenBSD `CARP` + `pfsync`
- **OS Profiles:** `["openbsd", "alpine-linux"]` + `2× l2_switch`
- **Nodes & Interfaces:**
  - `node-lan-client` (`lan-client`, Alpine, `256 MB`): `eth0` (`52:54:00:40:01:50`, `10.20.1.50/24`, gw `10.20.1.1`)
  - `node-sw-lan` (`sw-lan`, `l2_switch`, 4 ports `p1..p4`)
  - `node-fw-master` (`fw-master`, OpenBSD, `512 MB`): `vio0` (`10.20.1.2/24`), `vio1` (`198.51.100.2/24`), `vio2` (`172.16.254.1/30` `pfsync0`), `carp0` (`10.20.1.1`, `vhid 1`, `advskew 10`), `carp1` (`198.51.100.1`, `vhid 2`, `advskew 10`)
  - `node-fw-backup` (`fw-backup`, OpenBSD, `512 MB`): `vio0` (`10.20.1.3/24`), `vio1` (`198.51.100.3/24`), `vio2` (`172.16.254.2/30` `pfsync0`), `carp0`/`carp1` (`advskew 100`)
  - `node-sw-wan` (`sw-wan`, `l2_switch`, 4 ports `p1..p4`)
  - `node-wan-srv` (`wan-srv`, Alpine, `256 MB`): `eth0` (`52:54:00:40:02:80`, `198.51.100.80/24`, gw `198.51.100.1`)
- **Wire Connections:** `link-client-lan`, `link-master-lan` *(Cut Cable target!)*, `link-backup-lan`, `link-pfsync` (`fw-master:vio2 ↔ fw-backup:vio2`), `link-master-wan`, `link-backup-wan`, `link-srv-wan`.
- **Packet Capture Signatures:**
  - **Wireshark (`carp || pfsync`)**: `IP Protocol 112` heartbeats to `224.0.0.18` from virtual MAC `00:00:5e:00:01:01` on `sw-lan`; `IP Protocol 240` state-table updates on `link-pfsync`; **`tcpflowy`** on `link-client-lan` proves an active multi-second TCP download completes (`COMPLETE (FIN)`) with **zero `RST`** when `link-master-lan` is cut mid-transfer!

---

### Lab 05 — `05-tcp-handshakes-window-loss`
- **EN Title:** Dissecting TCP: Handshakes, Window Scaling & Packet Loss
- **RO Title:** Disecția protocolului TCP: Handshake, scalarea ferestrei și pierderi de pachete
- **OS Profiles:** `["alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-tcp-client` (`tcp-client`, Alpine, `256 MB`): `node-tcp-client-p0` (`eth0`, `52:54:00:50:00:10`, `10.50.0.10/24`)
  - `node-tcp-server` (`tcp-server`, Alpine, `256 MB`): `node-tcp-server-p0` (`eth0`, `52:54:00:50:00:20`, `10.50.0.20/24`)
- **Wire Connection (Pre-Impaired!):**
  - `link-lossy-wan`: `node-tcp-client:node-tcp-client-p0` ↔ `node-tcp-server:node-tcp-server-p0` with **`impairments = { latency_ms = 80, jitter_ms = 0, loss_percent = 5.0 }`** (`160 ms` RTT!)
- **Packet Capture Signatures:**
  - **`tcpflowy` Sequence Ladder**: `160 ms` `SYN → SYN,ACK → ACK` handshake with `WS` (Window Scale) & `SACK_PERM` options, followed during a `128 KB` transfer by out-of-order gaps, `3× Duplicate ACKs`, `Fast Retransmit` badges, and dramatic throughput collapse when tuning `loss_percent` from `0%` → `5%` → `15%`.

---

### Lab 06 — `06-freedos-mtcp-zero-noise`
- **EN Title:** Zero-Noise ARP & TCP Dissection with FreeDOS (`mTCP`)
- **RO Title:** Disecție ARP și TCP fără zgomot de fundal cu FreeDOS (`mTCP`)
- **OS Profiles:** `["freedos", "alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-dos-client` (`dos-client`, FreeDOS 1.3 `i386` TCG, `bios`, `ide`, **`32 MB` RAM**, `pcnet`): `node-dos-client-p0` (`PCNTPK 0x60`, `52:54:00:60:00:10`, `10.0.60.10/24`)
  - `node-alpine-srv` (`alpine-srv`, Alpine `aarch64` HVF, `256 MB`): `node-alpine-srv-p0` (`eth0`, `52:54:00:60:00:01`, `10.0.60.1/24`)
- **Wire Connection:** `link-wire-a` (`node-dos-client-p0 ↔ node-alpine-srv-p0`)
- **Packet Capture Signatures:**
  - **Absolute Silence Proof**: After `sysctl net.ipv6.conf.eth0.disable_ipv6=1` prior to `ip link set eth0 up`, Live Wireshark shows **`0` packets** over arbitrary idle minutes; `ping 10.0.60.1` (1 count) emits **exact 4 frames** (`ARP Req`, `ARP Reply`, `Echo Req`, `Echo Reply`); `mTCP nc` emits a textbook-clean `SYN` → `PSH,ACK` → `FIN,ACK` byte-math ladder in `tcpflowy`.

---

### Lab 07 — `07-openwrt-8021q-vlans`
- **EN Title:** 802.1Q VLAN Segmentation, Trunking & Inter-VLAN Routing on OpenWrt
- **RO Title:** Segmentare VLAN 802.1Q, legături `trunk` și rutare inter-VLAN pe OpenWrt
- **OS Profiles:** `["openwrt", "alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-host-eng` (`host-eng`, Alpine, `256 MB`): `eth0` (`52:54:00:70:10:10`, `10.10.10.10/24` — untagged VLAN 10)
  - `node-host-guest` (`host-guest`, Alpine, `256 MB`): `eth0` (`52:54:00:70:20:20`, `10.10.20.20/24` — untagged VLAN 20)
  - `node-openwrt-sw1` (`openwrt-sw1`, OpenWrt `aarch64`, `128 MB`): `eth0` (`VLAN 10 u*`), `eth1` (`VLAN 20 u*`), `eth2` (`802.1Q Trunk 10t,20t`) via UCI `bridge-vlan`
  - `node-openwrt-rtr` (`openwrt-rtr`, OpenWrt `aarch64`, `128 MB`): `eth0` (`eth0.10 = 10.10.10.1/24`, `eth0.20 = 10.10.20.1/24` + `fw4`/`nftables` zones)
- **Wire Connections:** `link-eng-access`, `link-guest-access`, `link-dot1q-trunk`.
- **Packet Capture Signatures:**
  - **`link-dot1q-trunk` (`vlan`)**: Every cross-VLAN packet traverses `link-dot1q-trunk` **twice**—first with `EtherType 0x8100, VID = 10, TTL = 64` (`sw1 → rtr`), then `EtherType 0x8100, VID = 20, TTL = 63` (`rtr → sw1`); `fw4` zone block rejects `VLAN 20 → VLAN 10` initiation (`RESET / ICMP Prohibited` in `tcpflowy`).

---

### Lab 08 — `08-mikrotik-openbsd-ebgp`
- **EN Title:** Multi-Vendor eBGP Peering & Route Failover: MikroTik CHR v7 ↔ OpenBSD (`OpenBGPD`)
- **RO Title:** Peering eBGP multi-vendor și failover de rute: MikroTik CHR v7 ↔ OpenBSD (`OpenBGPD`)
- **OS Profiles:** `["mikrotik-chr", "openbsd", "alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-lan-a` (`lan-a`, Alpine, `256 MB`): `eth0` (`52:54:00:80:01:10`, `192.168.101.10/24`)
  - `node-chr-as65001` (`chr-as65001`, MikroTik CHR v7 `aarch64`, `256 MB`): `ether1` (`172.16.0.1/30` Primary), `ether2` (`192.168.101.1/24` LAN), `ether3` (`172.16.1.1/30` Backup)
  - `node-obsd-as65002` (`obsd-as65002`, OpenBSD `aarch64`, `512 MB`): `vio0` (`172.16.0.2/30` Primary), `vio1` (`192.168.202.1/24` LAN), `vio2` (`172.16.1.2/30` Backup)
  - `node-lan-b` (`lan-b`, Alpine, `256 MB`): `eth0` (`52:54:00:80:03:10`, `192.168.202.10/24`)
- **Wire Connections:** `link-lan-a`, `link-ebgp-primary` (`5ms`), `link-ebgp-backup` (`25ms`), `link-lan-b`.
- **Packet Capture Signatures:**
  - **`link-ebgp-primary` (`tcp.port == 179` in `tcpflowy`)**: `SYN → SYN,ACK → ACK`, `BGP OPEN` (4-byte ASN capability `AS 65001` ↔ `AS 65002`, `Hold Time = 15s`), `19`-byte `KEEPALIVE`, and `BGP UPDATE` carrying `NLRI 192.168.101.0/24` & `192.168.202.0/24` after explicit **RFC 8212** filters; cutting `link-ebgp-primary` triggers `15s` hold-timer reconvergence onto `link-ebgp-backup`.

---

### Lab 09 — `09-plan9-9p2000-remote-net`
- **EN Title:** Everything is a File: Plan 9 (`9P2000`) & Importing a Remote `/net` Stack
- **RO Title:** Totul este un fișier: Plan 9 (`9P2000`) și importul unei stive `/net` la distanță
- **OS Profiles:** `["9front", "alpine-linux"]`
- **Nodes & Interfaces:**
  - `node-p9-client` (`p9-client`, `9front` `x86_64` SeaBIOS, `1024 MB`): `/net/ether0` (`52:54:00:09:00:02`, `10.0.9.2/24` — isolated, zero route to `.99.0/24`)
  - `node-p9-gateway` (`p9-gateway`, `9front` `x86_64` SeaBIOS, `1024 MB`): `/net/ether0` (`10.0.9.1/24`) + `/net/ether1` (`10.0.99.1/24` — **zero IP forwarding, zero NAT!**)
  - `node-alpine-web` (`alpine-web`, Alpine `aarch64`, `256 MB`): `eth0` (`52:54:00:99:00:80`, `10.0.99.80/24` `:8080` HTTP responder)
- **Wire Connections:** `link-wire-a` (`2ms`, `TCP/564` `9P2000`), `link-wire-b` (`2ms`, `TCP/8080` HTTP).
- **Packet Capture Signatures:**
  - **Dual-Tab Dissection (`9P2000 Protocol` vs. `tcpflowy`)**: On `link-wire-a`, Etherloom's pure-Rust `9P2000` decoder displays `Tversion (msize=8192, "9P2000")` → `Tattach` → `Twalk ["tcp", "clone"]` → `Rread "0"` → `Twrite (fid=ctl, "connect 10.0.99.80!8080")` → `Twrite (fid=data, "GET / ...")` → `Rread (HTTP 200 payload)`, while `link-wire-b` shows a standard kernel TCP connection initiated by `10.0.99.1`!

---

## 4. New Advanced White-Hat Security Labs (`Labs 10–13` — Track 04)

All four Track 04 labs are 100% air-gapped (`PacketFabric` loopback UDP only, **no `nat_gateway`**) and include full copy-pasteable `topology.toml` specifications below.

---

### Lab 10 — `10-layer2-arp-mitm-cam-flood`
- **EN Title:** Layer-2 MITM: ARP Cache Poisoning, Bridge FDB/CAM Flooding & L2 Defenses
- **RO Title:** Atacuri MITM la nivelul 2: Otrăvirea cache-ului ARP, inundarea tabelei FDB/CAM și apărări L2
- **Difficulty / Time:** `Intermediate` • `30 min`
- **Required Catalog IDs:** `["debian-linux", "openwrt", "openbsd", "alpine-linux"]`
- **Pedagogical Goal:** Prove why switched unicast isolation collapses when stateless ARP replies or unauthenticated source MACs are blindly trusted—then harden the managed OpenWrt Linux bridge with `nftables bridge` MAC-IP anti-spoofing (DAI) and static neighbor entries.

#### Attack & Mitigation Steps
1. **Step 1 — Baseline Switched Unicast Privacy** (`highlight_links = ["link-victim-sw", "link-attacker-sw", "link-sw-gw"]`): Configure `sw-managed` (`openwrt`) as a transparent 3-port L2 bridge (`br-lan`: `eth0`, `eth1`, `eth2`). Start an HTTP Basic-Auth login from `victim-client` (`10.100.10.10`) to `gw-openbsd` (`10.100.10.1`) while recording `link-attacker-sw`—confirming `attacker-l2` (`10.100.10.66`) captures **zero** unicast TCP frames.
2. **Step 2 — Bidirectional ARP Cache Poisoning (`MITM`)** (`highlight_links = ["link-attacker-sw", "link-victim-sw"]`): Enable `sysctl net.ipv4.ip_forward=1` and `net.ipv4.conf.all.send_redirects=0` on `attacker-l2`, transmit forged unsolicited `ARP Reply` (`OPER=2`) frames claiming `10.100.10.1 is-at 52:54:00:a0:10:66` (to victim) and `10.100.10.10 is-at 52:54:00:a0:10:66` (to gateway), and intercept the full cleartext HTTP session on `link-attacker-sw` in `tcpflowy`!
3. **Step 3 — Bridge FDB / CAM Exhaustion Pressure** (`highlight_links = ["link-attacker-sw"]`): Inspect `bridge fdb show br br-lan` on `sw-managed`, burst randomized locally-administered source MAC frames (`02:ca:fe:XX:YY:ZZ`) from `attacker-l2` against a capped bridge FDB limit, and observe unknown-unicast fail-open flooding.
4. **Step 4 — Defensive Engineering: Bridge `nftables` MAC-IP Pinning (DAI) & Static ARP** (`highlight_links = ["link-attacker-sw", "link-victim-sw"]`): Load a `table bridge dai` ruleset on `sw-managed` enforcing port-level `(iifname, ether saddr, arp saddr ether, arp saddr ip)` bindings (plus `arp -s` on `gw-openbsd`), re-run the spoof, and prove forged ARP frames are dropped at `eth1` ingress!

#### Packet Capture Signatures
- **Offensive Signature (Wireshark & `tcpflowy`)**: `arp.opcode == 2` unsolicited bursts every `1–2s` triggering Wireshark's yellow `[Duplicate IP address configured (10.100.10.1)]` expert alert; double-hop frames on `link-attacker-sw` (`Victim MAC → Attacker MAC` followed immediately by `Attacker MAC → Gateway MAC` with `TTL` decremented by `1`!).
- **Defensive Proof**: `nft list ruleset` drop counters increment on `sw-managed` (`eth1`), `victim-client` `ip neigh` stays locked to `52:54:00:a0:10:01`, and `link-attacker-sw` returns to zero unicast visibility.

#### Downloadable `topology.toml` Schema (`Lab 10`)
```toml
schema_version = 1
name = "Lab 10 — Layer-2 MITM: ARP Cache Poisoning, Bridge FDB Flooding & L2 Defenses"
notes = "Air-gapped Track 04 Sandbox: Victim + Attacker + OpenWrt Managed Bridge + OpenBSD Gateway"

[[nodes]]
id = "node-victim-client"
name = "victim-client"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "vnc"
notes = "Workstation client (10.100.10.10/24)"
position = { x = 70.0, y = 75.0 }

[[nodes.ports]]
id = "node-victim-client-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:10:10"
ip_label = "10.100.10.10/24"

[[nodes]]
id = "node-attacker-l2"
name = "attacker-l2"
kind = "vm"
guest_family = "linux"
os_profile_id = "debian-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 1
memory_mb = 512
display_mode = "vnc"
notes = "White-hat L2 auditor (10.100.10.66/24 — raw AF_PACKET / ARP craft)"
position = { x = 70.0, y = 320.0 }

[[nodes.ports]]
id = "node-attacker-l2-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:10:66"
ip_label = "10.100.10.66/24"

[[nodes]]
id = "node-sw-managed"
name = "sw-managed"
kind = "vm"
guest_family = "linux"
os_profile_id = "openwrt"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 2
vcpus = 1
memory_mb = 128
display_mode = "vnc"
notes = "Managed OpenWrt L2 Bridge (br-lan FDB + nftables bridge DAI)"
position = { x = 430.0, y = 190.0 }

[[nodes.ports]]
id = "node-sw-managed-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:00:01"
ip_label = "br-lan (Victim Port)"

[[nodes.ports]]
id = "node-sw-managed-p1"
index = 1
label = "eth1"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:00:02"
ip_label = "br-lan (Untrusted Port)"

[[nodes.ports]]
id = "node-sw-managed-p2"
index = 2
label = "eth2"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:00:03"
ip_label = "br-lan (Gateway Uplink)"

[[nodes]]
id = "node-gw-openbsd"
name = "gw-openbsd"
kind = "vm"
guest_family = "openbsd"
os_profile_id = "openbsd"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 1
memory_mb = 512
display_mode = "vnc"
notes = "Subnet gateway & internal HTTP portal (10.100.10.1/24)"
position = { x = 785.0, y = 190.0 }

[[nodes.ports]]
id = "node-gw-openbsd-p0"
index = 0
label = "vio0"
nic_model = "virtio-net-pci"
mac = "52:54:00:a0:10:01"
ip_label = "10.100.10.1/24"

[[links]]
id = "link-victim-sw"
source_node = "node-victim-client"
source_port = "node-victim-client-p0"
target_node = "node-sw-managed"
target_port = "node-sw-managed-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Victim Access Wire"

[[links]]
id = "link-attacker-sw"
source_node = "node-attacker-l2"
source_port = "node-attacker-l2-p0"
target_node = "node-sw-managed"
target_port = "node-sw-managed-p1"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Auditor / Attacker Access Wire (Tap here!)"

[[links]]
id = "link-sw-gw"
source_node = "node-sw-managed"
source_port = "node-sw-managed-p2"
target_node = "node-gw-openbsd"
target_port = "node-gw-openbsd-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Gateway Uplink Wire"
```

---

### Lab 11 — `11-tcp-synflood-rst-hijacking`
- **EN Title:** Weaponizing TCP State: `SYN` Floods, `RST` Injection & Session Hijacking vs. OpenBSD `pf synproxy`
- **RO Title:** Exploatarea stării TCP: `SYN Flood`, injecție `RST` și deturnare de sesiune vs. OpenBSD `pf synproxy`
- **Difficulty / Time:** `Advanced` • `35 min`
- **Required Catalog IDs:** `["debian-linux", "openbsd", "alpine-linux"]` (+ `l2_switch`)
- **Pedagogical Goal:** Exhaust a TCP server's half-open `SYN_RCVD` backlog with spoofed `SYN`s, prove how OpenBSD `pf synproxy state` absorbs 100% of spoofed handshakes before a single packet reaches the backend wire, and analyze in-window `RST` / `SEQ`+`ACK` injection storms in `tcpflowy`.

#### Attack & Mitigation Steps
1. **Step 1 — Half-Open `SYN_RCVD` Backlog Exhaustion** (`highlight_links = ["link-attacker-wan", "link-fw-dmz"]`): With `pf-fw` forwarding statelessly and `tcp_syncookies=0` / `tcp_max_syn_backlog=32` on `dmz-srv` (`10.110.20.80:8080`), send spoofed-source `192.0.2.x` `SYN` packets from `attacker-tcp` (`pf` `antispoof` not yet active) and observe `ss -tan state syn-recv` fill up while `legit-client` times out.
2. **Step 2 — OpenBSD `pf synproxy state` & `antispoof` Shield** (`highlight_links = ["link-fw-wan", "link-fw-dmz"]`): Load `antispoof quick for { vio0 vio1 }` and `pass in on vio0 inet proto tcp from any to 10.110.20.80 port 8080 synproxy state` on `pf-fw`; record **both** `link-fw-wan` and `link-fw-dmz` simultaneously—proving `link-fw-dmz` receives **zero** spoofed `SYN` frames while `legit-client` connects instantaneously!
3. **Step 3 — On-Path `TCP RST` Tear-Down & `SEQ`/`ACK` Session Hijacking** (`highlight_links = ["link-legit-wan", "link-attacker-wan"]`): Observe an unencrypted TCP control session (`:2323`), craft an exact `SEQ = RCV.NXT` `RST` to kill it, then inject a forged `PSH, ACK` command into a second session and inspect the post-injection **ACK storm** in `tcpflowy`.
4. **Step 4 — Cryptographic Transport Hardening (`SSH` / `WireGuard` + `modulate state`)** (`highlight_links = ["link-fw-dmz"]`): Replace cleartext `:2323` with authenticated AEAD transport (`SSH`) + `pf` ISN modulation, confirming blind/on-path payload injection cannot forge valid MAC tags.

#### Packet Capture Signatures
- **`tcpflowy` & Wireshark Signatures**:
  - **SYN Flood**: Hundreds of `SYN_TIMEOUT` half-open flows from `192.0.2.0/24` on `link-fw-wan`, contrasted with `0` spoofed flows on `link-fw-dmz` once `synproxy state` is active (`pf-fw` only emits its own backend `SYN` after receiving the client's valid `ACK`!).
  - **Session Hijack**: In `tcpflowy`'s Packet Ladder, immediately after the forged `PSH, ACK` (`N` bytes), the real client's next segment appears as `[TCP Spurious Retransmission]` followed by a rapid ping-pong **Duplicate `ACK` desynchronization storm** because client and server `SND.NXT`/`RCV.NXT` counters are permanently skewed by `N` bytes!

#### Downloadable `topology.toml` Schema (`Lab 11`)
```toml
schema_version = 1
name = "Lab 11 — Weaponizing TCP State: SYN Floods, RST Injection & Hijacking vs. OpenBSD pf synproxy"
notes = "Air-gapped Track 04 Sandbox: Legit Client + TCP Attacker -> WAN Switch -> OpenBSD pf-fw -> DMZ Server"

[[nodes]]
id = "node-legit-client"
name = "legit-client"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "vnc"
notes = "Legitimate WAN customer (198.51.100.10/24)"
position = { x = 60.0, y = 75.0 }

[[nodes.ports]]
id = "node-legit-client-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:b0:01:10"
ip_label = "198.51.100.10/24"

[[nodes]]
id = "node-attacker-tcp"
name = "attacker-tcp"
kind = "vm"
guest_family = "linux"
os_profile_id = "debian-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 1
memory_mb = 512
display_mode = "vnc"
notes = "White-hat TCP state auditor (198.51.100.66/24)"
position = { x = 60.0, y = 320.0 }

[[nodes.ports]]
id = "node-attacker-tcp-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:b0:01:66"
ip_label = "198.51.100.66/24"

[[nodes]]
id = "node-sw-wan"
name = "sw-wan"
kind = "l2_switch"
notes = "Simulated WAN segment switch (198.51.100.0/24)"
position = { x = 335.0, y = 195.0 }

[[nodes.ports]]
id = "node-sw-wan-p0"
index = 0
label = "p1"
mac = "02:e1:11:00:01:01"

[[nodes.ports]]
id = "node-sw-wan-p1"
index = 1
label = "p2"
mac = "02:e1:11:00:01:02"

[[nodes.ports]]
id = "node-sw-wan-p2"
index = 2
label = "p3"
mac = "02:e1:11:00:01:03"

[[nodes.ports]]
id = "node-sw-wan-p3"
index = 3
label = "p4"
mac = "02:e1:11:00:01:04"

[[nodes]]
id = "node-pf-fw"
name = "pf-fw"
kind = "vm"
guest_family = "openbsd"
os_profile_id = "openbsd"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 2
memory_mb = 512
display_mode = "vnc"
notes = "OpenBSD pf synproxy & modulate-state perimeter firewall"
position = { x = 575.0, y = 185.0 }

[[nodes.ports]]
id = "node-pf-fw-p0"
index = 0
label = "vio0"
nic_model = "virtio-net-pci"
mac = "52:54:00:b0:01:01"
ip_label = "198.51.100.1/24"

[[nodes.ports]]
id = "node-pf-fw-p1"
index = 1
label = "vio1"
nic_model = "virtio-net-pci"
mac = "52:54:00:b0:20:01"
ip_label = "10.110.20.1/24"

[[nodes]]
id = "node-dmz-srv"
name = "dmz-srv"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "vnc"
notes = "Protected DMZ TCP service (10.110.20.80/24 :8080 & :2323)"
position = { x = 855.0, y = 195.0 }

[[nodes.ports]]
id = "node-dmz-srv-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:b0:20:80"
ip_label = "10.110.20.80/24"

[[links]]
id = "link-legit-wan"
source_node = "node-legit-client"
source_port = "node-legit-client-p0"
target_node = "node-sw-wan"
target_port = "node-sw-wan-p0"
admin_up = true
impairments = { latency_ms = 5, jitter_ms = 0, loss_percent = 0.0 }

[[links]]
id = "link-attacker-wan"
source_node = "node-attacker-tcp"
source_port = "node-attacker-tcp-p0"
target_node = "node-sw-wan"
target_port = "node-sw-wan-p1"
admin_up = true
impairments = { latency_ms = 2, jitter_ms = 0, loss_percent = 0.0 }

[[links]]
id = "link-fw-wan"
source_node = "node-sw-wan"
source_port = "node-sw-wan-p2"
target_node = "node-pf-fw"
target_port = "node-pf-fw-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Untrusted WAN Ingress Wire (Spoofed SYN flood lands here)"

[[links]]
id = "link-fw-dmz"
source_node = "node-pf-fw"
source_port = "node-pf-fw-p1"
target_node = "node-dmz-srv"
target_port = "node-dmz-srv-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Protected DMZ Backend Wire (Verify 0 spoofed SYNs with synproxy!)"
```

---

### Lab 12 — `12-stealth-nmap-recon-pf-ids`
- **EN Title:** Stealth Port Recon (`SYN`, `FIN`, `Xmas`) Under Wireshark & `tcpflowy` vs. OpenBSD `pf` & IDS Rules
- **RO Title:** Recunoaștere discretă de porturi (`SYN`, `FIN`, `Xmas`) în Wireshark și `tcpflowy` vs. OpenBSD `pf` și IDS
- **Difficulty / Time:** `Intermediate` • `30 min`
- **Required Catalog IDs:** `["debian-linux", "openbsd", "alpine-linux"]`
- **Pedagogical Goal:** Dissect the exact wire-level flag combinations and kernel responses of `Nmap` stealth scans (`-sS`, `-sF`, `-sN`, `-sX`, `-sA`, `-sU`), extract Suricata/BPF rules in `tcpflowy`, and neutralize abnormal flag scans and port sweeps using OpenBSD `pf` stateful `scrub` + dynamic `overload <scanners>` quarantine tables.

#### Attack & Mitigation Steps
1. **Step 1 — Unfiltered Port Scan Anatomy** (`highlight_links = ["link-recon-pf", "link-pf-target"]`): With `pf-sensor` initially routing permissively (`pfctl -d`), run `nmap -sS`, `nmap -sF`, and `nmap -sX` from `recon-box` (`203.0.113.50`) against `app-target` (`10.120.1.10`: open `:22`, `:80`, closed `:8080`).
2. **Step 2 — Forensic Dissection in Wireshark & `tcpflowy`** (`highlight_links = ["link-recon-pf"]`): Compare half-open `SYN → SYN,ACK → immediate client RST` (0 payload bytes!) against RFC 793 `Xmas` (`FIN+PSH+URG = 0x29`: silence on open ports vs. `RST,ACK` on closed ports), and copy `tcpflowy`'s synthesized Suricata/Wireshark detection filters.
3. **Step 3 — Stateful `pf` Flag Enforcement & Packet Normalization (`scrub`)** (`highlight_links = ["link-recon-pf", "link-pf-target"]`): Enable `/etc/pf.conf` with `match in all scrub (no-df random-id)` and strict stateful `pass in proto tcp ... flags S/SA`—proving `FIN`/`NULL`/`Xmas`/`ACK` probes drop silently at `pf-sensor:vio0` (`tcpdump -ni pflog0`) with `0` packets reaching `link-pf-target`.
4. **Step 4 — Automated Rate-Limit Quarantine (`overload <scanners>`)** (`highlight_links = ["link-recon-pf"]`): Add `table <scanners> persist`, `block in quick from <scanners>`, and `max-src-conn-rate 8/5, overload <scanners> flush global`; re-run a fast SYN sweep and verify `pfctl -t scanners -T show` bans `203.0.113.50` automatically!

#### Packet Capture Signatures
- **Wireshark Filters**:
  - `Xmas` scan: `tcp.flags == 0x029` (`FIN`, `PSH`, `URG` simultaneously set with `SEQ=0, ACK=0`).
  - `NULL` scan: `tcp.flags == 0x000`.
  - Half-open `SYN` scan on open port: 3-frame micro-flow (`SYN` → `SYN,ACK` → `RST`, `tcp.len == 0`) with zero `accept()` log entry on the application daemon.

#### Downloadable `topology.toml` Schema (`Lab 12`)
```toml
schema_version = 1
name = "Lab 12 — Stealth Port Recon (SYN, FIN, Xmas) vs. OpenBSD pf & IDS Signatures"
notes = "Air-gapped Track 04 Sandbox: Recon Box (203.0.113.50) -> OpenBSD pf-sensor -> App Target (10.120.1.10)"

[[nodes]]
id = "node-recon-box"
name = "recon-box"
kind = "vm"
guest_family = "linux"
os_profile_id = "debian-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 1
memory_mb = 512
display_mode = "vnc"
notes = "Reconnaissance scanner host (203.0.113.50/24 — nmap & tcpdump)"
position = { x = 75.0, y = 185.0 }

[[nodes.ports]]
id = "node-recon-box-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:c0:01:50"
ip_label = "203.0.113.50/24"

[[nodes]]
id = "node-pf-sensor"
name = "pf-sensor"
kind = "vm"
guest_family = "openbsd"
os_profile_id = "openbsd"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 2
memory_mb = 512
display_mode = "vnc"
notes = "OpenBSD pf scrub + pflog0 + overload <scanners> defense gateway"
position = { x = 435.0, y = 175.0 }

[[nodes.ports]]
id = "node-pf-sensor-p0"
index = 0
label = "vio0"
nic_model = "virtio-net-pci"
mac = "52:54:00:c0:01:01"
ip_label = "203.0.113.1/24"

[[nodes.ports]]
id = "node-pf-sensor-p1"
index = 1
label = "vio1"
nic_model = "virtio-net-pci"
mac = "52:54:00:c0:02:01"
ip_label = "10.120.1.1/24"

[[nodes]]
id = "node-app-target"
name = "app-target"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "vnc"
notes = "DMZ multi-service host (:22 open, :80 open, :8080 closed)"
position = { x = 795.0, y = 185.0 }

[[nodes.ports]]
id = "node-app-target-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:c0:02:10"
ip_label = "10.120.1.10/24"

[[links]]
id = "link-recon-pf"
source_node = "node-recon-box"
source_port = "node-recon-box-p0"
target_node = "node-pf-sensor"
target_port = "node-pf-sensor-p0"
admin_up = true
impairments = { latency_ms = 2, jitter_ms = 0, loss_percent = 0.0 }
notes = "External Scan Ingress Wire (203.0.113.0/24)"

[[links]]
id = "link-pf-target"
source_node = "node-pf-sensor"
source_port = "node-pf-sensor-p1"
target_node = "node-app-target"
target_port = "node-app-target-p0"
admin_up = true
impairments = { latency_ms = 0, jitter_ms = 0, loss_percent = 0.0 }
notes = "Protected DMZ Wire (10.120.1.0/24 — Xmas/FIN probes never cross!)"
```

---

### Lab 13 — `13-bgp-subprefix-hijack-filtering`
- **EN Title:** Control-Plane Hijack: Rogue Sub-Prefix `eBGP` Interception & Prefix/RPKI Route Filtering
- **RO Title:** Deturnarea planului de control: Interceptare `eBGP` prin sub-prefix neautorizat și filtrare RPKI
- **Difficulty / Time:** `Advanced` • `35 min`
- **Required Catalog IDs:** `["mikrotik-chr", "openbsd", "alpine-linux"]`
- **Pedagogical Goal:** Demonstrate a live Internet control-plane hijack where a rogue Autonomous System (`AS 65066`) announces a more-specific `/24` (`198.51.100.0/24`) inside a legitimate origin's `/23` aggregate (`198.51.100.0/23`, `AS 65002`)—diverting all eyeball traffic via Longest-Prefix Match—and defeat it cleanly using strict per-neighbor prefix filters and **RFC 6811 RPKI Origin Validation (`roa-set` / `ovs invalid`)** in OpenBSD `OpenBGPD`.

#### Attack & Mitigation Steps
1. **Step 1 — Legitimate `eBGP` Baseline (`AS 65002` → `AS 65001`)** (`highlight_links = ["link-eye-isp", "link-isp-legit"]`): Configure `legit-as65002` (MikroTik CHR v7) to originate `198.51.100.0/23` to Transit ISP `isp-as65001` (OpenBSD `OpenBGPD`, initially configured with an overly permissive `allow from ebgp` import policy!). Verify `client-eye` (`10.130.0.10`) reaches `198.51.100.80` (`AUTHENTIC_ORIGIN_AS65002`).
2. **Step 2 — Launch Rogue `/24` Sub-Prefix Hijack (`AS 65066`)** (`highlight_links = ["link-isp-rogue", "link-eye-isp"]`): Arm `.pcap` on `link-isp-rogue`, bring up `rogue-as65066` announcing `198.51.100.0/24` (with `198.51.100.80/24` bound on `lo1` running an impostor HTTP responder), and witness `client-eye`'s traffic silently flip to `HIJACKED_BY_AS65066` without touching `client-eye` or `legit-as65002`!
3. **Step 3 — Dissect the Rogue `BGP UPDATE` in `tcpflowy` & Inspect the FIB** (`highlight_links = ["link-isp-rogue"]`): Inspect `TCP/179` in `tcpflowy` (`NLRI: 198.51.100.0/24`, `ORIGIN: IGP`, `AS_PATH: 65066`) and run `bgpctl show fib 198.51.100.80` on `isp-as65001` to see why `/24` beat `/23` via Longest-Prefix Match even if `AS 65002` had higher `localpref`!
4. **Step 4 — Deploy MANRS Prefix Filters & RPKI `roa-set` Origin Validation** (`highlight_links = ["link-isp-rogue", "link-isp-legit"]`): Harden `isp-as65001:/etc/bgpd.conf` with both strict per-peer `prefix-set` allowlists **and** cryptographic RPKI Origin Validation semantics (`roa-set { 198.51.100.0/23 maxlen 23 source-as 65002 }` + `deny quick from ebgp ovs invalid`), run `bgpctl reload`, verify `bgpctl show rib detail` flags the rogue `/24` as **`ovs: invalid`**, and confirm `client-eye` immediately routes back to `AUTHENTIC_ORIGIN_AS65002`!

#### Packet Capture Signatures
- **Control Plane (`link-isp-rogue`, `bgp.type == 2`)**: `BGP UPDATE` advertising `198.51.100.0/24` (`Prefix Length = 24`) with `AS_PATH = 65066`.
- **Data Plane (`link-isp-legit` vs. `link-isp-rogue`)**: Prior to `Step 4`, `Dst IP = 198.51.100.80` packets vanish from `link-isp-legit` and flow onto `link-isp-rogue`; immediately after `bgpctl reload` in `Step 4`, `link-isp-rogue` drops to `0` data packets and `link-isp-legit` resumes carrying all `198.51.100.80` HTTP streams!

#### Downloadable `topology.toml` Schema (`Lab 13`)
```toml
schema_version = 1
name = "Lab 13 — Control-Plane Hijack: Rogue Sub-Prefix eBGP Interception & RPKI Route Filtering"
notes = "Air-gapped Track 04 Sandbox: Eyeball Client -> Transit ISP (AS 65001) <-> Legit Origin (AS 65002 /23) & Rogue Hijacker (AS 65066 /24)"

[[nodes]]
id = "node-client-eye"
name = "client-eye"
kind = "vm"
guest_family = "linux"
os_profile_id = "alpine-linux"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 4
vcpus = 1
memory_mb = 256
display_mode = "vnc"
notes = "ISP customer workstation querying 198.51.100.80 (10.130.0.10/24)"
position = { x = 55.0, y = 195.0 }

[[nodes.ports]]
id = "node-client-eye-p0"
index = 0
label = "eth0"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:01:10"
ip_label = "10.130.0.10/24"

[[nodes]]
id = "node-isp-as65001"
name = "isp-as65001"
kind = "vm"
guest_family = "openbsd"
os_profile_id = "openbsd"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 2
memory_mb = 512
display_mode = "vnc"
notes = "Transit ISP AS 65001 — OpenBSD OpenBGPD (RIB/FIB + RPKI roa-set)"
position = { x = 395.0, y = 180.0 }

[[nodes.ports]]
id = "node-isp-as65001-p0"
index = 0
label = "vio0"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:01:01"
ip_label = "10.130.0.1/24"

[[nodes.ports]]
id = "node-isp-as65001-p1"
index = 1
label = "vio1"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:13:01"
ip_label = "172.16.13.1/30"

[[nodes.ports]]
id = "node-isp-as65001-p2"
index = 2
label = "vio2"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:66:01"
ip_label = "172.16.66.1/30"

[[nodes]]
id = "node-legit-as65002"
name = "legit-as65002"
kind = "vm"
guest_family = "linux"
os_profile_id = "mikrotik-chr"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 2
vcpus = 2
memory_mb = 256
display_mode = "vnc"
notes = "Legitimate Origin AS 65002 — MikroTik CHR v7 originating 198.51.100.0/23"
position = { x = 790.0, y = 70.0 }

[[nodes.ports]]
id = "node-legit-as65002-p0"
index = 0
label = "ether1"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:13:02"
ip_label = "172.16.13.2/30"

[[nodes.ports]]
id = "node-legit-as65002-p1"
index = 1
label = "ether2"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:23:01"
ip_label = "198.51.100.1/23"

[[nodes]]
id = "node-rogue-as65066"
name = "rogue-as65066"
kind = "vm"
guest_family = "openbsd"
os_profile_id = "openbsd"
arch = "aarch64"
nic_model = "virtio-net-pci"
firmware = "uefi"
disk_bus = "virtio-blk"
disk_size_gb = 8
vcpus = 1
memory_mb = 512
display_mode = "vnc"
notes = "Rogue Peer AS 65066 — announces unauthorized 198.51.100.0/24 sub-prefix"
position = { x = 790.0, y = 315.0 }

[[nodes.ports]]
id = "node-rogue-as65066-p0"
index = 0
label = "vio0"
nic_model = "virtio-net-pci"
mac = "52:54:00:d0:66:02"
ip_label = "172.16.66.2/30"

[[links]]
id = "link-eye-isp"
source_node = "node-client-eye"
source_port = "node-client-eye-p0"
target_node = "node-isp-as65001"
target_port = "node-isp-as65001-p0"
admin_up = true
impairments = { latency_ms = 2, jitter_ms = 0, loss_percent = 0.0 }
notes = "Eyeball Access LAN (10.130.0.0/24)"

[[links]]
id = "link-isp-legit"
source_node = "node-isp-as65001"
source_port = "node-isp-as65001-p1"
target_node = "node-legit-as65002"
target_port = "node-legit-as65002-p0"
admin_up = true
impairments = { latency_ms = 5, jitter_ms = 0, loss_percent = 0.0 }
notes = "Legitimate eBGP Peering (172.16.13.0/30 — Originates 198.51.100.0/23)"

[[links]]
id = "link-isp-rogue"
source_node = "node-isp-as65001"
source_port = "node-isp-as65001-p2"
target_node = "node-rogue-as65066"
target_port = "node-rogue-as65066-p0"
admin_up = true
impairments = { latency_ms = 10, jitter_ms = 0, loss_percent = 0.0 }
notes = "Rogue eBGP Peering (172.16.66.0/30 — Hijacks 198.51.100.0/24!)"
```
