# Lab 13 — BGP Route Origin Validation (`RPKI roa-set`) & MANRS Prefix Filtering

In the global routing system, kernel Forwarding Information Bases (`FIB`) evaluate **Longest-Prefix Match (`/24` > `/23`)** before BGP path attributes. Without strict inbound customer prefix lists and **RFC 6811 RPKI Route Origin Validation (`ROV`)**, an unauthorized `/24` announcement from a misconfigured or untrusted peer overrides a legitimate `/23` aggregate. In this lab, you will deploy **MANRS prefix filters** and **`OpenBGPD` `roa-set` (`ovs invalid`)** policies on Transit ISP `AS 65001`.

---

## Step 1: Configure Transit ISP (`AS 65001`), Origin (`AS 65002`), and Eyeball LAN

Boot all four VMs (**Start Lab**) and configure `client-eye` (`10.130.0.10/24`), Transit ISP `isp-as65001` (OpenBSD), Origin `legit-as65002` (MikroTik CHR v7 originating `198.51.100.0/23`), and `rogue-as65066` (OpenBSD peer on `172.16.66.0/30`).

```sh node=node-client-eye title="Configure client-eye (10.130.0.10/24)"
ip addr flush dev eth0
ip addr add 10.130.0.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.130.0.1
```

```sh node=node-isp-as65001 title="Configure Transit ISP interfaces on isp-as65001 (OpenBSD)"
ifconfig vio0 inet 10.130.0.1 netmask 255.255.255.0 up
ifconfig vio1 inet 172.16.13.1 netmask 255.255.255.252 up
ifconfig vio2 inet 172.16.66.1 netmask 255.255.255.252 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-legit-as65002 title="Configure AS 65002 (198.51.100.0/23) on MikroTik CHR v7"
/system/identity set name=legit-as65002
/ip/dhcp-client remove [find]
/ip/address add address=172.16.13.2/30 interface=ether1
/ip/address add address=198.51.100.80/23 interface=ether2
/ip/firewall/address-list add list=origin-net address=198.51.100.0/23
/routing/filter/rule add chain=ebgp-out rule="if (dst == 198.51.100.0/23) { accept; }"
/routing/filter/rule add chain=ebgp-in rule="accept;"
/routing/bgp/connection add name=to-isp as=65002 router-id=172.16.13.2 \
    local.address=172.16.13.2 local.role=ebgp \
    remote.address=172.16.13.1 remote.as=65001 \
    output.network=origin-net input.filter=ebgp-in output.filter=ebgp-out \
    hold-time=15s keepalive-time=5s
```

- [ ] Configured `client-eye`, `isp-as65001`, and Origin `legit-as65002` (`198.51.100.0/23`).

---

## Step 2: Observe Unfiltered Sub-Prefix Precedence (`/24` vs. `/23`)

1. Start `OpenBGPD` on `isp-as65001` initially without RPKI or per-customer prefix locks, and start `rogue-as65066` advertising `198.51.100.0/24` while recording **`link-isp-rogue`**:

```sh node=node-isp-as65001 title="Initial permissive eBGP configuration on isp-as65001"
cat << 'EOF' > /etc/bgpd.conf
AS 65001
router-id 172.16.13.1
holdtime 15
network 10.130.0.0/24

neighbor 172.16.13.2 {
    remote-as 65002
    descr "Origin-AS65002"
    set localpref 200
}
neighbor 172.16.66.2 {
    remote-as 65066
    descr "Peer-AS65066"
    set localpref 100
}

allow from ebgp prefixlen 8 - 24
allow to ebgp
EOF
chmod 0600 /etc/bgpd.conf
rcctl -f start bgpd
```

```sh node=node-rogue-as65066 title="Advertise more-specific /24 from AS 65066 for FIB comparison"
ifconfig vio0 inet 172.16.66.2 netmask 255.255.255.252 up
ifconfig lo1 create inet 198.51.100.80 netmask 255.255.255.0 up
cat << 'EOF' > /etc/bgpd.conf
AS 65066
router-id 172.16.66.2
holdtime 15
network 198.51.100.0/24
neighbor 172.16.66.1 {
    remote-as 65001
}
allow from ebgp
allow to ebgp prefix 198.51.100.0/24
EOF
chmod 0600 /etc/bgpd.conf
rcctl -f start bgpd
```

2. On `isp-as65001`, run `bgpctl show rib` and `bgpctl show fib 198.51.100.80`: observe that even though `AS 65002` has `localpref 200`, the kernel FIB selects `/24` (`172.16.66.2`) over `/23` (`172.16.13.2`) purely due to Longest-Prefix Match!

- [ ] Observed `/24` vs. `/23` Longest-Prefix Match behavior in `bgpctl show rib` and `tcpflowy`.

---

## Step 3: Deploy RPKI `roa-set` (`ovs invalid`) & Strict MANRS Prefix Filters

Harden `isp-as65001:/etc/bgpd.conf` with cryptographic Route Origin Authorization (`roa-set` authorizing `198.51.100.0/23 maxlen 23` exclusively to `source-as 65002`) plus strict per-customer `prefix-set` filters and `max-prefix` safeguards:

```sh node=node-isp-as65001 title="Deploy RPKI roa-set + MANRS per-neighbor prefix filters on isp-as65001"
cat << 'EOF' > /etc/bgpd.conf
AS 65001
router-id 172.16.13.1
holdtime 15
network 10.130.0.0/24

# RFC 6811 RPKI Route Origin Authorization table
roa-set {
    198.51.100.0/23 maxlen 23 source-as 65002
    198.51.100.0/24 source-as 65002
}

prefix-set "cust-as65002" { 198.51.100.0/23 prefixlen <= 24 }
prefix-set "cust-as65066" { 192.0.2.0/24 }

neighbor 172.16.13.2 {
    remote-as 65002
    descr "Origin-AS65002"
    max-prefix 10 restart 5
}
neighbor 172.16.66.2 {
    remote-as 65066
    descr "Peer-AS65066"
    max-prefix 10 restart 5
}

# 1. Immediately reject RPKI Origin-Invalid routes!
deny quick from ebgp ovs invalid

# 2. Enforce strict per-customer prefix + origin-AS allowlists (MANRS)
allow from 172.16.13.2 prefix-set "cust-as65002" source-as 65002
allow from 172.16.66.2 prefix-set "cust-as65066" source-as 65066
allow to ebgp prefix 10.130.0.0/24
EOF
bgpd -nv -f /etc/bgpd.conf && bgpctl reload
```

- [ ] Loaded RPKI `roa-set` (`deny quick from ebgp ovs invalid`) and per-neighbor prefix filters.

---

## Step 4: Verify `ovs: invalid` Rejection & Restored Origin Path

Verify on `isp-as65001` and `client-eye` that the unauthorized `/24` is rejected and traffic flows exclusively to `AS 65002`:

```sh node=node-isp-as65001 title="Verify RPKI Origin Validation State (ovs) & clean FIB"
bgpctl show rib detail 198.51.100.80
bgpctl show fib 198.51.100.80
```

```sh node=node-client-eye title="Verify clean end-to-end reachability to AS 65002 (198.51.100.80)"
ping -c 2 198.51.100.80
traceroute -n -m 4 198.51.100.80
```

- [ ] Verified `ovs: invalid` rejection in `OpenBGPD` and clean path restoration to `AS 65002`.
