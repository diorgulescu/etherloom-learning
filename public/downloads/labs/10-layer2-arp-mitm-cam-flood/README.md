# Lab 10 — Layer-2 Neighbor Verification, Bridge FDB Limits & Dynamic ARP Inspection

- **Lab ID**: `10-layer2-arp-mitm-cam-flood`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~30 min`
- **Required OS Catalog Profiles**: `debian-linux`, `openwrt`, `openbsd`, `alpine-linux`
- **Summary**: Audit L2 switch MAC learning quotas, inspect neighbor caches in tcpflowy, and deploy nftables bridge MAC-IP pinning (DAI).

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=10-layer2-arp-mitm-cam-flood"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/10-layer2-arp-mitm-cam-flood.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `victim-client` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:a0:10:10` • `10.100.10.10/24`) |
| `attacker-l2` | `debian-linux` | 512 MB | `eth0` (`52:54:00:a0:10:66` • `10.100.10.66/24`) |
| `sw-managed` | `openwrt` | 128 MB | `eth0` (`52:54:00:a0:00:01` • `br-lan (Victim Port)`)<br/>`eth1` (`52:54:00:a0:00:02` • `br-lan (Untrusted Port)`)<br/>`eth2` (`52:54:00:a0:00:03` • `br-lan (Gateway Uplink)`) |
| `gw-openbsd` | `openbsd` | 512 MB | `vio0` (`52:54:00:a0:10:01` • `10.100.10.1/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-victim-sw` | `node-victim-client` ↔ `node-sw-managed` | Victim Access Wire |
| `link-attacker-sw` | `node-attacker-l2` ↔ `node-sw-managed` | Auditor / Attacker Access Wire (Tap here!) |
| `link-sw-gw` | `node-sw-managed` ↔ `node-gw-openbsd` | Gateway Uplink Wire |

## Bilingual Walkthroughs
- **English Guide**: `/labs/10-layer2-arp-mitm-cam-flood/`
- **Ghid în limba română**: `/ro/labs/10-layer2-arp-mitm-cam-flood/`
