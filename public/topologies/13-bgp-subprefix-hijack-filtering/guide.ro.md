# Laboratorul 13 — Validarea originii rutelor BGP (`RPKI roa-set`) și filtrarea prefixelor MANRS

În arhitectura globală a Internetului, tabela de înaintare din kernel (`FIB`) evaluează **cel mai lung prefix potrivit (`Longest-Prefix Match`: `/24` > `/23`)** înaintea oricărui atribut BGP. Fără liste stricte de prefixe per vecin și fără **validarea criptografică a originii RPKI (`RFC 6811 ROV`)**, un sub-prefix `/24` neautorizat are prioritate în fața agregatului `/23` legitim. În acest laborator vei implementa filtre **MANRS** și politica **`OpenBGPD` `roa-set` (`ovs invalid`)** pe routerul de tranzit `AS 65001`.

---

## Pasul 1: Configurarea operatorului de tranzit (`AS 65001`), a originii (`AS 65002`) și a clientului

Pornește toate cele patru mașini virtuale (**Start Lab**) și configurează `client-eye` (`10.130.0.10/24`), routerul de tranzit `isp-as65001` (OpenBSD), originea legitimă `legit-as65002` (MikroTik CHR v7 care anunță `198.51.100.0/23`) și vecinul `rogue-as65066` (`172.16.66.0/30`).

```sh node=node-client-eye title="Configurare client-eye (10.130.0.10/24)"
ip addr flush dev eth0
ip addr add 10.130.0.10/24 dev eth0
ip link set eth0 up
ip route replace default via 10.130.0.1
```

```sh node=node-isp-as65001 title="Configurare interfețe pe routerul de tranzit isp-as65001 (OpenBSD)"
ifconfig vio0 inet 10.130.0.1 netmask 255.255.255.0 up
ifconfig vio1 inet 172.16.13.1 netmask 255.255.255.252 up
ifconfig vio2 inet 172.16.66.1 netmask 255.255.255.252 up
sysctl net.inet.ip.forwarding=1
```

```sh node=node-legit-as65002 title="Configurare AS 65002 (198.51.100.0/23) pe MikroTik CHR v7"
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

- [ ] Nodurile `client-eye`, `isp-as65001` și `legit-as65002` (`198.51.100.0/23`) sunt active.

---

## Pasul 2: Observarea priorității LPM (`/24` față de `/23`) fără filtrare RPKI

1. Pornește `OpenBGPD` pe `isp-as65001` cu o politică inițială permisivă și anunță sub-prefixul `198.51.100.0/24` din `AS 65066` în timp ce înregistrezi **`link-isp-rogue`**:

```sh node=node-isp-as65001 title="Configurație inițială permisivă pe isp-as65001"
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

```sh node=node-rogue-as65066 title="Anunțare sub-prefix /24 din AS 65066 pentru comparație în FIB"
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

2. Verifică `bgpctl show rib` și `bgpctl show fib 198.51.100.80` pe `isp-as65001`: deși `AS 65002` are `localpref 200`, tabela `FIB` alege ruta `/24` (`172.16.66.2`) fiindcă este mai specifică decât `/23`!

- [ ] Diferența dintre evaluarea `RIB` și regula `Longest-Prefix Match` din `FIB` a fost verificată.

---

## Pasul 3: Activarea validării `RPKI roa-set` (`ovs invalid`) și a filtrelor MANRS

Întărește configurația `/etc/bgpd.conf` pe `isp-as65001` adăugând tabela criptografică `roa-set` (care autorizează `198.51.100.0/23` exclusiv pentru `source-as 65002`), liste stricte `prefix-set` per vecin și praguri `max-prefix`:

```sh node=node-isp-as65001 title="Implementare RPKI roa-set + filtre stricte MANRS pe isp-as65001"
cat << 'EOF' > /etc/bgpd.conf
AS 65001
router-id 172.16.13.1
holdtime 15
network 10.130.0.0/24

# Tabelă RFC 6811 RPKI Route Origin Authorization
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

# 1. Respinge imediat orice rută invalidă conform RPKI (ovs invalid)!
deny quick from ebgp ovs invalid

# 2. Liste explicite de prefixe și ASN sursă per client (standardul MANRS)
allow from 172.16.13.2 prefix-set "cust-as65002" source-as 65002
allow from 172.16.66.2 prefix-set "cust-as65066" source-as 65066
allow to ebgp prefix 10.130.0.0/24
EOF
bgpd -nv -f /etc/bgpd.conf && bgpctl reload
```

- [ ] Validarea `RPKI roa-set` și filtrele per vecin sunt active pe `isp-as65001`.

---

## Pasul 4: Verificarea stării `ovs: invalid` și a rutei restaurate

Confirmă pe `isp-as65001` și pe `client-eye` că ruta neautorizată `/24` a fost eliminată din `FIB`, iar traficul către `198.51.100.80` merge exclusiv spre `AS 65002`:

```sh node=node-isp-as65001 title="Verificare stare RPKI (ovs) și tabelă FIB curată"
bgpctl show rib detail 198.51.100.80
bgpctl show fib 198.51.100.80
```

```sh node=node-client-eye title="Verificare conectivitate și traceroute către AS 65002 (198.51.100.80)"
ping -c 2 198.51.100.80
traceroute -n -m 4 198.51.100.80
```

- [ ] Respingerea `ovs: invalid` în `OpenBGPD` și restaurarea rutei către `AS 65002` au fost demonstrate.
