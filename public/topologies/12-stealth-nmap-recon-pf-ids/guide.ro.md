# Laboratorul 12 — Normalizarea fanioanelor TCP, telemetria `pflog0` și limitarea ratei de conectare

Sistemele de detecție a intruziunilor (`IDS`) și firewall-urile cu stare folosesc validarea strictă a fanioanelor conform RFC 9293 (`flags S/SA`) și praguri de rată pentru a separa traficul legitim al aplicațiilor de sondele automate de porturi. În acest laborator vei configura **OpenBSD `pf-sensor`** cu directiva `scrub`, jurnalizare binară pe `pflog0` și tabela dinamică de carantină `overload <scanners>`.

---

## Pasul 1: Configurarea nodului extern, a `pf-sensor` și a `app-target`

Pornește toate cele trei mașini virtuale (**Start Lab**) și configurează `pf-sensor` (`vio0` `203.0.113.1/24` + `vio1` `10.120.1.1/24`), `app-target` (`10.120.1.10/24` cu serviciul HTTP pe `:80`) și gazda externă de test `recon-box` (`203.0.113.50/24`).

```sh node=node-pf-sensor title="Configurare interfețe și rutare pe OpenBSD pf-sensor"
ifconfig vio0 inet 203.0.113.1 netmask 255.255.255.0 up
ifconfig vio1 inet 10.120.1.1 netmask 255.255.255.0 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-app-target title="Configurare app-target (10.120.1.10/24) și serviciu HTTP pe :80"
ip addr flush dev eth0
ip addr add 10.120.1.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.120.1.1
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 16\r\n\r\nAPP_TARGET_80_OK" | nc -l -p 80; done' &
```

```sh node=node-recon-box title="Configurare nod extern de diagnostic (203.0.113.50/24)"
ip addr flush dev eth0
ip addr add 203.0.113.50/24 dev eth0
ip link set eth0 up
ip route replace default via 203.0.113.1
```

- [ ] Subrețelele `203.0.113.0/24` și `10.120.1.0/24` și serviciul `:80` sunt active.

---

## Pasul 2: Activare `scrub`, `flags S/SA` și carantină automată `<scanners>`

Scrie `/etc/pf.conf` pe `pf-sensor` pentru a normaliza antetele IPv4 (`random-id`), a valida strict `flags S/SA` pe portul `80` și a muta automat în tabela `<scanners>` sursele care depășesc pragul admis de conexiuni noi:

```sh node=node-pf-sensor title="Activare politică scrub + tabelă dinamică <scanners> pe pf-sensor"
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

# Permite HTTP (:80) doar cu SYN valid și prag de rată pe conexiuni noi
pass in on $ext_if inet proto tcp from any to $app_srv port 80 \
    flags S/SA keep state \
    (max-src-conn 20, max-src-conn-rate 8/5, overload <scanners> flush global)

pass out on $dmz_if inet proto tcp from any to $app_srv port 80
EOF
pfctl -nf /etc/pf.conf && pfctl -f /etc/pf.conf && pfctl -e
pfctl -vvsr
```

- [ ] Regulile `scrub`, `flags S/SA` și `<scanners>` sunt încărcate pe `pf-sensor`.

---

## Pasul 3: Comparație pe fir între portul permis `:80` și portul blocat `:8080`

1. Pornește **Record `.pcap`** pe **`link-recon-pf`** și **`link-pf-target`** și urmărește `pflog0` pe `pf-sensor`:

```sh node=node-pf-sensor title="Urmărire telemetrie pachete blocate pe pflog0"
tcpdump -n -e -ttt -c 5 -i pflog0 &
```

2. De pe `recon-box`, testează accesul legitim pe `:80` și o tentativă către portul neautorizat `:8080`:

```sh node=node-recon-box title="Verificare conexiune permisă :80 vs. port blocat :8080"
printf "GET / HTTP/1.1\r\nHost: 10.120.1.10\r\n\r\n" | nc -w 1 10.120.1.10 80
nc -zv -w 1 10.120.1.10 8080 || true
```

3. Oprește capturile și confirmă în **`tcpflowy`** că niciun pachet spre `:8080` nu a ajuns pe **`link-pf-target`**, în timp ce `pflog0` a consemnat exact regula declanșată!

- [ ] Izolarea DMZ și telemetria `pflog0` au fost verificate în `tcpflowy`.

---

## Pasul 4: Inspectarea tabelei `<scanners>` și a filtrelor IDS

Inspectează tabela dinamică `<scanners>` și contoarele motorului `pf`:

```sh node=node-pf-sensor title="Inspectare tabelă <scanners> și statistici pf"
pfctl -t scanners -T show
pfctl -si | head -n 15
```

- [ ] Administrarea dinamică a tabelei `<scanners>` și filtrele BPF/Suricata au fost verificate.
