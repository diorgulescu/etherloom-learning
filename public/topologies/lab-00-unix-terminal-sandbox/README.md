# Lab 00 — Fearless UNIX Sandbox: Alpine Linux ↔ FreeBSD Side-by-Side

- **Lab ID**: `lab-00-unix-terminal-sandbox`
- **Difficulty**: `Absolute Beginner` • **Estimated Time**: `~25 min`
- **Required OS Catalog Profiles**: `alpine-linux`, `freebsd`
- **Summary**: Zero-stress Copy-on-Write practice: explore /, edit files in ee/nano/vi, build log pipes, inspect ss -tulnp vs sockstat -4l, and stream messages over Netcat.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=lab-00-unix-terminal-sandbox"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/lab-00-unix-terminal-sandbox.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `alpine-box` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:00:00:10` • `10.0.0.10/24`) |
| `freebsd-box` | `freebsd` | 512 MB | `vtnet0` (`52:54:00:00:00:20` • `10.0.0.20/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-unix-wire` | `node-alpine-box` ↔ `node-freebsd-box` | Direct virtual Ethernet cable (10.0.0.0/24) between Alpine eth0 and FreeBSD vtnet0 |

## Bilingual Walkthroughs
- **English Guide**: `/labs/lab-00-unix-terminal-sandbox/`
- **Ghid în limba română**: `/ro/labs/lab-00-unix-terminal-sandbox/`
