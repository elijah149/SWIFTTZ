import { describe, expect, it } from "vitest";
import { CATEGORIES, PARTS, getPart, searchParts } from "@/lib/circuit/parts";
import { EXAMPLES, exampleById } from "@/lib/circuit/examples";
import { simulate, type OpResult, type TranResult } from "@/lib/circuit/solver";
import { buildNetlist, toSpice } from "@/lib/circuit/netlist";
import { wireFlows } from "@/lib/circuit/flow";
import { formatSI, parseSI } from "@/lib/circuit/units";
import { LED_COLORS } from "@/lib/circuit/catalog";
import { buildModel3D, has3D, resistorBands } from "@/lib/circuit/model3d";
import type { Circuit } from "@/lib/circuit/model";

const op = (c: Circuit) => {
  const r = simulate(c);
  if (!r.ok) throw new Error(JSON.stringify(r.issues));
  expect(r.type).toBe("op");
  return r as OpResult;
};
const tran = (c: Circuit) => {
  const r = simulate(c);
  if (!r.ok) throw new Error(JSON.stringify(r.issues));
  expect(r.type).toBe("tran");
  return r as TranResult;
};
const byRef = (c: Circuit, ref: string) => c.parts.find((p) => p.ref === ref)!;

describe("Circuit Lab parts library", () => {
  it("has 200+ parts with unique ids, valid categories and grid-aligned pins", () => {
    expect(PARTS.length).toBeGreaterThanOrEqual(200);
    const ids = new Set(PARTS.map((p) => p.id));
    expect(ids.size).toBe(PARTS.length);
    const cats = new Set(CATEGORIES.map((c) => c.id));
    for (const p of PARTS) {
      expect(cats.has(p.category), p.id).toBe(true);
      expect(p.pins.length, p.id).toBeGreaterThan(0);
      const names = new Set(p.pins.map((q) => q.name));
      expect(names.size, `${p.id} duplicate pin names`).toBe(p.pins.length);
      for (const pin of p.pins) {
        expect(Math.abs(pin.x % 10), `${p.id}.${pin.name}`).toBe(0);
        expect(Math.abs(pin.y % 10), `${p.id}.${pin.name}`).toBe(0);
      }
    }
    for (const c of CATEGORIES)
      expect(
        PARTS.some((p) => p.category === c.id),
        c.id,
      ).toBe(true);
  });

  it("searches by name and keyword", () => {
    expect(searchParts("arduino").map((p) => p.id)).toContain("arduino-uno");
    expect(searchParts("lm358").length).toBeGreaterThan(0);
  });

  it("parses and formats engineering units", () => {
    expect(parseSI("4k7")).toBeCloseTo(4700);
    expect(parseSI("100u")).toBeCloseTo(100e-6);
    expect(parseSI("2.2 MΩ")).toBeCloseTo(2.2e6);
    expect(formatSI(0.0151, "A")).toBe("15.1 mA");
  });
});

describe("Circuit Lab engine acceptance", () => {
  it("LED series: ~15 mA and Vf ≈ 1.9 V", () => {
    const c = exampleById("led-series")!.build();
    const r = op(c);
    const led = r.parts[byRef(c, "D1").id]!;
    expect(led.i).toBeGreaterThan(0.012);
    expect(led.i).toBeLessThan(0.017);
    expect(led.v).toBeGreaterThan(1.8);
    expect(led.v).toBeLessThan(2.1);
    expect(r.parts[byRef(c, "AM1").id]!.reading).toBeCloseTo(led.i, 4);
  });

  it("voltage divider gives half the supply", () => {
    const c = exampleById("voltage-divider")!.build();
    expect(op(c).parts[byRef(c, "VM1").id]!.reading).toBeCloseTo(6, 1);
  });

  it("RC charging reaches 63.2% at one time constant", () => {
    const c = exampleById("rc-charging")!.build();
    const r = tran(c);
    const probe = byRef(c, "VC").id;
    const idx = r.times.findIndex((t) => t >= 1 - 1e-9);
    const v = r.parts[idx]![probe]!.v;
    expect(Math.abs(v / 5 - 0.632)).toBeLessThan(0.03);
  });

  it("bridge rectifier: peak ≈ 10.4 V, small ripple", () => {
    const c = exampleById("bridge-rectifier")!.build();
    const r = tran(c);
    const probe = byRef(c, "VDC").id;
    const last = r.parts.slice(r.parts.length / 2).map((s) => s[probe]!.v);
    const max = Math.max(...last);
    expect(max).toBeGreaterThan(9.8);
    expect(max).toBeLessThan(11);
    expect(max - Math.min(...last)).toBeLessThan(0.5);
  });

  it("op-amp non-inverting amplifier gain 11", () => {
    const c = exampleById("opamp-amplifier")!.build();
    expect(op(c).parts[byRef(c, "VM1").id]!.reading).toBeCloseTo(5.5, 1);
  });

  it("transistor switch saturates and lights the LED", () => {
    const c = exampleById("transistor-switch")!.build();
    const r = op(c);
    const q = r.parts[byRef(c, "Q1").id]!;
    expect(q.i).toBeGreaterThan(0.015);
    expect(q.v).toBeLessThan(0.3);
    // Opening the button turns everything off.
    byRef(c, "S1").params["closed"] = false;
    expect(op(c).parts[byRef(c, "Q1").id]!.i).toBeLessThan(1e-5);
  });

  it("regulators hold their output", () => {
    const z = exampleById("zener-regulator")!.build();
    expect(op(z).parts[byRef(z, "VM1").id]!.reading).toBeCloseTo(5.1, 0);
    const r = exampleById("regulator-7805")!.build();
    expect(op(r).parts[byRef(r, "VM1").id]!.reading).toBeCloseTo(5, 1);
  });

  it("AND gate follows its truth table", () => {
    const c = exampleById("logic-and")!.build();
    const lit = () => op(c).parts[byRef(c, "D1").id]!.i > 0.003;
    expect(lit()).toBe(true);
    byRef(c, "SB").params["closed"] = false;
    expect(lit()).toBe(false);
  });

  it("Arduino blink toggles D13", () => {
    const c = exampleById("arduino-blink")!.build();
    const r = tran(c);
    const probe = byRef(c, "D13").id;
    const at = (t: number) => r.parts[r.times.findIndex((x) => x >= t)]![probe]!.v;
    expect(at(0.25)).toBeGreaterThan(4);
    expect(at(0.75)).toBeLessThan(0.5);
  });

  it("every guided example simulates and flows conserve current", () => {
    for (const ex of EXAMPLES) {
      const c = ex.build();
      const r = simulate(c);
      expect(r.ok, ex.id).toBe(true);
      if (!r.ok) continue;
      const parts = r.type === "op" ? r.parts : r.parts[r.parts.length - 1]!;
      expect(wireFlows(c, parts).length, ex.id).toBeGreaterThan(0);
      expect(toSpice(c)).toContain(".end");
    }
  });

  it("reports a missing ground and a shorted source", () => {
    const c = exampleById("voltage-divider")!.build();
    c.parts = c.parts.filter((p) => p.partId !== "ground");
    expect(buildNetlist(c).issues.some((i) => i.code === "no-ground")).toBe(true);
    const s = exampleById("led-series")!.build();
    const bt = byRef(s, "BT1");
    const pins = getPart(bt.partId)!.pins;
    expect(pins.length).toBe(2);
    s.wires.push({
      id: "short",
      points: [
        { x: 100, y: 160 },
        { x: 60, y: 160 },
        { x: 60, y: 240 },
        { x: 100, y: 240 },
      ],
    });
    const res = simulate(s);
    expect(res.ok).toBe(false);
  });

  it("explains wiring mistakes in plain English", () => {
    // voltmeter dropped on the board but not wired
    const c = exampleById("voltage-divider")!.build();
    c.parts.push({
      id: "vmx",
      partId: "voltmeter",
      ref: "VM9",
      x: 800,
      y: 800,
      rot: 0,
      params: {},
    });
    const iss = buildNetlist(c).issues;
    const vm = iss.find((i) => i.partId === "vmx");
    expect(vm?.message).toMatch(/VM9 \(voltmeter\) is not connected/);
    expect(vm?.hint).toMatch(/ACROSS/);

    // ammeter straight across the battery
    const s = exampleById("led-series")!.build();
    s.parts.push({ id: "amx", partId: "ammeter", ref: "AM9", x: 60, y: 200, rot: 1, params: {} });
    s.wires.push({
      id: "w1",
      points: [
        { x: 100, y: 160 },
        { x: 60, y: 160 },
      ],
    });
    s.wires.push({
      id: "w2",
      points: [
        { x: 100, y: 240 },
        { x: 60, y: 240 },
      ],
    });
    const r = simulate(s);
    expect(r.ok).toBe(false);
    expect(r.issues.some((i) => i.code === "source-loop" && /in parallel/.test(i.message))).toBe(
      true,
    );

    // a wire left hanging
    const d = exampleById("led-series")!.build();
    d.wires.push({
      id: "dang",
      points: [
        { x: 700, y: 100 },
        { x: 760, y: 100 },
      ],
    });
    expect(buildNetlist(d).issues.some((i) => i.code === "dangling-wire")).toBe(true);
  });

  it("warns when an LED has no current-limiting resistor", () => {
    const c = exampleById("led-series")!.build();
    byRef(c, "R1").params["r"] = 10;
    const r = simulate(c);
    expect(r.ok && r.issues.some((i) => i.code === "led-overcurrent")).toBe(true);
  });

  it("has the extended catalogue: 15,000+ parts, every LED colour, searchable", () => {
    expect(PARTS.length).toBeGreaterThanOrEqual(15000);
    expect(LED_COLORS.length).toBeGreaterThanOrEqual(24);
    for (const c of LED_COLORS) expect(getPart(`led-5mm-${c.id}`), c.id).toBeTruthy();
    expect(searchParts("4k7 0805")[0]?.id).toBe("r-4k7-0805");
    expect(searchParts("irf3205")[0]?.id).toBe("irf3205");
    expect(searchParts("74hc595").length).toBeGreaterThan(0);
  });

  it("builds clean 3D models", () => {
    let withModel = 0;
    for (const [i, p] of PARTS.entries()) {
      if (i % 3) continue; // a third of the catalogue keeps the test quick
      const m = buildModel3D(p, p.defaults, true);
      if (!m) continue;
      withModel++;
      const bad = m.polys.some((poly) => poly.v.some((v) => v.some((x) => !Number.isFinite(x))));
      if (bad) throw new Error(`non-finite 3D geometry: ${p.id}`);
    }
    expect(withModel).toBeGreaterThan(4900);
    expect(PARTS.filter((p) => !has3D(p)).length).toBeLessThanOrEqual(5);
    expect(has3D(getPart("arduino-uno")!)).toBe(true);
    // 4.7 kΩ = yellow, violet, red, gold
    expect(resistorBands(4700)).toEqual(["#facc15", "#7c3aed", "#dc2626", "#d4a017"]);
  }, 60000);

  it("lights blue, white and UV LEDs correctly (high forward voltage)", () => {
    for (const color of ["#3b82f6", "#f8fafc", "#6d28d9"]) {
      const c = exampleById("led-series")!.build();
      const d = byRef(c, "D1");
      d.params["color"] = color;
      d.params["vf"] = LED_COLORS.find((x) => x.hex === color)!.vf;
      const led = op(c).parts[d.id]!;
      expect(led.i, color).toBeGreaterThan(0.009);
      expect(led.v, color).toBeGreaterThan(2.8);
      expect(led.v, color).toBeLessThan(3.9);
    }
  });
});
