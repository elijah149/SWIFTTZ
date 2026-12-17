import { describe, expect, it } from "vitest";
import {
  connect,
  dev,
  dhcpRenew,
  isHostAddr,
  maskBits,
  parseIfName,
  runHostCmd,
  runIos,
  scenario,
  updateDevice,
  type IosSession,
  type Net,
} from "@/lib/netsim";

const byName = (n: Net, name: string) => n.devices.find((d) => d.name === name)!;
function ios(n: Net, router: string, lines: string[]) {
  let s: IosSession = { mode: "user" };
  let out: string[] = [];
  for (const l of lines) {
    const r = runIos(n, byName(n, router).id, s, l);
    n = r.net;
    s = r.session;
    out = out.concat(r.out);
  }
  return { net: n, session: s, out };
}
const cmd = (n: Net, host: string, line: string) => runHostCmd(n, byName(n, host).id, line);

describe("ip helpers", () => {
  it("masks and host addresses", () => {
    expect(maskBits("255.255.255.0")).toBe(24);
    expect(maskBits("255.255.255.252")).toBe(30);
    expect(maskBits("255.0.255.0")).toBeNull();
    expect(isHostAddr("192.168.1.0", "255.255.255.0")).toBe(false);
    expect(isHostAddr("192.168.1.255", "255.255.255.0")).toBe(false);
    expect(isHostAddr("192.168.1.1", "255.255.255.0")).toBe(true);
    expect(parseIfName(["g0/0"])).toBe("Gi0/0");
    expect(parseIfName(["gigabitEthernet", "0/1"])).toBe("Gi0/1");
    expect(parseIfName(["x0/1"])).toBeNull();
  });
});

describe("LAN", () => {
  it("two PCs on a switch ping once they have addresses", () => {
    let n = scenario("lan");
    expect(cmd(n, "PC0", "ping 192.168.1.11").out[0]).toMatch(/General failure/);
    for (const [name, ip] of [
      ["PC0", "192.168.1.10"],
      ["PC1", "192.168.1.11"],
    ] as const)
      n = updateDevice(n, byName(n, name).id, (d) => {
        d.ifaces[0]!.ip = ip;
        d.ifaces[0]!.mask = "255.255.255.0";
        return d;
      });
    const r = cmd(n, "PC0", "ping 192.168.1.11");
    expect(r.events.ping).toMatchObject({ ok: true, crossRouter: false });
    expect(r.out.join("\n")).toMatch(/Reply from 192.168.1.11/);
    // ARP learned, so the next ping loses nothing
    const again = cmd(r.net, "PC0", "ping 192.168.1.11");
    expect(again.out.join("\n")).toMatch(/Lost = 0/);
    expect(cmd(again.net, "PC0", "arp -a").out.join("\n")).toMatch(/192.168.1.11/);
    expect(cmd(n, "PC0", "ping 192.168.1.99").out.join("\n")).toMatch(
      /Destination host unreachable/,
    );
  });
  it("cables use free ports and refuse a full port", () => {
    const n = scenario("lan");
    const pc = byName(n, "PC0");
    const sw = byName(n, "Switch0");
    expect(connect(n, pc.id, sw.id).error).toBe("no-port");
  });
});

describe("router with IOS", () => {
  it("routes between two subnets after configuring the router", () => {
    let n = scenario("router");
    expect(cmd(n, "PC0", "ping 192.168.2.10").events.ping?.ok).toBe(false);
    const r = ios(n, "Router0", [
      "en",
      "conf t",
      "int g0/0",
      "ip add 192.168.1.1 255.255.255.0",
      "no shut",
      "exit",
      "interface gigabitEthernet 0/1",
      "ip address 192.168.2.1 255.255.255.0",
      "no shutdown",
      "end",
      "show ip int br",
      "show ip route",
    ]);
    n = r.net;
    expect(r.session.mode).toBe("priv");
    const out = r.out.join("\n");
    expect(out).toMatch(/GigabitEthernet0\/0\s+192\.168\.1\.1\s+YES manual up\s+up/);
    expect(out).toMatch(/C\s+192\.168\.2\.0\/24 is directly connected/);
    const p = cmd(n, "PC0", "ping 192.168.2.10");
    expect(p.events.ping).toMatchObject({ ok: true, crossRouter: true, routers: 1 });
    expect(p.out.join("\n")).toMatch(/Request timed out[\s\S]*TTL=127/);
    expect(cmd(p.net, "PC0", "tracert 192.168.2.10").out.join("\n")).toMatch(
      /1 .* 192\.168\.1\.1[\s\S]*2 .* 192\.168\.2\.10/,
    );
    expect(ios(n, "Router0", ["en", "ping 192.168.2.100"]).out.join("\n")).toMatch(
      /Success rate is (80|100) percent/,
    );
  });
  it("rejects bad input like the real CLI", () => {
    const n = scenario("router");
    const r = ios(n, "Router0", [
      "configure terminal",
      "en",
      "conf t",
      "int g0/0",
      "ip address 192.168.1.0 255.255.255.0",
      "ip address 10.0.0.1",
      "blah",
    ]);
    expect(r.out).toContain("% Invalid input detected at '^' marker.");
    expect(r.out).toContain("% Incomplete command.");
    expect(r.out.join("\n")).toMatch(/Bad mask/);
    expect(r.session.mode).toBe("if");
  });
});

describe("DHCP and DNS", () => {
  it("hosts get addresses from a router pool and resolve names", () => {
    let n = scenario("dhcp");
    let r = cmd(n, "PC0", "ipconfig /renew");
    expect(r.events.dhcp).toBe(false);
    expect(dev(r.net, byName(n, "PC0").id)!.ifaces[0]!.ip).toMatch(/^169\.254\./);
    const c = ios(n, "Router0", [
      "en",
      "conf t",
      "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
      "ip dhcp pool LAN",
      "network 192.168.10.0 255.255.255.0",
      "default-router 192.168.10.1",
      "dns-server 192.168.10.5",
      "end",
    ]);
    n = c.net;
    r = cmd(n, "PC0", "ipconfig /renew");
    expect(r.events.dhcp).toBe(true);
    expect(r.out.join("\n")).toMatch(/192\.168\.10\.11/);
    n = r.net;
    const second = dhcpRenew(n, byName(n, "PC1").id);
    expect(dev(second.net, byName(n, "PC1").id)!.ifaces[0]!.ip).toBe("192.168.10.12");
    const p = cmd(n, "PC0", "ping www.swifttech.tz");
    expect(p.events).toMatchObject({ dns: true, ping: { ok: true, byName: true } });
    expect(cmd(n, "PC0", "nslookup mail.swifttech.tz").out.join("\n")).toMatch(
      /Address: 192\.168\.10\.5/,
    );
    expect(cmd(n, "PC0", "nslookup nope.tz").out.join("\n")).toMatch(/Non-existent domain/);
  });
});

describe("static routing and troubleshooting", () => {
  it("needs a route on both routers", () => {
    let n = scenario("two-routers");
    expect(cmd(n, "PC-Dar", "ping 10.2.2.10").events.ping?.ok).toBe(false);
    n = ios(n, "R1", ["en", "conf t", "ip route 10.2.2.0 255.255.255.0 172.16.0.2"]).net;
    expect(cmd(n, "PC-Dar", "ping 10.2.2.10").events.ping?.ok).toBe(false);
    n = ios(n, "R2", ["en", "conf t", "ip route 10.1.1.0 255.255.255.0 172.16.0.1"]).net;
    expect(cmd(n, "PC-Dar", "ping 10.2.2.10").events.ping).toMatchObject({ ok: true, routers: 2 });
    expect(
      ios(n, "R1", ["en", "conf t", "ip route 10.2.2.5 255.255.255.0 172.16.0.2"]).out,
    ).toContain("%Inconsistent address and mask");
  });
  it("the broken network works once its faults are fixed", () => {
    let n = scenario("broken");
    expect(cmd(n, "PC0", "ping 192.168.2.10").events.ping?.ok).toBe(false);
    n = ios(n, "Router0", ["en", "conf t", "int g0/1", "no shut"]).net;
    expect(cmd(n, "PC0", "ping 192.168.2.10").events.ping?.ok).toBe(false); // PC2 gateway wrong
    n = updateDevice(n, byName(n, "PC2").id, (d) => ({ ...d, gateway: "192.168.2.1" }));
    expect(cmd(n, "PC0", "ping 192.168.2.10").events.ping?.ok).toBe(true);
    expect(cmd(n, "PC1", "ping 192.168.2.10").events.ping?.ok).toBe(false); // wrong mask
    n = updateDevice(n, byName(n, "PC1").id, (d) => {
      d.ifaces[0]!.mask = "255.255.255.0";
      return d;
    });
    expect(cmd(n, "PC1", "ping 192.168.2.10").events.ping?.ok).toBe(true);
    expect(cmd(n, "PC0", "ping www.swifttech.tz").out[0]).toMatch(/could not find host/);
  });
});

describe("new devices: Wi-Fi, printer and Internet", () => {
  it("a phone joins the access point only with the right SSID and password", async () => {
    const m = await import("@/lib/netsim");
    let n = m.scenario("wifi");
    const phone = n.devices.find((d) => d.name === "Phone0")!;
    const link = n.links.find((l) => l.a === phone.id || l.b === phone.id)!;
    expect(m.wifiProblem(n, link)).toBe("ssid");
    expect(m.linkUp(n, link)).toBe(false);
    n = m.updateDevice(n, phone.id, (d) => ({ ...d, wifi: { ssid: "Ofisi-WiFi", pass: "wrong" } }));
    expect(m.wifiProblem(n, link)).toBe("password");
    n = m.updateDevice(n, phone.id, (d) => ({
      ...d,
      wifi: { ssid: "Ofisi-WiFi", pass: "dit2026" },
    }));
    expect(m.linkUp(n, link)).toBe(true);
    const r = m.runHostCmd(n, phone.id, "ipconfig /renew");
    n = r.net;
    const ip = m.hostIface(m.dev(n, phone.id)!).ip;
    expect(ip.startsWith("192.168.50.")).toBe(true);
    expect(Number(ip.split(".")[3])).toBeGreaterThan(20);
    const printer = n.devices.find((d) => d.type === "printer")!;
    expect(m.pingOnce(n, phone.id, m.hostIface(printer).ip).ok).toBe(true);
  });
  it("phones cannot be cabled to a switch", async () => {
    const m = await import("@/lib/netsim");
    let n = m.emptyNet();
    n = m.addDevice(n, "phone", 10, 10);
    n = m.addDevice(n, "switch", 50, 50);
    expect(m.connect(n, n.devices[0]!.id, n.devices[1]!.id).error).toBe("wireless");
  });
  it("reaches google.com after the WAN port and default route are set", async () => {
    const m = await import("@/lib/netsim");
    let n = m.scenario("internet");
    const pc = n.devices.find((d) => d.name === "PC0")!;
    expect(m.runHostCmd(n, pc.id, "ping google.com").out.join("\n")).toMatch(
      /could not find|timed out|unreachable/i,
    );
    const rt = n.devices.find((d) => d.name === "Router0")!;
    let s: import("@/lib/netsim").IosSession = { mode: "user" };
    for (const line of [
      "enable",
      "configure terminal",
      "interface g0/2",
      "ip address 41.59.0.2 255.255.255.252",
      "no shutdown",
      "exit",
      "ip route 0.0.0.0 0.0.0.0 41.59.0.1",
      "end",
    ]) {
      const r = m.runIos(n, rt.id, s, line);
      n = r.net;
      s = r.session;
    }
    const out = m.runHostCmd(n, pc.id, "ping google.com").out.join("\n");
    expect(out).toMatch(/142\.250\.185\.46/);
    expect(out).toMatch(/Reply from/);
  });
});
