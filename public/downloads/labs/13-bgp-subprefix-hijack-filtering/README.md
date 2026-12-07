# Lab 13 — BGP Route Origin Validation (RPKI roa-set) & MANRS Prefix Filtering

- **Lab ID**: `13-bgp-subprefix-hijack-filtering`
- **Difficulty**: `Advanced` • **Estimated Time**: `~35 min`
- **Required OS Catalog Profiles**: `mikrotik-chr`, `openbsd`, `alpine-linux`
- **Summary**: Understand Longest-Prefix Match (/24 vs /23) precedence in eBGP and secure transit routers with MANRS prefix sets and RFC 6811 RPKI roa-set.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=13-bgp-subprefix-hijack-filtering"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/13-bgp-subprefix-hijack-filtering.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `client-eye` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:d0:01:10` • `10.130.0.10/24`) |
| `isp-as65001` | `openbsd` | 512 MB | `vio0` (`52:54:00:d0:01:01` • `10.130.0.1/24`)<br/>`vio1` (`52:54:00:d0:13:01` • `172.16.13.1/30`)<br/>`vio2` (`52:54:00:d0:66:01` • `172.16.66.1/30`) |
| `legit-as65002` | `mikrotik-chr` | 256 MB | `ether1` (`52:54:00:d0:13:02` • `172.16.13.2/30`)<br/>`ether2` (`52:54:00:d0:23:01` • `198.51.100.1/23`) |
| `rogue-as65066` | `openbsd` | 512 MB | `vio0` (`52:54:00:d0:66:02` • `172.16.66.2/30`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-eye-isp` | `node-client-eye` ↔ `node-isp-as65001` | Eyeball Access LAN (10.130.0.0/24) |
| `link-isp-legit` | `node-isp-as65001` ↔ `node-legit-as65002` | Legitimate eBGP Peering (172.16.13.0/30 — Originates 198.51.100.0/23) |
| `link-isp-rogue` | `node-isp-as65001` ↔ `node-rogue-as65066` | Rogue eBGP Peering (172.16.66.0/30 — Hijacks 198.51.100.0/24!) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/13-bgp-subprefix-hijack-filtering/`
- **Ghid în limba română**: `/ro/labs/13-bgp-subprefix-hijack-filtering/`
