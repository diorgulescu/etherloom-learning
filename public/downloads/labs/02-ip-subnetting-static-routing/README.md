# Lab 02 — IP Subnetting & Static Routing From Scratch

- **Lab ID**: `02-ip-subnetting-static-routing`
- **Difficulty**: `Beginner` • **Estimated Time**: `~25 min`
- **Required OS Catalog Profiles**: `alpine-linux`
- **Summary**: Bridge two /24 subnets through a dual-homed router, fix asymmetric return routes, and verify L2 MAC rewrites + IPv4 TTL decrements.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=02-ip-subnetting-static-routing"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/02-ip-subnetting-static-routing.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `host-a` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:20:01:10` • `10.10.1.10/24`) |
| `rtr-1` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:20:01:01` • `10.10.1.1/24`)<br/>`eth1` (`52:54:00:20:02:01` • `10.10.2.1/24`) |
| `host-b` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:20:02:20` • `10.10.2.20/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-lan1` | `node-host-a` ↔ `node-rtr1` | Subnet A: 10.10.1.0/24 |
| `link-lan2` | `node-rtr1` ↔ `node-host-b` | Subnet B: 10.10.2.0/24 |

## Bilingual Walkthroughs
- **English Guide**: `/labs/02-ip-subnetting-static-routing/`
- **Ghid în limba română**: `/ro/labs/02-ip-subnetting-static-routing/`
