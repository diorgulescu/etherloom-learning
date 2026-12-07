# Lab 09 — Everything is a File: Plan 9 (`9P2000`) & Importing a Remote `/net` Stack

In UNIX, Linux, and BSDs, networking lives behind special-purpose C system calls (`socket()`, `connect()`, `bind()`, `setsockopt()`). **Plan 9 from Bell Labs** (**`9front`**) replaces the entire BSD socket API with a synthetic kernel filesystem mounted at **`/net`**, spoken over a single universal wire protocol: **`9P2000`**.

Because `/net` is just a file hierarchy (`clone`, `ctl`, `data`, `status`), a completely isolated machine with **zero IP routes** and **zero NAT** can mount another machine's `/net` directory over `9P2000` and borrow its physical NICs and TCP/IP stack transparently!

```diagram
   Isolated 9P Client (No Route!)             Wire A: 9P2000 (TCP/564)            Dual-Homed 9front Gateway (No NAT / No Forwarding!)            Wire B: TCP/8080
 ┌──────────────────────┐                  Twalk ["tcp","clone"]                 ┌─────────────────────────────┐                                ┌─────────────────────┐
 │      p9-client       │─/net/ether0═══════════════════════════════════════════▶│/net/ether0       /net/ether1│───────────────────────────────▶│eth0   alpine-web    │
 │     10.0.9.2/24      │  srv tcp!10.0.9.1!564 gw /net                          │ 10.0.9.1/24     10.0.99.1/24│   Outbound TCP SYN -> :8080    │    10.0.99.80/24    │
 └──────────────────────┘                  Twrite "connect 10.0.99.80!8080"      └─────────────────────────────┘                                └─────────────────────┘
```

---

## Step 1: Configure Interfaces & Verify Subnet Isolation

1. Click **Start All** to boot `p9-client`, `p9-gateway`, and `alpine-web`.
2. Open the **UEFI / Graphical Screen (`noVNC`)** console on **`p9-client`** and **`p9-gateway`**:
   - Press `Enter` at `bootargs is (tcp, tls, il, local!device)[local!/dev/sdF0/fs]`.
   - Press `Enter` at `user[glenda]` to enter the **`rio`** desktop.
   - Select **`[Right (Btn 3)]`** in Etherloom's VNC **Click Mode** bar, click to choose **`New`**, sweep a window rectangle to open an `rc` shell (`term%`), and switch back to **`[Native]`** *(tip: run `rc </dev/eia0 >/dev/eia0 >[2=1] &` inside that `rio` window if you want the **Send to Serial** buttons below to execute directly over `/dev/eia0`!)*.

3. **Bring up `alpine-web` (`10.0.99.80/24`)** and start a tiny HTTP/TCP responder on port `8080` *(notice `alpine-web` has **no default gateway** back to `10.0.9.0/24`!)*:

```sh node=node-alpine-web title="Configure eth0 (10.0.99.80/24) & start HTTP responder on alpine-web"
ip addr flush dev eth0
ip addr add 10.0.99.80/24 dev eth0
ip link set eth0 up
pkill -f "nc -l -p 8080" 2>/dev/null || true
sh -c 'while true; do printf "HTTP/1.0 200 OK\r\nContent-Length: 45\r\nConnection: close\r\n\r\nHello from isolated subnet via Plan 9 /net!\n" | nc -l -p 8080; done' >/tmp/web.log 2>&1 &
ip -br addr show dev eth0
```

4. **Bring up `p9-gateway`** (`/net/ether0 = 10.0.9.1/24` on Wire A, and bind its second NIC `#l1` as `/net/ether1 = 10.0.99.1/24` on Wire B — **without** enabling IP packet forwarding or NAT!):

```rc node=node-p9-gateway title="Configure /net/ether0 (10.0.9.1) & /net/ether1 (10.0.99.1) on p9-gateway"
ip/ipconfig ether /net/ether0 10.0.9.1 255.255.255.0
bind -a '#l1' /net
ip/ipconfig ether /net/ether1 10.0.99.1 255.255.255.0
cat /net/ipifc/*/status
ip/ping -n 2 10.0.99.80
```

5. **Bring up `p9-client`** (`/net/ether0 = 10.0.9.2/24`) and verify that while it can reach `10.0.9.1`, **`10.0.99.80` is completely unreachable**:

```rc node=node-p9-client title="Configure /net/ether0 (10.0.9.2) & verify 10.0.99.80 is unreachable"
ip/ipconfig ether /net/ether0 10.0.9.2 255.255.255.0
ip/ping -n 2 10.0.9.1
ip/ping -n 2 10.0.99.80
```

- [ ] Configured all 3 nodes and verified `p9-client` cannot reach `10.0.99.80` (no route, no IP forwarding, no NAT).

---

## Step 2: TCP Without BSD `socket()` (`/net/tcp/clone`)

Before exporting anything over the network, witness how Plan 9 initiates a TCP connection on **`p9-gateway`** using **nothing but `open()`, `read()`, and `write()`** on `/net/tcp`:

1. Opening `/net/tcp/clone` allocates a fresh TCP conversation directory (`/net/tcp/0`, `/net/tcp/1`, …) and returns an open file descriptor to its `ctl` file.
2. Reading that descriptor returns the allocated connection number `$n`; writing `connect 10.0.99.80!8080` triggers the kernel's TCP 3-way handshake; reading `/net/tcp/$n/data` streams the remote socket payload!

```rc node=node-p9-gateway title="Dial 10.0.99.80:8080 on p9-gateway using pure /net/tcp/clone file I/O"
<> /net/tcp/clone {
	n=`{read}
	echo 'Allocated /net/tcp/'^$n
	echo 'connect 10.0.99.80!8080' >[1=0]
	cat /net/tcp/$n/data
}
```

<details>
<summary>Why keep `/net/tcp/clone` open with `<>` in `rc`?</summary>

In Plan 9's `ip(3)` stack, the file descriptor returned by opening `/net/tcp/clone` *is* the control handle for that connection. If a shell command opened `/net/tcp/clone`, read `"0"`, and immediately closed it before opening `/net/tcp/0/ctl`, the kernel could garbage-collect the unused connection slot. Duff's `rc` operator `<> /net/tcp/clone { ... }` holds the `ctl` descriptor open on fd `0` read-write for the entire block!
</details>

- [ ] Opened a live TCP connection to `10.0.99.80:8080` on `p9-gateway` using pure file reads and writes on `/net/tcp/clone`.

---

## Step 3: Export `/net` Over `9P2000` & Start Dual Wire Captures

1. On the topology canvas, click **Wire A (`link-wire-a`: `p9-client ── p9-gateway`)** and click **Record `.pcap`**.
2. Click **Wire B (`link-wire-b`: `p9-gateway ── alpine-web`)** and click **Record `.pcap`** so both wires are recording simultaneously!
3. On **`p9-gateway`**, export its live `/net` kernel device tree over TCP port `564` (`9fs`) using `aux/listen1` and `exportfs`:

```rc node=node-p9-gateway title="Export p9-gateway's /net stack over 9P2000 on TCP port 564"
aux/listen1 -tv 'tcp!*!564' /bin/exportfs -r /net &
```

- [ ] Started `.pcap` recordings on both **Wire A** and **Wire B**, and launched `exportfs -r /net` on `p9-gateway` (`TCP/564`).

---

## Step 4: Mount the Remote Network Stack on `p9-client`

Now comes the Plan 9 magic: on **`p9-client`**, dial `10.0.9.1:564` (using `p9-client`'s local `/net`) and mount `p9-gateway`'s exported `/net` right onto `p9-client`'s `/net` namespace!

*(Tip: if you want to keep `p9-client`'s local stack visible too, you can mount onto `/net.alt` via `srv tcp!10.0.9.1!564 gw /net.alt` and run `webfs -I /net.alt`, or mount directly over `/net` in your window's private per-process namespace as shown below!)*

```rc node=node-p9-client title="Mount p9-gateway's /net over 9P2000 & fetch HTTP from isolated 10.0.99.80"
rfork n
srv tcp!10.0.9.1!564 gw /net
cat /net/ipifc/*/status
hget http://10.0.99.80:8080/
```

You can also run the exact same raw `/net/tcp/clone` block from Step 2 right on **`p9-client`** — every `open`, `walk`, `write`, and `read` transparently crosses Wire A as `9P2000` messages!

```rc node=node-p9-client title="Dial 10.0.99.80:8080 from p9-client via imported 9P2000 /net/tcp/clone"
<> /net/tcp/clone {
	n=`{read}
	echo 'connect 10.0.99.80!8080' >[1=0]
	cat /net/tcp/$n/data
}
```

<details>
<summary>What did `rfork n` just do?</summary>

In Plan 9, namespaces are **per-process** (not global to the whole VM!). Running `rfork n` forks a private copy of the current shell's namespace before `srv ... /net` replaces `/net` with `p9-gateway`'s remote `/net` — leaving every other `rio` window on `p9-client` untouched!
</details>

- [ ] Mounted `p9-gateway`'s `/net` over `9P2000` on `p9-client` and retrieved `Hello from isolated subnet via Plan 9 /net!` from `10.0.99.80:8080` with zero IP routing and zero NAT.

---

## Step 5: Compare Wire A vs. Wire B in Flow Inspector

1. Click **Wire A (`link-wire-a`)** and choose **Stop & Dissect (`tcpflowy`)**, then open the glowing **`9P2000 Protocol`** tab in the Flow Inspector:
   - Observe `Tversion` / `Rversion` negotiating `"9P2000"` (`msize=8192`).
   - Observe `Tattach` mounting the root of `/net` onto a root `fid`.
   - Follow `Twalk ["tcp", "clone"]` → `Topen` → `Rread` returning the allocated connection number (`"0"` or `"1"`).
   - Inspect `Twalk ["tcp", "0", "ctl"]` → **`Twrite "connect 10.0.99.80!8080"`**, followed by `Twalk ["tcp", "0", "data"]` → **`Rread`** returning `"HTTP/1.0 200 OK ... Hello from isolated subnet via Plan 9 /net!"` as plain `9P2000` file bytes!
2. Next, click **Wire B (`link-wire-b`)** and choose **Stop & Dissect (`tcpflowy`)**:
   - Notice there is **zero `9P2000` traffic** on Wire B (`10.0.9.2` never appears on Wire B at all!).
   - Instead, `p9-gateway` (`10.0.99.1`) originated a standard **`TCP SYN` → `10.0.99.80:8080`** handshake and HTTP transfer on behalf of `p9-client`'s `9P2000` file writes!

- [ ] Inspected `Tversion`, `Twalk`, `Twrite "connect 10.0.99.80!8080"`, and `Rread` in the **`9P2000 Protocol`** tab on Wire A, and contrasted it with the kernel TCP/8080 exchange on Wire B.
