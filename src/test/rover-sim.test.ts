import { describe, expect, it } from "vitest";
import {
  ARENA,
  arenaWalls,
  collides,
  initialRover,
  rayDistance,
  readSensor,
  setMode,
  step,
} from "@/lib/rover-sim";

const idle = { forward: false, back: false, left: false, right: false };

describe("rover simulation", () => {
  it("measures distance to a box straight ahead", () => {
    expect(rayDistance(0, 50, 0, [{ x: 100, y: 40, w: 20, h: 20 }])).toBeCloseTo(100);
    expect(rayDistance(0, 0, Math.PI, [{ x: 100, y: -10, w: 20, h: 20 }])).toBe(400);
  });

  it("sees the arena walls and points the servo sideways", () => {
    const s = initialRover();
    s.x = 150;
    s.y = 150;
    s.heading = 0; // facing +x
    expect(readSensor(s, arenaWalls())).toBeCloseTo(ARENA.w - 150 - 11, 0);
    s.servo = 0; // looking right = +y on the canvas
    expect(readSensor(s, arenaWalls())).toBeCloseTo(ARENA.h - 150, 0);
  });

  it("does not drive through walls", () => {
    expect(collides(2, 150, arenaWalls())).toBe(true);
    const s = initialRover();
    s.x = 150;
    s.y = 150;
    s.heading = 0;
    for (let i = 0; i < 600; i++) step(s, 1 / 30, { ...idle, forward: true }, []);
    expect(s.x).toBeLessThan(ARENA.w);
  });

  it("auto mode stops, scans and turns before hitting a wall", () => {
    const s = initialRover();
    s.x = 150;
    s.y = 150;
    s.heading = 0;
    setMode(s, "auto");
    const logs: string[] = [];
    let beeped = false;
    for (let i = 0; i < 30 * 12; i++) {
      const r = step(s, 1 / 30, idle, []);
      logs.push(...r.log);
      beeped ||= r.beep;
    }
    expect(beeped).toBe(true);
    expect(logs.some((l) => l.startsWith("Obstacle at"))).toBe(true);
    expect(logs.some((l) => l.startsWith("Turning"))).toBe(true);
    expect(s.x).toBeGreaterThan(0);
    expect(s.x).toBeLessThan(ARENA.w);
    expect(s.y).toBeGreaterThan(0);
    expect(s.y).toBeLessThan(ARENA.h);
  });
});
