# Lab 12 — TCP Flag Normalization, `pflog0` Telemetry & Automated Connection Rate Limiting

Intrusion Detection Systems (`IDS`) and stateful firewalls rely on strict RFC 9293 TCP flag transitions (`flags S/SA`) and connection-rate thresholds to distinguish normal application handshakes from anomalous port-probing traffic. In this lab, you will configure **OpenBSD `pf-sensor`** with `scrub` packet normalization, binary `pflog0` telemetry, and dynamic `overload <scanners>` quarantine tables.

---

## Step 1: Configure Diagnostic Client, `pf-sensor`, and `app-target`

Boot all three VMs (**Start Lab**) and configure `recon-box` (`203.0.113.50/24` external tester), `pf-sensor` (`vio0` `203.0.113.1/24` + `vio1` `10.120.1.1/24`), and `app-target` (`10.120.1.10/24` running an HTTP responder on `:80`).

```sh node=node-pf-sensor title="Configure OpenBSD pf-sensor interfaces & forwarding"
ifconfig vio0 inet 203.0.113.1 netmask 255.255.255.0 up
ifconfig vio1 inet 10.120.1.1 netmask 255.255.255.0 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-app-target title="Configure app-target (10.120.1.10/24) & HTTP service on :80"
ip addr flush dev eth0
ip addr add 10.120.1.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.120.1.1
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 16\r\n\r\nAPP_TARGET_80_OK" | nc -l -p 80; done' &
```

```sh node=node-recon-box title="Configure external diagnostic host (203.0.113.50/24)"
ip addr flush dev eth0
ip addr add 203.0.113.50/24 dev eth0
ip link set eth0 up
ip route replace default via 203.0.113.1
```

- [ ] Configured `203.0.113.0/24`, `10.120.1.0/24`, and `:80` listener on `app-target`.

---

## Step 2: Enable `pf` Normalization (`scrub`), Strict `flags S/SA`, and `pflog0`

Write `/etc/pf.conf` on `pf-sensor` to normalize incoming IPv4 headers (`random-id`), enforce strict `flags S/SA` on TCP port `80` (dropping any out-of-state `FIN`, `NULL`, or `URG` combinations before they reach `link-pf-target`), and quarantine rapid connection bursts into `<scanners>`:

```sh node=node-pf-sensor title="Load stateful scrub + dynamic quarantine table on pf-sensor"
cat << 'EOF' > /etc/pf.conf
ext_if = "vio0"
dmz_if = "vio1"
app_srv = "10.120.1.10"

table <scanners> persist

set skip on lo
set block-policy drop

match in all scrub (no-df random-id reassemble tcp)

block log all
block in quick on $ext_if from <scanners> to any

# Permit HTTP (:80) with strict S/SA validation & connection-rate threshold
pass in on $ext_if inet proto tcp from any to $app_srv port 80 \
    flags S/SA keep state \
    (max-src-conn 20, max-src-conn-rate 8/5, overload <scanners> flush global)

pass out on $dmz_if inet proto tcp from any to $app_srv port 80
EOF
pfctl -nf /etc/pf.conf && pfctl -f /etc/pf.conf && pfctl -e
pfctl -vvsr
```

- [ ] Loaded `scrub`, `flags S/SA`, and `<scanners>` rate-limit rules on `pf-sensor`.

---

## Step 3: Compare Permitted `:80` Traffic vs. Closed `:8080` Telemetry

1. Start **Record `.pcap`** on **`link-recon-pf`** and **`link-pf-target`**, and monitor `pflog0` on `pf-sensor`:

```sh node=node-pf-sensor title="Monitor blocked connection attempts on pflog0"
tcpdump -n -e -ttt -c 5 -i pflog0 &
```

2. From `recon-box`, verify normal HTTP access on `:80` vs. a closed-port connection test on `:8080`:

```sh node=node-recon-box title="Verify permitted :80 connection vs. blocked :8080 attempt"
printf "GET / HTTP/1.1\r\nHost: 10.120.1.10\r\n\r\n" | nc -w 1 10.120.1.10 80
nc -zv -w 1 10.120.1.10 8080 || true
```

3. Stop both `.pcap` captures and verify in **`tcpflowy`** that `link-pf-target` saw **zero** `:8080` packets while `pflog0` logged the exact rule match!

- [ ] Verified `pflog0` telemetry and DMZ wire isolation in `tcpflowy`.

---

## Step 4: Inspect `<scanners>` Quarantine & IDS Filter Rules

Inspect the runtime `<scanners>` table and test how `pfctl -t` manages dynamic blocklists without reloading `/etc/pf.conf`:

```sh node=node-pf-sensor title="Inspect and manage the runtime <scanners> table"
pfctl -t scanners -T show
pfctl -si | head -n 15
```

- [ ] Verified dynamic `<scanners>` table management and `tcpflowy` BPF/Suricata filter export.
