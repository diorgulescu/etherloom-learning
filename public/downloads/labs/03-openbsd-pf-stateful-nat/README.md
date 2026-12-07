# Lab 03 — Stateful Firewalls & NAT with OpenBSD pf

- **Lab ID**: `03-openbsd-pf-stateful-nat`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~30 min`
- **Required OS Catalog Profiles**: `openbsd`, `alpine-linux`
- **Summary**: Author /etc/pf.conf from scratch with default-deny filtering, nat-to masquerading, rdr-to port forwarding, and dual-wire tcpflowy verification.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=03-openbsd-pf-stateful-nat"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/03-openbsd-pf-stateful-nat.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `lan-host` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:30:10:10` • `192.168.10.10/24`) |
| `pf-gw` | `openbsd` | 512 MB | `vio0` (`52:54:00:30:10:01` • `192.168.10.1/24`)<br/>`vio1` (`52:54:00:30:20:01` • `203.0.113.1/24`) |
| `wan-srv` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:30:20:80` • `203.0.113.80/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-lan-pf` | `node-lan-host` ↔ `node-pf-gw` | Private LAN (192.168.10.0/24) |
| `link-pf-wan` | `node-pf-gw` ↔ `node-wan-srv` | Public WAN (203.0.113.0/24) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/03-openbsd-pf-stateful-nat/`
- **Ghid în limba română**: `/ro/labs/03-openbsd-pf-stateful-nat/`
