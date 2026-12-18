import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Cable,
  Cloud,
  EthernetPort,
  Laptop,
  Mail,
  Monitor,
  MousePointer2,
  Plus,
  Printer,
  RotateCcw,
  Router as RouterIcon,
  Server,
  Settings2,
  Smartphone,
  Terminal as TerminalIcon,
  Trash2,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  addDevice,
  connect,
  dev,
  hostIface,
  iosPrompt,
  isHost,
  isHostAddr,
  isIp,
  isMask,
  isRadioLink,
  linkUp,
  peer,
  portUp,
  removeDevice,
  removeLink,
  runHostCmd,
  runIos,
  sameSubnet,
  scenario,
  updateDevice,
  wifiProblem,
  INTERNET,
  type DevType,
  type Device,
  type Events,
  type IosSession,
  type Net,
  type ScenarioId,
} from "@/lib/netsim";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";
import { NiceSelect } from "@/components/ui/nice-select";

export { NETWORK_GOALS } from "./goals";

const ICON: Record<DevType, LucideIcon> = {
  pc: Monitor,
  laptop: Laptop,
  server: Server,
  phone: Smartphone,
  printer: Printer,
  switch: EthernetPort,
  ap: Wifi,
  router: RouterIcon,
  cloud: Cloud,
};
const TINT: Record<DevType, string> = {
  pc: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  laptop: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  server: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  phone: "bg-pink-500/15 text-pink-700 dark:text-pink-300",
  printer: "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  switch: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  ap: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  router: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  cloud: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
};

type ScenarioInfo = {
  id: ScenarioId;
  name: readonly [string, string];
  task: readonly [string, string];
};
const SCENARIOS: ScenarioInfo[] = [
  {
    id: "lan",
    name: ["1. LAN ya kwanza", "1. First LAN"],
    task: [
      "Kompyuta zimeunganishwa kwenye switch lakini hazina IP. Bofya kila moja → IP Configuration: PC0 = 192.168.1.10, PC1 = 192.168.1.11, Laptop0 = 192.168.1.12, mask 255.255.255.0. Kisha fungua Command Prompt na uandike: ping 192.168.1.11",
      "The computers are cabled to a switch but have no IP. Click each → IP Configuration: PC0 = 192.168.1.10, PC1 = 192.168.1.11, Laptop0 = 192.168.1.12, mask 255.255.255.0. Then open the Command Prompt and type: ping 192.168.1.11",
    ],
  },
  {
    id: "router",
    name: ["2. Mitandao miwili na router", "2. Two networks and a router"],
    task: [
      "PC zina IP tayari, lakini Router0 haijasanidiwa na interfaces zake ziko shutdown (taa nyekundu). Fungua CLI ya router na uandike: enable → configure terminal → interface g0/0 → ip address 192.168.1.1 255.255.255.0 → no shutdown → exit → interface g0/1 → ip address 192.168.2.1 255.255.255.0 → no shutdown → end. Kisha kutoka PC0: ping 192.168.2.10 na tracert 192.168.2.10",
      "The PCs already have IPs, but Router0 is not configured and its interfaces are shut down (red lights). Open the router CLI and type: enable → configure terminal → interface g0/0 → ip address 192.168.1.1 255.255.255.0 → no shutdown → exit → interface g0/1 → ip address 192.168.2.1 255.255.255.0 → no shutdown → end. Then from PC0: ping 192.168.2.10 and tracert 192.168.2.10",
    ],
  },
  {
    id: "dhcp",
    name: ["3. DHCP na DNS ofisini", "3. Office DHCP and DNS"],
    task: [
      "Kompyuta zimewekwa DHCP lakini router haina pool, kwa hiyo zinapata 169.254.x.x. Kwenye CLI ya Router0 (enable, conf t): ip dhcp excluded-address 192.168.10.1 192.168.10.10 → ip dhcp pool LAN → network 192.168.10.0 255.255.255.0 → default-router 192.168.10.1 → dns-server 192.168.10.5 → end. Kisha kwenye PC: ipconfig /renew na ping www.swifttech.tz",
      "The computers use DHCP but the router has no pool, so they get 169.254.x.x. In Router0's CLI (enable, conf t): ip dhcp excluded-address 192.168.10.1 192.168.10.10 → ip dhcp pool LAN → network 192.168.10.0 255.255.255.0 → default-router 192.168.10.1 → dns-server 192.168.10.5 → end. Then on a PC: ipconfig /renew and ping www.swifttech.tz",
    ],
  },
  {
    id: "wifi",
    name: ["4. Wi-Fi ya ofisi, simu na printer", "4. Office Wi-Fi, phones and a printer"],
    task: [
      "AP-Ofisi inatangaza Wi-Fi 'Ofisi-WiFi' (password: dit2026) lakini simu hazijaunganishwa: link zao ni za kukatika. Bofya Phone0 → Wi-Fi, weka SSID na password, kisha Command Prompt: ipconfig /renew. Halafu ping 192.168.50.20 (Printer0). Jaribu password isiyo sahihi uone kinachotokea.",
      "AP-Ofisi broadcasts the Wi-Fi 'Ofisi-WiFi' (password: dit2026) but the phones are not joined: their links are dashed. Click Phone0 → Wi-Fi, enter the SSID and password, then Command Prompt: ipconfig /renew. Then ping 192.168.50.20 (Printer0). Try a wrong password to see what happens.",
    ],
  },
  {
    id: "internet",
    name: ["5. Fika kwenye Internet kupitia ISP", "5. Reach the Internet through the ISP"],
    task: [
      "ISP imekupa 41.59.0.2/30 na gateway yake ni 41.59.0.1. Kwenye Router0: enable → conf t → interface g0/2 → ip address 41.59.0.2 255.255.255.252 → no shutdown → exit → ip route 0.0.0.0 0.0.0.0 41.59.0.1 → end. PC zina DNS 8.8.8.8. Kisha kutoka PC0: ping google.com na tracert google.com",
      "The ISP gave you 41.59.0.2/30 and its gateway is 41.59.0.1. On Router0: enable → conf t → interface g0/2 → ip address 41.59.0.2 255.255.255.252 → no shutdown → exit → ip route 0.0.0.0 0.0.0.0 41.59.0.1 → end. The PCs use DNS 8.8.8.8. Then from PC0: ping google.com and tracert google.com",
    ],
  },
  {
    id: "two-routers",
    name: ["6. Dar ↔ Arusha: static routes", "6. Dar ↔ Arusha: static routes"],
    task: [
      "R1 (Dar) na R2 (Arusha) zimeunganishwa kwa 172.16.0.0/30 na kila moja inajua mitandao yake tu. Angalia 'show ip route'. Ongeza kwenye R1: ip route 10.2.2.0 255.255.255.0 172.16.0.2 na kwenye R2: ip route 10.1.1.0 255.255.255.0 172.16.0.1. Kisha ping 10.2.2.10 kutoka PC-Dar. Jaribu kwanza route moja tu — kwa nini haitoshi?",
      "R1 (Dar) and R2 (Arusha) are joined by 172.16.0.0/30 and each only knows its own networks. Check 'show ip route'. On R1 add: ip route 10.2.2.0 255.255.255.0 172.16.0.2 and on R2: ip route 10.1.1.0 255.255.255.0 172.16.0.1. Then ping 10.2.2.10 from PC-Dar. Try with only one route first — why is it not enough?",
    ],
  },
  {
    id: "broken",
    name: ["7. Changamoto: rekebisha mtandao", "7. Challenge: fix the network"],
    task: [
      "Mtandao huu una makosa 4 yaliyofichwa. Tumia ipconfig /all, ping, tracert na 'show ip interface brief' kuyatafuta. Lengo: PC0, PC1 na PC2 zote ziweze ku-ping www.swifttech.tz (Server0 ni 192.168.2.100 na ndiyo DNS).",
      "This network has 4 hidden faults. Use ipconfig /all, ping, tracert and 'show ip interface brief' to find them. Goal: PC0, PC1 and PC2 can all ping www.swifttech.tz (Server0 is 192.168.2.100 and is the DNS server).",
    ],
  },
  {
    id: "empty",
    name: ["8. Eneo tupu: jenga wako", "8. Empty workspace: build your own"],
    task: [
      "Ongeza vifaa kutoka kwenye toolbar, chagua Cable kisha bofya vifaa viwili kuviunganisha. Sanidi IP na ujaribu ping. Unaweza kujenga mtandao wa shule au ofisi.",
      "Add devices from the toolbar, choose Cable and click two devices to connect them. Configure IPs and try ping. Build a school or office network.",
    ],
  },
];

const STORE = "swifttech-netlab-v1";
type Saved = { net: Net; scen: ScenarioId };
type Tool = "select" | "cable" | "delete";
type Anim = { path: string[]; ok: boolean; k: number; t: number };

function load(): Saved | null {
  try {
    const raw = window.localStorage.getItem(STORE);
    if (!raw) return null;
    const v = JSON.parse(raw) as Saved;
    return v?.net?.devices ? v : null;
  } catch {
    return null;
  }
}

export function NetworkLab({ onGoal }: BuiltinProps) {
  const { t, language } = useI18n();
  const en = language === "en";
  const L = (p: readonly [string, string]) => (en ? p[1] : p[0]);
  const [net, setNet] = useState<Net>(() => scenario("lan"));
  const [scen, setScen] = useState<ScenarioId>("lan");
  const [sel, setSel] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>("select");
  const [cableFrom, setCableFrom] = useState<string | null>(null);
  const [msg, setMsg] = useState<string>("");
  const [term, setTerm] = useState<Record<string, string[]>>({});
  const [sess, setSess] = useState<Record<string, IosSession>>({});
  const [anim, setAnim] = useState<Anim | null>(null);
  const [loaded, setLoaded] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; moved: boolean } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const s = load();
    if (s) {
      setNet(s.net);
      setScen(s.scen);
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORE, JSON.stringify({ net, scen }));
    } catch {
      /* storage is optional */
    }
  }, [net, scen, loaded]);

  useEffect(() => {
    for (const d of net.devices)
      if (d.type === "router" && d.ifaces.some((i) => i.ip && portUp(net, d.id, i.name)))
        onGoal("router-up");
  }, [net, onGoal]);

  // packet animation
  useEffect(() => {
    if (!anim) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 320;
      last = now;
      setAnim((a) => {
        if (!a) return a;
        let t2 = a.t + dt;
        let k = a.k;
        while (t2 >= 1) {
          t2 -= 1;
          k += 1;
        }
        if (k >= a.path.length - 1) return null;
        return { ...a, k, t: t2 };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anim !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleEvents = useCallback(
    (e: Events, from: Device) => {
      if (e.config) onGoal("cli");
      if (e.dhcp) onGoal("dhcp");
      if (e.ping?.ok) {
        if (!e.ping.crossRouter) onGoal("lan");
        else onGoal("route");
        if (e.ping.routers >= 2) onGoal("static");
        if (e.ping.byName) onGoal("dns");
        if (from.type === "phone") onGoal("wifi");
        if (e.path?.some((id) => dev(net, id)?.type === "cloud")) onGoal("internet");
        if (scen === "broken" && e.ping.byName && from.name === "PC1") onGoal("fix");
      }
      if (e.path && e.path.length > 1) {
        const there = e.path;
        const path = e.ping?.ok ? [...there, ...there.slice(0, -1).reverse()] : there;
        setAnim({ path, ok: !!e.ping?.ok, k: 0, t: 0 });
      }
    },
    [onGoal, scen, net],
  );

  const selected = sel ? dev(net, sel) : undefined;

  function loadScenario(id: ScenarioId) {
    setNet(scenario(id));
    setScen(id);
    setSel(null);
    setTerm({});
    setSess({});
    setCableFrom(null);
    setMsg("");
  }

  function add(type: DevType) {
    const n = net.devices.length;
    const x = 15 + ((n * 17) % 70);
    const y = 20 + ((n * 23) % 60);
    const next = addDevice(net, type, x, y);
    setNet(next);
    setSel(next.devices[next.devices.length - 1]!.id);
    setTool("select");
  }

  function clickDevice(id: string) {
    if (tool === "delete") {
      setNet(removeDevice(net, id));
      if (sel === id) setSel(null);
      return;
    }
    if (tool === "cable") {
      if (!cableFrom) {
        setCableFrom(id);
        setMsg(t("Sasa bofya kifaa cha pili"));
        return;
      }
      const r = connect(net, cableFrom, id);
      if (r.error)
        setMsg(
          r.error === "same"
            ? t("Chagua kifaa kingine")
            : r.error === "wireless"
              ? t("Simu haina port ya kebo: iunganishe na Access Point (Wi-Fi)")
              : t("Hakuna port iliyo wazi kwenye kifaa hiki"),
        );
      else {
        setNet(r.net);
        setMsg(t("Kebo imeunganishwa"));
      }
      setCableFrom(null);
      return;
    }
    setSel(id);
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || tool !== "select" || !area.current) return;
    const b = area.current.getBoundingClientRect();
    const x = Math.min(96, Math.max(4, ((e.clientX - b.left) / b.width) * 100));
    const y = Math.min(93, Math.max(7, ((e.clientY - b.top) / b.height) * 100));
    d.moved = true;
    setNet((n) => ({ ...n, devices: n.devices.map((v) => (v.id === d.id ? { ...v, x, y } : v)) }));
  }

  const pos = (id: string) => {
    const d = dev(net, id);
    return d ? { x: d.x, y: d.y } : { x: 0, y: 0 };
  };
  const envelope = useMemo(() => {
    if (!anim) return null;
    const a = pos(anim.path[anim.k]!);
    const b = pos(anim.path[anim.k + 1]!);
    return { x: a.x + (b.x - a.x) * anim.t, y: a.y + (b.y - a.y) * anim.t };
  }, [anim, net]); // eslint-disable-line react-hooks/exhaustive-deps

  const info = SCENARIOS.find((s) => s.id === scen)!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-card">
        {(
          [
            ["pc", t("PC")],
            ["laptop", t("Laptop")],
            ["phone", t("Simu")],
            ["printer", t("Printer")],
            ["server", t("Server")],
            ["switch", t("Switch")],
            ["ap", t("Access Point")],
            ["router", t("Router")],
            ["cloud", "Internet"],
          ] as const
        ).map(([type, label]) => {
          const Icon = ICON[type];
          return (
            <Button
              key={type}
              type="button"
              size="sm"
              variant="outline"
              onClick={() => add(type)}
              title={`${t("Ongeza")} ${label}`}
            >
              <Plus className="h-3 w-3" />
              <Icon className="mr-1 h-4 w-4" /> {label}
            </Button>
          );
        })}
        <span className="mx-1 h-6 w-px bg-border" />
        {(
          [
            ["select", MousePointer2, t("Chagua / sogeza")],
            ["cable", Cable, t("Kebo")],
            ["delete", Trash2, t("Futa")],
          ] as const
        ).map(([id, Icon, label]) => (
          <Button
            key={id}
            type="button"
            size="sm"
            variant={tool === id ? "default" : "ghost"}
            onClick={() => {
              setTool(id);
              setCableFrom(null);
              setMsg(
                id === "cable"
                  ? t("Bofya kifaa cha kwanza")
                  : id === "delete"
                    ? t("Bofya kifaa au kebo kuifuta")
                    : "",
              );
            }}
          >
            <Icon className="mr-1 h-4 w-4" /> {label}
          </Button>
        ))}
        <span className="ml-auto flex min-w-0 max-w-full items-center gap-2">
          <NiceSelect
            value={scen}
            onChange={(e) => loadScenario(e.target.value as ScenarioId)}
            className="h-9 min-w-0 max-w-full flex-1 truncate rounded-lg border border-border bg-background px-2 text-sm"
            aria-label={t("Zoezi")}
          >
            {SCENARIOS.map((s) => (
              <option key={s.id} value={s.id}>
                {L(s.name)}
              </option>
            ))}
          </NiceSelect>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => loadScenario(scen)}
            title={t("Anza zoezi upya")}
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </span>
      </div>

      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-3 text-sm">
        <span className="font-semibold">{L(info.name)}: </span>
        {L(info.task)}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div
          ref={area}
          className={cn(
            "relative aspect-[16/10] w-full touch-none overflow-hidden rounded-3xl border border-border bg-card shadow-card",
            tool === "cable" && "cursor-crosshair",
          )}
          style={{
            backgroundImage: "radial-gradient(circle, var(--border) 1.2px, transparent 1.2px)",
            backgroundSize: "22px 22px",
          }}
          onPointerMove={onPointerMove}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
          onClick={(e) => {
            if (e.target === e.currentTarget && tool === "select") setSel(null);
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {net.links.map((l) => {
              const a = pos(l.a);
              const b = pos(l.b);
              const up = linkUp(net, l);
              const radio = isRadioLink(net, l);
              return (
                <g key={l.id}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={radio ? (up ? "#0891b2" : "#f59e0b") : up ? "#0f172a" : "#94a3b8"}
                    strokeWidth={2}
                    strokeDasharray={radio ? "1 4" : up ? undefined : "4 3"}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className={radio ? undefined : "dark:stroke-slate-300"}
                  />
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="transparent"
                    strokeWidth={14}
                    vectorEffect="non-scaling-stroke"
                    className={tool === "delete" ? "cursor-pointer" : ""}
                    onClick={() => tool === "delete" && setNet(removeLink(net, l.id))}
                  />
                </g>
              );
            })}
          </svg>
          {net.links.flatMap((l) =>
            (
              [
                [l.a, l.ai, l.b],
                [l.b, l.bi, l.a],
              ] as const
            ).map(([d0, port, d1]) => {
              const a = pos(d0);
              const b = pos(d1);
              const f = 0.22;
              const on = portUp(net, d0, port);
              return (
                <div
                  key={`${l.id}-${d0}`}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${a.x + (b.x - a.x) * f}%`, top: `${a.y + (b.y - a.y) * f}%` }}
                >
                  <span
                    className={cn(
                      "block h-2.5 w-2.5 rounded-full ring-2 ring-card",
                      on ? "bg-emerald-500" : "bg-red-500",
                    )}
                  />
                  <span className="absolute left-3 top-[-4px] whitespace-nowrap rounded bg-card/80 px-1 text-[9px] font-medium text-muted-foreground">
                    {port}
                  </span>
                </div>
              );
            }),
          )}
          {net.devices.map((d) => {
            const Icon = ICON[d.type];
            const ip = isHost(d) ? hostIface(d).ip : "";
            return (
              <button
                key={d.id}
                type="button"
                className={cn(
                  "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 rounded-xl p-1 outline-none",
                  sel === d.id && "ring-2 ring-primary",
                  cableFrom === d.id && "ring-2 ring-amber-500",
                )}
                style={{ left: `${d.x}%`, top: `${d.y}%` }}
                onPointerDown={(e) => {
                  if (tool !== "select") return;
                  (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                  drag.current = { id: d.id, moved: false };
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragged.current) {
                    dragged.current = false;
                    return;
                  }
                  clickDevice(d.id);
                }}
                onPointerUp={() => {
                  dragged.current = !!drag.current?.moved;
                  drag.current = null;
                }}
              >
                <span className="rounded-xl bg-card shadow-sm">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl",
                      TINT[d.type],
                    )}
                  >
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                </span>
                <span className="rounded bg-card/90 px-1 text-[11px] font-semibold leading-tight">
                  {d.name}
                </span>
                {ip && (
                  <span className="rounded bg-card/90 px-1 font-mono text-[9px] leading-tight text-muted-foreground">
                    {ip}
                  </span>
                )}
              </button>
            );
          })}
          {envelope && anim && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${envelope.x}%`, top: `${envelope.y}%` }}
            >
              <Mail
                className={cn("h-5 w-5 drop-shadow", anim.ok ? "text-emerald-600" : "text-red-600")}
              />
            </div>
          )}
          {msg && (
            <p className="absolute bottom-2 left-2 rounded-lg bg-card/95 px-2 py-1 text-xs font-medium shadow">
              {msg}
            </p>
          )}
          {net.devices.length === 0 && (
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted-foreground">
              {t("Eneo tupu. Ongeza vifaa kutoka kwenye toolbar.")}
            </p>
          )}
        </div>

        <aside className="min-w-0">
          {selected ? (
            <DevicePanel
              key={selected.id}
              d={selected}
              net={net}
              setNet={setNet}
              lines={term[selected.id] ?? []}
              setLines={(f) => setTerm((m) => ({ ...m, [selected.id]: f(m[selected.id] ?? []) }))}
              session={sess[selected.id] ?? { mode: "user" }}
              setSession={(s) => setSess((m) => ({ ...m, [selected.id]: s }))}
              onEvents={handleEvents}
            />
          ) : (
            <div className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground shadow-card">
              <p className="mb-2 font-semibold text-foreground">{t("Jinsi ya kutumia")}</p>
              <ul className="list-disc space-y-1.5 pl-4">
                <li>{t("Bofya kifaa kuona mipangilio yake, Command Prompt au CLI.")}</li>
                <li>
                  {t("Buruta kifaa kukisogeza. Taa za kijani = link iko up; nyekundu = down.")}
                </li>
                <li>
                  {t(
                    "Router mpya zina interfaces zilizozimwa (shutdown) kama Packet Tracer halisi.",
                  )}
                </li>
                <li>
                  {t("Bahasha inaonyesha packet ikisafiri: kijani imefika, nyekundu imekwama.")}
                </li>
                <li>
                  {t(
                    "Simu zinaunganishwa na Access Point kwa Wi-Fi (mstari wa vitone). Bluu = imeunganishwa; machungwa = SSID au password si sahihi.",
                  )}
                </li>
                <li>
                  {t(
                    "Internet ni ISP yako: weka router port 41.59.0.2/30, default route kwenda 41.59.0.1, na DNS 8.8.8.8.",
                  )}
                </li>
                <li>{t("Kazi yako inahifadhiwa kwenye browser hii.")}</li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function DevicePanel({
  d,
  net,
  setNet,
  lines,
  setLines,
  session,
  setSession,
  onEvents,
}: {
  d: Device;
  net: Net;
  setNet: (n: Net) => void;
  lines: string[];
  setLines: (f: (l: string[]) => string[]) => void;
  session: IosSession;
  setSession: (s: IosSession) => void;
  onEvents: (e: Events, from: Device) => void;
}) {
  const { t } = useI18n();
  const host = isHost(d);
  const [tab, setTab] = useState<"config" | "term" | "dns" | "wifi">(
    d.type === "router" ? "term" : "config",
  );
  const Icon = ICON[d.type];
  const tabs = (
    [
      [
        "config",
        Settings2,
        host
          ? t("IP Configuration")
          : d.type === "router"
            ? t("Interfaces")
            : d.type === "ap"
              ? "Wi-Fi"
              : d.type === "cloud"
                ? "ISP"
                : t("Ports"),
      ],
      d.type === "phone" ? (["wifi", Wifi, "Wi-Fi"] as const) : null,
      host || d.type === "router"
        ? (["term", TerminalIcon, host ? t("Command Prompt") : "CLI"] as const)
        : null,
      d.type === "server" ? (["dns", Server, "DNS"] as const) : null,
    ] as const
  ).filter(Boolean) as (readonly ["config" | "term" | "dns" | "wifi", LucideIcon, string])[];

  function run(line: string) {
    const prompt = host ? "C:\\>" : iosPrompt(d, session);
    if (line.trim().toLowerCase() === "cls" || line.trim().toLowerCase() === "clear") {
      setLines(() => []);
      return;
    }
    const r = host ? runHostCmd(net, d.id, line) : runIos(net, d.id, session, line);
    setNet(r.net);
    if (!host) setSession((r as ReturnType<typeof runIos>).session);
    setLines((l) => [...l, `${prompt}${line}`, ...r.out].slice(-400));
    onEvents(r.events, dev(r.net, d.id) ?? d);
  }

  return (
    <section className="flex flex-col rounded-2xl border border-border bg-card shadow-card">
      <div className="flex items-center gap-3 border-b border-border p-3">
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", TINT[d.type])}>
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <input
          value={d.name}
          onChange={(e) =>
            setNet(
              updateDevice(net, d.id, (x) => ({
                ...x,
                name: e.target.value.slice(0, 20) || x.name,
              })),
            )
          }
          className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1 font-display font-semibold hover:border-border focus:border-border focus:outline-none"
          aria-label={t("Jina la kifaa")}
        />
      </div>
      <div className="flex gap-1 border-b border-border p-1.5">
        {tabs.map(([id, TIcon, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold",
              tab === id ? "bg-secondary" : "text-muted-foreground hover:bg-secondary/60",
            )}
          >
            <TIcon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
      </div>
      <div className="p-3">
        {tab === "term" ? (
          <Terminal
            lines={lines}
            prompt={host ? "C:\\>" : iosPrompt(d, session)}
            onRun={run}
            hint={host ? t("Andika help kuona amri") : t("Andika ? kuona amri. Anza na enable")}
          />
        ) : tab === "dns" ? (
          <DnsEditor d={d} net={net} setNet={setNet} />
        ) : tab === "wifi" ? (
          <PhoneWifi d={d} net={net} setNet={setNet} />
        ) : d.type === "ap" ? (
          <ApConfig d={d} net={net} setNet={setNet} />
        ) : d.type === "cloud" ? (
          <CloudInfo d={d} net={net} />
        ) : host ? (
          <HostConfig d={d} net={net} setNet={setNet} />
        ) : d.type === "router" ? (
          <RouterConfig d={d} net={net} setNet={setNet} />
        ) : (
          <SwitchPorts d={d} net={net} />
        )}
      </div>
    </section>
  );
}

function Terminal({
  lines,
  prompt,
  onRun,
  hint,
}: {
  lines: string[];
  prompt: string;
  onRun: (l: string) => void;
  hint: string;
}) {
  const [v, setV] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines]);
  return (
    <div
      ref={box}
      className="h-[380px] overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11.5px] leading-relaxed text-slate-100"
      onClick={() => input.current?.focus()}
    >
      {lines.length === 0 && <p className="text-slate-500">{hint}</p>}
      {lines.map((l, k) => (
        <pre key={k} className={cn("whitespace-pre", l.startsWith("%") && "text-amber-300")}>
          {l || " "}
        </pre>
      ))}
      <form
        className="flex"
        onSubmit={(e) => {
          e.preventDefault();
          onRun(v);
          if (v.trim()) setHist((h) => [...h, v]);
          setHi(-1);
          setV("");
        }}
      >
        <span className="shrink-0 text-emerald-400">{prompt}</span>
        <input
          ref={input}
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && hist.length) {
              e.preventDefault();
              const n = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1);
              setHi(n);
              setV(hist[n]!);
            } else if (e.key === "ArrowDown" && hi >= 0) {
              e.preventDefault();
              const n = hi + 1;
              setHi(n >= hist.length ? -1 : n);
              setV(n >= hist.length ? "" : hist[n]!);
            }
          }}
          className="min-w-0 flex-1 bg-transparent pl-1 text-slate-100 outline-none"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="terminal"
        />
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  disabled,
  bad,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  bad?: boolean;
}) {
  return (
    <label className="block text-xs font-semibold text-muted-foreground">
      {label}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value.trim())}
        disabled={disabled}
        className={cn(
          "mt-1 h-9 w-full rounded-lg border bg-background px-2 font-mono text-sm text-foreground disabled:opacity-60",
          bad ? "border-red-500" : "border-border",
        )}
        inputMode="decimal"
        spellCheck={false}
      />
    </label>
  );
}

function HostConfig({ d, net, setNet }: { d: Device; net: Net; setNet: (n: Net) => void }) {
  const { t } = useI18n();
  const i = hostIface(d);
  const [f, setF] = useState({
    ip: i.ip,
    mask: i.mask || "255.255.255.0",
    gw: d.gateway,
    dns: d.dns,
  });
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  const save = () => {
    if (!d.dhcp) {
      if (!isIp(f.ip)) return setErr(t("IP address si sahihi"));
      if (!isMask(f.mask)) return setErr(t("Subnet mask si sahihi"));
      if (!isHostAddr(f.ip, f.mask)) return setErr(t("Hiyo ni anwani ya network au broadcast"));
      if (f.gw && !isIp(f.gw)) return setErr(t("Gateway si sahihi"));
      if (f.gw && !sameSubnet(f.ip, f.mask, f.gw))
        return setErr(t("Gateway lazima iwe kwenye mtandao mmoja na IP"));
    }
    if (f.dns && !isIp(f.dns)) return setErr(t("DNS si sahihi"));
    setErr("");
    setNet(
      updateDevice(net, d.id, (x) => {
        if (!x.dhcp) {
          x.ifaces[0]!.ip = f.ip;
          x.ifaces[0]!.mask = f.mask;
          x.gateway = f.gw;
        }
        x.dns = f.dns;
        return x;
      }),
    );
    setOk(true);
    setTimeout(() => setOk(false), 1500);
  };
  const toggle = (dhcp: boolean) => setNet(updateDevice(net, d.id, (x) => ({ ...x, dhcp })));
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-xs font-semibold">
        <button
          type="button"
          onClick={() => toggle(true)}
          className={cn("rounded-lg py-2", d.dhcp ? "bg-card shadow-sm" : "text-muted-foreground")}
        >
          DHCP
        </button>
        <button
          type="button"
          onClick={() => toggle(false)}
          className={cn("rounded-lg py-2", !d.dhcp ? "bg-card shadow-sm" : "text-muted-foreground")}
        >
          Static
        </button>
      </div>
      {d.dhcp && (
        <p className="text-xs text-muted-foreground">
          {t("IP inatoka DHCP. Fungua Command Prompt na uandike ipconfig /renew.")}
        </p>
      )}
      <Field
        label={t("IPv4 address")}
        value={d.dhcp ? i.ip : f.ip}
        onChange={(v) => setF({ ...f, ip: v })}
        disabled={d.dhcp}
        bad={!d.dhcp && !!f.ip && !isIp(f.ip)}
      />
      <Field
        label={t("Subnet mask")}
        value={d.dhcp ? i.mask : f.mask}
        onChange={(v) => setF({ ...f, mask: v })}
        disabled={d.dhcp}
        bad={!d.dhcp && !!f.mask && !isMask(f.mask)}
      />
      <Field
        label={t("Default gateway")}
        value={d.dhcp ? d.gateway : f.gw}
        onChange={(v) => setF({ ...f, gw: v })}
        disabled={d.dhcp}
      />
      <Field
        label={t("DNS server")}
        value={d.dhcp ? d.dns : f.dns}
        onChange={(v) => setF({ ...f, dns: v })}
        disabled={d.dhcp}
      />
      <p className="font-mono text-[11px] text-muted-foreground">MAC {i.mac}</p>
      {err && <p className="text-xs font-medium text-red-600">{err}</p>}
      {!d.dhcp && (
        <Button type="button" size="sm" onClick={save}>
          {ok ? t("Imehifadhiwa ✓") : t("Hifadhi")}
        </Button>
      )}
    </div>
  );
}

function RouterConfig({ d, net, setNet }: { d: Device; net: Net; setNet: (n: Net) => void }) {
  const { t } = useI18n();
  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-muted-foreground">
        {t("Unaweza kusanidi hapa au kwa CLI (inapendekezwa — ndivyo kazini).")}
      </p>
      {d.ifaces.map((i) => (
        <IfaceRow key={i.name} d={d} name={i.name} net={net} setNet={setNet} />
      ))}
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t("Static routes")}
        </p>
        {d.routes.length ? (
          <ul className="space-y-1 font-mono text-xs">
            {d.routes.map((r, k) => (
              <li
                key={k}
                className="flex items-center justify-between rounded-lg bg-secondary px-2 py-1"
              >
                {r.net} {r.mask} via {r.via}
                <button
                  type="button"
                  onClick={() =>
                    setNet(
                      updateDevice(net, d.id, (x) => ({
                        ...x,
                        routes: x.routes.filter((_, j) => j !== k),
                      })),
                    )
                  }
                  aria-label={t("Futa")}
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">
            {t("Hakuna. Tumia CLI: ip route <network> <mask> <next-hop>")}
          </p>
        )}
      </div>
      {d.pools.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            DHCP pools
          </p>
          <ul className="space-y-1 font-mono text-xs">
            {d.pools.map((p) => (
              <li key={p.name} className="rounded-lg bg-secondary px-2 py-1">
                {p.name}: {p.net || "?"} {p.mask} gw {p.gw || "?"} dns {p.dns || "-"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function IfaceRow({
  d,
  name,
  net,
  setNet,
}: {
  d: Device;
  name: string;
  net: Net;
  setNet: (n: Net) => void;
}) {
  const { t } = useI18n();
  const i = d.ifaces.find((x) => x.name === name)!;
  const [ip, setIp] = useState(i.ip);
  const [mask, setMask] = useState(i.mask || "255.255.255.0");
  const p = peer(net, d.id, name);
  const up = portUp(net, d.id, name);
  const valid = (!ip && !mask) || (isIp(ip) && isMask(mask) && isHostAddr(ip, mask));
  return (
    <div className="rounded-xl border border-border p-2">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold">
          {name}{" "}
          <span
            className={cn(
              "ml-1 inline-block h-2 w-2 rounded-full",
              up ? "bg-emerald-500" : "bg-red-500",
            )}
          />
        </span>
        <span className="truncate text-[11px] text-muted-foreground">
          {p ? `→ ${dev(net, p.dev)?.name} ${p.iface}` : t("Haijaunganishwa")}
        </span>
      </div>
      <div className="grid grid-cols-[1fr_1fr_auto] gap-1.5">
        <input
          value={ip}
          onChange={(e) => setIp(e.target.value.trim())}
          placeholder="IP"
          className={cn(
            "h-8 rounded-md border bg-background px-1.5 font-mono text-xs",
            ip && !valid ? "border-red-500" : "border-border",
          )}
        />
        <input
          value={mask}
          onChange={(e) => setMask(e.target.value.trim())}
          placeholder="Mask"
          className="h-8 rounded-md border border-border bg-background px-1.5 font-mono text-xs"
        />
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 px-2 text-xs"
          disabled={!valid}
          onClick={() =>
            setNet(
              updateDevice(net, d.id, (x) => {
                const j = x.ifaces.find((y) => y.name === name)!;
                j.ip = ip;
                j.mask = ip ? mask : "";
                return x;
              }),
            )
          }
        >
          {t("Weka")}
        </Button>
      </div>
      <label className="mt-1.5 flex items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={i.up}
          onChange={(e) =>
            setNet(
              updateDevice(net, d.id, (x) => {
                x.ifaces.find((y) => y.name === name)!.up = e.target.checked;
                return x;
              }),
            )
          }
          className="accent-[var(--primary)]"
        />
        {t("Port On (no shutdown)")}
      </label>
    </div>
  );
}

function SwitchPorts({ d, net }: { d: Device; net: Net }) {
  const { t } = useI18n();
  return (
    <div className="space-y-2 text-sm">
      <p className="text-xs text-muted-foreground">
        {t(
          "Switch hii haihitaji kusanidiwa: inajifunza MAC addresses na kupeleka frames kwenye port sahihi.",
        )}
      </p>
      <ul className="grid grid-cols-1 gap-1">
        {d.ifaces.map((i) => {
          const p = peer(net, d.id, i.name);
          const up = portUp(net, d.id, i.name);
          return (
            <li
              key={i.name}
              className="flex items-center justify-between rounded-lg bg-secondary/60 px-2 py-1 font-mono text-xs"
            >
              <span>
                <span
                  className={cn(
                    "mr-2 inline-block h-2 w-2 rounded-full",
                    p ? (up ? "bg-emerald-500" : "bg-amber-500") : "bg-slate-400",
                  )}
                />
                {i.name}
              </span>
              <span className="text-muted-foreground">
                {p ? `${dev(net, p.dev)?.name} ${p.iface}` : "—"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DnsEditor({ d, net, setNet }: { d: Device; net: Net; setNet: (n: Net) => void }) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [ip, setIp] = useState("");
  const add = () => {
    if (!name || !isIp(ip)) return;
    setNet(
      updateDevice(net, d.id, (x) => ({
        ...x,
        records: [...x.records.filter((r) => r.name !== name), { name: name.toLowerCase(), ip }],
      })),
    );
    setName("");
    setIp("");
  };
  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-muted-foreground">
        {t(
          "Huduma ya DNS: jina → IP. Kompyuta zinazotumia server hii kama DNS zinaweza ku-ping kwa jina.",
        )}
      </p>
      <ul className="space-y-1 font-mono text-xs">
        {d.records.map((r) => (
          <li
            key={r.name}
            className="flex items-center justify-between rounded-lg bg-secondary px-2 py-1"
          >
            {r.name} → {r.ip}
            <button
              type="button"
              onClick={() =>
                setNet(
                  updateDevice(net, d.id, (x) => ({
                    ...x,
                    records: x.records.filter((y) => y.name !== r.name),
                  })),
                )
              }
              aria-label={t("Futa")}
            >
              <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-[1fr_1fr_auto] gap-1.5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value.trim())}
          placeholder="www.example.tz"
          className="h-8 rounded-md border border-border bg-background px-1.5 font-mono text-xs"
        />
        <input
          value={ip}
          onChange={(e) => setIp(e.target.value.trim())}
          placeholder="192.168.1.5"
          className="h-8 rounded-md border border-border bg-background px-1.5 font-mono text-xs"
        />
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 px-2 text-xs"
          onClick={add}
          disabled={!name || !isIp(ip)}
        >
          {t("Ongeza")}
        </Button>
      </div>
    </div>
  );
}

function PhoneWifi({ d, net, setNet }: { d: Device; net: Net; setNet: (n: Net) => void }) {
  const { t } = useI18n();
  const [ssid, setSsid] = useState(d.wifi?.ssid ?? "");
  const [pass, setPass] = useState(d.wifi?.pass ?? "");
  const l = net.links.find((x) => x.a === d.id || x.b === d.id);
  const ap = l ? dev(net, l.a === d.id ? l.b : l.a) : undefined;
  const problem = l ? wifiProblem(net, l) : null;
  const save = () =>
    setNet(updateDevice(net, d.id, (x) => ({ ...x, wifi: { ssid: ssid.trim(), pass } })));
  return (
    <div className="space-y-3 text-sm">
      {!l ? (
        <p className="rounded-lg bg-amber-500/10 p-2 text-xs text-amber-800 dark:text-amber-300">
          {t("Simu hii haiko karibu na Access Point. Tumia Kebo kuiunganisha na AP kwanza.")}
        </p>
      ) : (
        <p
          className={cn(
            "rounded-lg p-2 text-xs font-medium",
            problem
              ? "bg-amber-500/10 text-amber-800 dark:text-amber-300"
              : "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
          )}
        >
          {problem === "ssid"
            ? t("Haijaunganishwa: mtandao (SSID) haupatikani.")
            : problem === "password"
              ? t("Haijaunganishwa: password si sahihi.")
              : `${t("Imeunganishwa na")} ${ap?.name} (${ap?.wifi?.ssid})`}
        </p>
      )}
      {ap?.wifi && (
        <button
          type="button"
          onClick={() => setSsid(ap.wifi!.ssid)}
          className="flex w-full items-center gap-2 rounded-lg border border-border px-2 py-1.5 text-left text-xs hover:bg-secondary"
        >
          <Wifi className="h-4 w-4 text-cyan-600" aria-hidden />
          <span className="flex-1 font-medium">{ap.wifi.ssid}</span>
          <span className="text-muted-foreground">{t("bofya kuchagua")}</span>
        </button>
      )}
      <Field label="SSID" value={ssid} onChange={setSsid} />
      <Field label={t("Password")} value={pass} onChange={setPass} />
      <Button type="button" size="sm" onClick={save}>
        {t("Unganisha")}
      </Button>
      <p className="text-xs text-muted-foreground">
        {t("Baada ya kuunganishwa: Command Prompt → ipconfig /renew ili kupata IP.")}
      </p>
    </div>
  );
}

function ApConfig({ d, net, setNet }: { d: Device; net: Net; setNet: (n: Net) => void }) {
  const { t } = useI18n();
  const [ssid, setSsid] = useState(d.wifi?.ssid ?? "");
  const [pass, setPass] = useState(d.wifi?.pass ?? "");
  const [err, setErr] = useState("");
  const save = () => {
    if (!ssid.trim()) return setErr(t("Weka jina la mtandao (SSID)"));
    if (pass.length < 8) return setErr(t("Password ya WPA2 iwe na herufi 8 au zaidi"));
    setErr("");
    setNet(updateDevice(net, d.id, (x) => ({ ...x, wifi: { ssid: ssid.trim(), pass } })));
  };
  const clients = net.links.filter((l) => (l.a === d.id || l.b === d.id) && isRadioLink(net, l));
  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-muted-foreground">
        {t(
          "Access Point inaunganisha simu kwenye LAN kwa Wi-Fi (WPA2). Port Gi0 inaenda kwenye switch au router.",
        )}
      </p>
      <Field label="SSID" value={ssid} onChange={setSsid} />
      <Field label={t("Password (WPA2)")} value={pass} onChange={setPass} />
      {err && <p className="text-xs font-medium text-red-600">{err}</p>}
      <Button type="button" size="sm" onClick={save}>
        {t("Hifadhi")}
      </Button>
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t("Vifaa vya Wi-Fi")} ({clients.filter((l) => linkUp(net, l)).length}/{clients.length})
        </p>
        <ul className="space-y-1">
          {clients.map((l) => {
            const other = dev(net, l.a === d.id ? l.b : l.a);
            const p = wifiProblem(net, l);
            return (
              <li
                key={l.id}
                className="flex items-center justify-between rounded-lg bg-secondary/60 px-2 py-1 text-xs"
              >
                <span>{other?.name}</span>
                <span className={p ? "text-amber-600" : "text-emerald-600"}>
                  {p === "ssid"
                    ? t("SSID tofauti")
                    : p === "password"
                      ? t("password si sahihi")
                      : t("imeunganishwa")}
                </span>
              </li>
            );
          })}
          {clients.length === 0 && <li className="text-xs text-muted-foreground">—</li>}
        </ul>
      </div>
      <SwitchPorts d={d} net={net} />
    </div>
  );
}

function CloudInfo({ d, net }: { d: Device; net: Net }) {
  const { t } = useI18n();
  const up = portUp(net, d.id, "Eth0");
  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs text-muted-foreground">
        {t(
          "Hii ni ISP (mtoa huduma wa Internet). Imekupa anwani ya umma kwa router yako na inajibu DNS na tovuti za Internet.",
        )}
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl bg-secondary/60 p-3 font-mono text-xs">
        <dt className="text-muted-foreground">{t("Gateway ya ISP")}</dt>
        <dd>
          {INTERNET.ip}/30{" "}
          <span className={up ? "text-emerald-600" : "text-red-600"}>{up ? "● up" : "● down"}</span>
        </dd>
        <dt className="text-muted-foreground">{t("IP ya router yako")}</dt>
        <dd>{INTERNET.customer} 255.255.255.252</dd>
        <dt className="text-muted-foreground">DNS</dt>
        <dd>{INTERNET.dns}</dd>
      </dl>
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t("Tovuti zinazopatikana")}
        </p>
        <ul className="space-y-1 font-mono text-xs">
          {d.records.map((r) => (
            <li key={r.name} className="flex justify-between rounded-lg bg-secondary/60 px-2 py-1">
              <span>{r.name}</span>
              <span className="text-muted-foreground">{r.ip}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-xs text-muted-foreground">
        {t(
          "Kumbuka: kwenye mtandao halisi router hufanya NAT ili IP binafsi zitoke kwa IP moja ya umma. Hapa NAT imerahisishwa.",
        )}
      </p>
    </div>
  );
}
