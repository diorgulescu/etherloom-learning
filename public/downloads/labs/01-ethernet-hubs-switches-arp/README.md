# Lab 01 — Ethernet, Hubs vs. Switches & ARP Under the Microscope

- **Lab ID**: `01-ethernet-hubs-switches-arp`
- **Difficulty**: `Beginner` • **Estimated Time**: `~20 min`
- **Required OS Catalog Profiles**: `alpine-linux`
- **Summary**: Compare shared-medium L1 Hub frame flooding against IEEE 802.1D L2 Switch MAC learning and broadcast ARP resolution.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=01-ethernet-hubs-switches-arp"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/01-ethernet-hubs-switches-arp.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `h1` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:10:01:01` • `10.0.1.1/24`) |
| `h2` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:10:01:02` • `10.0.1.2/24`) |
| `h3` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:10:01:03` • `10.0.1.3/24`) |
| `hub-1` | `l1_hub` | Fabric | `p1` (`02:e1:01:00:01:00` • `L2 / Dynamic`)<br/>`p2` (`02:e1:01:00:01:01` • `L2 / Dynamic`)<br/>`p3` (`02:e1:01:00:01:02` • `L2 / Dynamic`)<br/>`p4` (`02:e1:01:00:01:03` • `L2 / Dynamic`) |
| `sw-1` | `l2_switch` | Fabric | `p1` (`02:e1:01:00:02:00` • `L2 / Dynamic`)<br/>`p2` (`02:e1:01:00:02:01` • `L2 / Dynamic`)<br/>`p3` (`02:e1:01:00:02:02` • `L2 / Dynamic`)<br/>`p4` (`02:e1:01:00:02:03` • `L2 / Dynamic`)<br/>`p5` (`02:e1:01:00:02:04` • `L2 / Dynamic`)<br/>`p6` (`02:e1:01:00:02:05` • `L2 / Dynamic`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-h1-hub` | `node-h1` ↔ `node-hub1` | Clean virtual Ethernet II wire |
| `link-h2-hub` | `node-h2` ↔ `node-hub1` | Clean virtual Ethernet II wire |
| `link-h3-hub` | `node-h3` ↔ `node-hub1` | Clean virtual Ethernet II wire |

## Bilingual Walkthroughs
- **English Guide**: `/labs/01-ethernet-hubs-switches-arp/`
- **Ghid în limba română**: `/ro/labs/01-ethernet-hubs-switches-arp/`
