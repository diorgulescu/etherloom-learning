# Lab 04 — High-Availability Failover with OpenBSD CARP + pfsync

- **Lab ID**: `04-openbsd-carp-pfsync-ha`
- **Difficulty**: `Advanced` • **Estimated Time**: `~35 min`
- **Required OS Catalog Profiles**: `openbsd`, `alpine-linux`
- **Summary**: Build an active/backup OpenBSD gateway cluster (IP proto 112 CARP + IP proto 240 pfsync) that survives a live cable cut mid-TCP-stream.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=04-openbsd-carp-pfsync-ha"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/04-openbsd-carp-pfsync-ha.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `lan-client` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:40:01:50` • `10.20.1.50/24`) |
| `sw-lan` | `l2_switch` | Fabric | `p1` (`02:e1:04:01:00:01` • `L2 / Dynamic`)<br/>`p2` (`02:e1:04:01:00:02` • `L2 / Dynamic`)<br/>`p3` (`02:e1:04:01:00:03` • `L2 / Dynamic`)<br/>`p4` (`02:e1:04:01:00:04` • `L2 / Dynamic`) |
| `fw-master` | `openbsd` | 512 MB | `vio0` (`52:54:00:40:01:02` • `10.20.1.2/24`)<br/>`vio1` (`52:54:00:40:02:02` • `198.51.100.2/24`)<br/>`vio2` (`52:54:00:40:fe:01` • `172.16.254.1/30`) |
| `fw-backup` | `openbsd` | 512 MB | `vio0` (`52:54:00:40:01:03` • `10.20.1.3/24`)<br/>`vio1` (`52:54:00:40:02:03` • `198.51.100.3/24`)<br/>`vio2` (`52:54:00:40:fe:02` • `172.16.254.2/30`) |
| `sw-wan` | `l2_switch` | Fabric | `p1` (`02:e1:04:02:00:01` • `L2 / Dynamic`)<br/>`p2` (`02:e1:04:02:00:02` • `L2 / Dynamic`)<br/>`p3` (`02:e1:04:02:00:03` • `L2 / Dynamic`)<br/>`p4` (`02:e1:04:02:00:04` • `L2 / Dynamic`) |
| `wan-srv` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:40:02:80` • `198.51.100.80/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-client-lan` | `node-lan-client` ↔ `node-sw-lan` | Clean virtual Ethernet II wire |
| `link-master-lan` | `node-sw-lan` ↔ `node-fw-master` | Cut this cable in Step 3! |
| `link-backup-lan` | `node-sw-lan` ↔ `node-fw-backup` | Clean virtual Ethernet II wire |
| `link-pfsync` | `node-fw-master` ↔ `node-fw-backup` | Dedicated pfsync state-replication link |
| `link-master-wan` | `node-fw-master` ↔ `node-sw-wan` | Clean virtual Ethernet II wire |
| `link-backup-wan` | `node-fw-backup` ↔ `node-sw-wan` | Clean virtual Ethernet II wire |
| `link-srv-wan` | `node-sw-wan` ↔ `node-wan-srv` | Clean virtual Ethernet II wire |

## Bilingual Walkthroughs
- **English Guide**: `/labs/04-openbsd-carp-pfsync-ha/`
- **Ghid în limba română**: `/ro/labs/04-openbsd-carp-pfsync-ha/`
