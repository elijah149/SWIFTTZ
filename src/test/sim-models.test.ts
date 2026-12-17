import { describe, expect, it } from "vitest";
import { gate, GATES, rcTrace, simulateSolar, solveCircuit } from "@/lib/sim-models";

describe("circuit", () => {
  it("series LED current follows (V - Vf) / R", () => {
    const s = solveCircuit({ mode: "series", V: 9, R1: 470, R2: 220, closed: true, ledOk: true });
    expect(s.iLed).toBeCloseTo(7 / 690, 6);
    expect(s.vR1 + s.vR2 + s.vLed).toBeCloseTo(9, 6);
    expect(s.burns).toBe(false);
  });
  it("burns without enough resistance and does nothing when open", () => {
    expect(
      solveCircuit({ mode: "series", V: 9, R1: 0, R2: 0, closed: true, ledOk: true }).burns,
    ).toBe(true);
    expect(
      solveCircuit({ mode: "series", V: 9, R1: 100, R2: 100, closed: false, ledOk: true }).iTotal,
    ).toBe(0);
  });
  it("parallel branches add up", () => {
    const s = solveCircuit({
      mode: "parallel",
      V: 5,
      R1: 330,
      R2: 1000,
      closed: true,
      ledOk: true,
    });
    expect(s.iTotal).toBeCloseTo(3 / 330 + 5 / 1000, 6);
    expect(s.vR2).toBe(5);
  });
});

describe("rc", () => {
  it("reaches ~63% after one tau", () => {
    const { pts, tau } = rcTrace(1000, 1e-6, 50, 1, 2000);
    const at = pts.find((p) => p.t >= tau)!;
    expect(at.vc / 5).toBeGreaterThan(0.6);
    expect(at.vc / 5).toBeLessThan(0.66);
  });
});

describe("logic", () => {
  it("truth tables", () => {
    const row = (g: (typeof GATES)[number]) => [
      gate(g, false, false),
      gate(g, false, true),
      gate(g, true, false),
      gate(g, true, true),
    ];
    expect(row("AND")).toEqual([false, false, false, true]);
    expect(row("XOR")).toEqual([false, true, true, false]);
    expect(row("NAND")).toEqual([true, true, true, false]);
  });
});

describe("solar", () => {
  it("a big system has no outage; a tiny one does", () => {
    const loads = [
      { id: "tv", watts: 60, from: 19, to: 23 },
      { id: "fridge", watts: 80, from: 0, to: 24, duty: 0.4 },
    ];
    const big = simulateSolar({
      panelW: 800,
      sunHours: 5,
      batteryAh: 200,
      chemistry: "lifepo4",
      startSoc: 0.8,
      loads,
    });
    expect(big.outageH).toBe(0);
    const tiny = simulateSolar({
      panelW: 50,
      sunHours: 4,
      batteryAh: 20,
      chemistry: "lead",
      startSoc: 0.6,
      loads,
    });
    expect(tiny.outageH).toBeGreaterThan(0);
    expect(big.made).toBeCloseTo(800 * 5 * 0.8, -1);
  });
});
