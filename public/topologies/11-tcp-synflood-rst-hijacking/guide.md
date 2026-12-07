# Lab 11 — TCP Backlog Resilience, `SYN` Cookies & OpenBSD `pf synproxy state`

Every TCP server maintains a bounded half-open `SYN_RCVD` queue before `accept()` hands a completed socket to the application. In this lab, you will inspect kernel TCP backlog parameters (`tcp_syncookies`, `tcp_max_syn_backlog`), deploy **OpenBSD `pf synproxy state`** + **`modulate state`** in front of a DMZ server, and prove across dual wires (`link-fw-wan` vs. `link-fw-dmz`) that incomplete handshakes never touch the backend host!

---

## Step 1: Configure WAN Clients, OpenBSD `pf-fw`, and `dmz-srv`

Boot all four VMs (**Start Lab**) and configure `legit-client` (`198.51.100.10/24`), `attacker-tcp` (`198.51.100.66/24` diagnostic tester), `pf-fw` (`vio0` WAN `198.51.100.1/24` + `vio1` DMZ `10.110.20.1/24`), and `dmz-srv` (`10.110.20.80/24`).

```sh node=node-pf-fw title="Configure OpenBSD pf-fw interfaces & IPv4 forwarding"
ifconfig vio0 inet 198.51.100.1 netmask 255.255.255.0 up
ifconfig vio1 inet 10.110.20.1 netmask 255.255.255.0 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-dmz-srv title="Configure dmz-srv (10.110.20.80/24) & start HTTP responder on :8080"
ip addr flush dev eth0
ip addr add 10.110.20.80/24 dev eth0
ip link set eth0 up
ip route replace default via 10.110.20.1
sysctl -w net.ipv4.tcp_syncookies=1
sysctl -w net.ipv4.tcp_rfc1337=1
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 19\r\n\r\nDMZ_SERVICE_ONLINE\n" | nc -l -p 8080; done' &
```

```sh node=node-legit-client title="Configure legit-client (198.51.100.10/24)"
ip addr flush dev eth0
ip addr add 198.51.100.10/24 dev eth0
ip link set eth0 up
ip route replace default via 198.51.100.1
```

```sh node=node-attacker-tcp title="Configure TCP audit host (198.51.100.66/24)"
ip addr flush dev eth0
ip addr add 198.51.100.66/24 dev eth0
ip link set eth0 up
ip route replace default via 198.51.100.1
```

- [ ] Configured WAN (`198.51.100.0/24`), DMZ (`10.110.20.0/24`), and `:8080` service on `dmz-srv`.

---

## Step 2: Deploy OpenBSD `pf synproxy state` & `antispoof` Shield

Load a hardened `/etc/pf.conf` on `pf-fw` that proxies inbound `TCP/8080` 3-way handshakes at the firewall edge (`synproxy state`), randomizes Initial Sequence Numbers (`modulate state`), and enforces ingress anti-spoofing:

```sh node=node-pf-fw title="Load synproxy state + modulate state ruleset on pf-fw"
cat << 'EOF' > /etc/pf.conf
wan_if = "vio0"
dmz_if = "vio1"
dmz_srv = "10.110.20.80"

set skip on lo
set block-policy drop

match in all scrub (no-df random-id)

block log all
antispoof quick for { $wan_if, $dmz_if }

# Firewall completes the 3-way handshake BEFORE opening a backend SYN to dmz-srv!
pass in on $wan_if inet proto tcp from any to $dmz_srv port 8080 \
    flags S/SA synproxy state (max-src-conn 30, max-src-conn-rate 15/5)

pass out on $dmz_if inet proto tcp from any to $dmz_srv port 8080 \
    flags S/SA modulate state

pass inet proto icmp icmp-type echoreq keep state
EOF
pfctl -nf /etc/pf.conf && pfctl -f /etc/pf.conf && pfctl -e
pfctl -vvsr
```

- [ ] Loaded `synproxy state` and `antispoof` ruleset on `pf-fw`.

---

## Step 3: Dual-Wire Verification (`link-fw-wan` vs. `link-fw-dmz`)

1. Start **Record `.pcap`** on **both** **`link-fw-wan`** and **`link-fw-dmz`**.
2. Complete a full HTTP request from `legit-client` to `10.110.20.80:8080`:

```sh node=node-legit-client title="Verify full 3-way handshake & HTTP response through synproxy"
printf "GET /health HTTP/1.1\r\nHost: 10.110.20.80:8080\r\n\r\n" | nc -w 2 10.110.20.80 8080
```

3. Inspect `pfctl -ss` on `pf-fw` and compare both `.pcap` captures in **`tcpflowy`**:
   - Notice on **`link-fw-wan`**, `pf-fw` itself answered `legit-client`'s `SYN` immediately with `SYN, ACK` (`win 0`).
   - Only **after** `legit-client` returned a valid `ACK` did `pf-fw` transmit a `SYN` across **`link-fw-dmz`** to `dmz-srv`—meaning half-open `SYN` probes never reach `dmz-srv` at all!

```sh node=node-pf-fw title="Inspect proxied state pair & SYN proxy statistics on pf-fw"
pfctl -ss
pfctl -si | grep -iE "state|synproxy|offset"
```

- [ ] Verified two-stage `synproxy` handshake splicing across `link-fw-wan` and `link-fw-dmz` in `tcpflowy`.

---

## Step 4: Verify RFC 5961 Challenge ACK & Encrypted Transport Hardening

Inspect `dmz-srv` kernel counters and verify that replacing legacy cleartext admin ports with authenticated `SSH` (`AEAD chacha20-poly1305@openssh.com`) protects every payload byte with cryptographic integrity tags:

```sh node=node-dmz-srv title="Inspect Linux TCP Challenge ACK & SYN cookie sysctls on dmz-srv"
sysctl net.ipv4.tcp_syncookies net.ipv4.tcp_challenge_ack_limit net.ipv4.tcp_rfc1337
ss -tan
```

- [ ] Confirmed Linux RFC 5961 / SYN cookie protections and OpenBSD `pf synproxy` state splicing.
