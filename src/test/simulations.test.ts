import { describe, expect, it } from "vitest";
import { hostOf, isUuid, parseSimUrl, slugify } from "@/lib/simulations";

describe("parseSimUrl", () => {
  it("embeds known simulator sites", () => {
    const r = parseSimUrl("https://www.falstad.com/circuit/circuitjs.html");
    expect(r).toMatchObject({ ok: true, kind: "embed", host: "falstad.com" });
    expect(
      parseSimUrl("phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_en.html"),
    ).toMatchObject({ ok: true, kind: "embed" });
    expect(parseSimUrl("https://wokwi.com/projects/new/arduino-uno")).toMatchObject({
      kind: "link",
    });
  });
  it("links everything else", () => {
    expect(parseSimUrl("https://roverkit.vercel.app/")).toMatchObject({ ok: true, kind: "link" });
    expect(parseSimUrl("https://notfalstad.com.evil.io/")).toMatchObject({
      ok: true,
      kind: "link",
    });
  });
  it("rejects unsafe or broken links", () => {
    expect(parseSimUrl("http://falstad.com").ok).toBe(false);
    expect(parseSimUrl("javascript:alert(1)").ok).toBe(false);
    expect(parseSimUrl("").ok).toBe(false);
    expect(parseSimUrl("https://user:pw@falstad.com").ok).toBe(false);
  });
});

describe("helpers", () => {
  it("slugify and hostOf", () => {
    expect(slugify("Saketi ya LED & Resistor!")).toMatch(/^saketi-ya-led-resistor-[a-z0-9]+$/);
    expect(hostOf("https://www.wokwi.com/x")).toBe("wokwi.com");
    expect(hostOf("nonsense")).toBeNull();
    expect(isUuid("11111111-0000-0000-0000-000000000001")).toBe(true);
    expect(isUuid("rover-obstacle-avoider")).toBe(false);
  });
});
