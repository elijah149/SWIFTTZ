/**
 * Network simulator engine (a small "Packet Tracer"): devices, cables, IPv4,
 * ARP, routing (connected + static), DHCP, DNS, a Windows-style command prompt
 * and a subset of the Cisco IOS CLI. Pure functions over a plain JSON state so
 * the UI can save it and tests can run it.
 */

export type DevType =
  "pc" | "laptop" | "server" | "phone" | "printer" | "switch" | "ap" | "router" | "cloud";
export type Wifi = { ssid: string; pass: string };
export type Iface = { name: string; ip: string; mask: string; up: boolean; mac: string };
export type Route = { net: string; mask: string; via: string };
export type Pool = { name: string; net: string; mask: string; gw: string; dns: string };
export type Binding = { ip: string; mac: string };
export type Device = {
  id: string;
  type: DevType;
  name: string;
  x: number;
  y: number;
  ifaces: Iface[];
  gateway: string;
  dns: string;
  dhcp: boolean;
  routes: Route[];
  pools: Pool[];
  excluded: [string, string][];
  bindings: Binding[];
  records: { name: string; ip: string }[];
  arp: Binding[];
  /** Access point: the network it broadcasts. Phone: the network it joins. */
  wifi?: Wifi;
};
export type Link = { id: string; a: string; ai: string; b: string; bi: string };
export type Net = { devices: Device[]; links: Link[]; seq: number };

/* ----------------------------- IPv4 helpers ----------------------------- */

export function ipToInt(ip: string): number | null {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip.trim());
  if (!m) return null;
  const p = m.slice(1).map(Number);
  if (p.some((n) => n > 255)) return null;
  return ((p[0]! << 24) >>> 0) + (p[1]! << 16) + (p[2]! << 8) + p[3]!;
}
export const intToIp = (n: number) =>
  [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
export const isIp = (ip: string) => ipToInt(ip) !== null;

export function maskBits(mask: string): number | null {
  const n = ipToInt(mask);
  if (n === null) return null;
  const bits = n.toString(2).padStart(32, "0");
  if (!/^1*0*$/.test(bits)) return null;
  return bits.indexOf("0") === -1 ? 32 : bits.indexOf("0");
}
export const isMask = (m: string) => {
  const b = maskBits(m);
  return b !== null && b >= 1 && b <= 32;
};
export const prefixToMask = (p: number) => intToIp(p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);

export function networkOf(ip: string, mask: string): number | null {
  const a = ipToInt(ip);
  const m = ipToInt(mask);
  if (a === null || m === null) return null;
  return (a & m) >>> 0;
}
export function sameSubnet(ip: string, mask: string, other: string) {
  // A 0.0.0.0 mask (default route) matches everything.
  if (maskBits(mask) === null) return false;
  const a = networkOf(ip, mask);
  const b = networkOf(other, mask);
  return a !== null && a === b;
}
/** A usable host address for that mask (not the network or broadcast address). */
export function isHostAddr(ip: string, mask: string) {
  const a = ipToInt(ip);
  const m = ipToInt(mask);
  if (a === null || m === null || !isMask(mask)) return false;
  if (maskBits(mask)! >= 31) return true;
  const host = (a & ~m) >>> 0;
  return host !== 0 && host !== ~m >>> 0;
}

/* ------------------------------ Devices --------------------------------- */

const PORTS: Record<DevType, string[]> = {
  pc: ["Fa0"],
  laptop: ["Fa0"],
  server: ["Fa0"],
  phone: ["Wlan0"],
  printer: ["Fa0"],
  switch: ["Fa0/1", "Fa0/2", "Fa0/3", "Fa0/4", "Fa0/5", "Fa0/6", "Fa0/7", "Fa0/8", "Gi0/1"],
  ap: ["Gi0", "W1", "W2", "W3", "W4", "W5", "W6"],
  router: ["Gi0/0", "Gi0/1", "Gi0/2"],
  cloud: ["Eth0"],
};
const NAMES: Record<DevType, string> = {
  pc: "PC",
  laptop: "Laptop",
  server: "Server",
  phone: "Phone",
  printer: "Printer",
  switch: "Switch",
  ap: "AP",
  router: "Router",
  cloud: "Internet",
};
const HOSTS: DevType[] = ["pc", "laptop", "server", "phone", "printer"];
export const isHost = (d: Device) => HOSTS.includes(d.type);
/** Layer-2 devices that pass frames on: switches and Wi-Fi access points. */
export const isBridge = (d: Device) => d.type === "switch" || d.type === "ap";
/** Layer-3 devices that forward packets between networks. */
export const isRouting = (d: Device) => d.type === "router" || d.type === "cloud";
/** Radio ports: a phone's Wlan0 and an access point's W1–W6. */
export const isRadio = (d: Device | undefined, ifName: string) =>
  !!d && ((d.type === "phone" && ifName === "Wlan0") || (d.type === "ap" && /^W\d$/.test(ifName)));

/** The public Internet: what the ISP cloud answers for. */
export const INTERNET = {
  ip: "41.59.0.1",
  mask: "255.255.255.252",
  customer: "41.59.0.2",
  dns: "8.8.8.8",
  records: [
    { name: "google.com", ip: "142.250.185.46" },
    { name: "www.google.com", ip: "142.250.185.46" },
    { name: "youtube.com", ip: "142.250.185.78" },
    { name: "wikipedia.org", ip: "185.15.59.224" },
    { name: "swifttech.tz", ip: "102.223.8.10" },
    { name: "www.swifttech.tz", ip: "102.223.8.10" },
    { name: "dit.ac.tz", ip: "196.41.60.10" },
    { name: "dns.google", ip: "8.8.8.8" },
  ],
};

function mac(seq: number, port: number) {
  const h = ((seq * 16 + port) * 2654435761) >>> 0;
  const hex = h.toString(16).padStart(8, "0");
  return `00:1a:${hex.slice(0, 2)}:${hex.slice(2, 4)}:${hex.slice(4, 6)}:${hex.slice(6, 8)}`;
}

export function emptyNet(): Net {
  return { devices: [], links: [], seq: 0 };
}

export function addDevice(net: Net, type: DevType, x: number, y: number, name?: string): Net {
  const seq = net.seq + 1;
  const count = net.devices.filter((d) => d.type === type).length;
  const dev: Device = {
    id: `${type}-${seq}`,
    type,
    name: name ?? `${NAMES[type]}${count}`,
    x,
    y,
    ifaces: PORTS[type].map((p, i) => ({
      name: p,
      ip: "",
      mask: "",
      up: type !== "router",
      mac: mac(seq, i),
    })),
    gateway: "",
    dns: "",
    dhcp: false,
    routes: [],
    pools: [],
    excluded: [],
    bindings: [],
    records: [],
    arp: [],
  };
  if (type === "ap") dev.wifi = { ssid: "SwiftTech-WiFi", pass: "swift2026" };
  if (type === "phone") {
    dev.wifi = { ssid: "", pass: "" };
    dev.dhcp = true;
  }
  if (type === "cloud") {
    const e = dev.ifaces[0]!;
    e.ip = INTERNET.ip;
    e.mask = INTERNET.mask;
    dev.routes = [{ net: "0.0.0.0", mask: "0.0.0.0", via: INTERNET.customer }];
    dev.records = INTERNET.records.map((r) => ({ ...r }));
  }
  return { ...net, seq, devices: [...net.devices, dev] };
}

export const dev = (net: Net, id: string) => net.devices.find((d) => d.id === id);
export const iface = (d: Device | undefined, name: string) =>
  d?.ifaces.find((i) => i.name === name);

export function linkAt(net: Net, devId: string, ifName: string) {
  return net.links.find(
    (l) => (l.a === devId && l.ai === ifName) || (l.b === devId && l.bi === ifName),
  );
}
export const freePort = (net: Net, d: Device) =>
  d.ifaces.find((i) => !linkAt(net, d.id, i.name))?.name;

/** A free port on d that suits a cable (or radio link) to the other device. */
function portFor(net: Net, d: Device, other: Device) {
  const wantRadio = d.type === "ap" && other.type === "phone";
  return d.ifaces.find(
    (i) => !linkAt(net, d.id, i.name) && (d.type !== "ap" || isRadio(d, i.name) === wantRadio),
  )?.name;
}

export function connect(net: Net, a: string, b: string, ai?: string, bi?: string) {
  const da = dev(net, a);
  const db = dev(net, b);
  if (!da || !db || a === b) return { net, error: "same" as const };
  // Phones have no Ethernet port: they join an access point over Wi-Fi.
  if ((da.type === "phone" && db.type !== "ap") || (db.type === "phone" && da.type !== "ap"))
    return { net, error: "wireless" as const };
  const pa = ai ?? portFor(net, da, db);
  const pb = bi ?? portFor(net, db, da);
  if (!pa || !pb || linkAt(net, a, pa) || linkAt(net, b, pb))
    return { net, error: "no-port" as const };
  const id = `link-${net.seq + 1}`;
  return {
    net: { ...net, seq: net.seq + 1, links: [...net.links, { id, a, ai: pa, b, bi: pb }] },
    error: null,
  };
}

export function removeDevice(net: Net, id: string): Net {
  return {
    ...net,
    devices: net.devices.filter((d) => d.id !== id),
    links: net.links.filter((l) => l.a !== id && l.b !== id),
  };
}
export const removeLink = (net: Net, id: string): Net => ({
  ...net,
  links: net.links.filter((l) => l.id !== id),
});

export function updateDevice(net: Net, id: string, f: (d: Device) => Device): Net {
  return { ...net, devices: net.devices.map((d) => (d.id === id ? f(structuredClone(d)) : d)) };
}

/** The far end of the cable on a port, or null when nothing is plugged in. */
export function peer(net: Net, devId: string, ifName: string) {
  const l = linkAt(net, devId, ifName);
  if (!l) return null;
  return l.a === devId && l.ai === ifName ? { dev: l.b, iface: l.bi } : { dev: l.a, iface: l.ai };
}

/** A Wi-Fi link: a phone associated to an access point. */
export function isRadioLink(net: Net, l: Link) {
  return isRadio(dev(net, l.a), l.ai) || isRadio(dev(net, l.b), l.bi);
}

/** Why a phone cannot join its access point, or null when it can. */
export function wifiProblem(net: Net, l: Link): "ssid" | "password" | null {
  if (!isRadioLink(net, l)) return null;
  const da = dev(net, l.a);
  const db = dev(net, l.b);
  const ap = da?.type === "ap" ? da : db;
  const phone = da?.type === "phone" ? da : db;
  if (!ap?.wifi || !phone?.wifi) return "ssid";
  if (phone.wifi.ssid.trim() !== ap.wifi.ssid.trim()) return "ssid";
  if (phone.wifi.pass !== ap.wifi.pass) return "password";
  return null;
}

/** Both ends are switched on (and, for Wi-Fi, the phone has the right SSID and password). */
export function linkUp(net: Net, l: Link) {
  return (
    !!iface(dev(net, l.a), l.ai)?.up &&
    !!iface(dev(net, l.b), l.bi)?.up &&
    wifiProblem(net, l) === null
  );
}
/** Port is on and its cable reaches a port that is on (line protocol up). */
export function portUp(net: Net, devId: string, ifName: string) {
  const l = linkAt(net, devId, ifName);
  return !!l && linkUp(net, l);
}

/* ------------------------------- Layer 2 -------------------------------- */

type End = { dev: string; iface: string; path: string[] };

/** Every layer-3 port reachable from a port through cables and switches. */
export function segment(net: Net, devId: string, ifName: string): End[] {
  const out: End[] = [];
  if (!portUp(net, devId, ifName)) return out;
  const seen = new Set<string>([devId]);
  const queue: { dev: string; iface: string; path: string[] }[] = [];
  const first = peer(net, devId, ifName)!;
  queue.push({ dev: first.dev, iface: first.iface, path: [devId, first.dev] });
  while (queue.length) {
    const cur = queue.shift()!;
    const d = dev(net, cur.dev);
    if (!d) continue;
    if (!isBridge(d)) {
      out.push(cur);
      continue;
    }
    if (seen.has(d.id)) continue;
    seen.add(d.id);
    for (const p of d.ifaces) {
      if (p.name === cur.iface || !portUp(net, d.id, p.name)) continue;
      const nb = peer(net, d.id, p.name)!;
      if (nb.dev === devId && nb.iface === ifName) continue;
      queue.push({ dev: nb.dev, iface: nb.iface, path: [...cur.path, nb.dev] });
    }
  }
  return out;
}

/* ------------------------------- Layer 3 -------------------------------- */

export function owns(d: Device, ip: string) {
  if (d.ifaces.some((i) => i.ip === ip && i.ip !== "")) return true;
  // The Internet cloud stands in for every public server it knows.
  return d.type === "cloud" && (ip === INTERNET.dns || d.records.some((r) => r.ip === ip));
}
export function hostIface(d: Device) {
  return d.ifaces[0]!;
}

type Hop =
  | { ok: true; iface: string; hop: string }
  | { ok: false; error: "no-ip" | "no-gateway" | "no-route" };

export function nextHop(net: Net, d: Device, dst: string): Hop {
  if (isHost(d)) {
    const i = hostIface(d);
    if (!isIp(i.ip) || !isMask(i.mask)) return { ok: false, error: "no-ip" };
    if (sameSubnet(i.ip, i.mask, dst)) return { ok: true, iface: i.name, hop: dst };
    if (isIp(d.gateway) && sameSubnet(i.ip, i.mask, d.gateway))
      return { ok: true, iface: i.name, hop: d.gateway };
    return { ok: false, error: "no-gateway" };
  }
  const live = d.ifaces.filter((i) => isIp(i.ip) && isMask(i.mask) && portUp(net, d.id, i.name));
  const conn = live.find((i) => sameSubnet(i.ip, i.mask, dst));
  if (conn) return { ok: true, iface: conn.name, hop: dst };
  const routes = d.routes
    .filter((r) => sameSubnet(r.net, r.mask, dst))
    .sort((a, b) => maskBits(b.mask)! - maskBits(a.mask)!);
  for (const r of routes) {
    const out = live.find((i) => sameSubnet(i.ip, i.mask, r.via));
    if (out) return { ok: true, iface: out.name, hop: r.via };
  }
  return { ok: false, error: "no-route" };
}

export type Step = { from: string; to: string; ip: string; path: string[] };
export type Trip =
  | { ok: true; steps: Step[]; arpLearned: boolean; dst: string }
  | {
      ok: false;
      steps: Step[];
      at: string;
      error: "no-ip" | "no-gateway" | "no-route" | "arp" | "ttl" | "drop";
      arpLearned: boolean;
    };

/** Carry one packet from a device to an IP address, hop by hop. Mutates ARP tables. */
export function deliver(net: Net, srcId: string, dst: string): Trip {
  const steps: Step[] = [];
  let arpLearned = false;
  let cur = dev(net, srcId)!;
  for (let ttl = 0; ttl < 32; ttl++) {
    if (owns(cur, dst)) return { ok: true, steps, arpLearned, dst: cur.id };
    if (ttl > 0 && !isRouting(cur))
      return { ok: false, steps, at: cur.id, error: "drop", arpLearned };
    const nh = nextHop(net, cur, dst);
    if (!nh.ok) return { ok: false, steps, at: cur.id, error: nh.error, arpLearned };
    const target = segment(net, cur.id, nh.iface).find((e) => {
      const i = iface(dev(net, e.dev), e.iface);
      return !!i && i.ip === nh.hop && i.up;
    });
    if (!target) return { ok: false, steps, at: cur.id, error: "arp", arpLearned };
    const tIf = iface(dev(net, target.dev), target.iface)!;
    if (!cur.arp.some((a) => a.ip === tIf.ip)) {
      cur.arp.push({ ip: tIf.ip, mac: tIf.mac });
      arpLearned = true;
    }
    steps.push({ from: cur.id, to: target.dev, ip: tIf.ip, path: target.path });
    cur = dev(net, target.dev)!;
  }
  return { ok: false, steps, at: cur.id, error: "ttl", arpLearned };
}

/** The address a device uses as the source when it talks towards dst. */
export function sourceIp(net: Net, d: Device, dst: string) {
  if (isHost(d)) return hostIface(d).ip;
  const nh = nextHop(net, d, dst);
  return nh.ok ? iface(d, nh.iface)!.ip : (d.ifaces.find((i) => isIp(i.ip))?.ip ?? "");
}

export type PingResult = {
  ok: boolean;
  src: string;
  dst: string;
  forward: Trip;
  back: Trip | null;
  firstLost: boolean;
};

export function pingOnce(net: Net, srcId: string, dst: string): PingResult {
  const d = dev(net, srcId)!;
  const src = sourceIp(net, d, dst);
  const forward = deliver(net, srcId, dst);
  if (!forward.ok) return { ok: false, src, dst, forward, back: null, firstLost: false };
  const back = deliver(net, forward.dst, src);
  const ok = back.ok && back.dst === srcId;
  return { ok, src, dst, forward, back, firstLost: ok && (forward.arpLearned || back.arpLearned) };
}

/* -------------------------------- DHCP ---------------------------------- */

export function apipa(m: string) {
  const n = parseInt(m.replace(/:/g, "").slice(-4), 16);
  return `169.254.${((n >> 8) % 254) + 1}.${((n & 255) % 254) + 1}`;
}

/** DHCP: find a server on the same segment with a pool for that subnet. Returns the new net and whether it worked. */
export function dhcpRenew(net: Net, hostId: string): { net: Net; ok: boolean; server?: string } {
  const n = structuredClone(net);
  const h = dev(n, hostId)!;
  const hi = hostIface(h);
  for (const e of segment(n, h.id, hi.name)) {
    const s = dev(n, e.dev)!;
    const si = iface(s, e.iface)!;
    if (!si.up || !isIp(si.ip)) continue;
    const pool = s.pools.find(
      (p) => isMask(p.mask) && sameSubnet(p.net, p.mask, si.ip) && isIp(p.net),
    );
    if (!pool) continue;
    const used = new Set<string>();
    for (const d of n.devices) for (const i of d.ifaces) if (i.ip && d.id !== h.id) used.add(i.ip);
    used.add(pool.gw);
    let ip = s.bindings.find((b) => b.mac === hi.mac)?.ip;
    if (!ip || !sameSubnet(pool.net, pool.mask, ip)) {
      const base = networkOf(pool.net, pool.mask)!;
      const size = 2 ** (32 - maskBits(pool.mask)!);
      for (let k = 1; k < size - 1; k++) {
        const cand = intToIp((base + k) >>> 0);
        const ci = ipToInt(cand)!;
        const excluded = s.excluded.some(([a, b]) => ci >= ipToInt(a)! && ci <= ipToInt(b || a)!);
        if (excluded || used.has(cand) || s.bindings.some((b) => b.ip === cand && b.mac !== hi.mac))
          continue;
        ip = cand;
        break;
      }
    }
    if (!ip) continue;
    s.bindings = [...s.bindings.filter((b) => b.mac !== hi.mac), { ip, mac: hi.mac }];
    hi.ip = ip;
    hi.mask = pool.mask;
    h.gateway = pool.gw;
    h.dns = pool.dns;
    return { net: n, ok: true, server: s.id };
  }
  hi.ip = apipa(hi.mac);
  hi.mask = "255.255.0.0";
  h.gateway = "";
  return { net: n, ok: false };
}

/* -------------------------------- DNS ----------------------------------- */

export function resolve(
  net: Net,
  hostId: string,
  name: string,
):
  | { ok: true; ip: string; server: string }
  | { ok: false; error: "no-dns" | "unreachable" | "not-found" } {
  if (isIp(name)) return { ok: true, ip: name, server: "" };
  const h = dev(net, hostId)!;
  if (!isIp(h.dns)) return { ok: false, error: "no-dns" };
  const p = pingOnce(net, hostId, h.dns);
  if (!p.ok) return { ok: false, error: "unreachable" };
  const server = dev(net, p.forward.ok ? p.forward.dst : "")!;
  const rec = server.records.find((r) => r.name.toLowerCase() === name.toLowerCase());
  return rec ? { ok: true, ip: rec.ip, server: h.dns } : { ok: false, error: "not-found" };
}

/* ------------------------- Command prompt (hosts) ----------------------- */

export type Events = {
  ping?: { ok: boolean; crossRouter: boolean; routers: number; byName: boolean };
  dhcp?: boolean;
  dns?: boolean;
  config?: string;
  path?: string[];
};
export type CmdResult = { net: Net; out: string[]; events: Events };

function hopsPath(r: PingResult) {
  const f = r.forward.steps.flatMap((s, i) => (i ? s.path.slice(1) : s.path));
  return f;
}

function pingCmd(net: Net, d: Device, target: string, prefix: "pc" | "ios"): CmdResult {
  const events: Events = {};
  let ip = target;
  const byName = !isIp(target);
  const out: string[] = [];
  if (byName) {
    if (prefix === "ios") {
      return {
        net,
        out: [
          'Translating "' + target + '"...domain server (255.255.255.255)',
          "% Unrecognized host or address, or protocol not running.",
        ],
        events,
      };
    }
    const r = resolve(net, d.id, target);
    if (!r.ok)
      return {
        net,
        out: [`Ping request could not find host ${target}. Please check the name and try again.`],
        events,
      };
    ip = r.ip;
    events.dns = true;
  }
  const res = pingOnce(net, d.id, ip);
  const routers = res.forward.steps.filter((s) => dev(net, s.to)?.type === "router").length;
  events.ping = { ok: res.ok, crossRouter: routers > 0, routers, byName };
  events.path = hopsPath(res);
  const lines = 4;
  const lost = !res.ok ? lines : res.firstLost ? 1 : 0;
  if (prefix === "ios") {
    out.push(
      "Type escape sequence to abort.",
      `Sending 5, 100-byte ICMP Echos to ${ip}, timeout is 2 seconds:`,
    );
    const marks = !res.ok ? "....." : res.firstLost ? ".!!!!" : "!!!!!";
    const okN = marks.split("").filter((c) => c === "!").length;
    out.push(
      marks,
      `Success rate is ${okN * 20} percent (${okN}/5)${okN ? ", round-trip min/avg/max = 0/1/3 ms" : ""}`,
    );
    return { net, out, events };
  }
  if (
    !res.ok &&
    res.forward.ok === false &&
    (res.forward.error === "no-ip" || res.forward.error === "no-gateway")
  ) {
    return { net, out: ["PING: transmit failed. General failure."], events };
  }
  out.push(`Pinging ${byName ? `${target} [${ip}]` : ip} with 32 bytes of data:`, "");
  const reply = (k: number) => {
    if (res.ok)
      return k < lost
        ? "Request timed out."
        : `Reply from ${ip}: bytes=32 time=${k === lost ? 2 : 1}ms TTL=${128 - routers}`;
    const f = res.forward;
    if (!f.ok && f.error === "arp" && f.at === d.id)
      return `Reply from ${res.src}: Destination host unreachable.`;
    if (!f.ok && f.error === "no-route") {
      const r = dev(net, f.at)!;
      return `Reply from ${sourceIp(net, r, res.src)}: Destination host unreachable.`;
    }
    return "Request timed out.";
  };
  for (let k = 0; k < lines; k++) out.push(reply(k));
  const recv = res.ok ? lines - lost : 0;
  out.push(
    "",
    `Ping statistics for ${ip}:`,
    `    Packets: Sent = 4, Received = ${recv}, Lost = ${lines - recv} (${((lines - recv) / lines) * 100}% loss),`,
  );
  return { net, out, events };
}

function tracertCmd(net: Net, d: Device, target: string): CmdResult {
  let ip = target;
  if (!isIp(target)) {
    const r = resolve(net, d.id, target);
    if (!r.ok) return { net, out: [`Unable to resolve target system name ${target}.`], events: {} };
    ip = r.ip;
  }
  const res = pingOnce(net, d.id, ip);
  const out = [`Tracing route to ${ip} over a maximum of 30 hops:`, ""];
  res.forward.steps.forEach((s, k) => out.push(`  ${k + 1}   1 ms   0 ms   1 ms   ${s.ip}`));
  if (!res.ok) {
    const n = res.forward.steps.length;
    for (let k = n; k < Math.min(n + 3, 30); k++)
      out.push(`  ${k + 1}   *      *      *     Request timed out.`);
  }
  out.push("", "Trace complete.");
  return { net, out, events: { path: hopsPath(res) } };
}

/** For a phone that cannot join its access point, say why. */
function wifiHint(net: Net, d: Device): string[] {
  if (d.type !== "phone") return [];
  const l = linkAt(net, d.id, "Wlan0");
  if (!l) return ["Wi-Fi: no access point in range (connect the phone to an AP)."];
  const p = wifiProblem(net, l);
  if (p === "ssid") return ["Wi-Fi: network not found. Check the SSID (name) of the access point."];
  if (p === "password") return ["Wi-Fi: wrong password. Could not join the network."];
  return [];
}

function adapterLabel(d: Device) {
  if (d.type !== "phone") return "FastEthernet0 Connection:";
  return `Wireless LAN adapter Wi-Fi (SSID: ${d.wifi?.ssid || "not connected"}):`;
}

export function runHostCmd(net0: Net, hostId: string, line: string): CmdResult {
  const net = structuredClone(net0);
  const d = dev(net, hostId)!;
  const parts = line.trim().split(/\s+/).filter(Boolean);
  const cmd = (parts[0] ?? "").toLowerCase();
  const arg = parts[1] ?? "";
  const i = hostIface(d);
  if (!cmd) return { net, out: [], events: {} };
  if (cmd === "help" || cmd === "?")
    return {
      net,
      out: [
        "Available commands:",
        "  ipconfig            show IP settings      ipconfig /all   with MAC and DNS",
        "  ipconfig /renew     ask DHCP for an address",
        "  ipconfig /release   give the DHCP address back",
        "  ping <ip|name>      test reachability     tracert <ip>    show the route",
        "  nslookup <name>     ask the DNS server    arp -a          show the ARP table",
        "  cls                 clear the screen",
      ],
      events: {},
    };
  if (cmd === "ipconfig") {
    const a = arg.toLowerCase();
    if (a === "/renew") {
      if (!d.dhcp)
        return {
          net,
          out: [
            "The operation failed as this adapter is not set to obtain an IP address automatically (DHCP).",
          ],
          events: {},
        };
      const r = dhcpRenew(net, hostId);
      const h = dev(r.net, hostId)!;
      const hi = hostIface(h);
      return {
        net: r.net,
        out: r.ok
          ? [
              "",
              adapterLabel(d),
              `   IPv4 Address. . . . . . . . . . : ${hi.ip}`,
              `   Subnet Mask . . . . . . . . . . : ${hi.mask}`,
              `   Default Gateway . . . . . . . . : ${h.gateway}`,
              `   DNS Server. . . . . . . . . . . : ${h.dns || "-"}`,
            ]
          : [
              ...wifiHint(net, d),
              "DHCP request failed: no DHCP server answered.",
              `Autoconfiguration IPv4 Address . . : ${hi.ip} (APIPA)`,
            ],
        events: { dhcp: r.ok },
      };
    }
    if (a === "/release") {
      i.ip = "";
      i.mask = "";
      d.gateway = "";
      return { net, out: ["IP address released."], events: {} };
    }
    const out = ["", adapterLabel(d), ""];
    if (a === "/all")
      out.push(
        `   Physical Address. . . . . . . . : ${i.mac}`,
        `   DHCP Enabled. . . . . . . . . . : ${d.dhcp ? "Yes" : "No"}`,
      );
    out.push(
      `   IPv4 Address. . . . . . . . . . : ${i.ip || "0.0.0.0"}`,
      `   Subnet Mask . . . . . . . . . . : ${i.mask || "0.0.0.0"}`,
      `   Default Gateway . . . . . . . . : ${d.gateway || "0.0.0.0"}`,
    );
    if (a === "/all") out.push(`   DNS Servers . . . . . . . . . . : ${d.dns || "0.0.0.0"}`);
    if (!portUp(net, d.id, i.name))
      out.push("", "   Media State . . . . . . . . . . : Media disconnected");
    return { net, out, events: {} };
  }
  if (cmd === "ping") {
    if (!arg) return { net, out: ["Usage: ping <ip address | name>"], events: {} };
    return pingCmd(net, d, arg, "pc");
  }
  if (cmd === "tracert" || cmd === "traceroute") {
    if (!arg) return { net, out: ["Usage: tracert <ip address | name>"], events: {} };
    return tracertCmd(net, d, arg);
  }
  if (cmd === "nslookup") {
    if (!arg) return { net, out: ["Usage: nslookup <name>"], events: {} };
    const r = resolve(net, hostId, arg);
    if (r.ok)
      return {
        net,
        out: [`Server:  ${r.server || d.dns}`, "", `Name:    ${arg}`, `Address: ${r.ip}`],
        events: { dns: true },
      };
    const why =
      r.error === "no-dns"
        ? "No DNS server is configured."
        : r.error === "unreachable"
          ? `DNS request timed out. Server ${d.dns} cannot be reached.`
          : `*** ${d.dns} can't find ${arg}: Non-existent domain`;
    return { net, out: [why], events: {} };
  }
  if (cmd === "arp") {
    if (!d.arp.length) return { net, out: ["No ARP Entries Found."], events: {} };
    return {
      net,
      out: [
        `Interface: ${i.ip}`,
        "  Internet Address      Physical Address",
        ...d.arp.map((a) => `  ${a.ip.padEnd(20)}  ${a.mac}`),
      ],
      events: {},
    };
  }
  return {
    net,
    out: [
      `'${parts[0]}' is not recognized as an internal or external command.`,
      "Type help to see the commands you can use.",
    ],
    events: {},
  };
}

/* ------------------------------ Cisco IOS ------------------------------- */

export type IosMode = "user" | "priv" | "config" | "if" | "dhcp";
export type IosSession = { mode: IosMode; iface?: string; pool?: string };

export function iosPrompt(d: Device, s: IosSession) {
  const m = {
    user: ">",
    priv: "#",
    config: "(config)#",
    if: "(config-if)#",
    dhcp: "(dhcp-config)#",
  }[s.mode];
  return `${d.name}${m}`;
}

/** Does the typed word abbreviate the keyword (at least `min` letters)? */
const kw = (word: string | undefined, full: string, min = 1) =>
  !!word && word.length >= min && full.startsWith(word.toLowerCase());

export function parseIfName(words: string[]) {
  const s = words.join("").toLowerCase();
  const m =
    /^g(?:i(?:g(?:a(?:b(?:i(?:t(?:e(?:t(?:h(?:e(?:r(?:n(?:e(?:t)?)?)?)?)?)?)?)?)?)?)?)?)?)?(\d\/\d)$/.exec(
      s,
    );
  if (m) return `Gi${m[1]}`;
  const f = /^f(?:a(?:s(?:t(?:e(?:t(?:h(?:e(?:r(?:n(?:e(?:t)?)?)?)?)?)?)?)?)?)?)?(\d\/\d)$/.exec(s);
  return f ? `Fa${f[1]}` : null;
}

const longName = (n: string) => n.replace(/^Gi/, "GigabitEthernet").replace(/^Fa/, "FastEthernet");
const INVALID = ["% Invalid input detected at '^' marker."];
const INCOMPLETE = ["% Incomplete command."];

function runningConfig(d: Device) {
  const out = [
    "Building configuration...",
    "",
    "Current configuration:",
    "!",
    `hostname ${d.name}`,
    "!",
  ];
  for (const [a, b] of d.excluded)
    out.push(`ip dhcp excluded-address ${a}${b && b !== a ? ` ${b}` : ""}`);
  for (const p of d.pools) {
    out.push(`ip dhcp pool ${p.name}`);
    if (p.net) out.push(` network ${p.net} ${p.mask}`);
    if (p.gw) out.push(` default-router ${p.gw}`);
    if (p.dns) out.push(` dns-server ${p.dns}`);
  }
  out.push("!");
  for (const i of d.ifaces) {
    out.push(
      `interface ${longName(i.name)}`,
      i.ip ? ` ip address ${i.ip} ${i.mask}` : " no ip address",
      i.up ? "" : " shutdown",
      "!",
    );
  }
  for (const r of d.routes) out.push(`ip route ${r.net} ${r.mask} ${r.via}`);
  out.push("!", "end");
  return out.filter((l, k, a) => !(l === "" && a[k - 1] !== "Building configuration..."));
}

function showBrief(net: Net, d: Device) {
  const out = ["Interface              IP-Address      OK? Method Status                Protocol"];
  for (const i of d.ifaces) {
    const status = !i.up ? "administratively down" : portUp(net, d.id, i.name) ? "up" : "down";
    const proto = portUp(net, d.id, i.name) ? "up" : "down";
    out.push(
      `${longName(i.name).padEnd(23)}${(i.ip || "unassigned").padEnd(16)}YES ${(i.ip ? "manual" : "unset").padEnd(7)}${status.padEnd(22)}${proto}`,
    );
  }
  return out;
}

function showRoute(net: Net, d: Device) {
  const out = ["Codes: L - local, C - connected, S - static", ""];
  const def = d.routes.find((r) => r.net === "0.0.0.0" && r.mask === "0.0.0.0");
  out.push(
    def
      ? `Gateway of last resort is ${def.via} to network 0.0.0.0`
      : "Gateway of last resort is not set",
    "",
  );
  for (const i of d.ifaces) {
    if (!i.ip || !portUp(net, d.id, i.name)) continue;
    const p = maskBits(i.mask)!;
    out.push(
      `C    ${intToIp(networkOf(i.ip, i.mask)!)}/${p} is directly connected, ${longName(i.name)}`,
    );
    out.push(`L    ${i.ip}/32 is directly connected, ${longName(i.name)}`);
  }
  for (const r of d.routes)
    out.push(`S${def === r ? "*" : " "}   ${r.net}/${maskBits(r.mask)} [1/0] via ${r.via}`);
  return out;
}

export type IosResult = CmdResult & { session: IosSession };

export function runIos(net0: Net, devId: string, s0: IosSession, line: string): IosResult {
  const net = structuredClone(net0);
  const d = dev(net, devId)!;
  let s: IosSession = { ...s0 };
  const w = line.trim().split(/\s+/).filter(Boolean);
  const events: Events = {};
  const done = (out: string[] = []): IosResult => ({ net, out, events, session: s });
  if (!w.length) return done();
  const [a, b] = w;

  // Commands that work from any mode
  if (kw(a, "end") && s.mode !== "user" && s.mode !== "priv") {
    s = { mode: "priv" };
    return done();
  }
  if (kw(a, "exit")) {
    s =
      s.mode === "if" || s.mode === "dhcp"
        ? { mode: "config" }
        : s.mode === "config"
          ? { mode: "priv" }
          : { mode: "user" };
    return done();
  }
  if (a === "?" || kw(a, "help", 2)) {
    const help: Record<IosMode, string[]> = {
      user: [
        "  enable                Turn on privileged commands",
        "  ping <ip>             Send echo messages",
        "  show ip interface brief",
      ],
      priv: [
        "  configure terminal    Enter configuration mode",
        "  show ip interface brief | show ip route | show running-config",
        "  show ip dhcp binding  |  ping <ip>  |  disable",
      ],
      config: [
        "  hostname <name>",
        "  interface <g0/0>",
        "  ip route <network> <mask> <next-hop>",
        "  ip dhcp pool <name>",
        "  ip dhcp excluded-address <from> [to]",
        "  end | exit",
      ],
      if: ["  ip address <ip> <mask>", "  no shutdown | shutdown", "  exit | end"],
      dhcp: [
        "  network <network> <mask>",
        "  default-router <ip>",
        "  dns-server <ip>",
        "  exit | end",
      ],
    };
    return done(help[s.mode]);
  }
  // "do" lets config modes run exec commands
  if (s.mode !== "user" && s.mode !== "priv" && kw(a, "do") && w.length > 1) {
    const r = runIos(net, devId, { mode: "priv" }, w.slice(1).join(" "));
    return { ...r, session: s };
  }

  if (s.mode === "user" || s.mode === "priv") {
    if (kw(a, "enable", 2)) {
      s = { mode: "priv" };
      return done();
    }
    if (kw(a, "disable", 4)) {
      s = { mode: "user" };
      return done();
    }
    if (kw(a, "ping")) {
      if (!b) return done(INCOMPLETE);
      const r = pingCmd(net, d, b, "ios");
      return { ...r, session: s };
    }
    if (kw(a, "show", 2)) {
      const rest = w.slice(1).map((x) => x.toLowerCase());
      if (kw(rest[0], "ip") && kw(rest[1], "interface") && kw(rest[2], "brief"))
        return done(showBrief(net, d));
      if (kw(rest[0], "ip") && kw(rest[1], "route")) return done(showRoute(net, d));
      if (kw(rest[0], "ip") && kw(rest[1], "dhcp") && kw(rest[2], "binding"))
        return done([
          "IP address       Hardware address",
          ...d.bindings.map((x) => `${x.ip.padEnd(17)}${x.mac}`),
        ]);
      if (s.mode === "priv" && kw(rest[0], "running-config", 3)) return done(runningConfig(d));
      if (!rest.length) return done(INCOMPLETE);
      return done(INVALID);
    }
    if (s.mode === "priv" && kw(a, "configure", 4)) {
      if (b && !kw(b, "terminal")) return done(INVALID);
      s = { mode: "config" };
      return done(["Enter configuration commands, one per line.  End with CNTL/Z."]);
    }
    if (s.mode === "user" && (kw(a, "configure", 4) || kw(a, "show", 2))) return done(INVALID);
    return done(INVALID);
  }

  const no = kw(a, "no", 2);
  const v = no ? w.slice(1) : w;
  const [c0, c1, c2, c3, c4] = v;

  if (s.mode === "config") {
    if (kw(c0, "hostname")) {
      if (!c1) return done(INCOMPLETE);
      d.name = c1.slice(0, 20);
      events.config = "hostname";
      return done();
    }
    if (kw(c0, "interface", 3)) {
      const n = parseIfName(v.slice(1));
      if (!n || !iface(d, n)) return done(INVALID);
      s = { mode: "if", iface: n };
      return done();
    }
    if (kw(c0, "ip") && kw(c1, "route")) {
      if (!c2 || !c3 || !c4) return done(INCOMPLETE);
      if (!isIp(c2) || !isMask(c3 === "0.0.0.0" ? "128.0.0.0" : c3) || !isIp(c4))
        return done(INVALID);
      if (c3 !== "0.0.0.0" && intToIp(networkOf(c2, c3)!) !== c2)
        return done(["%Inconsistent address and mask"]);
      d.routes = d.routes.filter((r) => !(r.net === c2 && r.mask === c3 && r.via === c4));
      if (!no) d.routes.push({ net: c2, mask: c3, via: c4 });
      events.config = "route";
      return done();
    }
    if (kw(c0, "ip") && kw(c1, "dhcp") && kw(c2, "pool")) {
      if (!c3) return done(INCOMPLETE);
      if (no) {
        d.pools = d.pools.filter((p) => p.name !== c3);
        return done();
      }
      if (!d.pools.some((p) => p.name === c3))
        d.pools.push({ name: c3, net: "", mask: "", gw: "", dns: "" });
      s = { mode: "dhcp", pool: c3 };
      return done();
    }
    if (kw(c0, "ip") && kw(c1, "dhcp") && kw(c2, "excluded-address", 3)) {
      if (!c3 || !isIp(c3) || (c4 && !isIp(c4))) return done(c3 ? INVALID : INCOMPLETE);
      const pair: [string, string] = [c3, c4 ?? c3];
      d.excluded = d.excluded.filter((x) => !(x[0] === pair[0] && x[1] === pair[1]));
      if (!no) d.excluded.push(pair);
      events.config = "dhcp";
      return done();
    }
    return done(INVALID);
  }

  if (s.mode === "if") {
    const i = iface(d, s.iface!)!;
    if (kw(c0, "shutdown", 2)) {
      i.up = no;
      events.config = "shutdown";
      const ln = longName(i.name);
      if (no) {
        const out = [`%LINK-5-CHANGED: Interface ${ln}, changed state to up`];
        if (portUp(net, d.id, i.name))
          out.push(`%LINEPROTO-5-UPDOWN: Line protocol on Interface ${ln}, changed state to up`);
        return done(out);
      }
      return done([`%LINK-5-CHANGED: Interface ${ln}, changed state to administratively down`]);
    }
    if (kw(c0, "ip") && kw(c1, "address", 2)) {
      if (no) {
        i.ip = "";
        i.mask = "";
        return done();
      }
      if (!c2 || !c3) return done(INCOMPLETE);
      if (!isIp(c2) || !isMask(c3)) return done(INVALID);
      if (!isHostAddr(c2, c3)) return done(["Bad mask /" + maskBits(c3) + " for address " + c2]);
      const clash = d.ifaces.find(
        (o) =>
          o.name !== i.name && o.ip && (sameSubnet(o.ip, o.mask, c2) || sameSubnet(c2, c3, o.ip)),
      );
      if (clash)
        return done([`% ${intToIp(networkOf(c2, c3)!)} overlaps with ${longName(clash.name)}`]);
      i.ip = c2;
      i.mask = c3;
      events.config = "ip";
      return done();
    }
    if (kw(c0, "description")) return done();
    return done(INVALID);
  }

  // dhcp pool mode
  const p = d.pools.find((x) => x.name === s.pool)!;
  if (kw(c0, "network")) {
    if (!c1 || !c2) return done(INCOMPLETE);
    if (!isIp(c1) || !isMask(c2)) return done(INVALID);
    p.net = intToIp(networkOf(c1, c2)!);
    p.mask = c2;
    events.config = "dhcp";
    return done();
  }
  if (kw(c0, "default-router", 2)) {
    if (!c1 || !isIp(c1)) return done(c1 ? INVALID : INCOMPLETE);
    p.gw = no ? "" : c1;
    events.config = "dhcp";
    return done();
  }
  if (kw(c0, "dns-server", 2)) {
    if (!c1 || !isIp(c1)) return done(c1 ? INVALID : INCOMPLETE);
    p.dns = no ? "" : c1;
    events.config = "dhcp";
    return done();
  }
  return done(INVALID);
}

/* ------------------------------ Scenarios ------------------------------- */

export type ScenarioId =
  "empty" | "lan" | "router" | "dhcp" | "wifi" | "internet" | "two-routers" | "broken";

function place(net: Net, type: DevType, x: number, y: number, name: string) {
  const n = addDevice(net, type, x, y, name);
  return { net: n, id: n.devices[n.devices.length - 1]!.id };
}

function setHost(net: Net, id: string, ip: string, mask: string, gw = "", dns = ""): Net {
  return updateDevice(net, id, (d) => {
    d.ifaces[0]!.ip = ip;
    d.ifaces[0]!.mask = mask;
    d.gateway = gw;
    d.dns = dns;
    return d;
  });
}
function setRouterIf(net: Net, id: string, name: string, ip: string, mask: string, up = true): Net {
  return updateDevice(net, id, (d) => {
    const i = d.ifaces.find((x) => x.name === name)!;
    i.ip = ip;
    i.mask = mask;
    i.up = up;
    return d;
  });
}
const link = (net: Net, a: string, b: string, ai?: string, bi?: string) =>
  connect(net, a, b, ai, bi).net;

export function scenario(id: ScenarioId): Net {
  let n = emptyNet();
  const M = "255.255.255.0";
  if (id === "empty") return n;
  if (id === "lan") {
    let r = place(n, "switch", 50, 30, "Switch0");
    n = r.net;
    const sw = r.id;
    for (const [k, x] of [20, 50, 80].entries()) {
      r = place(n, k === 2 ? "laptop" : "pc", x, 72, k === 2 ? "Laptop0" : `PC${k}`);
      n = link(r.net, r.id, sw);
    }
    return n;
  }
  if (id === "router" || id === "broken") {
    let r = place(n, "router", 50, 18, "Router0");
    n = r.net;
    const rt = r.id;
    r = place(n, "switch", 24, 48, "Switch0");
    n = link(r.net, rt, r.id, "Gi0/0", "Gi0/1");
    const s0 = r.id;
    r = place(n, "switch", 76, 48, "Switch1");
    n = link(r.net, rt, r.id, "Gi0/1", "Gi0/1");
    const s1 = r.id;
    r = place(n, "pc", 12, 82, "PC0");
    n = link(r.net, r.id, s0);
    const p0 = r.id;
    r = place(n, "pc", 36, 82, "PC1");
    n = link(r.net, r.id, s0);
    const p1 = r.id;
    r = place(n, "pc", 64, 82, "PC2");
    n = link(r.net, r.id, s1);
    const p2 = r.id;
    r = place(n, "server", 88, 82, "Server0");
    n = link(r.net, r.id, s1);
    const sv = r.id;
    if (id === "router") {
      n = setHost(n, p0, "192.168.1.10", M, "192.168.1.1");
      n = setHost(n, p1, "192.168.1.11", M, "192.168.1.1");
      n = setHost(n, p2, "192.168.2.10", M, "192.168.2.1");
      n = setHost(n, sv, "192.168.2.100", M, "192.168.2.1");
      return n;
    }
    // broken: four faults to find
    n = setHost(n, p0, "192.168.1.10", M, "192.168.1.1");
    n = setHost(n, p1, "192.168.1.11", "255.255.255.252", "192.168.1.1"); // wrong mask
    n = setHost(n, p2, "192.168.2.10", M, "192.168.2.254"); // wrong gateway
    n = setHost(n, sv, "192.168.2.100", M, "192.168.2.1", "");
    n = setRouterIf(n, rt, "Gi0/0", "192.168.1.1", M, true);
    n = setRouterIf(n, rt, "Gi0/1", "192.168.2.1", M, false); // shut down
    n = updateDevice(n, sv, (d) => ({
      ...d,
      records: [{ name: "www.swifttech.tz", ip: "192.168.2.100" }],
    }));
    return n;
  }
  if (id === "dhcp") {
    let r = place(n, "router", 50, 18, "Router0");
    n = r.net;
    const rt = r.id;
    r = place(n, "switch", 50, 48, "Switch0");
    n = link(r.net, rt, r.id, "Gi0/0", "Gi0/1");
    const sw = r.id;
    for (const [k, x] of [14, 38, 62].entries()) {
      r = place(n, k === 2 ? "laptop" : "pc", x, 82, k === 2 ? "Laptop0" : `PC${k}`);
      n = link(r.net, r.id, sw);
      n = updateDevice(n, r.id, (d) => ({ ...d, dhcp: true }));
    }
    r = place(n, "server", 86, 82, "DNS-Server");
    n = link(r.net, r.id, sw);
    n = setHost(n, r.id, "192.168.10.5", M, "192.168.10.1");
    n = updateDevice(n, r.id, (d) => ({
      ...d,
      records: [
        { name: "www.swifttech.tz", ip: "192.168.10.5" },
        { name: "mail.swifttech.tz", ip: "192.168.10.5" },
      ],
    }));
    n = setRouterIf(n, rt, "Gi0/0", "192.168.10.1", M, true);
    return n;
  }
  if (id === "wifi") {
    // Office Wi-Fi: router with DHCP, a switch, an access point, phones, a PC and a printer.
    let r = place(n, "router", 50, 14, "Router0");
    n = r.net;
    const rt = r.id;
    n = setRouterIf(n, rt, "Gi0/0", "192.168.50.1", M, true);
    n = updateDevice(n, rt, (d) => ({
      ...d,
      pools: [
        { name: "OFISI", net: "192.168.50.0", mask: M, gw: "192.168.50.1", dns: "192.168.50.1" },
      ],
      excluded: [["192.168.50.1", "192.168.50.20"]],
    }));
    r = place(n, "switch", 50, 40, "Switch0");
    n = link(r.net, rt, r.id, "Gi0/0", "Gi0/1");
    const sw = r.id;
    r = place(n, "pc", 16, 70, "PC0");
    n = link(r.net, r.id, sw);
    n = updateDevice(n, r.id, (d) => ({ ...d, dhcp: true }));
    r = place(n, "printer", 38, 74, "Printer0");
    n = link(r.net, r.id, sw);
    n = setHost(n, r.id, "192.168.50.20", M, "192.168.50.1");
    r = place(n, "ap", 70, 58, "AP-Ofisi");
    n = link(r.net, r.id, sw, "Gi0");
    const ap = r.id;
    n = updateDevice(n, ap, (d) => ({ ...d, wifi: { ssid: "Ofisi-WiFi", pass: "dit2026" } }));
    for (const [k, x] of [62, 86].entries()) {
      r = place(n, "phone", x, 86, `Phone${k}`);
      n = link(r.net, r.id, ap);
    }
    return n;
  }
  if (id === "internet") {
    // A small office that must reach the Internet through its ISP.
    let r = place(n, "cloud", 82, 16, "Internet");
    n = r.net;
    const cl = r.id;
    r = place(n, "router", 50, 30, "Router0");
    n = r.net;
    const rt = r.id;
    n = link(n, rt, cl, "Gi0/2", "Eth0");
    n = setRouterIf(n, rt, "Gi0/0", "192.168.1.1", M, true);
    r = place(n, "switch", 50, 58, "Switch0");
    n = link(r.net, rt, r.id, "Gi0/0", "Gi0/1");
    const sw = r.id;
    r = place(n, "pc", 26, 86, "PC0");
    n = link(r.net, r.id, sw);
    n = setHost(n, r.id, "192.168.1.10", M, "192.168.1.1", INTERNET.dns);
    r = place(n, "laptop", 74, 86, "Laptop0");
    n = link(r.net, r.id, sw);
    n = setHost(n, r.id, "192.168.1.11", M, "192.168.1.1", INTERNET.dns);
    return n;
  }
  // two routers joined by a /30 link, one LAN behind each
  let r = place(n, "router", 30, 20, "R1");
  n = r.net;
  const r1 = r.id;
  r = place(n, "router", 70, 20, "R2");
  n = r.net;
  const r2 = r.id;
  n = link(n, r1, r2, "Gi0/2", "Gi0/2");
  r = place(n, "switch", 22, 52, "Switch1");
  n = link(r.net, r1, r.id, "Gi0/0", "Gi0/1");
  const s1 = r.id;
  r = place(n, "switch", 78, 52, "Switch2");
  n = link(r.net, r2, r.id, "Gi0/0", "Gi0/1");
  const s2 = r.id;
  r = place(n, "pc", 22, 84, "PC-Dar");
  n = link(r.net, r.id, s1);
  n = setHost(n, r.id, "10.1.1.10", M, "10.1.1.1");
  r = place(n, "pc", 78, 84, "PC-Arusha");
  n = link(r.net, r.id, s2);
  n = setHost(n, r.id, "10.2.2.10", M, "10.2.2.1");
  n = setRouterIf(n, r1, "Gi0/0", "10.1.1.1", M);
  n = setRouterIf(n, r1, "Gi0/2", "172.16.0.1", "255.255.255.252");
  n = setRouterIf(n, r2, "Gi0/0", "10.2.2.1", M);
  n = setRouterIf(n, r2, "Gi0/2", "172.16.0.2", "255.255.255.252");
  return n;
}
