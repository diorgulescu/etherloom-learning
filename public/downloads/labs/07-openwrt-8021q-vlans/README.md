# Lab 07 — 802.1Q VLAN Segmentation, Trunking & Router-on-a-Stick on OpenWrt

- **Lab ID**: `07-openwrt-8021q-vlans`
- **Difficulty**: `Intermediate` • **Estimated Time**: `~35 min`
- **Required OS Catalog Profiles**: `openwrt`, `alpine-linux`
- **Summary**: Configure modern OpenWrt UCI bridge-vlan / DSA filtering, verify L2 broadcast isolation, and inspect 0x8100 tagged trunk frames in Wireshark.

## Opening in Etherloom Studio (macOS)

1. **One-Click Deep Link**: Run `open "etherloom://open-lab?id=07-openwrt-8021q-vlans"` in Terminal (or click **Open in Etherloom** on the web portal).
2. **External SSD / Manual Project Import**:
   - Create a workspace directory on your internal drive or external USB-C SSD (for example `/Volumes/T7/Etherloom/projects/07-openwrt-8021q-vlans.etherloom/`).
   - Place `topology.toml` inside that folder and select **File → Open Project…** in **Etherloom.app**.
   - Missing OS Golden Templates can be downloaded and SHA-256 verified in one click inside **OS Library**.

## Topology Nodes & Interface Addressing

| Node | Guest OS / Appliance | Memory | Interfaces (MAC • IPv4/Role) |
| :--- | :--- | :---: | :--- |
| `host-eng` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:70:10:10` • `10.10.10.10/24`) |
| `host-guest` | `alpine-linux` | 256 MB | `eth0` (`52:54:00:70:20:20` • `10.10.20.20/24`) |
| `openwrt-sw1` | `openwrt` | 128 MB | `eth0` (`52:54:00:70:01:00` • `VLAN 10 (u*)`)<br/>`eth1` (`52:54:00:70:01:01` • `VLAN 20 (u*)`)<br/>`eth2` (`52:54:00:70:01:02` • `802.1Q Trunk (10t,20t)`) |
| `openwrt-rtr` | `openwrt` | 128 MB | `eth0` (`52:54:00:70:02:00` • `eth0.10 / eth0.20`) |

## Virtual Wires (`PacketFabric`)

| Link ID | Endpoints | Wire Notes |
| :--- | :--- | :--- |
| `link-eng-access` | `node-host-eng` ↔ `node-openwrt-sw1` | Access Port VLAN 10 (Untagged Engineering Subnet 10.10.10.0/24) |
| `link-guest-access` | `node-host-guest` ↔ `node-openwrt-sw1` | Access Port VLAN 20 (Untagged Guest Subnet 10.10.20.0/24) |
| `link-dot1q-trunk` | `node-openwrt-sw1` ↔ `node-openwrt-rtr` | IEEE 802.1Q Tagged Trunk (EtherType 0x8100 — VLAN 10 & VLAN 20) |

## Bilingual Walkthroughs
- **English Guide**: `/labs/07-openwrt-8021q-vlans/`
- **Ghid în limba română**: `/ro/labs/07-openwrt-8021q-vlans/`
