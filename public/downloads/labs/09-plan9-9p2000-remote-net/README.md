# Lab 09 — Everything is a File: Plan 9 (9P2000) & Importing a Remote /net Stack

- **Lab ID**: `09-plan9-9p2000-remote-net`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~30 min`
- **Required OS Catalog Profiles**: `9front`, `alpine-linux`
- **Summary**: Dial TCP without BSD socket() via /net/tcp/clone and mount a dual-homed 9front gateway /net stack over 9P2000 (TCP/564) with zero NAT.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=09-plan9-9p2000-remote-net"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/09-plan9-9p2000-remote-net.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `p9-client` | `9front` | 1024 MB | `/net/ether0` (`52:54:00:09:00:02` • `10.0.9.2/24`) |
| `p9-gateway` | `9front` | 1024 MB | `/net/ether0` (`52:54:00:09:00:01` • `10.0.9.1/24`)<br/>`/net/ether1` (`52:54:00:99:00:01` • `10.0.99.1/24`) |
| `alpine-web` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:99:00:80` • `10.0.99.80/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-wire-a` | `node-p9-client` ↔ `node-p9-gateway` | Wire A — 9P2000 /net Export Segment (10.0.9.0/24, TCP/564) |
| `link-wire-b` | `node-p9-gateway` ↔ `node-alpine-web` | Wire B — Isolated HTTP Backend Subnet (10.0.99.0/24, TCP/8080) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/09-plan9-9p2000-remote-net/`
- **Ghid în limba română**: `/ro/labs/09-plan9-9p2000-remote-net/`
