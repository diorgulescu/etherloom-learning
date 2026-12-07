# Lab 12 — TCP Flag Normalization, pflog0 Telemetry & Connection Rate Limiting

- **Lab ID**: `12-stealth-nmap-recon-pf-ids`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~30 min`
- **Required OS Catalog Profiles**: `debian-linux`, `openbsd`, `alpine-linux`
- **Summary**: Enforce strict RFC 9293 TCP flag transitions (flags S/SA), scrub IPv4 headers, inspect pflog0, and quarantine bursts via overload <scanners>.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=12-stealth-nmap-recon-pf-ids"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/12-stealth-nmap-recon-pf-ids.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `recon-box` | `debian-linux` | 512 MB | `eth0` (`52:54:00:c0:01:50` • `203.0.113.50/24`) |
| `pf-sensor` | `openbsd` | 512 MB | `vio0` (`52:54:00:c0:01:01` • `203.0.113.1/24`)<br/>`vio1` (`52:54:00:c0:02:01` • `10.120.1.1/24`) |
| `app-target` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:c0:02:10` • `10.120.1.10/24`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-recon-pf` | `node-recon-box` ↔ `node-pf-sensor` | External Scan Ingress Wire (203.0.113.0/24) |
| `link-pf-target` | `node-pf-sensor` ↔ `node-app-target` | Protected DMZ Wire (10.120.1.0/24 — Xmas/FIN probes never cross!) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/12-stealth-nmap-recon-pf-ids/`
- **Ghid în limba română**: `/ro/labs/12-stealth-nmap-recon-pf-ids/`
