import { describe, expect, it } from "vitest";
import { format, readMeter, setting, type MeterInput } from "@/lib/sim-meter";

const base: MeterInput = {
  dial: "dcv-20",
  jack: "v",
  target: "bat9",
  hook: "across",
  reversed: false,
  fuseOk: true,
};
const read = (p: Partial<MeterInput>) => readMeter({ ...base, ...p });

describe("multimeter", () => {
  it("formats like a 3½-digit display", () => {
    expect(format(setting("dcv-20"), 9.42)).toBe("9.42");
    expect(format(setting("dcv-2"), 9.42)).toBe("OL");
    expect(format(setting("dcv-200"), 9.42)).toBe("9.4");
    expect(format(setting("ohm-20k"), 4683)).toBe("4.68");
    expect(format(setting("dca-200m"), 0.0151)).toBe("15.1");
  });
  it("measures DC voltage with range, polarity and AC/DC mistakes", () => {
    expect(read({}).display).toBe("9.42");
    expect(read({ reversed: true }).display).toBe("-9.42");
    expect(read({ dial: "dcv-2" }).display).toBe("OL");
    expect(read({ target: "mains", dial: "dcv-600" }).display).toBe("0");
    expect(read({ target: "mains", dial: "acv-600" }).display).toBe("231");
    expect(read({ target: "mains", dial: "acv-200" }).display).toBe("OL");
  });
  it("teaches the dangerous mistakes", () => {
    expect(read({ jack: "ma", dial: "dca-200m" }).event).toBe("fuse");
    expect(read({ target: "mains", jack: "a10", dial: "dca-10" }).event).toBe("danger");
    expect(read({ target: "mains", dial: "ohm-2k" }).event).toBe("danger");
    expect(read({ target: "circuit", dial: "ohm-2k" }).event).toBe("live-ohm");
    expect(
      read({ jack: "ma", dial: "dca-200m", fuseOk: false, target: "circuit", hook: "series" })
        .display,
    ).toBe("0.0");
  });
  it("measures current in series and voltage across", () => {
    const i = read({ target: "circuit", hook: "series", jack: "ma", dial: "dca-200m" });
    expect(i).toMatchObject({ display: "15.1", ledOn: true, event: null });
    expect(read({ target: "circuit", hook: "series", jack: "ma", dial: "dca-20m" }).display).toBe(
      "15.10",
    );
    expect(read({ target: "circuit", hook: "across", dial: "dcv-20" }).display).toBe("7.10");
    expect(read({ target: "circuit", hook: "series", dial: "dcv-20" }).ledOn).toBe(false);
  });
  it("resistance, continuity and diode tests", () => {
    expect(read({ target: "r4k7", dial: "ohm-20k" }).display).toBe("4.68");
    expect(read({ target: "r4k7", dial: "ohm-2k" }).display).toBe("OL");
    expect(read({ target: "r220", dial: "ohm-200" }).display).toBe("OL");
    expect(read({ target: "r220", dial: "ohm-2k" }).display).toBe("0.219");
    expect(read({ target: "wire", dial: "cont" }).beep).toBe(true);
    expect(read({ target: "fuse", dial: "cont" })).toMatchObject({ beep: false, display: "OL" });
    expect(read({ target: "led", dial: "diode" }).display).toBe("1.820");
    expect(read({ target: "led", dial: "diode", reversed: true }).display).toBe("OL");
  });
});

describe("new parts: capacitors, sensors and sources", () => {
  const base = { jack: "v" as const, hook: "across" as const, reversed: false, fuseOk: true };
  it("measures capacitors on the F range and spots the bad one", async () => {
    const { readMeter } = await import("@/lib/sim-meter");
    expect(readMeter({ ...base, dial: "cap-200n", target: "cap104" }).display).toBe("98.6");
    expect(readMeter({ ...base, dial: "cap-200u", target: "cap100u" }).display).toBe("96.4");
    expect(readMeter({ ...base, dial: "cap-2u", target: "cap100u" }).display).toBe("OL");
    expect(readMeter({ ...base, dial: "cap-200u", target: "capbad" }).note[1]).toMatch(/BAD/);
    expect(readMeter({ ...base, dial: "ohm-2M", target: "cap100u" }).display).toBe("OL");
  });
  it("LDR falls with light, NTC falls with heat, solar rises with sun", async () => {
    const { readMeter } = await import("@/lib/sim-meter");
    const dark = readMeter({ ...base, dial: "ohm-2M", target: "ldr", knob: 0 }).value!;
    const bright = readMeter({ ...base, dial: "ohm-2M", target: "ldr", knob: 100 }).value!;
    expect(dark).toBeGreaterThan(150000);
    expect(bright).toBeLessThan(400);
    const cold = readMeter({ ...base, dial: "ohm-200k", target: "ntc", knob: 0 }).value!;
    const room = readMeter({ ...base, dial: "ohm-20k", target: "ntc", knob: 25 }).value!;
    const hot = readMeter({ ...base, dial: "ohm-20k", target: "ntc", knob: 80 }).value!;
    expect(Math.round(room)).toBe(10000);
    expect(cold).toBeGreaterThan(room);
    expect(hot).toBeLessThan(room);
    const night = readMeter({ ...base, dial: "dcv-200", target: "solar", knob: 0 }).value!;
    const noon = readMeter({ ...base, dial: "dcv-200", target: "solar", knob: 100 }).value!;
    expect(night).toBe(0);
    expect(noon).toBeGreaterThan(21);
  });
  it("reads new sources and junctions", async () => {
    const { readMeter } = await import("@/lib/sim-meter");
    expect(readMeter({ ...base, dial: "dcv-20", target: "usb" }).display).toBe("5.08");
    expect(readMeter({ ...base, dial: "dcv-20", target: "car" }).display).toBe("12.21");
    expect(readMeter({ ...base, dial: "diode", target: "d4007" }).display).toBe("0.562");
    expect(readMeter({ ...base, dial: "diode", target: "bc547", reversed: true }).display).toBe("OL");
  });
});
