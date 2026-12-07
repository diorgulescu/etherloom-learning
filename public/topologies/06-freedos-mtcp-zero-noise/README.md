# Lab 06 — Zero-Noise ARP & TCP Dissection with FreeDOS (mTCP)

- **Lab ID**: `06-freedos-mtcp-zero-noise`
- **Difficulty**: `Beginner` • **Estimated Time**: `~20 min`
- **Required OS Catalog Profiles**: `freedos`, `alpine-linux`
- **Summary**: Pair 32-bit FreeDOS + Crynwr PCNTPK (INT 0x60) + mTCP with an IPv6-quieted Linux responder to observe the exact 4 pure frames of ARP + ping.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=06-freedos-mtcp-zero-noise"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/06-freedos-mtcp-zero-noise.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `dos-client` | `freedos` | 32 MB | `PCNTPK 0x60` (`52:54:00:60:00:10` • `10.0.60.10/24`) |
| `alpine-srv` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:60:00:01` • `10.0.60.1/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-wire-a` | `node-dos-client` ↔ `node-alpine-srv` | Wire A — Zero-Noise Point-to-Point Segment (10.0.60.0/24) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/06-freedos-mtcp-zero-noise/`
- **Ghid în limba română**: `/ro/labs/06-freedos-mtcp-zero-noise/`
