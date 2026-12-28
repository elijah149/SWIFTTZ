/**
 * SWIFT CIRCUIT LAB — catalogue part 2 (precision and SMD variants).
 *
 * Real distributor-style variants of the basic parts: E96 (1%) and E192 (0.1%)
 * resistors in every common package, MLCC capacitors per package and voltage,
 * SMD inductors, SMD zeners and TVS, LEDs in more package styles, logic ICs in
 * SOIC/TSSOP, finer-pitch headers, SMD crystals, bridges and more. Every part
 * keeps a working simulation model and a 3D package model.
 */
import type { PartDef } from "./parts";
import {
  E6,
  E12,
  E24,
  LED_COLORS,
  POLAR,
  TWO,
  cd4,
  decades,
  dipPins,
  fmtUnit,
  fn74,
  sv,
  vid,
  type CatalogApi,
} from "./catalog";

/** E96 / E192 series by formula (3 significant figures). */
const eSeries = (n: number) =>
  Array.from({ length: n }, (_, i) => Number(Math.pow(10, i / n).toPrecision(3)));
const E96 = eSeries(96);
const E192 = eSeries(192);

export function buildCatalogXL(api: CatalogApi) {
  const { P } = api;
  const add = (p: PartDef) => {
    if (!api.has(p.id)) api.add(p);
  };

  /* ----------------------------- resistors ----------------------------- */
  const resistor = (id: string, r: number, pkg: string, tol: string, tech: string, swPkg: string) =>
    add({
      id,
      name: `Resistor ${sv(r)}Ω ${tol} ${pkg}`,
      category: "resistors",
      kind: "res",
      model: "R",
      ref: "R",
      pins: TWO,
      params: [P.r],
      defaults: { r },
      description: `Resistor ya ${sv(r)}Ω, ${tol}, ${swPkg} (${tech}).`,
      en: `${sv(r)}Ω ${tol} resistor, ${pkg} (${tech}).`,
      package: pkg,
      label: fmtUnit("r", "Ω"),
      keywords: `resistor ohm upinzani ${sv(r)} ${vid(r)} ${r} ${tol} ${pkg} ${tech}`,
    });
  // E96 1 %: 1 Ω … 10 MΩ in seven packages
  const e96 = decades(E96, 1, 1e6);
  for (const [pid, pkg, sw] of [
    ["0402", "SMD 0402", "SMD 0402 ndogo sana"],
    ["0603", "SMD 0603", "SMD 0603"],
    ["0805", "SMD 0805", "SMD 0805"],
    ["1206", "SMD 1206", "SMD 1206"],
    ["2512", "SMD 2512 1W", "SMD 2512 ya nguvu (1W)"],
    ["mf", "Axial 1/4W metal film", "axial 1/4W metal film"],
    ["mf2", "Axial 1/2W metal film", "axial 1/2W metal film"],
  ] as const)
    for (const r of e96) resistor(`r96-${vid(r)}-${pid}`, r, pkg, "1%", "metal/thick film", sw);
  // E192 0.1 % thin film: 10 Ω … 1 MΩ
  for (const [pid, pkg] of [
    ["0603", "SMD 0603"],
    ["0805", "SMD 0805"],
  ] as const)
    for (const r of decades(E192, 10, 1e5))
      resistor(
        `r192-${vid(r)}-${pid}`,
        r,
        pkg,
        "0.1%",
        "thin film precision",
        `${pkg} ya usahihi wa juu`,
      );
  // E24 5 % in more packages and powers
  for (const [pid, pkg, sw] of [
    ["0402", "SMD 0402", "SMD 0402"],
    ["0603", "SMD 0603", "SMD 0603"],
    ["1206", "SMD 1206", "SMD 1206"],
    ["2w", "Axial 2W", "axial 2W"],
    ["5w", "Ceramic 5W", "ceramic ya nguvu 5W"],
  ] as const)
    for (const r of [...decades(E24, 1, 1e6), 1e7])
      resistor(`r-${vid(r)}-${pid}`, r, pkg, "5%", "thick film", sw);
  // current-sense shunts
  for (const r of [
    0.001, 0.002, 0.005, 0.01, 0.015, 0.02, 0.025, 0.033, 0.047, 0.05, 0.068, 0.1, 0.15, 0.22, 0.33,
    0.47,
  ])
    for (const pkg of ["SMD 1206", "SMD 2512 1W", "Axial 2W"])
      resistor(
        `shunt-${vid(r)}-${pkg.split(" ")[1]!.toLowerCase()}`,
        r,
        pkg,
        "1%",
        "current sense shunt",
        pkg,
      );

  /* ----------------------------- capacitors ----------------------------- */
  const cap = (
    id: string,
    name: string,
    c: number,
    polar: boolean,
    pkg: string,
    sw: string,
    en: string,
    kw: string,
  ) =>
    add({
      id,
      name,
      category: "capacitors",
      kind: polar ? "capPol" : "cap",
      model: "C",
      ref: "C",
      pins: polar ? POLAR("+", "-") : TWO,
      params: [P.c, P.ic],
      defaults: { c, ic: 0 },
      description: sw,
      en,
      package: pkg,
      label: fmtUnit("c", "F"),
      keywords: `capacitor cap ${sv(c)}F ${vid(c)} ${kw}`,
    });
  const mlccVals = [...decades(E12, 1e-12, 1e-6), 10e-6, 22e-6, 47e-6, 100e-6];
  for (const pk of ["0201", "0402", "0603", "1206", "1210", "1812"])
    for (const v of [16, 50]) {
      for (const c of mlccVals) {
        const diel = c < 1e-9 ? "C0G" : "X7R";
        if ((pk === "0201" || pk === "0402") && c > 1e-6) continue;
        cap(
          `mlcc-${vid(c)}-${pk}-${v}v`,
          `MLCC ${sv(c)}F ${v}V ${pk}`,
          c,
          false,
          `SMD ${pk} ${diel}`,
          `MLCC ${sv(c)}F ${v}V (${pk}, ${diel}).`,
          `${sv(c)}F ${v}V multilayer ceramic, ${pk} ${diel}.`,
          `mlcc smd ${pk} ${diel} ${v}v`,
        );
      }
    }
  for (const c of decades(E6, 10e-12, 1e-8))
    for (const v of [500, 1000, 3000])
      cap(
        `c-hv-${vid(c)}-${v}v`,
        `Ceramic HV ${sv(c)}F ${v >= 1000 ? `${v / 1000}kV` : `${v}V`}`,
        c,
        false,
        `Disc ${v}V`,
        `Ceramic ya voltage kubwa ${sv(c)}F ${v}V.`,
        `${sv(c)}F ${v}V high-voltage ceramic disc.`,
        `ceramic high voltage ${v}v`,
      );
  const elVals = [
    0.47, 1, 2.2, 3.3, 4.7, 10, 22, 33, 47, 68, 100, 150, 220, 330, 470, 680, 1000, 1500, 2200,
    3300, 4700, 6800, 10000,
  ];
  for (const uf of elVals)
    for (const v of [10, 160, 200, 250, 400, 450]) {
      if (v >= 160 && uf > 470) continue;
      const c = uf * 1e-6;
      cap(
        `c-el-${vid(c)}-${v}v`,
        `Electrolytic ${sv(c)}F ${v}V`,
        c,
        true,
        `Radial ${v}V`,
        `Electrolytic ${sv(c)}F ${v}V.`,
        `${sv(c)}F ${v}V aluminium electrolytic.`,
        `electrolytic radial ${v}v`,
      );
    }
  for (const uf of elVals)
    for (const v of [6.3, 10, 16, 25, 35, 50, 63]) {
      const c = uf * 1e-6;
      cap(
        `c-lesr-${vid(c)}-${String(v).replace(".", "v")}v`,
        `Low-ESR ${sv(c)}F ${v}V`,
        c,
        true,
        `Radial ${v}V low-ESR`,
        `Electrolytic ya ESR ndogo ${sv(c)}F ${v}V kwa SMPS.`,
        `${sv(c)}F ${v}V low-ESR electrolytic for switch-mode supplies.`,
        `electrolytic low esr ${v}v`,
      );
    }
  for (const uf of [1, 2.2, 4.7, 10, 22, 47, 100, 220, 470, 1000])
    for (const v of [6.3, 16, 25, 35, 50]) {
      const c = uf * 1e-6;
      cap(
        `c-smdel-${vid(c)}-${String(v).replace(".", "v")}v`,
        `SMD electrolytic ${sv(c)}F ${v}V`,
        c,
        true,
        `SMD radial ${v}V`,
        `Electrolytic ya SMD ${sv(c)}F ${v}V.`,
        `${sv(c)}F ${v}V SMD electrolytic (V-chip).`,
        `electrolytic smd vchip ${v}v`,
      );
    }
  for (const c of [...decades(E6, 1e-9, 1e-6), 10e-6])
    for (const [v, kind] of [
      [100, "polyester"],
      [400, "polypropylene"],
      [630, "polypropylene"],
      [275, "X2 safety"],
    ] as const)
      cap(
        `c-film-${vid(c)}-${v}${kind === "X2 safety" ? "x2" : ""}v`,
        `Film ${sv(c)}F ${v}V${kind === "X2 safety" ? " X2" : ""}`,
        c,
        false,
        `Box ${v}V`,
        `Capacitor ya film (${kind}) ${sv(c)}F ${v}V.`,
        `${sv(c)}F ${v}V ${kind} film capacitor.`,
        `film ${kind}`,
      );
  for (const uf of [0.1, 0.47, 1, 2.2, 4.7, 10, 22, 47, 100, 220])
    for (const v of [6.3, 10, 25, 50]) {
      const c = uf * 1e-6;
      cap(
        `c-tant-${vid(c)}-${String(v).replace(".", "v")}v`,
        `Tantalum ${sv(c)}F ${v}V`,
        c,
        true,
        `Tantalum ${v}V`,
        `Tantalum ${sv(c)}F ${v}V.`,
        `${sv(c)}F ${v}V tantalum capacitor.`,
        "tantalum",
      );
    }

  /* ----------------------------- inductors ----------------------------- */
  for (const l of [...decades(E12, 1e-7, 1e-2), 0.1])
    for (const [pid, pkg, sw, en] of [
      ["0603", "SMD 0603 chip", "Inductor ndogo ya chip", "chip inductor"],
      ["1206", "SMD 1206 chip", "Inductor ya chip", "chip inductor"],
      ["cd54", "SMD power CD54", "Inductor ya nguvu ya CD54", "CD54 power inductor"],
      ["rad", "Radial drum", "Inductor ya radial", "radial drum inductor"],
      ["toroid", "Toroid", "Inductor ya toroid", "toroidal inductor"],
    ] as const) {
      if (pid === "0603" && l > 1e-4) continue;
      add({
        id: `l-${vid(l)}-${pid}`,
        name: `Inductor ${sv(l)}H ${pkg}`,
        category: "magnetics",
        kind: "ind",
        model: "L",
        ref: "L",
        pins: TWO,
        params: [P.l],
        defaults: { l },
        description: `${sw} ${sv(l)}H.`,
        en: `${sv(l)}H ${en}.`,
        package: pkg,
        label: fmtUnit("l", "H"),
        keywords: `inductor coil choke ${sv(l)}h ${vid(l)} ${pid}`,
      });
    }

  /* ----------------------------- diodes ----------------------------- */
  const zv = [
    2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1, 10, 11, 12, 13, 15, 16,
    18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75,
  ];
  const zener = (id: string, name: string, bv: number, pkg: string, w: string) =>
    add({
      id,
      name,
      category: "diodes",
      kind: "zener",
      model: "D",
      ref: "D",
      pins: POLAR("A", "K"),
      params: [P.vf, P.bv],
      defaults: { vf: 0.7, bv },
      description: `Zener ya ${bv}V ${w} (${pkg}).`,
      en: `${bv}V ${w} zener diode (${pkg}).`,
      package: pkg,
      label: () => `${bv}V`,
      keywords: `zener diode ${bv}v ${pkg}`,
    });
  for (const v of zv) {
    const tag = String(v).replace(".", "V");
    zener(`bzt52c${tag.toLowerCase()}`, `BZT52C${tag} zener ${v}V`, v, "SOD-123", "0.5W SMD");
    zener(`bzx84c${tag.toLowerCase()}`, `BZX84C${tag} zener ${v}V`, v, "SOT-23", "0.3W SMD");
    zener(`bzx85c${tag.toLowerCase()}`, `BZX85C${tag} zener ${v}V`, v, "DO-41", "1.3W");
    zener(`zmm${tag.toLowerCase()}`, `ZMM${tag} zener ${v}V`, v, "MiniMELF", "0.5W SMD");
  }
  const dio = (
    id: string,
    name: string,
    vf: number,
    kind: "diode" | "schottky" | "tvs",
    pkg: string,
    sw: string,
    en: string,
  ) =>
    add({
      id,
      name,
      category: "diodes",
      kind,
      model: "D",
      ref: "D",
      pins: POLAR("A", "K"),
      params: [P.vf],
      defaults: { vf },
      description: sw,
      en,
      package: pkg,
      label: () => name.split(" ")[0]!,
      keywords: `diode ${kind} ${id} ${pkg}`,
    });
  const vs = [50, 100, 200, 400, 600, 800, 1000];
  const ltr = ["A", "B", "D", "G", "J", "K", "M"];
  vs.forEach((v, i) => {
    dio(
      `m${i + 1}`,
      `M${i + 1} rectifier SMD`,
      0.8,
      "diode",
      "SMA",
      `Rectifier ya SMD 1A ${v}V.`,
      `1A ${v}V SMD rectifier.`,
    );
    dio(
      `s1${ltr[i]!.toLowerCase()}`,
      `S1${ltr[i]} rectifier SMD`,
      0.8,
      "diode",
      "SMA",
      `Rectifier ya SMD 1A ${v}V.`,
      `1A ${v}V SMD rectifier.`,
    );
    dio(
      `s3${ltr[i]!.toLowerCase()}`,
      `S3${ltr[i]} rectifier 3A SMD`,
      0.85,
      "diode",
      "SMC",
      `Rectifier ya SMD 3A ${v}V.`,
      `3A ${v}V SMD rectifier.`,
    );
    dio(
      `us1${ltr[i]!.toLowerCase()}`,
      `US1${ltr[i]} ultrafast SMD`,
      0.9,
      "diode",
      "SMA",
      `Diode ya haraka sana ya SMD 1A ${v}V.`,
      `1A ${v}V SMD ultrafast diode.`,
    );
    dio(
      `es1${ltr[i]!.toLowerCase()}`,
      `ES1${ltr[i]} superfast SMD`,
      0.9,
      "diode",
      "SMA",
      `Diode ya haraka ya SMD 1A ${v}V.`,
      `1A ${v}V SMD superfast diode.`,
    );
    dio(
      `her10${i + 1}`,
      `HER10${i + 1} high-efficiency`,
      0.9,
      "diode",
      "DO-41",
      `Diode ya ufanisi wa juu 1A ${v}V.`,
      `1A ${v}V high-efficiency rectifier.`,
    );
    dio(
      `6a${["05", "1", "2", "4", "6", "8", "10"][i]}`,
      `6A${["05", "1", "2", "4", "6", "8", "10"][i]} rectifier 6A`,
      0.9,
      "diode",
      "R-6",
      `Rectifier kubwa ya 6A ${v}V.`,
      `6A ${v}V rectifier.`,
    );
  });
  for (const v of [
    5, 6.5, 7, 8.5, 10, 12, 13, 15, 18, 20, 22, 24, 26, 28, 30, 33, 36, 40, 43, 45, 48, 51, 54, 58,
    60, 64, 70, 75, 78, 85, 90, 100, 110, 120, 130, 150, 160, 170,
  ]) {
    const tag = String(v).replace(".", "v");
    dio(
      `smaj${tag}a`,
      `SMAJ${v}A TVS ${v}V`,
      0.7,
      "tvs",
      "SMA",
      `TVS ya SMD ${v}V (400W).`,
      `${v}V 400W SMD TVS diode.`,
    );
    dio(
      `smbj${tag}a`,
      `SMBJ${v}A TVS ${v}V`,
      0.7,
      "tvs",
      "SMB",
      `TVS ya SMD ${v}V (600W).`,
      `${v}V 600W SMD TVS diode.`,
    );
    dio(
      `1v5ke${tag}a`,
      `1.5KE${v}A TVS ${v}V`,
      0.7,
      "tvs",
      "DO-201",
      `TVS ya ${v}V (1500W).`,
      `${v}V 1500W TVS diode.`,
    );
  }
  for (const [a, v] of [
    [1, 20],
    [1, 40],
    [1, 60],
    [1, 100],
    [2, 40],
    [2, 100],
    [3, 40],
    [3, 60],
    [3, 100],
    [5, 40],
    [5, 100],
  ] as const)
    dio(
      `sk${a}${String(v / 10).replace(".", "")}`,
      `SK${a}${v / 10} schottky ${a}A ${v}V`,
      0.45,
      "schottky",
      a > 2 ? "SMC" : "SMA",
      `Schottky ya SMD ${a}A ${v}V.`,
      `${a}A ${v}V SMD Schottky diode.`,
    );

  // bridge rectifiers
  for (const [fam, a, pkg] of [
    ["db10", 1, "DIP-4"],
    ["mb", 0.5, "MBS"],
    ["kbp", 2, "KBP"],
    ["kbl", 4, "KBL"],
    ["gbu", 8, "GBU"],
    ["kbpc", 35, "KBPC"],
  ] as const)
    for (const [suf, v] of [
      ["05", 50],
      ["1", 100],
      ["2", 200],
      ["4", 400],
      ["6", 600],
      ["8", 800],
      ["10", 1000],
    ] as const)
      add({
        id: `br-${fam}${suf}`,
        name: `${fam.toUpperCase()}${suf} bridge ${a}A ${v}V`,
        category: "diodes",
        kind: "bridge",
        model: "BRIDGE",
        ref: "BR",
        pins: [
          { name: "~1", x: -50, y: 0 },
          { name: "~2", x: 50, y: 0 },
          { name: "+", x: 0, y: -50 },
          { name: "-", x: 0, y: 50 },
        ],
        params: [P.vf],
        defaults: { vf: 0.8 },
        description: `Bridge rectifier ${a}A ${v}V (${pkg}) — hubadilisha AC kuwa DC.`,
        en: `${a}A ${v}V bridge rectifier (${pkg}) — turns AC into DC.`,
        package: pkg,
        label: () => `${fam.toUpperCase()}${suf}`,
        keywords: `bridge rectifier ${fam} ${a}a ${v}v`,
      });

  /* ------------------------------- LEDs ------------------------------- */
  for (const [sid, size, sw] of [
    ["1.8mm", "1.8mm", "LED ndogo sana ya 1.8mm"],
    ["3mm-flat", "3mm flat-top", "LED ya 3mm yenye kichwa bapa"],
    ["5mm-flat", "5mm flat-top", "LED ya 5mm yenye kichwa bapa"],
    ["5mm-diff", "5mm diffused", "LED ya 5mm yenye mwanga uliotawanyika"],
    ["5mm-clear", "5mm water clear", "LED ya 5mm ya kioo safi (mwanga mkali)"],
    ["0603", "SMD 0603", "LED ndogo ya SMD 0603"],
    ["1206", "SMD 1206", "LED ya SMD 1206"],
    ["3528", "SMD 3528", "LED ya SMD 3528"],
    ["2835", "SMD 2835", "LED ya SMD 2835 ya taa"],
    ["3030", "SMD 3030", "LED ya SMD 3030"],
    ["5730", "SMD 5730", "LED ya SMD 5730 ya taa"],
    ["1w-star", "1W star", "LED ya nguvu 1W kwenye star ya aluminium"],
    ["3w-star", "3W star", "LED ya nguvu 3W kwenye star ya aluminium"],
  ] as const)
    for (const col of LED_COLORS)
      add({
        id: `led-${sid.replace(".", "")}-${col.id}`,
        name: `LED ${size} ${col.name}`,
        category: "leds",
        kind: "led",
        model: "D",
        ref: "D",
        pins: POLAR("A", "K"),
        params: [P.vf, P.color],
        defaults: { vf: col.vf, color: col.hex },
        description: `${sw}, rangi ${col.sw} (Vf ≈ ${col.vf}V).`,
        en: `${size} ${col.name.toLowerCase()} LED (Vf ≈ ${col.vf}V).`,
        package: size,
        label: (p) => (LED_COLORS.find((c) => c.hex === p["color"]) ?? col).name.split(" ")[0]!,
        keywords: `led light taa rangi colour color ${col.id} ${col.name} ${col.sw} ${size}`,
      });

  /* ------------------------- logic ICs in SMD ------------------------- */
  const logic = (
    id: string,
    name: string,
    pins: number,
    pkg: string,
    sw: string,
    en: string,
    kw: string,
    vcc = "VCC",
    gnd = "GND",
  ) => {
    const { pins: pd, box } = api.boxPins(
      dipPins(pins, vcc, gnd).left,
      dipPins(pins, vcc, gnd).right,
      80,
    );
    add({
      id,
      name,
      category: "logic-ic",
      kind: "ic",
      model: "none",
      ref: "U",
      pins: pd,
      params: [],
      defaults: {},
      description: sw,
      en,
      box: { ...box, title: name },
      package: pkg,
      keywords: `logic ic ${kw}`,
    });
  };
  for (const [fam, famSw, famEn] of [
    ["74hc", "CMOS ya haraka", "high-speed CMOS"],
    ["74hct", "CMOS inayoendana na TTL", "TTL-compatible CMOS"],
    ["74ls", "TTL ya Low-power Schottky", "low-power Schottky TTL"],
    ["74lvc", "CMOS ya 3.3V (inavumilia 5V)", "3.3V CMOS with 5V-tolerant inputs"],
    ["74ac", "CMOS ya kasi kubwa (AC)", "advanced CMOS (AC)"],
    ["74ahc", "CMOS ya kasi kubwa (AHC)", "advanced high-speed CMOS (AHC)"],
  ] as const)
    for (const [num, fn, pins, sw] of fn74)
      for (const [pk, pkg] of [
        ["d", `SOIC-${pins}`],
        ["pw", `TSSOP-${pins}`],
      ] as const) {
        const nm = `${fam.toUpperCase()}${num}`;
        logic(
          `${fam}${num}${pk}`,
          `${nm}${pk.toUpperCase()} ${fn}`,
          pins,
          pkg,
          `${nm}: ${sw}, ${famSw} (${pkg}).`,
          `${nm}: ${fn}, ${famEn} (${pkg}).`,
          `${fam} ${num} ${nm} ${fn} smd ${pk}`,
        );
      }
  for (const [num, fn, pins, sw] of cd4)
    for (const [pk, pkg] of [
      ["m", `SOIC-${pins}`],
      ["pw", `TSSOP-${pins}`],
    ] as const)
      logic(
        `cd${num}${pk}`,
        `CD${num}${pk.toUpperCase()} ${fn}`,
        pins,
        pkg,
        `CD${num}: ${sw} (CMOS, ${pkg}).`,
        `CD${num}: ${fn} (CMOS, ${pkg}).`,
        `cd4000 ${num} ${fn} smd`,
        "VDD",
        "VSS",
      );

  /* ----------------------------- connectors ----------------------------- */
  const nums = (n: number) => Array.from({ length: n }, (_, i) => String(i + 1));
  const conn = (
    id: string,
    name: string,
    n: number,
    pkg: string,
    sw: string,
    en: string,
    kw: string,
  ) => {
    const pins = nums(n);
    const half = n > 12 ? Math.ceil(n / 2) : 0;
    const { pins: pd, box } = api.boxPins(
      half ? pins.slice(0, half) : [],
      half ? pins.slice(half) : pins,
      half ? 60 : 40,
    );
    add({
      id,
      name,
      category: "connectors",
      kind: "ic",
      model: "none",
      ref: "J",
      pins: pd,
      params: [],
      defaults: {},
      description: sw,
      en,
      box: { ...box, title: name },
      package: pkg,
      keywords: `connector header ${kw}`,
    });
  };
  for (let n = 1; n <= 40; n++) {
    conn(
      `hdr-m20-1x${n}`,
      `Male header 1×${n} 2.0mm`,
      n,
      "2.0mm",
      `Header ya kiume ya pini ${n} (2.0mm).`,
      `${n}-pin 2.0mm male header.`,
      `male 2.0mm ${n}`,
    );
    conn(
      `hdr-f20-1x${n}`,
      `Female header 1×${n} 2.0mm`,
      n,
      "2.0mm",
      `Header ya kike ya pini ${n} (2.0mm).`,
      `${n}-pin 2.0mm female header.`,
      `female 2.0mm ${n}`,
    );
    conn(
      `hdr-m127-1x${n}`,
      `Male header 1×${n} 1.27mm`,
      n,
      "1.27mm",
      `Header ya kiume ya pini ${n} (1.27mm).`,
      `${n}-pin 1.27mm male header.`,
      `male 1.27mm ${n}`,
    );
    conn(
      `hdr-ra-1x${n}`,
      `Right-angle header 1×${n}`,
      n,
      "2.54mm",
      `Header iliyopinda ya pini ${n}.`,
      `${n}-pin right-angle header.`,
      `right angle ${n}`,
    );
    conn(
      `hdr-f-long-1x${n}`,
      `Stackable female 1×${n}`,
      n,
      "2.54mm",
      `Header ndefu ya kupanga shields, pini ${n}.`,
      `${n}-pin stackable (long-leg) female header.`,
      `stackable shield ${n}`,
    );
  }
  for (let r = 2; r <= 20; r++) {
    conn(
      `hdr-f-2x${r}`,
      `Double-row female 2×${r}`,
      r * 2,
      "2.54mm",
      `Header ya kike ya safu mbili, pini ${r * 2}.`,
      `${r * 2}-pin double-row female header.`,
      `female double 2x${r}`,
    );
    conn(
      `hdr-20-2x${r}`,
      `Double-row header 2×${r} 2.0mm`,
      r * 2,
      "2.0mm",
      `Header ya safu mbili (2.0mm), pini ${r * 2}.`,
      `${r * 2}-pin 2.0mm double-row header.`,
      `double 2.0mm 2x${r}`,
    );
  }
  for (const [pitch, pid, col] of [
    ["3.81mm", "381", "pluggable"],
    ["7.62mm", "762", "high-current"],
    ["5.0mm", "500", "pluggable"],
  ] as const)
    for (let n = 2; n <= 12; n++)
      conn(
        `term-${pid}-${n}`,
        `Screw terminal ${n}-pin ${pitch}`,
        n,
        pitch,
        `Terminal ya skrubu ya pini ${n} (${pitch}, ${col}).`,
        `${n}-pin ${pitch} ${col} screw terminal.`,
        `screw terminal block ${n} ${pitch}`,
      );
  for (const fam of ["xh", "ph", "sh", "gh", "zh"])
    for (let n = 9; n <= 12; n++)
      conn(
        `jst-${fam}-${n}`,
        `JST-${fam.toUpperCase()} ${n}-pin`,
        n,
        "JST",
        `Kiunganishi cha JST-${fam.toUpperCase()} cha pini ${n}.`,
        `JST-${fam.toUpperCase()} ${n}-pin connector.`,
        `jst ${fam} ${n}`,
      );
  for (let n = 2; n <= 12; n++)
    conn(
      `molex-mf-${n}`,
      `Molex Micro-Fit ${n}-pin`,
      n,
      "3.0mm",
      `Kiunganishi cha nguvu cha Micro-Fit, pini ${n}.`,
      `Molex Micro-Fit ${n}-pin power connector.`,
      `molex microfit ${n}`,
    );
  for (let n = 4; n <= 40; n += 2)
    conn(
      `ffc-${n}`,
      `FFC/FPC ${n}-pin 0.5mm`,
      n,
      "0.5mm",
      `Kiunganishi cha kebo bapa (FFC) cha pini ${n}.`,
      `${n}-pin 0.5mm FFC/FPC connector.`,
      `ffc fpc flat cable ${n}`,
    );

  /* ----------------------------- crystals ----------------------------- */
  for (const f of [8e6, 10e6, 12e6, 16e6, 20e6, 24e6, 25e6, 26e6, 27e6, 32e6, 40e6, 48e6, 50e6])
    for (const pk of ["3225", "5032", "2520"]) {
      const label = `${f / 1e6}MHz`;
      add({
        id: `xtal-${f / 1e6}m-${pk}`,
        name: `Crystal ${label} SMD ${pk}`,
        category: "timers",
        kind: "crystal",
        model: "none",
        ref: "Y",
        pins: TWO,
        params: [],
        defaults: {},
        description: `Crystal ya SMD ${label} (${pk}).`,
        en: `${label} SMD crystal (${pk}).`,
        package: `SMD ${pk}`,
        label: () => label,
        keywords: `crystal xtal smd ${label} ${pk}`,
      });
    }

  /* ------------------------------ fuses ------------------------------ */
  for (const a of [0.05, 0.1, 0.2, 0.25, 0.5, 0.75, 1, 1.1, 1.5, 2, 2.5, 3, 4, 5])
    for (const pk of ["0603", "1206", "1812", "Radial"]) {
      add({
        id: `ptc-${vid(a)}a-${pk.toLowerCase()}`,
        name: `PTC resettable ${a}A ${pk}`,
        category: "power",
        kind: "fuse",
        model: "R",
        ref: "F",
        pins: TWO,
        params: [],
        defaults: { r: 0.1 },
        description: `Fuse inayojirudisha (PTC) ${a}A, ${pk}.`,
        en: `${a}A resettable PTC fuse, ${pk}.`,
        package: pk === "Radial" ? "Radial PTC" : `SMD ${pk}`,
        label: () => `${a}A`,
        keywords: `fuse ptc polyfuse resettable ${a}a ${pk}`,
      });
    }

  /* ---------------------- potentiometers & thermistors ---------------------- */
  const potVals = [100, 200, 500, 1e3, 2e3, 5e3, 10e3, 20e3, 50e3, 100e3, 200e3, 500e3, 1e6];
  for (const r of potVals)
    for (const [pid, pkg, sw, en] of [
      ["9mm", "Alpha 9mm", "Potentiometer ndogo ya 9mm", "9mm potentiometer"],
      [
        "dual",
        "Dual-gang 24mm",
        "Potentiometer ya stereo (gang mbili)",
        "dual-gang (stereo) potentiometer",
      ],
      ["mt", "Multi-turn 3296W", "Trimmer ya mizunguko mingi", "multi-turn trimmer"],
      ["smd", "SMD trimmer 3mm", "Trimmer ndogo ya SMD", "SMD trimmer"],
      [
        "log",
        "Rotary log (audio)",
        "Potentiometer ya log kwa volume",
        "log-taper (audio) potentiometer",
      ],
    ] as const)
      add({
        id: `pot-${pid}-${vid(r)}`,
        name: `Pot ${sv(r)}Ω ${pkg}`,
        category: "resistors",
        kind: "pot",
        model: "POT",
        ref: "RV",
        pins: [
          { name: "A", x: -40, y: 0 },
          { name: "B", x: 40, y: 0 },
          { name: "W", x: 0, y: -30 },
        ],
        params: [P.r, P.pos],
        defaults: { r, pos: 50 },
        description: `${sw} ya ${sv(r)}Ω.`,
        en: `${sv(r)}Ω ${en}.`,
        package: pid === "mt" ? "Trimmer 3296W" : pkg,
        label: fmtUnit("r", "Ω"),
        keywords: `potentiometer pot ${pid} ${sv(r)}`,
      });
  for (const r of [100, 470, 1e3, 2.2e3, 3.3e3, 4.7e3, 10e3, 22e3, 47e3, 100e3, 220e3, 470e3])
    for (const pk of ["SMD 0603", "SMD 0805", "Epoxy bead", "Probe (waterproof)"])
      add({
        id: `ntc-${vid(r)}-${pk.split(" ")[0]!.toLowerCase()}${pk.includes("0603") ? "-0603" : pk.includes("0805") ? "-0805" : ""}`,
        name: `NTC ${sv(r)}Ω ${pk}`,
        category: "sensors",
        kind: "ntc",
        model: "NTC",
        ref: "TH",
        pins: TWO,
        params: [P.r, P.temp],
        defaults: { r, temp: 25 },
        description: `Thermistor ya NTC ${sv(r)}Ω (${pk}).`,
        en: `${sv(r)}Ω NTC thermistor (${pk}).`,
        package: pk,
        label: fmtUnit("r", "Ω"),
        keywords: `ntc thermistor temperature ${sv(r)} ${pk}`,
      });

  /* ------------------------ resistor networks ------------------------ */
  for (const r of decades(E12, 10, 1e5))
    for (const [n, pkg] of [
      [4, "SIP-5"],
      [8, "SIP-9"],
    ] as const) {
      const pins = ["COM", ...Array.from({ length: n }, (_, i) => `R${i + 1}`)];
      const { pins: pd, box } = api.boxPins([], pins, 40);
      add({
        id: `rnet-${n}-${vid(r)}`,
        name: `Resistor network ${n}×${sv(r)}Ω ${pkg}`,
        category: "resistors",
        kind: "ic",
        model: "none",
        ref: "RN",
        pins: pd,
        params: [],
        defaults: {},
        description: `Resistors ${n} za ${sv(r)}Ω zenye pini moja ya pamoja (${pkg}).`,
        en: `${n} × ${sv(r)}Ω bussed resistor network (${pkg}).`,
        box: { ...box, title: `${n}×${sv(r)}Ω` },
        package: pkg,
        keywords: `resistor network array sip ${sv(r)} ${n}`,
      });
    }
  /* --------------------- more MLCC voltages (0603/0805) --------------------- */
  for (const pk of ["0603", "0805"])
    for (const v of [25, 100])
      for (const c of mlccVals) {
        const diel = c < 1e-9 ? "C0G" : "X7R";
        if (v === 100 && c > 1e-6) continue;
        cap(
          `mlcc-${vid(c)}-${pk}-${v}v`,
          `MLCC ${sv(c)}F ${v}V ${pk}`,
          c,
          false,
          `SMD ${pk} ${diel}`,
          `MLCC ${sv(c)}F ${v}V (${pk}, ${diel}).`,
          `${sv(c)}F ${v}V multilayer ceramic, ${pk} ${diel}.`,
          `mlcc smd ${pk} ${diel} ${v}v`,
        );
      }

  /* -------------------------- chip inductors -------------------------- */
  for (const l of [...decades(E12, 1e-8, 1e-3)])
    for (const pk of ["0805", "1210"])
      add({
        id: `l-${vid(l)}-${pk}`,
        name: `Inductor ${sv(l)}H SMD ${pk}`,
        category: "magnetics",
        kind: "ind",
        model: "L",
        ref: "L",
        pins: TWO,
        params: [P.l],
        defaults: { l },
        description: `Inductor ya chip ${sv(l)}H (${pk}).`,
        en: `${sv(l)}H chip inductor (${pk}).`,
        package: `SMD ${pk} chip`,
        label: fmtUnit("l", "H"),
        keywords: `inductor chip smd ${sv(l)}h ${pk}`,
      });

  /* ------------------------------ varistors ------------------------------ */
  for (const d of [7, 10, 14, 20])
    for (const code of [
      "180",
      "220",
      "270",
      "330",
      "390",
      "470",
      "560",
      "680",
      "820",
      "101",
      "151",
      "201",
      "271",
      "391",
      "431",
      "471",
      "561",
      "681",
      "821",
      "102",
    ]) {
      const volts = Number(code.slice(0, 2)) * Math.pow(10, Number(code[2]));
      add({
        id: `mov-${d}d${code}`,
        name: `Varistor ${d}D${code} (${volts}V)`,
        category: "resistors",
        kind: "varistor",
        model: "none",
        ref: "RV",
        pins: TWO,
        params: [],
        defaults: {},
        description: `Varistor (MOV) ya ${d}mm, ${volts}V — hulinda dhidi ya spikes.`,
        en: `${d}mm ${volts}V metal-oxide varistor — surge protection.`,
        package: `Disc ${d}mm`,
        label: () => "MOV",
        keywords: `varistor mov surge ${d}d${code} ${volts}v`,
      });
    }

  /* ---------------------------- transformers ---------------------------- */
  for (const vs of [6, 9, 12, 15, 18, 24])
    for (const va of [3, 6, 12, 24, 50]) {
      const ratio = 230 / vs;
      add({
        id: `xfmr-230-${vs}-${va}va`,
        name: `Transformer 230V→${vs}V ${va}VA`,
        category: "magnetics",
        kind: "xfmr",
        model: "XFMR",
        ref: "T",
        pins: [
          { name: "P1", x: -50, y: -30 },
          { name: "P2", x: -50, y: 30 },
          { name: "S1", x: 50, y: -30 },
          { name: "S2", x: 50, y: 30 },
        ],
        params: [P.ratio],
        defaults: { ratio },
        description: `Transformer ya ${va}VA, 230V kwenda ${vs}V. (Model bora: Vs = Vp ÷ ratio.)`,
        en: `${va}VA mains transformer, 230V to ${vs}V. (Ideal model: Vs = Vp ÷ ratio.)`,
        package: `Laminated ${va}VA`,
        label: (p) => `${Number(Number(p["ratio"]).toPrecision(3))}:1`,
        keywords: `transformer xfmr 230v ${vs}v ${va}va`,
      });
    }

  /* ----------------------- speakers and buzzers ----------------------- */
  for (const r of [4, 8])
    for (const [w, dia] of [
      [0.25, 28],
      [0.5, 40],
      [1, 50],
      [3, 57],
      [5, 77],
      [10, 100],
    ] as const)
      add({
        id: `spk-${r}r-${String(w).replace(".", "w")}w`,
        name: `Speaker ${r}Ω ${w}W ${dia}mm`,
        category: "actuators",
        kind: "speaker",
        model: "R",
        ref: "LS",
        pins: TWO,
        params: [P.r],
        defaults: { r },
        description: `Spika ya ${r}Ω ${w}W (${dia}mm).`,
        en: `${r}Ω ${w}W speaker (${dia}mm).`,
        package: `${dia}mm`,
        label: () => `${r}Ω`,
        keywords: `speaker spika audio ${r} ohm ${w}w`,
      });
  for (const [kind, r] of [
    ["active", 200],
    ["passive", 16],
  ] as const)
    for (const v of [3, 5, 12])
      for (const dia of [9, 12])
        add({
          id: `buz-${kind}-${v}v-${dia}`,
          name: `Buzzer ${kind} ${v}V ${dia}mm`,
          category: "actuators",
          kind: "buzzer",
          model: "R",
          ref: "BZ",
          pins: POLAR("+", "-"),
          params: [P.r],
          defaults: { r },
          description:
            kind === "active"
              ? `Buzzer inayolia yenyewe ikipata ${v}V (${dia}mm).`
              : `Buzzer inayohitaji signal ya tone, ${v}V (${dia}mm).`,
          en:
            kind === "active"
              ? `Self-oscillating ${v}V buzzer (${dia}mm).`
              : `Passive ${v}V buzzer that needs a tone signal (${dia}mm).`,
          package: `${dia}mm`,
          label: () => "BZ",
          keywords: `buzzer ${kind} ${v}v ${dia}mm`,
        });
}
