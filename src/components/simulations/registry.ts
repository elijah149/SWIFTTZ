import { lazy, type ComponentType } from "react";
import {
  CIRCUIT_GOALS,
  LOGIC_GOALS,
  METER_GOALS,
  NETWORK_GOALS,
  RC_GOALS,
  ROVER_GOALS,
  SOLAR_GOALS,
} from "./goals";
import type { BuiltinProps, Goal } from "./types";

export type BuiltinDef = { component: ComponentType<BuiltinProps>; goals: Goal[] };

// Each simulator is its own chunk, loaded only when someone opens it.
const RoverSimulator = lazy(() =>
  import("./RoverSimulator").then((m) => ({ default: m.RoverSimulator })),
);
const CircuitLab = lazy(() => import("./CircuitLab").then((m) => ({ default: m.CircuitLab })));
const RcScope = lazy(() => import("./RcScope").then((m) => ({ default: m.RcScope })));
const LogicLab = lazy(() => import("./LogicLab").then((m) => ({ default: m.LogicLab })));
const SolarLab = lazy(() => import("./SolarLab").then((m) => ({ default: m.SolarLab })));
const MultimeterLab = lazy(() =>
  import("./MultimeterLab").then((m) => ({ default: m.MultimeterLab })),
);
const NetworkLab = lazy(() => import("./NetworkLab").then((m) => ({ default: m.NetworkLab })));

export const BUILTINS: Record<string, BuiltinDef> = {
  rover: { component: RoverSimulator, goals: ROVER_GOALS },
  circuit: { component: CircuitLab, goals: CIRCUIT_GOALS },
  rc: { component: RcScope, goals: RC_GOALS },
  logic: { component: LogicLab, goals: LOGIC_GOALS },
  solar: { component: SolarLab, goals: SOLAR_GOALS },
  multimeter: { component: MultimeterLab, goals: METER_GOALS },
  network: { component: NetworkLab, goals: NETWORK_GOALS },
};
