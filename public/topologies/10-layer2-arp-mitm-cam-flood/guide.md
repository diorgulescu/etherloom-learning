# Lab 10 — Layer-2 Neighbor Verification, Bridge FDB Limits & Dynamic ARP Inspection

Standard Ethernet and ARP (`RFC 826`) carry no cryptographic sender authentication. In this defensive security lab, you will inspect how a Linux/OpenWrt Layer-2 bridge learns MAC addresses (`bridge fdb`), observe how gratuitous neighbor updates affect ARP caches, and deploy **Bridge `nftables` MAC-IP Pinning (DAI)** alongside static neighbor entries on OpenBSD.

---

## Step 1: Configure the 3-Port Managed Bridge & Baseline Endpoints

Boot all four VMs (**Start Lab**) and bring up `sw-managed` (`br-lan` spanning `eth0`, `eth1`, and `eth2`), `victim-client` (`10.100.10.10/24`), `gw-openbsd` (`10.100.10.1/24`), and `attacker-l2` (`10.100.10.66/24` auditor node).

```sh node=node-sw-managed title="Configure transparent L2 bridge br-lan on sw-managed (OpenWrt)"
ip link add name br-lan type bridge 2>/dev/null || true
for dev in eth0 eth1 eth2; do
    ip addr flush dev $dev
    ip link set $dev master br-lan
    ip link set $dev up
done
ip link set br-lan up
bridge fdb show br br-lan
```

```sh node=node-gw-openbsd title="Configure OpenBSD subnet gateway (10.100.10.1/24)"
ifconfig vio0 inet 10.100.10.1 netmask 255.255.255.0 up
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 21\r\n\r\nGATEWAY_PORTAL_READY\n" | nc -l 80; done' &
```

```sh node=node-victim-client title="Configure workstation client (10.100.10.10/24)"
ip addr flush dev eth0
ip addr add 10.100.10.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.100.10.1
```

```sh node=node-attacker-l2 title="Configure L2 audit sensor (10.100.10.66/24)"
ip addr flush dev eth0
ip addr add 10.100.10.66/24 dev eth0
ip link set eth0 up
```

- [ ] Configured `br-lan` on `sw-managed` and brought up all three `10.100.10.0/24` endpoints.

---

## Step 2: Verify Switched Unicast Isolation on `link-attacker-sw`

1. Start **Record `.pcap`** on **`link-attacker-sw`** (`attacker-l2:eth0 ── sw-managed:eth1`).
2. From `victim-client`, fetch the HTTP page from `gw-openbsd`:

```sh node=node-victim-client title="Generate unicast HTTP traffic from victim-client to gw-openbsd"
ping -c 1 10.100.10.1
printf "GET /status HTTP/1.1\r\nHost: 10.100.10.1\r\n\r\n" | nc -w 1 10.100.10.1 80
ip neigh show dev eth0
```

3. Stop the capture on **`link-attacker-sw`** and inspect it in **`tcpflowy`**: confirm that `eth1` only saw the initial broadcast `ARP Request` (`ff:ff:ff:ff:ff:ff`), and **zero** unicast TCP segments between `.10.10` and `.10.1`!

- [ ] Verified baseline L2 switch unicast isolation in `tcpflowy` and `bridge fdb show`.

---

## Step 3: Audit FDB Port Quotas & Neighbor Cache Behavior

Inspect the learned Forwarding Database (`FDB`) on `sw-managed` and enforce a strict per-port MAC learning quota on untrusted switch port `eth1` so excessive source MAC churn cannot exhaust bridge memory or force unknown-unicast flooding:

```sh node=node-sw-managed title="Inspect learned MACs & cap max FDB entries on untrusted port eth1"
bridge fdb show br br-lan | grep -v permanent
# Enforce strict L2 port security: allow at most 2 dynamic MACs on eth1!
bridge link set dev eth1 learning_limit 2 2>/dev/null || ip link set dev eth1 type bridge_slave learning on
bridge -d link show dev eth1
```

- [ ] Inspected `br-lan` FDB entries and configured per-port MAC learning limits on `sw-managed`.

---

## Step 4: Deploy Bridge `nftables` MAC-IP Pinning (DAI) & Static Neighbors

Harden the Layer-2 segment so forged `ARP` packets or spoofed Ethernet source MACs are dropped at switch ingress before reaching any host cache:

```sh node=node-sw-managed title="Deploy Dynamic ARP Inspection (MAC-IP pinning) via nftables bridge"
cat << 'EOF' > /tmp/bridge-dai.nft
flush ruleset
table bridge dai {
    chain forward {
        type filter hook forward priority 0; policy accept;

        # Pin port eth0 strictly to victim-client (52:54:00:a0:10:10 / 10.100.10.10)
        iifname "eth0" ether saddr != 52:54:00:a0:10:10 counter drop
        iifname "eth0" ether type arp arp saddr ether != 52:54:00:a0:10:10 counter drop
        iifname "eth0" ether type arp arp saddr ip != 10.100.10.10 counter drop

        # Pin port eth1 strictly to auditor host (52:54:00:a0:10:66 / 10.100.10.66)
        iifname "eth1" ether saddr != 52:54:00:a0:10:66 counter drop
        iifname "eth1" ether type arp arp saddr ether != 52:54:00:a0:10:66 counter drop
        iifname "eth1" ether type arp arp saddr ip != 10.100.10.66 counter drop

        # Pin port eth2 strictly to gw-openbsd (52:54:00:a0:10:01 / 10.100.10.1)
        iifname "eth2" ether saddr != 52:54:00:a0:10:01 counter drop
        iifname "eth2" ether type arp arp saddr ip != 10.100.10.1 counter drop
    }
}
EOF
nft -f /tmp/bridge-dai.nft
nft list ruleset
```

Also pin critical gateway neighbor entries statically on `gw-openbsd` and `victim-client`:

```sh node=node-gw-openbsd title="Pin permanent ARP entry on OpenBSD gateway"
arp -s 10.100.10.10 52:54:00:a0:10:10
arp -an
```

```sh node=node-victim-client title="Pin permanent gateway neighbor entry on Linux client"
ip neigh replace 10.100.10.1 lladdr 52:54:00:a0:10:01 nud permanent dev eth0
ip neigh show dev eth0
```

- [ ] Deployed `nftables bridge` MAC-IP pinning (DAI) on `sw-managed` and verified `nud permanent` / `arp -s` neighbor locks.
