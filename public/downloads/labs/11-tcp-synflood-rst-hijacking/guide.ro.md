# Laboratorul 11 — Reziliența cozii TCP, `SYN Cookies` și OpenBSD `pf synproxy state`

Orice server TCP menține o coadă limitată de conexiuni semi-deschise (`SYN_RCVD`) înainte ca apelul `accept()` să predea conexiunea aplicației. În acest laborator vei inspecta protecțiile din kernel (`tcp_syncookies`, `RFC 5961`), vei activa **`synproxy state`** și **`modulate state`** pe firewall-ul OpenBSD `pf-fw` și vei demonstra pe două fire (`link-fw-wan` vs. `link-fw-dmz`) că inițierile incomplete nu ating niciodată serverul din DMZ!

---

## Pasul 1: Configurarea clienților WAN, a firewall-ului `pf-fw` și a `dmz-srv`

Pornește toate cele patru mașini virtuale (**Start Lab**) și configurează interfețele pentru `pf-fw` (`vio0` WAN `198.51.100.1/24` + `vio1` DMZ `10.110.20.1/24`), `dmz-srv` (`10.110.20.80/24`), `legit-client` (`.100.10`) și `attacker-tcp` (`.100.66` nod de diagnostic).

```sh node=node-pf-fw title="Configurare interfețe și IP forwarding pe OpenBSD pf-fw"
ifconfig vio0 inet 198.51.100.1 netmask 255.255.255.0 up
ifconfig vio1 inet 10.110.20.1 netmask 255.255.255.0 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-dmz-srv title="Configurare dmz-srv (10.110.20.80/24) și serviciu HTTP pe :8080"
ip addr flush dev eth0
ip addr add 10.110.20.80/24 dev eth0
ip link set eth0 up
ip route replace default via 10.110.20.1
sysctl -w net.ipv4.tcp_syncookies=1
sysctl -w net.ipv4.tcp_rfc1337=1
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 19\r\n\r\nDMZ_SERVICE_ONLINE\n" | nc -l -p 8080; done' &
```

```sh node=node-legit-client title="Configurare legit-client (198.51.100.10/24)"
ip addr flush dev eth0
ip addr add 198.51.100.10/24 dev eth0
ip link set eth0 up
ip route replace default via 198.51.100.1
```

```sh node=node-attacker-tcp title="Configurare nod de audit TCP (198.51.100.66/24)"
ip addr flush dev eth0
ip addr add 198.51.100.66/24 dev eth0
ip link set eth0 up
ip route replace default via 198.51.100.1
```

- [ ] Segmentul WAN, segmentul DMZ și serviciul `:8080` sunt funcționale.

---

## Pasul 2: Activarea scutului `synproxy state` și `antispoof` în OpenBSD `pf`

Încarcă pe `pf-fw` o politică `/etc/pf.conf` care finalizează inițierea în trei pași chiar pe firewall (`synproxy state`), randomizează numerele inițiale de secvență (`modulate state`) și blochează adresele falsificate (`antispoof`):

```sh node=node-pf-fw title="Activare synproxy state + modulate state pe pf-fw"
cat << 'EOF' > /etc/pf.conf
wan_if = "vio0"
dmz_if = "vio1"
dmz_srv = "10.110.20.80"

set skip on lo
set block-policy drop

match in all scrub (no-df random-id)

block log all
antispoof quick for { $wan_if, $dmz_if }

# Firewall-ul validează complet handshake-ul ÎNAINTE de a trimite SYN spre dmz-srv!
pass in on $wan_if inet proto tcp from any to $dmz_srv port 8080 \
    flags S/SA synproxy state (max-src-conn 30, max-src-conn-rate 15/5)

pass out on $dmz_if inet proto tcp from any to $dmz_srv port 8080 \
    flags S/SA modulate state

pass inet proto icmp icmp-type echoreq keep state
EOF
pfctl -nf /etc/pf.conf && pfctl -f /etc/pf.conf && pfctl -e
pfctl -vvsr
```

- [ ] Politica `synproxy state` și `antispoof` a fost validată și activată pe `pf-fw`.

---

## Pasul 3: Demonstrație pe două fire (`link-fw-wan` vs. `link-fw-dmz`)

1. Pornește **Record `.pcap`** simultan pe **`link-fw-wan`** și pe **`link-fw-dmz`**.
2. Efectuează o cerere HTTP completă de pe `legit-client` către `10.110.20.80:8080`:

```sh node=node-legit-client title="Cerere HTTP completă prin synproxy"
printf "GET /health HTTP/1.1\r\nHost: 10.110.20.80:8080\r\n\r\n" | nc -w 2 10.110.20.80 8080
```

3. Compară cele două capturi în **`tcpflowy`**:
   - Pe **`link-fw-wan`**, însuși `pf-fw` a răspuns la `SYN` cu `SYN, ACK`.
   - Abia **după** primirea confirmării `ACK` valide de la client, `pf-fw` a deschis conexiunea pe **`link-fw-dmz`** către `dmz-srv` — ceea ce garantează că nicio conexiune semi-deschisă cu sursă falsificată nu ajunge în DMZ!

```sh node=node-pf-fw title="Inspectare stări și contoare synproxy pe pf-fw"
pfctl -ss
pfctl -si | grep -iE "state|synproxy|offset"
```

- [ ] Splicing-ul TCP în două etape (`synproxy`) a fost verificat pe ambele cabluri în `tcpflowy`.

---

## Pasul 4: Verificarea parametrilor RFC 5961 și `SYN Cookies` în Linux

Inspectează parametrii din kernel pe `dmz-srv` care protejează sesiunile active împotriva pachetelor `RST` în afara secvenței exacte (`Challenge ACK` conform RFC 5961):

```sh node=node-dmz-srv title="Verificare parametri RFC 5961 și SYN cookies pe dmz-srv"
sysctl net.ipv4.tcp_syncookies net.ipv4.tcp_challenge_ack_limit net.ipv4.tcp_rfc1337
ss -tan
```

- [ ] Protecțiile din kernelul Linux și scutul `pf synproxy` sunt confirmate.
