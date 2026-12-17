/**
 * A small 2D physics model of an Arduino obstacle-avoiding robot car:
 * a top-down arena in centimetres, rectangular obstacles, an ultrasonic
 * sensor on a servo, and an "Auto" routine that mirrors the classic
 * obstacle-avoider sketch. Pure TypeScript so it can be unit tested; the
 * React component only draws the state and feeds in the controls.
 */

export type Rect = { x: number; y: number; w: number; h: number };

export type Mode = "manual" | "auto" | "stop";

export type AutoPhase =
  "forward" | "stop" | "lookRight" | "lookLeft" | "center" | "reverse" | "turn";

export type Controls = { forward: boolean; back: boolean; left: boolean; right: boolean };

export type RoverState = {
  x: number;
  y: number;
  heading: number; // radians, 0 = facing +x, clockwise positive (canvas y points down)
  servo: number; // degrees, 90 = straight ahead, 0 = right, 180 = left
  speedPct: number; // 0..100
  mode: Mode;
  led: boolean;
  buzzer: boolean;
  distance: number; // last ultrasonic reading in cm
  phase: AutoPhase;
  phaseTime: number; // seconds spent in the current phase
  turnDir: 1 | -1; // 1 = right, -1 = left
  readRight: number;
  readLeft: number;
  logTimer: number;
  odometer: number; // cm driven
  bumps: number;
  trail: { x: number; y: number }[];
};

export const ARENA = { w: 300, h: 300 };
export const CAR = { length: 22, width: 16, radius: 12 };
export const MAX_SPEED = 60; // cm/s at 100 %
export const TURN_RATE = (140 * Math.PI) / 180; // rad/s at 100 %
export const SENSOR_RANGE = 400; // HC-SR04 nominal max, cm
export const STOP_DISTANCE = 25;
export const STUCK_DISTANCE = 18;

const WALL = 4;

export function arenaWalls(): Rect[] {
  return [
    { x: -WALL, y: -WALL, w: ARENA.w + 2 * WALL, h: WALL },
    { x: -WALL, y: ARENA.h, w: ARENA.w + 2 * WALL, h: WALL },
    { x: -WALL, y: 0, w: WALL, h: ARENA.h },
    { x: ARENA.w, y: 0, w: WALL, h: ARENA.h },
  ];
}

/** A few boxes spread around the arena, away from the start corner. */
export function randomObstacles(count = 7, seed = Math.random()): Rect[] {
  let s = Math.floor(seed * 2 ** 31) || 1;
  const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const out: Rect[] = [];
  let guard = 0;
  while (out.length < count && guard++ < 500) {
    const w = 18 + rnd() * 30;
    const h = 18 + rnd() * 30;
    const r = { x: 15 + rnd() * (ARENA.w - w - 30), y: 15 + rnd() * (ARENA.h - h - 30), w, h };
    const nearStart = r.x < 90 && r.y > ARENA.h - 90;
    const overlaps = out.some(
      (o) =>
        r.x < o.x + o.w + 25 &&
        r.x + r.w + 25 > o.x &&
        r.y < o.y + o.h + 25 &&
        r.y + r.h + 25 > o.y,
    );
    if (!nearStart && !overlaps) out.push(r);
  }
  return out;
}

export function initialRover(): RoverState {
  return {
    x: 45,
    y: ARENA.h - 45,
    heading: -Math.PI / 4,
    servo: 90,
    speedPct: 70,
    mode: "manual",
    led: false,
    buzzer: false,
    distance: SENSOR_RANGE,
    phase: "forward",
    phaseTime: 0,
    turnDir: 1,
    readRight: 0,
    readLeft: 0,
    logTimer: 0,
    odometer: 0,
    bumps: 0,
    trail: [],
  };
}

/** Distance along a ray from (ox, oy) to the nearest rectangle edge (slab method). */
export function rayDistance(
  ox: number,
  oy: number,
  angle: number,
  rects: Rect[],
  max = SENSOR_RANGE,
): number {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  let best = max;
  for (const r of rects) {
    let tmin = -Infinity;
    let tmax = Infinity;
    for (const [o, d, lo, hi] of [
      [ox, dx, r.x, r.x + r.w],
      [oy, dy, r.y, r.y + r.h],
    ] as const) {
      if (Math.abs(d) < 1e-9) {
        if (o < lo || o > hi) {
          tmin = Infinity;
          break;
        }
      } else {
        const t1 = (lo - o) / d;
        const t2 = (hi - o) / d;
        tmin = Math.max(tmin, Math.min(t1, t2));
        tmax = Math.min(tmax, Math.max(t1, t2));
      }
    }
    if (tmax >= tmin && tmax >= 0) {
      const hit = tmin >= 0 ? tmin : 0;
      if (hit < best) best = hit;
    }
  }
  return best;
}

export function collides(x: number, y: number, rects: Rect[], radius = CAR.radius): boolean {
  return rects.some((r) => {
    const cx = Math.max(r.x, Math.min(x, r.x + r.w));
    const cy = Math.max(r.y, Math.min(y, r.y + r.h));
    return (x - cx) ** 2 + (y - cy) ** 2 < radius ** 2;
  });
}

/** Where the ultrasonic sensor sits and which way it points. */
export function sensorPose(s: RoverState) {
  const nose = CAR.length / 2;
  return {
    x: s.x + Math.cos(s.heading) * nose,
    y: s.y + Math.sin(s.heading) * nose,
    angle: s.heading + ((90 - s.servo) * Math.PI) / 180,
  };
}

export function readSensor(s: RoverState, rects: Rect[]): number {
  const p = sensorPose(s);
  return Math.round(rayDistance(p.x, p.y, p.angle, rects) * 10) / 10;
}

type Step = { log: string[]; beep: boolean };

/** Advance the simulation by dt seconds. Mutates and returns the state. */
export function step(s: RoverState, dt: number, controls: Controls, obstacles: Rect[]): Step {
  const rects = [...arenaWalls(), ...obstacles];
  const out: Step = { log: [], beep: false };
  const k = s.speedPct / 100;
  let v = 0; // forward speed cm/s
  let w = 0; // turn rate rad/s (clockwise +)

  s.distance = readSensor(s, rects);

  if (s.mode === "manual") {
    if (controls.forward) v += MAX_SPEED * k;
    if (controls.back) v -= MAX_SPEED * k * 0.7;
    if (controls.left) w -= TURN_RATE * Math.max(0.4, k);
    if (controls.right) w += TURN_RATE * Math.max(0.4, k);
    s.logTimer += dt;
    if ((v !== 0 || w !== 0) && s.logTimer > 1.5) {
      s.logTimer = 0;
      out.log.push(`Distance: ${s.distance.toFixed(1)} cm`);
    }
  } else if (s.mode === "auto") {
    s.phaseTime += dt;
    const go = (p: AutoPhase) => {
      s.phase = p;
      s.phaseTime = 0;
    };
    switch (s.phase) {
      case "forward":
        s.servo = 90;
        v = MAX_SPEED * k;
        s.logTimer += dt;
        if (s.logTimer > 1.5) {
          s.logTimer = 0;
          out.log.push(`Distance: ${s.distance.toFixed(1)} cm`);
        }
        if (s.distance < STOP_DISTANCE) {
          out.log.push(`Obstacle at ${s.distance.toFixed(1)} cm - scanning`);
          s.led = true;
          s.buzzer = true;
          out.beep = true;
          go("stop");
        }
        break;
      case "stop":
        if (s.phaseTime > 0.3) {
          s.buzzer = false;
          s.servo = 20;
          go("lookRight");
        }
        break;
      case "lookRight":
        if (s.phaseTime > 0.45) {
          s.readRight = readSensor(s, rects);
          s.servo = 160;
          go("lookLeft");
        }
        break;
      case "lookLeft":
        if (s.phaseTime > 0.45) {
          s.readLeft = readSensor(s, rects);
          s.servo = 90;
          out.log.push(`Left ${Math.round(s.readLeft)} cm, right ${Math.round(s.readRight)} cm`);
          go("center");
        }
        break;
      case "center":
        if (s.phaseTime > 0.2) {
          s.turnDir = s.readRight >= s.readLeft ? 1 : -1;
          if (s.readRight < STUCK_DISTANCE && s.readLeft < STUCK_DISTANCE) {
            out.log.push("Boxed in - reversing");
            go("reverse");
          } else {
            out.log.push(`Turning ${s.turnDir === 1 ? "RIGHT" : "LEFT"}`);
            go("turn");
          }
        }
        break;
      case "reverse":
        v = -MAX_SPEED * k * 0.6;
        if (s.phaseTime > 0.7) {
          out.log.push(`Turning ${s.turnDir === 1 ? "RIGHT" : "LEFT"}`);
          go("turn");
        }
        break;
      case "turn": {
        const rate = TURN_RATE * Math.max(0.4, k);
        w = rate * s.turnDir;
        if (s.phaseTime > Math.PI / 2 / rate) {
          s.led = false;
          go("forward");
        }
        break;
      }
    }
  }

  // Integrate: turn first, then move if the new spot is free.
  s.heading += w * dt;
  if (v !== 0) {
    const nx = s.x + Math.cos(s.heading) * v * dt;
    const ny = s.y + Math.sin(s.heading) * v * dt;
    if (!collides(nx, ny, rects)) {
      s.x = nx;
      s.y = ny;
      s.odometer += Math.abs(v * dt);
      const last = s.trail[s.trail.length - 1];
      if (!last || (last.x - s.x) ** 2 + (last.y - s.y) ** 2 > 16) {
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 400) s.trail.shift();
      }
    } else if (s.mode === "auto" && s.phase === "forward") {
      // Bumped something the sensor missed (e.g. a corner): back off and rescan.
      s.bumps += 1;
      out.log.push("Bump! Backing up");
      s.phase = "reverse";
      s.phaseTime = 0;
      s.turnDir = Math.random() < 0.5 ? 1 : -1;
    }
  }
  return out;
}

export function setMode(s: RoverState, mode: Mode) {
  s.mode = mode;
  s.phase = "forward";
  s.phaseTime = 0;
  s.servo = 90;
  if (mode !== "auto") {
    s.buzzer = false;
  }
}

/** The Arduino sketch that the Auto mode imitates. */
export const ROVER_SKETCH = `// SwiftTech Tz - Obstacle-avoiding robot car
// Arduino UNO + L298N motor driver + HC-SR04 on an SG90 servo
#include <Servo.h>

const int ENA = 5, IN1 = 7, IN2 = 8;   // left motors
const int ENB = 6, IN3 = 9, IN4 = 11;  // right motors
const int TRIG = A1, ECHO = A2;
const int SERVO_PIN = 3, LED = 13, BUZZER = 4;
const int STOP_CM = 25, STUCK_CM = 18;
int speedPwm = 180;                     // 0-255 (about 70 %)

Servo neck;

long readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);  // time-out = nothing in range
  return us == 0 ? 400 : us / 58;
}

void drive(int left, int right) {        // -255..255 each side
  digitalWrite(IN1, left > 0);  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0); digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left)); analogWrite(ENB, abs(right));
}

long lookAt(int angle) {
  neck.write(angle);
  delay(450);
  return readCm();
}

void setup() {
  Serial.begin(9600);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);  pinMode(BUZZER, OUTPUT);
  neck.attach(SERVO_PIN);
  neck.write(90);
}

void loop() {
  long d = readCm();
  Serial.print("Distance: "); Serial.print(d); Serial.println(" cm");

  if (d >= STOP_CM) {
    drive(speedPwm, speedPwm);            // forward
    delay(60);
    return;
  }

  drive(0, 0);                            // stop, warn and look around
  digitalWrite(LED, HIGH);
  tone(BUZZER, 1800, 150);
  long right = lookAt(20);
  long left  = lookAt(160);
  neck.write(90);
  Serial.print("Left "); Serial.print(left);
  Serial.print(" cm, right "); Serial.print(right); Serial.println(" cm");

  if (left < STUCK_CM && right < STUCK_CM) {
    drive(-speedPwm, -speedPwm);          // boxed in: back up first
    delay(700);
  }
  if (right >= left) drive(speedPwm, -speedPwm);   // spin right
  else               drive(-speedPwm, speedPwm);   // spin left
  delay(450);                             // about 90 degrees; tune for your car
  digitalWrite(LED, LOW);
}
`;
