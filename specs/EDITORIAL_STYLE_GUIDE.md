# `etherloom.org` — Bilingual Pedagogical & Editorial Style Guide

**Status:** Phase 0 Mandatory Editorial Standard  
**Languages:** English (`en`, `/`) & Romanian (`ro`, `/ro/`)  
**Scope:** All 40 Curriculum Chapters (20 `EN` + 20 `RO`), 26 Guided Lab Guides (13 `EN` + 13 `RO`), and Technical Documentation

---

## 1. Core Pedagogical Voice: "Zero to Systems Engineer"

`etherloom.org` is written for two readers sitting at the same desk:
1. **The Curious Beginner / Career Switcher / macOS Developer** who has used Wi-Fi and `curl` every day, feels intimidated by dry RFC acronym soup, and wants to *see* what actually travels across a wire.
2. **The Aspiring Systems, Network & Security Engineer** who refuses superficial analogies and wants real packet headers, real Linux/BSD CLI muscle memory, and real kernel mechanics.

### 1.1 The Four Golden Rules of Explanation

1. **Physical or Mental Model First — Acronym Second**:
   - Never open a section with a definition like *"ARP (Address Resolution Protocol, RFC 826) maps Layer 3 network addresses to Layer 2 data-link addresses."*
   - Instead, open with the concrete human or electrical dilemma: *You know your colleague's name (`10.0.1.2`), you are standing in a dark room with three Ethernet cables plugged into a switch, and your network card can only stamp a 48-bit hardware MAC address onto the frame. How do you discover which MAC owns `10.0.1.2` without already knowing how to talk to them?* Only **after** the learner feels why a broadcast shout (`ff:ff:ff:ff:ff:ff`) is inevitable do we name **ARP**.

2. **The Zero Hand-Waving Mandate**:
   - Phrases like *"the router magically forwards the packet"*, *"NAT automatically translates your IP"*, *"TCP ensures delivery"*, or *"the firewall blocks bad traffic"* are **strictly forbidden**.
   - Whenever a packet crosses a host, switch, router, firewall, or tunnel, trace the exact physical mutations byte by byte:
     - **At an L2 Switch (`PacketFabric` `L2SwitchCore` or OpenWrt `br-lan`)**: Which `(VLAN, Src MAC) → ingress_port` entry is learned? Does the switch touch `Src MAC`, `Dst MAC`, or `IPv4 TTL`? *(No — zero bytes of the Ethernet II frame mutate on an access-to-access forward; on an `802.1Q` trunk, `4` bytes `0x8100 + TCI` are inserted at byte offset `12`!)*
     - **At an L3 Router (`Alpine`, `OpenBSD`, `MikroTik CHR`)**: Show the FIB longest-prefix match, ARP/NDP next-hop lookup, complete rewrite of `Dst MAC` (`bytes[0..6]`) and `Src MAC` (`bytes[6..12]`), `IPv4 TTL` decrement by `1` (`byte[22]`), and incremental IPv4 Header Checksum update (`bytes[24..26]`), while `Src IP` and `Dst IP` stay untouched!
     - **At a Stateful NAT Firewall (`OpenBSD pf` / Linux `nftables`)**: Show the 5-tuple state key insertion (`pfctl -ss` / `conntrack -L`), rewrite of `Src IP` + `Src Port` (`nat-to` / `masquerade`), recomputation of **both** the IPv4 header checksum **and** the TCP/UDP pseudo-header checksum, and how return packets match the state entry before routing.

3. **Noise Awareness on the Wire**:
   - Explicitly teach learners why modern OSes (macOS, Linux with `systemd`/IPv6 SLAAC/mDNS) spew dozens of multicast frames the instant an interface comes up—and why Etherloom pairs IPv6-quieted Alpine nodes or single-tasking **FreeDOS + `mTCP`** (`Lab 06`) so beginners can count **exact** packet totals (`4` frames for `ARP Request` → `ARP Reply` → `ICMP Echo Request` → `ICMP Echo Reply`).

4. **Multi-OS Fluency Without Dogma**:
   - Never treat Linux (`iproute2`) as "the only UNIX" or Cisco IOS as "the only router CLI."
   - Treat **Linux** (`eth0`, `ip`, `nft`), **OpenBSD** (`vio0`, `ifconfig`, `pf.conf`, `bgpd.conf`), **FreeBSD** (`vtnet0`, `em0`), **NetBSD** (`vioif0`, `npf`), **OpenWrt** (`uci`, `bridge-vlan`, `fw4`), **MikroTik RouterOS v7** (`1`-indexed `ether1`, `/routing/bgp/connection`), **Plan 9 (`9front`)** (`/net/ether0`, `/net/tcp/clone`, `9P2000`), and **FreeDOS** (`PCNTPK 0x60`) as distinct engineering philosophies that illuminate *why* networking abstractions work the way they do.

---

## 2. Anti-Stub Mandate & Mandatory 5-Part Chapter Structure

> [!CAUTION]
> **Strict Anti-Stub Policy:** Skeleton pages, "Coming Soon" sections, bullet-point-only summaries, shortened Romanian translations, or hand-waved CLI snippets are **forbidden**. Every single chapter in `src/content/learn/en/` and `src/content/learn/ro/` must be a complete, textbook-grade lesson of **1,500–2,500 words per language** (excluding raw hex/TOML dumps).

Every curriculum chapter (all 20 lessons × 2 languages) **must** follow this five-part architectural arc:

### Part A — Concrete Mental Model (`~250–400 words`)
- Opens with a relatable scenario, failure case, or physical thought experiment (e.g. *"What happens in the first 400 milliseconds after you open your MacBook lid in a coffee shop?"*).
- Defines the core problem in plain language before introducing protocol names or RFC numbers.
- States 3–4 concrete **What You Will Prove on the Wire** takeaways.

### Part B — Step-by-Step Protocol Mechanics & Interactive MDX Diagrams (`~600–900 words`)
- Walks through the protocol header fields, state machine transitions, and byte-level wire behavior chronologically.
- Embeds at least one interactive MDX component (`<PacketXRay />`, `<SubnetVisualizer />`, or `<AttackDefenseSplit />`) right where the reader inspects the header or bit boundary—referencing specific fields in the surrounding prose so the widget is integral to the narrative, never decorative.
- Uses authentic Etherloom addressing (`52:54:00:XX:YY:ZZ` MACs, RFC 1918 `10.x`/`192.168.x` LANs, and RFC 5737 `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` documentation WAN prefixes—never squatting real public company IPs!).

### Part C — `<UnderTheHood>` Kernel & RFC Internals (`~250–400 words`)
- Contains 1–2 collapsible `<UnderTheHood title="..." tag="...">` blocks.
- Dives into OS kernel data structures and protocol edge cases without derailing beginners in the main prose flow:
  - **Linux**: `struct sk_buff` headroom (`skb_push` / `skb_pull`), `net.ipv4.ip_forward`, `nf_conntrack` tuple hashes, DSA / `bridge vlan` FDB tables, SYN cookies (`tcp_syncookies`).
  - **BSDs**: `struct mbuf` chains (`M_PREPEND`), OpenBSD `sys/net/pf.c` red-black state trees (`pf_state`), `CARP` multicast `224.0.0.18` (`IP protocol 112`), `pfsync` bulk state updates (`IP protocol 240`), KARL, `OpenBGPD` privilege separation (`parent` / `SE` / `RDE`).
  - **Plan 9 / Retro / Hypervisor**: `9front` `Dev` table (`#l` Ether, `#I` IP stack) & `9P2000` `Twalk`/`Twrite` multiplexing; FreeDOS Crynwr software interrupt `INT 0x60` cooperative polling; Etherloom `PacketFabric` raw Ethernet-over-UDP framing (`src-tauri/src/fabric.rs`).

### Part D — Real Multi-OS CLI Examples (`~250–400 words`)
- Side-by-side or sequential production commands showing how to configure and inspect the chapter's mechanism on **at least two OS families** where applicable (e.g. Alpine/Debian `iproute2` + `nftables` alongside OpenBSD `ifconfig` + `pfctl` or MikroTik RouterOS v7).
- Every command block includes `node=<id>` and `title="..."` metadata plus realistic expected terminal output (`ip -br link`, `ip neigh`, `bridge fdb show`, `pfctl -ss`, `bgpctl show rib`), teaching readers how to **read** diagnostic output rather than blindly pasting commands.

### Part E — Hands-On Etherloom Wire Inspection Exercise (`~200–350 words`)
- Embeds `<EtherloomLabCard labId="..." />` linking to the chapter's paired Guided Lab.
- Ends with a concrete **"Verify It Yourself on the Wire"** / **„Verifică singur pe fir”** checklist:
  1. Which wire to tap (`Record .pcap` or `Live Wireshark`).
  2. Exact Wireshark display filter (`arp.opcode == 2`, `vlan.id == 10`, `tcp.analysis.retransmission`, `bgp.type == 2`) or `tcpflowy` / `9P2000` Inspector view.
  3. One deliberate "Break & Diagnose" experiment (e.g., set `TTL=1`, disable `ip_forward`, remove an RFC 8212 filter, or cut a cable) and what signature proves why it broke.

---

## 3. Romanian Editorial Standard (`RO` — `/ro/*`)

### 3.1 Tone, Register & Orthography
1. **Direct, Warm Engineering Mentorship (`tu`, Active Voice)**:
   - Address the reader at `pers. a II-a singular` (**`tu`**): *„Pornește captura pe legătura `link-lan-pf`, trimite un singur pachet `SYN` și privește cum OpenBSD `pf` rescrie adresa sursă.”*
   - Avoid stiff academic impersonal constructions (*„Se poate observa faptul că pachetul este procesat de către echipamentul de rutare...”*) and avoid overly formal `dumneavoastră`. Write like a senior Romanian network/security engineer mentoring a smart colleague at a whiteboard.
2. **Mandatory Standard Unicode Diacritics (Comma-Below)**:
   - Every Romanian file **must** use full, accurate Romanian orthography (`ă`, `â`, `î`, `ș`, `ț` / `Ă`, `Â`, `Î`, `Ș`, `Ț`, `î`/`sunt` post-1993 Academy rules).
   - **Unicode Strictness**: Always use **S-comma** (`ș` `U+0219`, `Ș` `U+0218`) and **T-comma** (`ț` `U+021A` / `U+021B`)—**never** legacy Turkish cedilla (`ş` `U+015F`, `ţ` `U+0163`).
3. **100% Depth Parity (Zero Abridgment)**:
   - Romanian chapters are **not** condensed summaries of English chapters. Every mental model, every `<UnderTheHood>` kernel note, every CLI annotation, and every wire verification step must carry identical technical precision and full word-count depth (`1,500–2,500` words).

### 3.2 Idiomatic Technical Romanian vs. Wooden Literal Calques

Romanian systems, ISP, and cybersecurity engineers use a crisp, well-established technical register: core structural concepts use natural Romanian (*cadru*, *pachet*, *segment*, *încapsulare*, *tabelă de rutare*, *mască de rețea*, *adresă de difuzare*, *retransmitere*, *filtrare cu stare*), while universally entrenched hardware/protocol nouns (*switch*, *router*, *firewall*, *gateway*, *socket*, *payload*, *port forwarding*, *three-way handshake*, *failover*) remain natural and unmangled.

#### First-Mention Pairing Rule
When introducing an international English term for the first time in a chapter, pair the idiomatic Romanian explanation cleanly with the standard English term so learners build dual-language fluency for reading RFCs, man pages, and Wireshark dissectors:
- **Good**: *„Când un cadru ajunge pe un port al unui **switch** (echipament de comutare la nivelul legăturii de date — Layer 2), acesta citește mai întâi adresa MAC sursă...”*
- **Good**: *„Înainte să trimită un singur octet de date HTTP, TCP parcurge **inițierea conexiunii în trei pași (`three-way handshake`)**: `SYN` → `SYN, ACK` → `ACK`.”*
- **Bad (Wooden Calque)**: *„Comutatorul de nivel doi efectuează învățarea adresei de control al accesului la mediu și apoi strângerea de mână în trei căi trece prin zidul de foc.”* ❌

#### Morphosyntactic Integration of Technical Loanwords in Romanian
Articulate assimilated English nouns naturally according to standard Romanian technical orthography:
- *un router* / *routerul* / *două routere* / *tabela routerului*
- *un switch* / *switch-ul* / *două switch-uri* / *porturile switch-ului*
- *un hub* / *hub-ul*
- *un firewall* / *firewall-ul* / *regulile firewall-ului*
- *un gateway* / *gateway-ul implicit*
- *un socket* / *socket-ul* / *socket-uri UDP*
- *un shell* / *shell-ul* • *un terminal* / *terminalul* • *un prompt* / *prompt-ul* • *un pipe* / *pipe-ul* • *un daemon* / *daemon-ul*
- *payload-ul* / *header-ul* (or *antetul*, both natural—prefer *antetul Ethernet / IP / TCP* for protocol headers and *payload-ul* for carried data)
- *snapshot-ul*, *trunk-ul 802.1Q*, *cache-ul ARP*, *buffer-ul din kernel*

---

## 4. Canonical Bilingual Technical Glossary (`EN` ↔ `RO`)

All authors and reviewers must adhere strictly to this terminology table across every track and lab:

| Domain | English Term (`EN`) | Idiomatic Romanian Term (`RO`) | First-Mention Pattern in `/ro/` | Forbidden Wooden Calques (Never Use!) |
| :--- | :--- | :--- | :--- | :--- |
| **UNIX / CLI** | Terminal emulator & Shell | terminal și `shell` (interpretor de comenzi) | *emulatorul de terminal și `shell`-ul (interpretorul de comenzi precum `sh`, `bash`, `zsh`)* | *coajă de comenzi*, *scoică UNIX* |
| **UNIX / CLI** | Command prompt & `root` | `prompt` (linia de comandă) și contul `root` (`UID 0`) | *`prompt`-ul liniei de comandă (`$` utilizator obișnuit vs. `#` superutilizator `root`)* | *suflerul comenzii*, *utilizatorul rădăcină* |
| **UNIX / CLI** | Directory tree (`hier(7)`) | arbore de directoare (ierarhia unificată `/`) | *arborele de directoare pornit din rădăcina `/` (`filesystem hierarchy`)* | *copac de dosare* |
| **UNIX / CLI** | Access permissions (`rwx`) | permisiuni de acces (`citire`, `scriere`, `execuție` — `rwx`) | *permisiuni de acces (`rwx` și notația octală `644` / `755` / `600`)* | *drepturi de alergare* |
| **UNIX / CLI** | Symbolic link (`symlink`) | legătură simbolică (`symlink` / `ln -s`) | *legătură simbolică (`symlink`, creată cu `ln -s`)* | *verigă moale* |
| **UNIX / CLI** | File descriptor (`fd`) | descriptor de fișier (`file descriptor` — `fd`) | *descriptor de fișier (`fd 0`, `fd 1`, `fd 2`)* | *descriitor de dosar* |
| **UNIX / CLI** | Standard streams (`stdin`/`stdout`/`stderr`) | flux standard de intrare, ieșire și eroare (`stdin` / `stdout` / `stderr`) | *fluxul standard de intrare (`stdin`, `fd 0`), de ieșire (`stdout`, `fd 1`) și de eroare (`stderr`, `fd 2`)* | *pârâu standard* |
| **UNIX / CLI** | I/O Redirection & Pipeline (`pipe`) | redirecționare I/O (`>`, `>>`, `2>&1`) și înlănțuire de comenzi (`pipe` `\|`) | *redirecționarea fluxurilor și înlănțuirea comenzilor printr-un `pipe` (`\|`)* | *conductă de text* (keep `pipe` paired with *înlănțuire de comenzi*) |
| **UNIX / CLI** | Background process, `daemon` & Signal | proces în fundal, `daemon` (serviciu de sistem) și semnal (`SIGTERM` / `SIGKILL`) | *proces rulat în fundal (`background job`), `daemon` și semnal POSIX (`SIGTERM 15` vs. `SIGKILL 9`)* | *demon de sistem*, *ucidere cu nouă* |
| **L1 / L2** | Ethernet frame | cadru Ethernet | *cadru Ethernet (`Ethernet frame`)* | *ramă Ethernet*, *pachet Ethernet* (distinguish L2 *cadru* from L3 *pachet*!) |
| **L1 / L2** | L1 hub / repeater | hub L1 / repetor | *hub Layer 1 (repetor pe mediu partajat)* | *concentrator de biți* |
| **L1 / L2** | L2 switch | switch L2 | *switch Layer 2 (echipament de comutare a cadrelor)* | *comutator de pachete* (switches switch frames, and engineers say *switch*) |
| **L1 / L2** | MAC learning table / CAM table | tabelă MAC (tabelă CAM / FDB) | *tabela de adrese MAC (numită în hardware și tabelă CAM sau FDB)* | *masă de învățare MAC* |
| **L1 / L2** | Broadcast address | adresă de difuzare (`broadcast`) | *adresă de difuzare (`broadcast`, `ff:ff:ff:ff:ff:ff`)* | *adresă de radiodifuziune*, *adresă de emisie* |
| **L1 / L2** | Frame flooding | inundarea porturilor (`flooding`) | *inundarea tuturor celorlalte porturi (`flooding`)* | *revărsarea cadrelor* |
| **L1 / L2** | 802.1Q trunk / access port | legătură `trunk` 802.1Q / port `access` | *port de tip `access` (neetichetat / `untagged`) vs. legătură `trunk` 802.1Q (etichetată / `tagged`)* | *port trunchi* |
| **L1 / L2** | ARP cache | cache-ul ARP (tabela de vecini) | *cache-ul ARP (tabela locală de vecini IP ↔ MAC)* | *ascunzătoarea ARP*, *memoria tampon ARP* |
| **L3 / IP** | Encapsulation / Decapsulation | încapsulare / decapsulare | *încapsulare (împachetarea succesivă a datelor în antete L4 → L3 → L2)* | *încapsulament* |
| **L3 / IP** | Protocol header & payload | antet (`header`) și `payload` (date utile) | *antetul (`header`) IPv4 și `payload`-ul (datele utile transportate)* | *capul pachetului*, *sarcină de plată* |
| **L3 / IP** | Subnet mask / Prefix length | mască de rețea (mască de subrețea) / lungimea prefixului | *mască de rețea (`subnet mask`, ex. `/24` sau `255.255.255.0`)* | *mască de sub-plasă* |
| **L3 / IP** | Routing table (RIB / FIB) | tabelă de rutare (`RIB` / `FIB`) | *tabela de rutare (`routing table`)* | *masă de dirijare* |
| **L3 / IP** | Default gateway | `gateway` implicit (rută implicită) | *`gateway`-ul implicit (`default gateway`, ruta `0.0.0.0/0`)* | *poartă de implicită* |
| **L3 / IP** | Packet forwarding | rutarea / înaintarea pachetelor (`IP forwarding`) | *înaintarea pachetelor între interfețe (`IP forwarding`)* | *expedierea magică* |
| **L3 / IP** | Time to Live (`TTL`) | durata de viață a pachetului (`TTL` — număr maxim de hop-uri) | *câmpul `TTL` (`Time to Live` — contorul de `hop`-uri)* | *timp de trăit în secunde* (emphasize it counts router **hops**, not seconds!) |
| **L4 / TCP** | Three-way handshake | inițierea conexiunii în trei pași (`three-way handshake`) | *inițierea în trei pași (`three-way handshake`: `SYN` → `SYN, ACK` → `ACK`)* | *strângere de mână în trei căi* (unpaired) |
| **L4 / TCP** | Sequence / Acknowledgment number | număr de secvență (`SEQ`) / număr de confirmare (`ACK`) | *numărul de secvență (`SEQ`) și numărul de confirmare (`ACK`)* | *număr de recunoaștere* (`acknowledgment` = confirmare, never recunoaștere!) |
| **L4 / TCP** | Sliding window & Window scaling | fereastră glisantă (`sliding window`) și scalarea ferestrei | *fereastra glisantă de recepție (`sliding window`)* | *geam alunecător* |
| **L4 / TCP** | Packet loss, Jitter & Latency | pierdere de pachete (`packet loss`), variația întârzierii (`jitter`) și latență | *latență (`latency`), `jitter` (variația latenței) și pierdere de pachete (`loss`)* | *tremurat de pachete* |
| **L4 / TCP** | Fast Retransmit / Duplicate ACK | retransmitere rapidă (`Fast Retransmit`) / confirmare duplicată (`Dup ACK`) | *confirmări duplicate (`Duplicate ACKs`) și retransmitere rapidă (`Fast Retransmit`)* | *dublu recunoscut* |
| **FW / NAT** | Stateful firewall | `firewall` cu stare (`stateful firewall`) | *`firewall` cu urmărirea stării conexiunilor (`stateful packet filter`)* | *zid de foc statal* (`stateful` = cu stare, never *statal*!) |
| **FW / NAT** | Default-deny policy | politică implicită de blocare (`default-deny`) | *politică `default-deny` (blocare implicită a oricărui trafic neautorizat explicit)* | *negare implicită* |
| **FW / NAT** | NAT Masquerading (`SNAT`) | translatarea adresei sursă (`SNAT` / `masquerading`) | *translatarea adresei sursă (`NAT masquerading` / `nat-to`)* | *deghizare de rețea* |
| **FW / NAT** | Port forwarding (`DNAT`) | redirecționare de port (`port forwarding` / `DNAT`) | *redirecționare de port (`port forwarding` / `rdr-to` în OpenBSD `pf`)* | *înaintare de porturi* |
| **FW / HA** | High Availability & Failover | înaltă disponibilitate (`High Availability`) și comutare automată la avarie (`failover`) | *comutare automată pe nodul de rezervă (`failover`) fără întreruperea sesiunii TCP* | *cădere peste* |
| **BGP / OS** | Autonomous System (`AS`) & Peering | Sistem Autonom (`AS`) și sesiune de `peering` `eBGP` | *Sistem Autonom (`Autonomous System` — `AS`) și vecinătate (`peering`) `eBGP`* | *împerechere de la egal la egal* |
| **BGP / OS** | Synthetic filesystem (`Plan 9 /net`) | sistem de fișiere sintetic (`/net` în Plan 9) | *sistem de fișiere sintetic expus de kernel (`/net`)* | *sistem de fișiere artificial/fals* |
| **Security** | ARP cache poisoning (`MITM`) | otrăvirea cache-ului ARP (`ARP spoofing` / atac `Man-in-the-Middle`) | *otrăvirea cache-ului ARP (`ARP cache poisoning`) pentru interpunere pe fir (`MITM`)* | *intoxicarea memoriei ARP* |
| **Security** | CAM table flooding | inundarea tabelei MAC/CAM (`CAM flooding`) | *inundarea tabelei MAC (`CAM table flooding`)* | *înecarea mesei CAM* |
| **Security** | TCP Session Hijacking / RST Injection | deturnare de sesiune TCP (`session hijacking`) / injecție de pachete `RST` | *deturnarea unei sesiuni TCP active (`TCP session hijacking`) și injecția de `RST`* | *răpirea sesiunii* |
| **Security** | Stealth port scan (`SYN` / `FIN` / `Xmas`) | scanare discretă de porturi (`SYN half-open`, `FIN`, `Xmas`) | *scanare semi-deschisă (`SYN stealth scan`) și sonde cu fanioane atipice (`FIN`, `Xmas`)* | *scanare pe furiș de Crăciun* |
| **Security** | Sub-prefix BGP hijacking | deturnare de prefix BGP (`sub-prefix BGP hijacking`) | *deturnarea traficului prin anunțarea unui sub-prefix BGP mai specific (`sub-prefix hijack`)* | *piratarea sub-prefixului* |
| **Etherloom** | Wiretap / Packet capture | captură pe fir (`wiretap` / `.pcap`) | *sondă de captură pe firul virtual (`wiretap` în Wireshark / `tcpflowy`)* | *ascultare telefonică* |
| **Etherloom** | Copy-on-Write (`CoW`) overlay | disc diferențial `Copy-on-Write` (`CoW` `.qcow2`) | *imagine diferențială `Copy-on-Write` (`overlay .qcow2`) peste șablonul de bază (`Golden Template`)* | *suprapunere copiere-la-scriere* |

---

## 5. Technical Precision, Addressing & Ethics Standards

### 5.1 Safe & Deterministic Lab Addressing
1. **MAC Addresses**: Always use Etherloom's QEMU/locally-administered conventions (`52:54:00:<lab>:<subnet>:<host>` for VM NICs and `02:e1:<lab>:...` for virtual fabric ports) so readers can visually spot which node owns a MAC inside a raw hex dump without looking up a table! (Example: `52:54:00:30:10:01` is immediately recognizable as Lab 03, `.10.1` LAN port.)
2. **IPv4 / IPv6 Prefixes**:
   - Private LANs: **RFC 1918** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) and **RFC 4193** ULA (`fd00::/8`).
   - Simulated "Public Internet / WAN" segments (NAT, Firewall, eBGP hijack labs): **Strictly use RFC 5737 Documentation Prefixes** (`192.0.2.0/24` `TEST-NET-1`, `198.51.100.0/24` `TEST-NET-2`, `203.0.113.0/24` `TEST-NET-3`) and **RFC 5398 / RFC 6996 Private/Doc ASNs** (`AS 64496–64511` or `AS 65001–65099`). **Never** use real public ISP/enterprise IP blocks in examples or offensive labs.

### 5.2 White-Hat Framing Mandate (Track 04 & Labs 10–13)
- Every security lesson and lab operates **100% inside Etherloom's isolated userspace `PacketFabric`** (loopback UDP sockets between unprivileged local VMs—zero packets ever touch the user's physical Wi-Fi/Ethernet LAN unless a `nat_gateway` node is explicitly placed on canvas, and **no offensive lab (`Labs 10–13`) ever includes a `nat_gateway` node**).
- Every offensive section **must** use `<AttackDefenseSplit>` and conclude by configuring and verifying the **defensive countermeasure** (OpenBSD `pf` `synproxy state` / `antispoof`, Linux `nftables` bridge MAC-IP rules, `OpenBGPD` prefix-list + RPKI `roa-set` validation) on the exact same virtual wire.

---

## 6. Pre-Commit Editorial Verification Checklist

Before any chapter or lab MDX file is marked complete in Phases 2–7, verify:
- [ ] Word count is `1,500–2,500` words (`1,700–2,500` words for Track 00) in **both** `en` and `ro` counterparts.
- [ ] All 5 mandatory sections (Mental Model, Protocol Mechanics + MDX Widget, `<UnderTheHood>`, Multi-OS CLI, Wire Inspection Exercise) are present.
- [ ] Zero hand-waving phrases; L2 MAC, VLAN tag, L3 IP/TTL/Checksum, and L4 SEQ/ACK/State mutations are explicitly traced.
- [ ] Romanian prose uses proper Unicode comma-below `ș`/`ț` (`U+0219`/`U+021B`), warm `tu` second-person voice, and adheres strictly to the `EN` ↔ `RO` glossary.
- [ ] Every `node=<id>` CLI block matches the exact node IDs and guest interface names (`eth0`, `vio0`, `vtnet0`, `ether1`, `/net/ether0`, `PCNTPK 0x60`) defined in `specs/LABS_BLUEPRINT.md`.
