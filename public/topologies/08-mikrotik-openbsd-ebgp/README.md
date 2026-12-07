# Lab 08 — Multi-Vendor eBGP Peering & Failover: MikroTik CHR v7 ↔ OpenBSD

- **Lab ID**: `08-mikrotik-openbsd-ebgp`
- **Difficulty**: `Advanced` • **Estimated Time**: `~35 min`
- **Required OS Catalog Profiles**: `mikrotik-chr`, `openbsd`, `alpine-linux`
- **Summary**: Peer AS 65001 (RouterOS v7) with AS 65002 (OpenBGPD) under RFC 8212 default-deny policies, dissect TCP/179, and test fiber-cut failover.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=08-mikrotik-openbsd-ebgp"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/08-mikrotik-openbsd-ebgp.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `lan-a` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:80:01:10` • `192.168.101.10/24`) |
| `chr-as65001` | `mikrotik-chr` | 256 MB | `ether1` (`52:54:00:80:00:01` • `172.16.0.1/30`)<br/>`ether2` (`52:54:00:80:01:01` • `192.168.101.1/24`)<br/>`ether3` (`52:54:00:80:02:01` • `172.16.1.1/30`) |
| `obsd-as65002` | `openbsd` | 512 MB | `vio0` (`52:54:00:80:00:02` • `172.16.0.2/30`)<br/>`vio1` (`52:54:00:80:03:01` • `192.168.202.1/24`)<br/>`vio2` (`52:54:00:80:02:02` • `172.16.1.2/30`) |
| `lan-b` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:80:03:10` • `192.168.202.10/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-lan-a` | `node-lan-a` ↔ `node-chr-as65001` | AS 65001 LAN (192.168.101.0/24) |
| `link-ebgp-primary` | `node-chr-as65001` ↔ `node-obsd-as65002` | Primary eBGP Peering Link (172.16.0.0/30 — TCP/179) |
| `link-ebgp-backup` | `node-chr-as65001` ↔ `node-obsd-as65002` | Redundant Backup eBGP Peering Link (172.16.1.0/30) |
| `link-lan-b` | `node-obsd-as65002` ↔ `node-lan-b` | AS 65002 LAN (192.168.202.0/24) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/08-mikrotik-openbsd-ebgp/`
- **Ghid în limba română**: `/ro/labs/08-mikrotik-openbsd-ebgp/`
