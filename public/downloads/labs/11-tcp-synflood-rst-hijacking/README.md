# Lab 11 — TCP Backlog Resilience, SYN Cookies & OpenBSD pf synproxy state

- **Lab ID**: `11-tcp-synflood-rst-hijacking`
- **Difficulty**: `Advanced` • **Estimated Time**: `~35 min`
- **Required OS Catalog Profiles**: `debian-linux`, `openbsd`, `alpine-linux`
- **Summary**: Protect DMZ TCP listeners from half-open backlog saturation and sequence-window anomalies using OpenBSD pf synproxy state and RFC 5961.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=11-tcp-synflood-rst-hijacking"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/11-tcp-synflood-rst-hijacking.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `legit-client` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:b0:01:10` • `198.51.100.10/24`) |
| `attacker-tcp` | `debian-linux` | 512 MB | `eth0` (`52:54:00:b0:01:66` • `198.51.100.66/24`) |
| `sw-wan` | `l2_switch` | Fabric | `p1` (`02:e1:11:00:01:01` • `L2 / Dynamic`)<br/>`p2` (`02:e1:11:00:01:02` • `L2 / Dynamic`)<br/>`p3` (`02:e1:11:00:01:03` • `L2 / Dynamic`)<br/>`p4` (`02:e1:11:00:01:04` • `L2 / Dynamic`) |
| `pf-fw` | `openbsd` | 512 MB | `vio0` (`52:54:00:b0:01:01` • `198.51.100.1/24`)<br/>`vio1` (`52:54:00:b0:20:01` • `10.110.20.1/24`) |
| `dmz-srv` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:b0:20:80` • `10.110.20.80/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-legit-wan` | `node-legit-client` ↔ `node-sw-wan` | Clean virtual Ethernet II wire |
| `link-attacker-wan` | `node-attacker-tcp` ↔ `node-sw-wan` | Clean virtual Ethernet II wire |
| `link-fw-wan` | `node-sw-wan` ↔ `node-pf-fw` | Untrusted WAN Ingress Wire (Spoofed SYN flood lands here) |
| `link-fw-dmz` | `node-pf-fw` ↔ `node-dmz-srv` | Protected DMZ Backend Wire (Verify 0 spoofed SYNs with synproxy!) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/11-tcp-synflood-rst-hijacking/`
- **Ghid în limba română**: `/ro/labs/11-tcp-synflood-rst-hijacking/`
