# Laboratorul 10 — Verificarea vecinilor la Nivelul 2, limite FDB și Dynamic ARP Inspection

Ethernet-ul clasic și protocolul ARP (`RFC 826`) nu includ autentificare criptografică a expeditorului. În acest laborator defensiv vei analiza tabela de comutare (`bridge fdb`) pe un switch OpenWrt/Linux, vei verifica izolarea cadrelor unicast în `tcpflowy` și vei implementa **fixarea MAC-IP la nivel de punte (`nftables bridge` DAI)** împreună cu intrări statice ARP pe OpenBSD.

---

## Pasul 1: Configurarea punții `br-lan` și a gazdelor din segmentul `10.100.10.0/24`

Pornește toate cele patru mașini virtuale (**Start Lab**) și configurează puntea transparentă `br-lan` pe `sw-managed` (`eth0`, `eth1`, `eth2`), alături de `gw-openbsd` (`.10.1`), `victim-client` (`.10.10`) și nodul de audit `attacker-l2` (`.10.66`).

```sh node=node-sw-managed title="Configurare punte L2 br-lan pe sw-managed (OpenWrt)"
ip link add name br-lan type bridge 2>/dev/null || true
for dev in eth0 eth1 eth2; do
    ip addr flush dev $dev
    ip link set $dev master br-lan
    ip link set $dev up
done
ip link set br-lan up
bridge fdb show br br-lan
```

```sh node=node-gw-openbsd title="Configurare gateway OpenBSD (10.100.10.1/24)"
ifconfig vio0 inet 10.100.10.1 netmask 255.255.255.0 up
sh -c 'while true; do printf "HTTP/1.1 200 OK\r\nContent-Length: 21\r\n\r\nGATEWAY_PORTAL_READY\n" | nc -l 80; done' &
```

```sh node=node-victim-client title="Configurare stație client (10.100.10.10/24)"
ip addr flush dev eth0
ip addr add 10.100.10.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.100.10.1
```

```sh node=node-attacker-l2 title="Configurare senzor de audit L2 (10.100.10.66/24)"
ip addr flush dev eth0
ip addr add 10.100.10.66/24 dev eth0
ip link set eth0 up
```

- [ ] Puntea `br-lan` și cele trei gazde din `10.100.10.0/24` sunt active.

---

## Pasul 2: Verificarea izolării traficului unicast pe `link-attacker-sw`

1. Pornește **Record `.pcap`** pe cablul **`link-attacker-sw`** (`attacker-l2:eth0 ── sw-managed:eth1`).
2. De pe `victim-client`, inițiază o cerere HTTP către `gw-openbsd`:

```sh node=node-victim-client title="Generare trafic unicast HTTP de la victim-client la gw-openbsd"
ping -c 1 10.100.10.1
printf "GET /status HTTP/1.1\r\nHost: 10.100.10.1\r\n\r\n" | nc -w 1 10.100.10.1 80
ip neigh show dev eth0
```

3. Oprește captura pe **`link-attacker-sw`** și deschide **`tcpflowy`**: confirmă că portul `eth1` a primit doar cererea inițială broadcast `ARP Request` (`ff:ff:ff:ff:ff:ff`) și **zero** segmente TCP unicast!

- [ ] Izolarea traficului unicast pe switch a fost demonstrată în `tcpflowy`.

---

## Pasul 3: Limitarea numărului de adrese MAC învățate pe port (`FDB Quota`)

Inspectează tabela `FDB` pe `sw-managed` și impune o limită strictă de adrese MAC dinamice pe portul `eth1` pentru a preveni epuizarea memoriei de comutare:

```sh node=node-sw-managed title="Inspectare FDB și limitarea învățării MAC pe portul eth1"
bridge fdb show br br-lan | grep -v permanent
bridge link set dev eth1 learning_limit 2 2>/dev/null || ip link set dev eth1 type bridge_slave learning on
bridge -d link show dev eth1
```

- [ ] Tabela `FDB` și cota de adrese MAC pe portul `eth1` au fost verificate.

---

## Pasul 4: Implementare Dynamic ARP Inspection (`nftables bridge`) și vecini statici

Aplică reguli de validare MAC-IP direct la intrarea în switch-ul `sw-managed`, astfel încât orice pachet ARP sau Ethernet cu adresă sursă neautorizată să fie blocat cu contorizare:

```sh node=node-sw-managed title="Reguli Dynamic ARP Inspection (fixare MAC-IP) în nftables bridge"
cat << 'EOF' > /tmp/bridge-dai.nft
flush ruleset
table bridge dai {
    chain forward {
        type filter hook forward priority 0; policy accept;

        # Portul eth0: exclusiv victim-client (52:54:00:a0:10:10 / 10.100.10.10)
        iifname "eth0" ether saddr != 52:54:00:a0:10:10 counter drop
        iifname "eth0" ether type arp arp saddr ether != 52:54:00:a0:10:10 counter drop
        iifname "eth0" ether type arp arp saddr ip != 10.100.10.10 counter drop

        # Portul eth1: exclusiv nodul de audit (52:54:00:a0:10:66 / 10.100.10.66)
        iifname "eth1" ether saddr != 52:54:00:a0:10:66 counter drop
        iifname "eth1" ether type arp arp saddr ether != 52:54:00:a0:10:66 counter drop
        iifname "eth1" ether type arp arp saddr ip != 10.100.10.66 counter drop

        # Portul eth2: exclusiv gw-openbsd (52:54:00:a0:10:01 / 10.100.10.1)
        iifname "eth2" ether saddr != 52:54:00:a0:10:01 counter drop
        iifname "eth2" ether type arp arp saddr ip != 10.100.10.1 counter drop
    }
}
EOF
nft -f /tmp/bridge-dai.nft
nft list ruleset
```

Fixează suplimentar intrarea ARP a gateway-ului ca permanentă pe ambele capete critice:

```sh node=node-gw-openbsd title="Fixare intrare ARP permanentă pe gw-openbsd"
arp -s 10.100.10.10 52:54:00:a0:10:10
arp -an
```

```sh node=node-victim-client title="Fixare vecin permanent (nud permanent) pe clientul Linux"
ip neigh replace 10.100.10.1 lladdr 52:54:00:a0:10:01 nud permanent dev eth0
ip neigh show dev eth0
```

- [ ] Regulile `nftables bridge` DAI și intrările ARP permanente sunt active și verificate.
