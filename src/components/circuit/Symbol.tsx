import { memo, type ReactNode } from "react";
import type { PartDef } from "@/lib/circuit/parts";
import type { ParamValue } from "@/lib/circuit/model";
import { localBounds } from "@/lib/circuit/model";

/**
 * Schematic symbols drawn in each part's local coordinates (pins on the 10 px grid).
 * Strokes use currentColor so the canvas theme decides the ink colour.
 */

type Props = {
  def: PartDef;
  params: Record<string, ParamValue>;
  /** 0..1 light output for LEDs and lamps while simulating */
  glow?: number | undefined;
  /** switch/transistor state for highlighting */
  on?: boolean | undefined;
  /** quarter turns applied by the parent, used to keep text upright */
  rot?: number;
  flip?: boolean | undefined;
};

const L = (x1: number, y1: number, x2: number, y2: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} />
);
const leads = (inner = 20) => (
  <>
    {L(-40, 0, -inner, 0)}
    {L(inner, 0, 40, 0)}
  </>
);
const arrowHead = (x: number, y: number, angle: number, size = 6) => {
  const a = (angle * Math.PI) / 180;
  // Rounded so server and browser render identical attribute strings.
  const r = (v: number) => Math.round(v * 100) / 100;
  const p1 = [r(x - size * Math.cos(a - 0.45)), r(y - size * Math.sin(a - 0.45))];
  const p2 = [r(x - size * Math.cos(a + 0.45)), r(y - size * Math.sin(a + 0.45))];
  return (
    <polygon
      points={`${x},${y} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`}
      fill="currentColor"
      stroke="none"
    />
  );
};
const ray = (x1: number, y1: number, x2: number, y2: number) => {
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <>
      {L(x1, y1, x2, y2)}
      {arrowHead(x2, y2, ang, 5)}
    </>
  );
};
// Rotation of the part being drawn, so labels inside symbols stay upright (set per render).
let upright = { rot: 0, flip: false };
const T = (
  x: number,
  y: number,
  text: string,
  size = 10,
  anchor: "start" | "middle" | "end" = "middle",
) => {
  const turn = upright.rot % 4;
  const transform =
    turn || upright.flip
      ? `translate(${x} ${y}) ${upright.flip ? "scale(-1 1) " : ""}rotate(${-turn * 90}) translate(${-x} ${-y})`
      : undefined;
  return (
    <text
      x={x}
      y={y}
      transform={transform}
      fontSize={size}
      textAnchor={anchor}
      dominantBaseline="central"
      fill="currentColor"
      stroke="none"
      fontFamily="ui-monospace, SFMono-Regular, monospace"
    >
      {text}
    </text>
  );
};

function diodeBody(kind: string) {
  const tri = <polygon points="-10,-10 -10,10 8,0" fill="currentColor" fillOpacity={0.12} />;
  let bar: ReactNode = L(8, -10, 8, 10);
  if (kind === "zener") bar = <polyline points="3,-13 8,-10 8,10 13,13" fill="none" />;
  if (kind === "schottky") bar = <polyline points="3,-7 3,-10 8,-10 8,10 13,10 13,7" fill="none" />;
  return (
    <>
      {L(-40, 0, -10, 0)}
      {L(8, 0, 40, 0)}
      {tri}
      {bar}
    </>
  );
}

function gateShape(fn: string) {
  const invert = fn === "nand" || fn === "nor" || fn === "xnor";
  const orLike = fn === "or" || fn === "nor" || fn === "xor" || fn === "xnor";
  const end = invert ? 38 : 30;
  const body = orLike ? (
    <path
      d="M-30,-24 Q-18,0 -30,24 Q8,24 30,0 Q8,-24 -30,-24 Z"
      fill="currentColor"
      fillOpacity={0.08}
    />
  ) : (
    <path d="M-30,-24 L4,-24 A24,24 0 0 1 4,24 L-30,24 Z" fill="currentColor" fillOpacity={0.08} />
  );
  return (
    <>
      {L(-50, -20, orLike ? -25 : -30, -20)}
      {L(-50, 20, orLike ? -25 : -30, 20)}
      {L(end, 0, 60, 0)}
      {body}
      {fn === "xor" || fn === "xnor" ? <path d="M-37,-24 Q-25,0 -37,24" fill="none" /> : null}
      {invert ? <circle cx={34} cy={0} r={4} fill="none" /> : null}
    </>
  );
}

function icBox(def: PartDef) {
  const b = def.box ?? { w: 100, h: 80, title: def.name };
  const left = def.pins.filter((p) => p.x < 0);
  const right = def.pins.filter((p) => p.x > 0);
  const hw = b.w / 2;
  return (
    <>
      <rect
        x={-hw}
        y={-b.h / 2}
        width={b.w}
        height={b.h}
        rx={4}
        fill="currentColor"
        fillOpacity={0.07}
      />
      {def.pins.map((p) =>
        p.x < 0 ? (
          <line key={p.name} x1={p.x} y1={p.y} x2={-hw} y2={p.y} />
        ) : (
          <line key={p.name} x1={hw} y1={p.y} x2={p.x} y2={p.y} />
        ),
      )}
      {left.map((p) => (
        <g key={`l${p.name}`} opacity={0.85}>
          {T(-hw + 4, p.y, p.name, 7.5, "start")}
        </g>
      ))}
      {right.map((p) => (
        <g key={`r${p.name}`} opacity={0.85}>
          {T(hw - 4, p.y, p.name, 7.5, "end")}
        </g>
      ))}
      <circle cx={-hw + 6} cy={-b.h / 2 + 6} r={1.8} fill="currentColor" stroke="none" />
    </>
  );
}

export const PartSymbol = memo(function PartSymbol({
  def,
  params,
  glow = 0,
  on,
  rot = 0,
  flip = false,
}: Props) {
  upright = { rot, flip: Boolean(flip) };
  const k = def.kind;
  const color = typeof params["color"] === "string" ? (params["color"] as string) : "#ef4444";
  let body: ReactNode = null;

  switch (k) {
    case "res":
      body = (
        <>
          {leads(22)}
          <polyline points="-22,0 -18,-8 -11,8 -4,-8 3,8 10,-8 17,8 22,0" fill="none" />
        </>
      );
      break;
    case "ntc":
    case "varistor":
      body = (
        <>
          {leads(20)}
          <rect x={-20} y={-8} width={40} height={16} fill="currentColor" fillOpacity={0.08} />
          <polyline points="-22,14 -12,14 16,-14" fill="none" />
          {k === "ntc" ? T(14, 15, "t°", 8) : null}
        </>
      );
      break;
    case "ldr":
      body = (
        <>
          {leads(20)}
          <rect x={-16} y={-7} width={32} height={14} fill="currentColor" fillOpacity={0.08} />
          <circle cx={0} cy={0} r={22} fill="none" />
          {ray(-26, -26, -12, -14)}
          {ray(-16, -32, -2, -20)}
        </>
      );
      break;
    case "pot": {
      const w = def.pins.find((p) => p.name === "W") ?? { x: 0, y: -30 };
      body = (
        <>
          {leads(22)}
          <polyline points="-22,0 -18,-8 -11,8 -4,-8 3,8 10,-8 17,8 22,0" fill="none" />
          {L(w.x, w.y, 0, -14)}
          {arrowHead(0, -9, 90, 6)}
        </>
      );
      break;
    }
    case "cap":
      body = (
        <>
          {L(-40, 0, -4, 0)}
          {L(4, 0, 40, 0)}
          {L(-4, -12, -4, 12)}
          {L(4, -12, 4, 12)}
        </>
      );
      break;
    case "capPol":
      body = (
        <>
          {L(-40, 0, -4, 0)}
          {L(6, 0, 40, 0)}
          <rect x={-5} y={-12} width={2.5} height={24} fill="currentColor" stroke="none" />
          <path d="M10,-12 Q2,0 10,12" fill="none" />
          {T(-12, -12, "+", 10)}
        </>
      );
      break;
    case "ind":
      body = (
        <>
          {leads(20)}
          <path
            d="M-20,0 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0 a5,5 0 0 1 10,0"
            fill="none"
          />
        </>
      );
      break;
    case "crystal":
      body = (
        <>
          {L(-40, 0, -10, 0)}
          {L(10, 0, 40, 0)}
          {L(-10, -12, -10, 12)}
          {L(10, -12, 10, 12)}
          <rect x={-6} y={-9} width={12} height={18} fill="currentColor" fillOpacity={0.08} />
        </>
      );
      break;
    case "fuse":
      body = (
        <>
          {leads(20)}
          <rect x={-20} y={-7} width={40} height={14} rx={2} fill="none" />
          {L(-20, 0, 20, 0)}
        </>
      );
      break;
    case "diode":
    case "zener":
    case "schottky":
      body = diodeBody(k);
      break;
    case "tvs":
      body = (
        <>
          {L(-40, 0, -18, 0)}
          {L(18, 0, 40, 0)}
          <polygon points="-18,-10 -18,10 0,0" fill="currentColor" fillOpacity={0.12} />
          <polygon points="18,-10 18,10 0,0" fill="currentColor" fillOpacity={0.12} />
          <polyline points="-5,-13 0,-10 0,10 5,13" fill="none" />
        </>
      );
      break;
    case "photodiode":
      body = (
        <>
          {diodeBody("diode")}
          {ray(-18, -26, -6, -14)}
          {ray(-6, -30, 6, -18)}
        </>
      );
      break;
    case "led":
      body = (
        <>
          {glow > 0.02 ? (
            <circle
              cx={0}
              cy={0}
              r={14 + 14 * glow}
              fill={color}
              opacity={0.18 + 0.4 * glow}
              stroke="none"
              filter="url(#cl-glow)"
            />
          ) : null}
          {L(-40, 0, -10, 0)}
          {L(8, 0, 40, 0)}
          <polygon
            points="-10,-10 -10,10 8,0"
            fill={color}
            fillOpacity={0.25 + 0.75 * glow}
            stroke={glow > 0.02 ? color : "currentColor"}
          />
          {L(8, -10, 8, 10)}
          <g stroke={glow > 0.02 ? color : "currentColor"}>
            {ray(0, -12, 10, -24)}
            {ray(8, -10, 18, -22)}
          </g>
        </>
      );
      break;
    case "lamp":
      body = (
        <>
          {glow > 0.02 ? (
            <circle
              r={16 + 12 * glow}
              fill="#fde047"
              opacity={0.25 + 0.4 * glow}
              stroke="none"
              filter="url(#cl-glow)"
            />
          ) : null}
          {leads(14)}
          <circle r={14} fill={glow > 0.02 ? "#fde047" : "none"} fillOpacity={0.6 * glow} />
          {L(-10, -10, 10, 10)}
          {L(-10, 10, 10, -10)}
        </>
      );
      break;
    case "battery":
    case "cell":
      body = (
        <>
          {L(-40, 0, -6, 0)}
          {L(6, 0, 40, 0)}
          {L(-6, -16, -6, 16)}
          <rect x={4} y={-8} width={3} height={16} fill="currentColor" stroke="none" />
          {k === "battery" ? (
            <>
              {L(-14, -10, -14, 10)}
              <rect
                x={12}
                y={-5}
                width={3}
                height={10}
                fill="currentColor"
                stroke="none"
                opacity={0.6}
              />
            </>
          ) : null}
          {T(-18, -16, "+", 10)}
        </>
      );
      break;
    case "vdc":
    case "vac":
    case "vpulse":
    case "isrc":
    case "meterV":
    case "meterA":
    case "motor": {
      const inner =
        k === "vdc" ? (
          <>
            {T(-8, 0, "+", 11)}
            {T(8, 0, "−", 11)}
          </>
        ) : k === "vac" ? (
          <path d="M-10,0 C-6,-12 -2,-12 0,0 C2,12 6,12 10,0" fill="none" />
        ) : k === "vpulse" ? (
          <polyline points="-11,6 -6,6 -6,-6 1,-6 1,6 6,6 6,-6 11,-6" fill="none" />
        ) : k === "isrc" ? (
          <>
            {L(-9, 0, 7, 0)}
            {arrowHead(10, 0, 0, 6)}
          </>
        ) : (
          T(0, 0, k === "meterV" ? "V" : k === "meterA" ? "A" : "M", 13)
        );
      body = (
        <>
          {leads(16)}
          <circle
            r={16}
            fill="currentColor"
            fillOpacity={k === "meterV" || k === "meterA" ? 0.1 : 0.05}
          />
          {inner}
          {k === "meterV" || k === "meterA" ? (
            <>
              <circle cx={-40} cy={0} r={3} fill="#ef4444" stroke="none" />
              <circle cx={40} cy={0} r={3} fill="#94a3b8" stroke="none" />
              {T(-28, -11, "+", 11)}
              {T(28, -11, "−", 11)}
            </>
          ) : null}
        </>
      );
      break;
    }
    case "solar":
      body = (
        <>
          {leads(18)}
          <rect x={-18} y={-12} width={36} height={24} fill="currentColor" fillOpacity={0.08} />
          {L(-6, -12, -6, 12)}
          {L(6, -12, 6, 12)}
          {L(-18, 0, 18, 0)}
          {ray(-26, -28, -14, -16)}
          {ray(-14, -32, -2, -20)}
          {T(-24, 8, "+", 9)}
        </>
      );
      break;
    case "buzzer":
      body = (
        <>
          {leads(14)}
          <path d="M-14,6 A14,14 0 0 1 14,6 Z" fill="currentColor" fillOpacity={0.1} />
          {L(-14, 6, -14, 0)}
          {L(14, 6, 14, 0)}
          <path d="M-6,-14 q6,-6 12,0" fill="none" opacity={0.6} />
        </>
      );
      break;
    case "speaker":
      body = (
        <>
          {leads(10)}
          <rect x={-10} y={-7} width={8} height={14} fill="none" />
          <polygon points="-2,-7 10,-16 10,16 -2,7" fill="currentColor" fillOpacity={0.1} />
        </>
      );
      break;
    case "switch":
      body = (
        <>
          {L(-40, 0, -14, 0)}
          {L(14, 0, 40, 0)}
          <circle cx={-14} cy={0} r={2.5} fill="currentColor" />
          <circle cx={14} cy={0} r={2.5} fill="currentColor" />
          {params["closed"] ? L(-14, 0, 14, 0) : L(-14, 0, 12, -14)}
        </>
      );
      break;
    case "button": {
      const closed = Boolean(params["closed"]);
      const y = closed ? -3 : -12;
      body = (
        <>
          {L(-40, 0, -14, 0)}
          {L(14, 0, 40, 0)}
          <circle cx={-14} cy={0} r={2.5} fill="currentColor" />
          <circle cx={14} cy={0} r={2.5} fill="currentColor" />
          {L(-16, y, 16, y)}
          {L(0, y, 0, y - 10)}
          {L(-6, y - 10, 6, y - 10)}
        </>
      );
      break;
    }
    case "spdt": {
      const toA = Boolean(params["pos"]);
      body = (
        <>
          {L(-40, 0, -12, 0)}
          {L(14, -20, 40, -20)}
          {L(14, 20, 40, 20)}
          <circle cx={-12} cy={0} r={2.5} fill="currentColor" />
          <circle cx={14} cy={-20} r={2.5} fill="currentColor" />
          <circle cx={14} cy={20} r={2.5} fill="currentColor" />
          {toA ? L(-12, 0, 13, -18) : L(-12, 0, 13, 18)}
        </>
      );
      break;
    }
    case "gnd":
      body = (
        <>
          {L(0, -20, 0, 0)}
          {L(-14, 0, 14, 0)}
          {L(-9, 5, 9, 5)}
          {L(-4, 10, 4, 10)}
        </>
      );
      break;
    case "rail":
      body = (
        <>
          {L(0, 20, 0, 4)}
          <polygon points="-10,4 10,4 0,-8" fill="currentColor" fillOpacity={0.15} />
          {T(0, -18, `${params["v"] ?? ""}V`, 10)}
        </>
      );
      break;
    case "probe":
      body = (
        <>
          {L(0, 20, 0, 8)}
          <path d="M-7,8 L7,8 L4,-10 L-4,-10 Z" fill="currentColor" fillOpacity={0.18} />
          <circle cx={0} cy={-14} r={4} fill="currentColor" fillOpacity={0.35} />
        </>
      );
      break;
    case "npn":
    case "pnp": {
      const npn = k === "npn";
      body = (
        <>
          <circle cx={6} cy={0} r={22} fill="currentColor" fillOpacity={on ? 0.12 : 0.04} />
          {L(-40, 0, -6, 0)}
          <line x1={-6} y1={-13} x2={-6} y2={13} strokeWidth={3} />
          {L(-6, -6, 20, -22)}
          {L(20, -22, 20, -40)}
          {L(-6, 6, 20, 22)}
          {L(20, 22, 20, 40)}
          {npn ? arrowHead(18, 20.5, 32, 8) : arrowHead(-4, 7.5, 212, 8)}
        </>
      );
      break;
    }
    case "nmos":
    case "pmos": {
      const n = k === "nmos";
      body = (
        <>
          <circle cx={6} cy={0} r={22} fill="currentColor" fillOpacity={on ? 0.12 : 0.04} />
          {L(-40, 0, -12, 0)}
          {L(-12, -12, -12, 12)}
          <line x1={-6} y1={-14} x2={-6} y2={-6} strokeWidth={3} />
          <line x1={-6} y1={-3} x2={-6} y2={3} strokeWidth={3} />
          <line x1={-6} y1={6} x2={-6} y2={14} strokeWidth={3} />
          {L(-6, -10, 20, -10)}
          {L(20, -10, 20, -40)}
          {L(-6, 10, 20, 10)}
          {L(20, 10, 20, 40)}
          {L(-6, 0, 20, 0)}
          {L(20, 0, 20, 10)}
          {n ? arrowHead(-5, 0, 180, 7) : arrowHead(10, 0, 0, 7)}
        </>
      );
      break;
    }
    case "opamp":
      body = (
        <>
          <polygon points="-30,-35 -30,35 40,0" fill="currentColor" fillOpacity={0.07} />
          {L(-50, -20, -30, -20)}
          {L(-50, 20, -30, 20)}
          {L(40, 0, 60, 0)}
          {L(0, -40, 0, -20)}
          {L(0, 40, 0, 20)}
          {T(-23, -20, "−", 12)}
          {T(-23, 20, "+", 12)}
        </>
      );
      break;
    case "gate2":
      body = gateShape(String(params["fn"] ?? "and"));
      break;
    case "gate1": {
      const fn = String(params["fn"] ?? "not");
      const bubble = fn !== "buf";
      body = (
        <>
          {L(-50, 0, -26, 0)}
          <polygon points="-26,-20 -26,20 22,0" fill="currentColor" fillOpacity={0.07} />
          {bubble ? <circle cx={27} cy={0} r={4.5} fill="none" /> : null}
          {L(bubble ? 32 : 22, 0, 60, 0)}
          {fn === "schmitt" ? (
            <path
              d="M-18,5 L-10,5 L-10,-5 L-2,-5 M-14,5 L-14,-5 L-6,-5"
              fill="none"
              strokeWidth={1.2}
            />
          ) : null}
        </>
      );
      break;
    }
    case "xfmr":
      body = (
        <>
          {L(-50, -30, -18, -30)}
          {L(-50, 30, -18, 30)}
          {L(18, -30, 50, -30)}
          {L(18, 30, 50, 30)}
          <path
            d="M-18,-30 a7.5,7.5 0 0 1 0,15 a7.5,7.5 0 0 1 0,15 a7.5,7.5 0 0 1 0,15 a7.5,7.5 0 0 1 0,15"
            fill="none"
          />
          <path
            d="M18,-30 a7.5,7.5 0 0 0 0,15 a7.5,7.5 0 0 0 0,15 a7.5,7.5 0 0 0 0,15 a7.5,7.5 0 0 0 0,15"
            fill="none"
          />
          {L(-3, -32, -3, 32)}
          {L(3, -32, 3, 32)}
        </>
      );
      break;
    case "bridge":
      body = (
        <>
          <polygon points="0,-34 34,0 0,34 -34,0" fill="currentColor" fillOpacity={0.06} />
          {L(-50, 0, -34, 0)}
          {L(34, 0, 50, 0)}
          {L(0, -50, 0, -34)}
          {L(0, 50, 0, 34)}
          {/* four little diodes pointing to + */}
          <g transform="translate(-17,-17) rotate(-45)">
            <polygon points="-5,-5 -5,5 4,0" fill="currentColor" />
            {L(4, -5, 4, 5)}
          </g>
          <g transform="translate(17,-17) rotate(-135)">
            <polygon points="-5,-5 -5,5 4,0" fill="currentColor" />
            {L(4, -5, 4, 5)}
          </g>
          <g transform="translate(-17,17) rotate(-135)">
            <polygon points="-5,-5 -5,5 4,0" fill="currentColor" />
            {L(4, -5, 4, 5)}
          </g>
          <g transform="translate(17,17) rotate(-45)">
            <polygon points="-5,-5 -5,5 4,0" fill="currentColor" />
            {L(4, -5, 4, 5)}
          </g>
          {T(12, -44, "+", 10)}
          {T(12, 44, "−", 10)}
        </>
      );
      break;
    case "reg":
      body = (
        <>
          <rect
            x={-40}
            y={-20}
            width={80}
            height={40}
            rx={3}
            fill="currentColor"
            fillOpacity={0.07}
          />
          {L(-60, 0, -40, 0)}
          {L(40, 0, 60, 0)}
          {L(0, 20, 0, 40)}
          {T(-30, 0, "IN", 8, "start")}
          {T(30, 0, "OUT", 8, "end")}
          {T(0, 13, "GND", 7)}
        </>
      );
      break;
    case "ic":
      body = icBox(def);
      break;
  }

  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {body}
    </g>
  );
});

/** Small standalone preview used in the library and on the landing page. */
export function PartThumb({
  def,
  className,
  size = 56,
}: {
  def: PartDef;
  className?: string;
  size?: number;
}) {
  const b = localBounds(def);
  const pad = 8;
  const w = b.x1 - b.x0 + pad * 2;
  const h =
    b.y1 -
    b.y0 +
    pad * 2 +
    (def.kind === "led" || def.kind === "ldr" || def.kind === "photodiode" || def.kind === "solar"
      ? 10
      : 0);
  const extraTop = h - (b.y1 - b.y0 + pad * 2);
  return (
    <svg
      viewBox={`${b.x0 - pad} ${b.y0 - pad - extraTop} ${w} ${h}`}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <PartSymbol def={def} params={def.defaults} />
    </svg>
  );
}

/** Shared SVG filter definitions; render once inside any svg using glows. */
export function SymbolDefs() {
  return (
    <defs>
      <filter id="cl-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
  );
}
