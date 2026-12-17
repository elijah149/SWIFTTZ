import { describe, expect, it } from "vitest";
import {
  BAND_COLOURS,
  batteryBackup,
  convertBase,
  evaluate,
  ledResistor,
  nextE12,
  rcTime,
  resistorValue,
  solveOhm,
  subnet,
  voltageDivider,
  withPrefix,
} from "@/lib/library-tools";

const band = (key: string) => BAND_COLOURS.find((b) => b.key === key)!;

describe("scientific calculator", () => {
  it("respects precedence, powers and parentheses", () => {
    expect(evaluate("2 + 3 * 4")).toBe(14);
    expect(evaluate("(2 + 3) * 4")).toBe(20);
    expect(evaluate("2^3^2")).toBe(512);
    expect(evaluate("-2^2")).toBe(-4);
    expect(evaluate("50%")).toBe(0.5);
    expect(evaluate("2pi")).toBeCloseTo(2 * Math.PI);
  });
  it("uses degrees by default and radians when asked", () => {
    expect(evaluate("sin 30")).toBeCloseTo(0.5);
    expect(evaluate("cos(pi)", false)).toBeCloseTo(-1);
    expect(evaluate("sqrt(16) + log(1000) + ln(e)")).toBeCloseTo(8);
  });
  it("rejects bad input instead of running it", () => {
    expect(() => evaluate("alert(1)")).toThrow();
    expect(() => evaluate("2 +")).toThrow();
    expect(() => evaluate("1/0")).toThrow();
  });
});

describe("electronics helpers", () => {
  it("solves Ohm's law from any two values", () => {
    expect(solveOhm({ v: 12, r: 6 })).toEqual({ v: 12, i: 2, r: 6, p: 24 });
    const r = solveOhm({ p: 100, r: 4 })!;
    expect(r.v).toBeCloseTo(20);
    expect(r.i).toBeCloseTo(5);
    expect(solveOhm({ v: 5 })).toBeNull();
  });
  it("reads resistor colour bands", () => {
    expect(resistorValue([band("brown"), band("black")], band("red"), band("gold"))).toEqual({
      ohms: 1000,
      tolerance: 5,
    });
    expect(resistorValue([band("yellow"), band("violet")], band("brown"), band("gold"))?.ohms).toBe(
      470,
    );
  });
  it("computes divider, LED resistor, RC and battery time", () => {
    expect(voltageDivider(12, 10_000, 10_000)).toBe(6);
    expect(ledResistor(5, 2, 20).r).toBeCloseTo(150);
    expect(nextE12(150)).toBe(150);
    expect(nextE12(160)).toBe(180);
    expect(rcTime(1000, 1e-6).tau).toBeCloseTo(0.001);
    expect(batteryBackup(100, 12, 120, 50, 100).hours).toBeCloseTo(5);
    expect(withPrefix(4700, "Ω")).toBe("4.7 kΩ");
  });
});

describe("network and number helpers", () => {
  it("calculates an IPv4 subnet", () => {
    expect(subnet("192.168.1.130", 26)).toMatchObject({
      network: "192.168.1.128",
      broadcast: "192.168.1.191",
      mask: "255.255.255.192",
      hosts: 62,
    });
    expect(subnet("300.1.1.1", 24)).toBeNull();
  });
  it("converts between bases", () => {
    expect(convertBase("255", 10)).toEqual({ bin: "11111111", oct: "377", dec: "255", hex: "FF" });
    expect(convertBase("1010", 2)?.dec).toBe("10");
    expect(convertBase("12", 2)).toBeNull();
  });
});
