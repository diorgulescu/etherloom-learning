# Lab 05 — Dissecting TCP: Handshakes, Window Scaling & Packet Loss

- **Lab ID**: `05-tcp-handshakes-window-loss`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~30 min`
- **Required OS Catalog Profiles**: `alpine-linux`
- **Summary**: Stream TCP across an impaired WAN wire (80ms latency, 5% packet loss) to inspect 3x Dup ACKs, Fast Retransmit, and SACK in tcpflowy.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=05-tcp-handshakes-window-loss"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/05-tcp-handshakes-window-loss.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `tcp-client` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:50:00:10` • `10.50.0.10/24`) |
| `tcp-server` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:50:00:20` • `10.50.0.20/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-lossy-wan` | `node-tcp-client` ↔ `node-tcp-server` | Simulated transcontinental link: 80ms one-way delay (160ms RTT) + 5% Bernoulli packet loss |

## Bilingual Walkthroughs
- **English Guide**: `/labs/05-tcp-handshakes-window-loss/`
- **Ghid în limba română**: `/ro/labs/05-tcp-handshakes-window-loss/`
