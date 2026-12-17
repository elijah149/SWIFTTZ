/**
 * A small spreadsheet formula engine for the Excel / Google Sheets practice labs.
 * Supports cell references (A1, $A$1), ranges (A1:B5), + - * / ^ & and comparisons,
 * and the functions most beginner courses teach.
 */

export type CellValue = number | string | boolean | null;
export type ErrorCode =
  "#DIV/0!" | "#NAME?" | "#VALUE!" | "#REF!" | "#N/A" | "#CYCLE!" | "#ERROR!" | "#SPILL!";
export class FormulaError {
  constructor(public code: ErrorCode) {}
}
type V = CellValue | FormulaError | V[];

// ---- addresses --------------------------------------------------------------

export const colName = (c: number) => {
  let s = "";
  let n = c + 1;
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
};
export const colIndex = (s: string) => {
  let n = 0;
  for (const ch of s.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
};
export const addr = (c: number, r: number) => `${colName(c)}${r + 1}`;
export function parseAddr(a: string): { c: number; r: number } | null {
  const m = /^\$?([A-Za-z]{1,2})\$?(\d+)$/.exec(a);
  if (!m) return null;
  return { c: colIndex(m[1]!), r: Number(m[2]) - 1 };
}

// ---- tokenizer --------------------------------------------------------------

type Tok =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "ref"; v: string }
  | { t: "fn"; v: string }
  | { t: "bool"; v: boolean }
  | { t: "op"; v: string }
  | { t: "("; v: "(" }
  | { t: ")"; v: ")" }
  | { t: ","; v: "," }
  | { t: ":"; v: ":" };

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i]!;
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      const m = /^\d*\.?\d+(?:[eE][+-]?\d+)?%?/.exec(src.slice(i));
      if (!m) throw new FormulaError("#ERROR!");
      let v = parseFloat(m[0]);
      if (m[0].endsWith("%")) v /= 100;
      out.push({ t: "num", v });
      i += m[0].length;
      continue;
    }
    if (ch === '"') {
      let j = i + 1;
      let s = "";
      while (j < src.length) {
        if (src[j] === '"' && src[j + 1] === '"') {
          s += '"';
          j += 2;
        } else if (src[j] === '"') break;
        else s += src[j++];
      }
      if (j >= src.length) throw new FormulaError("#ERROR!");
      out.push({ t: "str", v: s });
      i = j + 1;
      continue;
    }
    if (/[A-Za-z$_]/.test(ch)) {
      const m = /^[A-Za-z$_][A-Za-z0-9$_.]*/.exec(src.slice(i))!;
      const word = m[0];
      i += word.length;
      if (src[i] === "(") out.push({ t: "fn", v: word.toUpperCase() });
      else if (/^(TRUE|FALSE)$/i.test(word))
        out.push({ t: "bool", v: word.toUpperCase() === "TRUE" });
      else if (/^\$?[A-Za-z]{1,2}\$?\d+$/.test(word)) out.push({ t: "ref", v: word.toUpperCase() });
      else throw new FormulaError("#NAME?");
      continue;
    }
    const two = src.slice(i, i + 2);
    if (two === "<=" || two === ">=" || two === "<>") {
      out.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    if ("+-*/^&=<>".includes(ch)) {
      out.push({ t: "op", v: ch });
      i++;
      continue;
    }
    if (ch === "(" || ch === ")" || ch === "," || ch === ";" || ch === ":") {
      if (ch === ";") out.push({ t: ",", v: "," });
      else out.push({ t: ch, v: ch } as Tok);
      i++;
      continue;
    }
    throw new FormulaError("#ERROR!");
  }
  return out;
}

// ---- parser (AST) -----------------------------------------------------------

type Node =
  | { n: "lit"; v: CellValue }
  | { n: "ref"; a: string }
  | { n: "range"; a: string; b: string }
  | { n: "un"; op: string; x: Node }
  | { n: "bin"; op: string; l: Node; r: Node }
  | { n: "call"; f: string; args: Node[] };

function parse(tokens: Tok[]): Node {
  let p = 0;
  const peek = () => tokens[p];
  const eat = (t?: string, v?: string) => {
    const k = tokens[p];
    if (!k || (t && k.t !== t) || (v && k.v !== v)) throw new FormulaError("#ERROR!");
    p++;
    return k;
  };
  const PREC: Record<string, number> = {
    "=": 1,
    "<>": 1,
    "<": 1,
    ">": 1,
    "<=": 1,
    ">=": 1,
    "&": 2,
    "+": 3,
    "-": 3,
    "*": 4,
    "/": 4,
    "^": 5,
  };
  function primary(): Node {
    const k = peek();
    if (!k) throw new FormulaError("#ERROR!");
    if (k.t === "op" && (k.v === "-" || k.v === "+")) {
      p++;
      return { n: "un", op: k.v, x: primary() };
    }
    if (k.t === "num") return (p++, { n: "lit", v: k.v });
    if (k.t === "str") return (p++, { n: "lit", v: k.v });
    if (k.t === "bool") return (p++, { n: "lit", v: k.v });
    if (k.t === "ref") {
      p++;
      if (peek()?.t === ":") {
        p++;
        const b = eat("ref");
        return { n: "range", a: k.v, b: b.v as string };
      }
      return { n: "ref", a: k.v };
    }
    if (k.t === "fn") {
      p++;
      eat("(");
      const args: Node[] = [];
      if (peek()?.t !== ")") {
        for (;;) {
          args.push(binary(0));
          if (peek()?.t === ",") {
            p++;
            continue;
          }
          break;
        }
      }
      eat(")");
      return { n: "call", f: k.v, args };
    }
    if (k.t === "(") {
      p++;
      const e = binary(0);
      eat(")");
      return e;
    }
    throw new FormulaError("#ERROR!");
  }
  function binary(min: number): Node {
    let left = primary();
    for (;;) {
      const k = peek();
      if (!k || k.t !== "op") break;
      const prec = PREC[k.v];
      if (prec === undefined || prec < min) break;
      p++;
      const right = binary(k.v === "^" ? prec : prec + 1);
      left = { n: "bin", op: k.v, l: left, r: right };
    }
    return left;
  }
  const e = binary(0);
  if (p !== tokens.length) throw new FormulaError("#ERROR!");
  return e;
}

// ---- evaluation ---------------------------------------------------------------

export type Sheet = Record<string, string>;

const isErr = (v: unknown): v is FormulaError => v instanceof FormulaError;
const flat = (v: V): V[] => (Array.isArray(v) ? v.flatMap(flat) : [v]);

function toNum(v: V): number | FormulaError {
  if (isErr(v)) return v;
  if (Array.isArray(v)) return toNum(v[0] ?? null);
  if (v === null || v === "") return 0;
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  const n = Number(v.replace(/,/g, ""));
  return Number.isFinite(n) && v.trim() !== "" ? n : new FormulaError("#VALUE!");
}
function toStr(v: V): string {
  if (Array.isArray(v)) return toStr(v[0] ?? null);
  if (v === null) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return formatNumber(v);
  if (isErr(v)) return v.code;
  return v;
}
function toBool(v: V): boolean | FormulaError {
  if (isErr(v)) return v;
  if (typeof v === "boolean") return v;
  if (typeof v === "string") {
    if (/^true$/i.test(v)) return true;
    if (/^false$/i.test(v)) return false;
    return new FormulaError("#VALUE!");
  }
  const n = toNum(v);
  return isErr(n) ? n : n !== 0;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "#NUM!";
  const r = Math.round(n * 1e10) / 1e10;
  if (Math.abs(r) >= 1e15) return r.toExponential(4);
  return String(r);
}

/** Excel-style criteria used by COUNTIF / SUMIF / AVERAGEIF. */
function matcher(crit: V): (v: V) => boolean {
  const c = toStr(crit);
  const m = /^(<=|>=|<>|<|>|=)?(.*)$/.exec(c)!;
  const op = m[1] ?? "=";
  const rhs = m[2] ?? "";
  const rn = Number(rhs);
  const numeric = rhs.trim() !== "" && Number.isFinite(rn);
  const wild = new RegExp(
    "^" +
      rhs
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*")
        .replace(/\?/g, ".") +
      "$",
    "i",
  );
  return (v) => {
    if (isErr(v)) return false;
    if (
      numeric &&
      (typeof v === "number" ||
        (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))))
    ) {
      const x = Number(v);
      switch (op) {
        case "<":
          return x < rn;
        case ">":
          return x > rn;
        case "<=":
          return x <= rn;
        case ">=":
          return x >= rn;
        case "<>":
          return x !== rn;
        default:
          return x === rn;
      }
    }
    const s = toStr(v);
    if (op === "=") return wild.test(s);
    if (op === "<>") return !wild.test(s);
    const cmp = s.localeCompare(rhs, undefined, { sensitivity: "base" });
    return op === "<" ? cmp < 0 : op === ">" ? cmp > 0 : op === "<=" ? cmp <= 0 : cmp >= 0;
  };
}

function cmpValues(a: V, b: V, op: string): boolean {
  let x: number;
  if (typeof a === "number" && typeof b === "number") x = a - b;
  else if ((a === null || typeof a === "number") && (b === null || typeof b === "number"))
    x = (a ?? 0) - (b ?? 0);
  else x = toStr(a).localeCompare(toStr(b), undefined, { sensitivity: "base" });
  switch (op) {
    case "=":
      return x === 0;
    case "<>":
      return x !== 0;
    case "<":
      return x < 0;
    case ">":
      return x > 0;
    case "<=":
      return x <= 0;
    default:
      return x >= 0;
  }
}

// ---- arrays, dates, number formats --------------------------------------------

type Grid = V[][];
const asGrid = (v: V): Grid | null =>
  Array.isArray(v) ? ((Array.isArray(v[0]) ? v : [v]) as Grid) : null;

/** Apply fn element-wise when either side is an array (Excel 365 broadcasting). */
function lift(l: V, r: V, fn: (a: V, b: V) => V): V {
  const gl = asGrid(l);
  const gr = asGrid(r);
  if (!gl && !gr) return fn(l, r);
  const rows = Math.max(gl?.length ?? 1, gr?.length ?? 1);
  const cols = Math.max(gl?.[0]?.length ?? 1, gr?.[0]?.length ?? 1);
  const at = (g: Grid | null, s: V, i: number, j: number): V =>
    g ? (g[g.length === 1 ? 0 : i]?.[g[0]!.length === 1 ? 0 : j] ?? new FormulaError("#N/A")) : s;
  const out: Grid = [];
  for (let i = 0; i < rows; i++) {
    const row: V[] = [];
    for (let j = 0; j < cols; j++) row.push(fn(at(gl, l, i, j), at(gr, r, i, j)));
    out.push(row);
  }
  return out;
}

const EPOCH = Date.UTC(1899, 11, 30);
export const dateSerial = (y: number, m: number, d: number) =>
  Math.round((Date.UTC(y, m - 1, d) - EPOCH) / 86400000);
export const serialDate = (n: number) => new Date(EPOCH + Math.floor(n) * 86400000);

/** 2026-12-15 or 15/12/2026 (day first, as in Tanzania). */
export function parseDateLiteral(raw: string): number | null {
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(raw);
  if (m) return dateSerial(+m[1]!, +m[2]!, +m[3]!);
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(raw);
  if (m && +m[2]! <= 12 && +m[1]! <= 31) return dateSerial(+m[3]!, +m[2]!, +m[1]!);
  return null;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const pad = (n: number) => String(n).padStart(2, "0");

export function formatDate(n: number, fmt = "dd/mm/yyyy"): string {
  const d = serialDate(n);
  const y = d.getUTCFullYear();
  const mo = d.getUTCMonth();
  const da = d.getUTCDate();
  const wd = d.getUTCDay();
  return fmt
    .replace(/yyyy/gi, String(y))
    .replace(/mmmm/gi, "\uE001")
    .replace(/mmm/gi, "\uE002")
    .replace(/dddd/gi, "\uE003")
    .replace(/ddd/gi, "\uE004")
    .replace(/mm/gi, pad(mo + 1))
    .replace(/dd/gi, pad(da))
    .replace(/\uE001/g, MONTHS[mo]!)
    .replace(/\uE002/g, MONTHS[mo]!.slice(0, 3))
    .replace(/\uE003/g, DAYS[wd]!)
    .replace(/\uE004/g, DAYS[wd]!.slice(0, 3));
}

export function formatNumberAs(n: number, fmt: string): string {
  if (/[dmy]/i.test(fmt) && !/[#0]/.test(fmt)) return formatDate(n, fmt);
  const pct = fmt.includes("%");
  const x = pct ? n * 100 : n;
  const decPart = fmt.split(".")[1] ?? "";
  const minDec = decPart.replace(/[^0]/g, "").length;
  const maxDec = decPart.replace(/[^0#]/g, "").length;
  const grouped = fmt.includes(",");
  const s = x.toLocaleString("en-US", {
    minimumFractionDigits: minDec,
    maximumFractionDigits: maxDec,
    useGrouping: grouped,
  });
  const prefix = fmt.match(/^[^#0]*/)?.[0]?.replace(/"/g, "") ?? "";
  return prefix + s + (pct ? "%" : "");
}

function workdays(a: number, b: number, holidays: Set<number>): number {
  const sign = b >= a ? 1 : -1;
  let n = 0;
  for (let d = a; sign > 0 ? d <= b : d >= b; d += sign) {
    const wd = serialDate(d).getUTCDay();
    if (wd !== 0 && wd !== 6 && !holidays.has(d)) n++;
  }
  return n * sign;
}

export class Engine {
  private cache = new Map<string, V>();
  private stack = new Set<string>();
  /** Formula cells whose result is an array (dynamic-array spill). */
  readonly spills = new Map<string, V[][]>();
  constructor(
    private sheet: Sheet,
    private ghosts: Map<string, CellValue | FormulaError> = new Map(),
  ) {}

  /** The computed value of a cell. */
  value(a: string): CellValue | FormulaError {
    const v = this.cell(a.toUpperCase().replace(/\$/g, ""));
    return Array.isArray(v) ? ((flat(v)[0] as CellValue) ?? null) : v;
  }

  private cell(a: string): V {
    if (this.cache.has(a)) return this.cache.get(a)!;
    if (this.stack.has(a)) return new FormulaError("#CYCLE!");
    const raw = (this.sheet[a] ?? "").trim();
    let v: V;
    if (raw === "") v = this.ghosts.has(a) ? this.ghosts.get(a)! : null;
    else if (raw.startsWith("=")) {
      this.stack.add(a);
      try {
        v = this.eval(parse(tokenize(raw.slice(1))));
        if (Array.isArray(v)) {
          const rows = (Array.isArray(v[0]) ? v : [v]) as V[][];
          if (rows.length * (rows[0]?.length ?? 0) > 1) this.spills.set(a, rows);
          v = flat(v)[0] ?? null;
        }
      } catch (e) {
        v = isErr(e) ? e : new FormulaError("#ERROR!");
      }
      this.stack.delete(a);
    } else if (/^-?\d*\.?\d+%$/.test(raw)) {
      v = parseFloat(raw) / 100;
    } else if (parseDateLiteral(raw) !== null) {
      v = parseDateLiteral(raw);
    } else {
      const n = Number(raw.replace(/,/g, ""));
      v =
        Number.isFinite(n) && /^-?[\d,]*\.?\d+(e[+-]?\d+)?$/i.test(raw)
          ? n
          : /^(true|false)$/i.test(raw)
            ? /^true$/i.test(raw)
            : raw;
    }
    this.cache.set(a, v);
    return v;
  }

  private range(a: string, b: string): V[][] {
    const p = parseAddr(a);
    const q = parseAddr(b);
    if (!p || !q) throw new FormulaError("#REF!");
    const rows: V[][] = [];
    for (let r = Math.min(p.r, q.r); r <= Math.max(p.r, q.r); r++) {
      const row: V[] = [];
      for (let c = Math.min(p.c, q.c); c <= Math.max(p.c, q.c); c++)
        row.push(this.cell(addr(c, r)));
      rows.push(row);
    }
    return rows;
  }

  private eval(node: Node): V {
    switch (node.n) {
      case "lit":
        return node.v;
      case "ref":
        return this.cell(node.a.replace(/\$/g, ""));
      case "range":
        return this.range(node.a, node.b);
      case "un": {
        const x = this.eval(node.x);
        return lift(x, null, (a) => {
          const n = toNum(a);
          return isErr(n) ? n : node.op === "-" ? -n : n;
        });
      }
      case "bin": {
        const l = this.eval(node.l);
        const r = this.eval(node.r);
        if (isErr(l)) return l;
        if (isErr(r)) return r;
        const op = node.op;
        return lift(l, r, (a, b) => {
          if (isErr(a)) return a;
          if (isErr(b)) return b;
          if (op === "&") return toStr(a) + toStr(b);
          if (["=", "<>", "<", ">", "<=", ">="].includes(op)) return cmpValues(a, b, op);
          const x = toNum(a);
          const y = toNum(b);
          if (isErr(x)) return x;
          if (isErr(y)) return y;
          switch (op) {
            case "+":
              return x + y;
            case "-":
              return x - y;
            case "*":
              return x * y;
            case "/":
              return y === 0 ? new FormulaError("#DIV/0!") : x / y;
            default:
              return Math.pow(x, y);
          }
        });
      }
      case "call":
        return this.call(node.f, node.args);
    }
  }

  private nums(args: Node[]): number[] | FormulaError {
    const out: number[] = [];
    for (const a of args) {
      const v = this.eval(a);
      if (a.n === "range" || Array.isArray(v)) {
        for (const x of flat(v)) {
          if (isErr(x)) return x;
          if (typeof x === "number") out.push(x);
        }
      } else {
        const n = toNum(v);
        if (isErr(n)) return n;
        out.push(n);
      }
    }
    return out;
  }

  private call(f: string, args: Node[]): V {
    const arg = (i: number): V => (args[i] ? this.eval(args[i]!) : null);
    const num = (i: number) => toNum(arg(i));
    const str = (i: number) => toStr(arg(i));
    const need = (n: number) => {
      if (args.length < n) throw new FormulaError("#VALUE!");
    };
    switch (f) {
      case "SUM": {
        const n = this.nums(args);
        return isErr(n) ? n : n.reduce((s, x) => s + x, 0);
      }
      case "AVERAGE": {
        const n = this.nums(args);
        if (isErr(n)) return n;
        return n.length ? n.reduce((s, x) => s + x, 0) / n.length : new FormulaError("#DIV/0!");
      }
      case "MIN":
      case "MAX": {
        const n = this.nums(args);
        if (isErr(n)) return n;
        return n.length ? (f === "MIN" ? Math.min(...n) : Math.max(...n)) : 0;
      }
      case "COUNT":
        return args.flatMap((a) => flat(this.eval(a))).filter((x) => typeof x === "number").length;
      case "COUNTA":
        return args.flatMap((a) => flat(this.eval(a))).filter((x) => x !== null && x !== "").length;
      case "COUNTBLANK":
        return args.flatMap((a) => flat(this.eval(a))).filter((x) => x === null || x === "").length;
      case "ROUND":
      case "ROUNDUP":
      case "ROUNDDOWN": {
        const x = num(0);
        const d = args[1] ? num(1) : 0;
        if (isErr(x)) return x;
        if (isErr(d)) return d;
        const k = Math.pow(10, d);
        const y = x * k;
        const r =
          f === "ROUND"
            ? Math.sign(y) * Math.round(Math.abs(y) + 1e-9)
            : f === "ROUNDUP"
              ? Math.sign(y) * Math.ceil(Math.abs(y) - 1e-9)
              : Math.trunc(y);
        return r / k;
      }
      case "ABS": {
        const x = num(0);
        return isErr(x) ? x : Math.abs(x);
      }
      case "SQRT": {
        const x = num(0);
        return isErr(x) ? x : x < 0 ? new FormulaError("#VALUE!") : Math.sqrt(x);
      }
      case "IF": {
        need(2);
        const cond = arg(0);
        if (Array.isArray(cond)) {
          const yes = arg(1);
          const no = args[2] ? arg(2) : false;
          return lift(cond, null, (c) => {
            const b = toBool(c);
            return isErr(b)
              ? b
              : b
                ? Array.isArray(yes)
                  ? (flat(yes)[0] ?? null)
                  : yes
                : Array.isArray(no)
                  ? (flat(no)[0] ?? null)
                  : no;
          });
        }
        const c = toBool(cond);
        if (isErr(c)) return c;
        return c ? arg(1) : args[2] ? arg(2) : false;
      }
      case "IFERROR": {
        need(2);
        const v = arg(0);
        return isErr(v) ? arg(1) : v;
      }
      case "AND":
      case "OR": {
        const bs: boolean[] = [];
        for (const a of args)
          for (const x of flat(this.eval(a))) {
            const b = toBool(x);
            if (isErr(b)) return b;
            bs.push(b);
          }
        return f === "AND" ? bs.every(Boolean) : bs.some(Boolean);
      }
      case "NOT": {
        const b = toBool(arg(0));
        return isErr(b) ? b : !b;
      }
      case "COUNTIF": {
        need(2);
        const m = matcher(arg(1));
        return flat(arg(0)).filter(m).length;
      }
      case "SUMIF":
      case "AVERAGEIF": {
        need(2);
        const range = flat(arg(0));
        const m = matcher(arg(1));
        const sums = args[2] ? flat(arg(2)) : range;
        const picked = range
          .map((v, i) => (m(v) ? sums[i] : undefined))
          .filter((v): v is V => v !== undefined && typeof v === "number") as number[];
        if (f === "SUMIF") return picked.reduce((s, x) => s + x, 0);
        return picked.length
          ? picked.reduce((s, x) => s + x, 0) / picked.length
          : new FormulaError("#DIV/0!");
      }
      case "SUMPRODUCT": {
        const arrs = args.map((a) => flat(this.eval(a)));
        const n = arrs[0]?.length ?? 0;
        let s = 0;
        for (let i = 0; i < n; i++) {
          let p = 1;
          for (const a of arrs) {
            const x = a[i];
            p *= typeof x === "number" ? x : 0;
          }
          s += p;
        }
        return s;
      }
      case "VLOOKUP": {
        need(3);
        const key = arg(0);
        const table = arg(1);
        const col = num(2);
        if (isErr(col)) return col;
        if (!Array.isArray(table)) return new FormulaError("#VALUE!");
        const approx = args[3] ? toBool(arg(3)) : true;
        if (isErr(approx)) return approx;
        const rows = table as V[][];
        if (col < 1 || col > (rows[0]?.length ?? 0)) return new FormulaError("#REF!");
        if (!approx) {
          const row = rows.find((r) => cmpValues(r[0]!, key, "="));
          return row ? (row[col - 1] ?? null) : new FormulaError("#N/A");
        }
        let hit: V[] | undefined;
        for (const r of rows) {
          if (cmpValues(r[0]!, key, "<=")) hit = r;
          else break;
        }
        return hit ? (hit[col - 1] ?? null) : new FormulaError("#N/A");
      }
      case "XLOOKUP": {
        need(3);
        const key = arg(0);
        const look = flat(arg(1));
        const ret = flat(arg(2));
        const i = look.findIndex((v) => cmpValues(v, key, "="));
        if (i < 0) return args[3] ? arg(3) : new FormulaError("#N/A");
        return ret[i] ?? null;
      }
      case "MATCH": {
        need(2);
        const key = arg(0);
        const look = flat(arg(1));
        const i = look.findIndex((v) => cmpValues(v, key, "="));
        return i < 0 ? new FormulaError("#N/A") : i + 1;
      }
      case "INDEX": {
        need(2);
        const t = arg(0);
        const r = num(1);
        const c = args[2] ? num(2) : 1;
        if (isErr(r)) return r;
        if (isErr(c)) return c;
        if (!Array.isArray(t)) return t;
        const rows = t as V[][];
        const v = rows.length === 1 && !args[2] ? rows[0]?.[r - 1] : rows[r - 1]?.[c - 1];
        return v === undefined ? new FormulaError("#REF!") : v;
      }
      case "CONCAT":
      case "CONCATENATE":
        return args
          .flatMap((a) => flat(this.eval(a)))
          .map(toStr)
          .join("");
      case "TEXTJOIN": {
        need(3);
        const sep = str(0);
        const skip = toBool(arg(1));
        const parts = args
          .slice(2)
          .flatMap((a) => flat(this.eval(a)))
          .map(toStr);
        return (skip === true ? parts.filter((s) => s !== "") : parts).join(sep);
      }
      case "LEFT":
      case "RIGHT": {
        const s = str(0);
        const n = args[1] ? num(1) : 1;
        if (isErr(n)) return n;
        return f === "LEFT" ? s.slice(0, n) : n === 0 ? "" : s.slice(-n);
      }
      case "MID": {
        need(3);
        const s = str(0);
        const a = num(1);
        const n = num(2);
        if (isErr(a)) return a;
        if (isErr(n)) return n;
        return s.substr(a - 1, n);
      }
      case "LEN":
        return str(0).length;
      case "UPPER":
        return str(0).toUpperCase();
      case "LOWER":
        return str(0).toLowerCase();
      case "PROPER":
        return str(0)
          .toLowerCase()
          .replace(/(^|[^a-z'])([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase());
      case "TRIM":
        return str(0).trim().replace(/\s+/g, " ");
      case "IFS": {
        for (let i = 0; i + 1 < args.length; i += 2) {
          const c = toBool(arg(i));
          if (isErr(c)) return c;
          if (c) return arg(i + 1);
        }
        return new FormulaError("#N/A");
      }
      case "SWITCH": {
        need(3);
        const v = arg(0);
        let i = 1;
        for (; i + 1 < args.length; i += 2) if (cmpValues(v, arg(i), "=")) return arg(i + 1);
        return i < args.length ? arg(i) : new FormulaError("#N/A");
      }
      case "CHOOSE": {
        const k = num(0);
        if (isErr(k)) return k;
        return args[k] ? arg(k) : new FormulaError("#VALUE!");
      }
      case "SUMIFS":
      case "AVERAGEIFS":
      case "MAXIFS":
      case "MINIFS":
      case "COUNTIFS": {
        const start = f === "COUNTIFS" ? 0 : 1;
        const target = f === "COUNTIFS" ? null : flat(arg(0));
        const pairs: [V[], (v: V) => boolean][] = [];
        for (let i = start; i + 1 < args.length; i += 2)
          pairs.push([flat(arg(i)), matcher(arg(i + 1))]);
        const n = pairs[0]?.[0].length ?? 0;
        const hits: number[] = [];
        let count = 0;
        for (let i = 0; i < n; i++) {
          if (!pairs.every(([r, m]) => m(r[i] ?? null))) continue;
          count++;
          const x = target?.[i];
          if (typeof x === "number") hits.push(x);
        }
        if (f === "COUNTIFS") return count;
        if (f === "SUMIFS") return hits.reduce((a, b) => a + b, 0);
        if (!hits.length) return f === "AVERAGEIFS" ? new FormulaError("#DIV/0!") : 0;
        if (f === "AVERAGEIFS") return hits.reduce((a, b) => a + b, 0) / hits.length;
        return f === "MAXIFS" ? Math.max(...hits) : Math.min(...hits);
      }
      case "MEDIAN": {
        const n = this.nums(args);
        if (isErr(n)) return n;
        const s2 = [...n].sort((a, b) => a - b);
        const m = Math.floor(s2.length / 2);
        return s2.length
          ? s2.length % 2
            ? s2[m]!
            : (s2[m - 1]! + s2[m]!) / 2
          : new FormulaError("#N/A");
      }
      case "MODE":
      case "MODE.SNGL": {
        const n = this.nums(args);
        if (isErr(n)) return n;
        const c = new Map<number, number>();
        n.forEach((x) => c.set(x, (c.get(x) ?? 0) + 1));
        let best: number | null = null;
        let bc = 1;
        for (const x of n) {
          if ((c.get(x) ?? 0) > bc) {
            best = x;
            bc = c.get(x)!;
          }
        }
        return best ?? new FormulaError("#N/A");
      }
      case "STDEV":
      case "STDEV.S":
      case "STDEV.P": {
        const n = this.nums(args);
        if (isErr(n)) return n;
        const mean = n.reduce((a, b) => a + b, 0) / n.length;
        const ss = n.reduce((a, b) => a + (b - mean) ** 2, 0);
        const d = f === "STDEV.P" ? n.length : n.length - 1;
        return d > 0 ? Math.sqrt(ss / d) : new FormulaError("#DIV/0!");
      }
      case "LARGE":
      case "SMALL": {
        const n = flat(arg(0)).filter((x): x is number => typeof x === "number");
        const k = num(1);
        if (isErr(k)) return k;
        const s2 = [...n].sort((a, b) => (f === "LARGE" ? b - a : a - b));
        return s2[k - 1] ?? new FormulaError("#VALUE!");
      }
      case "RANK":
      case "RANK.EQ": {
        const x = num(0);
        if (isErr(x)) return x;
        const n = flat(arg(1)).filter((v): v is number => typeof v === "number");
        const asc = args[2] ? num(2) : 0;
        if (!n.includes(x)) return new FormulaError("#N/A");
        return 1 + n.filter((v) => (asc ? v < x : v > x)).length;
      }
      case "INT": {
        const x = num(0);
        return isErr(x) ? x : Math.floor(x);
      }
      case "MOD": {
        const x = num(0);
        const y = num(1);
        if (isErr(x)) return x;
        if (isErr(y)) return y;
        return y === 0 ? new FormulaError("#DIV/0!") : x - y * Math.floor(x / y);
      }
      case "POWER": {
        const x = num(0);
        const y = num(1);
        if (isErr(x)) return x;
        if (isErr(y)) return y;
        return Math.pow(x, y);
      }
      case "CEILING":
      case "FLOOR":
      case "MROUND": {
        const x = num(0);
        const k = args[1] ? num(1) : 1;
        if (isErr(x)) return x;
        if (isErr(k)) return k;
        if (k === 0) return 0;
        const q = x / k;
        return (
          (f === "CEILING"
            ? Math.ceil(q - 1e-9)
            : f === "FLOOR"
              ? Math.floor(q + 1e-9)
              : Math.round(q)) * k
        );
      }
      case "TODAY": {
        const d = new Date();
        return dateSerial(d.getFullYear(), d.getMonth() + 1, d.getDate());
      }
      case "DATE": {
        const y = num(0);
        const m = num(1);
        const d = num(2);
        if (isErr(y)) return y;
        if (isErr(m)) return m;
        if (isErr(d)) return d;
        return dateSerial(y, m, d);
      }
      case "YEAR":
      case "MONTH":
      case "DAY":
      case "WEEKDAY": {
        const x = num(0);
        if (isErr(x)) return x;
        const d = serialDate(x);
        if (f === "YEAR") return d.getUTCFullYear();
        if (f === "MONTH") return d.getUTCMonth() + 1;
        if (f === "DAY") return d.getUTCDate();
        const type = args[1] ? num(1) : 1;
        const w = d.getUTCDay();
        return type === 2 ? ((w + 6) % 7) + 1 : w + 1;
      }
      case "DAYS": {
        const a = num(0);
        const b = num(1);
        if (isErr(a)) return a;
        if (isErr(b)) return b;
        return a - b;
      }
      case "EDATE":
      case "EOMONTH": {
        const x = num(0);
        const m = num(1);
        if (isErr(x)) return x;
        if (isErr(m)) return m;
        const d = serialDate(x);
        const y = d.getUTCFullYear();
        const mo = d.getUTCMonth() + m;
        if (f === "EOMONTH") return dateSerial(y, mo + 2, 0);
        const last = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
        return dateSerial(y, mo + 1, Math.min(d.getUTCDate(), last));
      }
      case "DATEDIF": {
        const a = num(0);
        const b = num(1);
        const unit = str(2).toUpperCase();
        if (isErr(a)) return a;
        if (isErr(b)) return b;
        if (b < a) return new FormulaError("#VALUE!");
        const da = serialDate(a);
        const db = serialDate(b);
        let months =
          (db.getUTCFullYear() - da.getUTCFullYear()) * 12 + db.getUTCMonth() - da.getUTCMonth();
        if (db.getUTCDate() < da.getUTCDate()) months--;
        if (unit === "D") return b - a;
        if (unit === "M") return months;
        if (unit === "Y") return Math.floor(months / 12);
        if (unit === "YM") return months % 12;
        return new FormulaError("#VALUE!");
      }
      case "NETWORKDAYS": {
        const a = num(0);
        const b = num(1);
        if (isErr(a)) return a;
        if (isErr(b)) return b;
        const h = new Set(flat(arg(2)).filter((x): x is number => typeof x === "number"));
        return workdays(a, b, h);
      }
      case "WORKDAY": {
        const a = num(0);
        let n = num(1);
        if (isErr(a)) return a;
        if (isErr(n)) return n;
        const h = new Set(flat(arg(2)).filter((x): x is number => typeof x === "number"));
        let d = a;
        const step = n >= 0 ? 1 : -1;
        while (n !== 0) {
          d += step;
          const wd = serialDate(d).getUTCDay();
          if (wd !== 0 && wd !== 6 && !h.has(d)) n -= step;
        }
        return d;
      }
      case "TEXT": {
        const v = arg(0);
        const n = toNum(v);
        return isErr(n) ? toStr(v) : formatNumberAs(n, str(1));
      }
      case "VALUE": {
        const n = toNum(str(0).replace(/[^0-9.-]/g, ""));
        return n;
      }
      case "SUBSTITUTE":
        return str(0).split(str(1)).join(str(2));
      case "REPLACE": {
        const s2 = str(0);
        const a = num(1);
        const n = num(2);
        if (isErr(a)) return a;
        if (isErr(n)) return n;
        return s2.slice(0, a - 1) + str(3) + s2.slice(a - 1 + n);
      }
      case "FIND":
      case "SEARCH": {
        const hay = f === "SEARCH" ? str(1).toLowerCase() : str(1);
        const needle = f === "SEARCH" ? str(0).toLowerCase() : str(0);
        const i = hay.indexOf(needle);
        return i < 0 ? new FormulaError("#VALUE!") : i + 1;
      }
      case "REPT": {
        const n = num(1);
        return isErr(n) ? n : str(0).repeat(Math.max(0, n));
      }
      case "TEXTBEFORE":
      case "TEXTAFTER": {
        const s2 = str(0);
        const d = str(1);
        const i = s2.indexOf(d);
        if (i < 0) return new FormulaError("#N/A");
        return f === "TEXTBEFORE" ? s2.slice(0, i) : s2.slice(i + d.length);
      }
      case "TEXTSPLIT": {
        const parts = str(0).split(str(1));
        return [parts.map((x) => x.trim())];
      }
      case "ISBLANK":
        return arg(0) === null || arg(0) === "";
      case "ISNUMBER":
        return typeof arg(0) === "number";
      case "ISTEXT":
        return typeof arg(0) === "string" && arg(0) !== "";
      case "ISERROR":
        return isErr(arg(0));
      case "HLOOKUP": {
        need(3);
        const key = arg(0);
        const t = asGrid(arg(1));
        const row = num(2);
        if (isErr(row)) return row;
        if (!t) return new FormulaError("#VALUE!");
        const j = (t[0] ?? []).findIndex((v) => cmpValues(v, key, "="));
        return j < 0 ? new FormulaError("#N/A") : (t[row - 1]?.[j] ?? new FormulaError("#REF!"));
      }
      case "PMT":
      case "PV":
      case "FV": {
        const rate = num(0);
        const n = num(1);
        const third = num(2);
        const fourth = args[3] ? num(3) : 0;
        if (isErr(rate)) return rate;
        if (isErr(n)) return n;
        if (isErr(third)) return third;
        if (isErr(fourth)) return fourth;
        const g = Math.pow(1 + rate, n);
        if (f === "PMT") {
          const pv = third;
          const fv = fourth;
          return rate === 0 ? -(pv + fv) / n : (-(pv * g + fv) * rate) / (g - 1);
        }
        if (f === "FV") {
          const pmt = third;
          const pv = fourth;
          return rate === 0 ? -(pv + pmt * n) : -(pv * g + (pmt * (g - 1)) / rate);
        }
        const pmt = third;
        const fv = fourth;
        return rate === 0 ? -(fv + pmt * n) : -(fv + (pmt * (g - 1)) / rate) / g;
      }
      case "NPV": {
        const rate = num(0);
        if (isErr(rate)) return rate;
        const n = this.nums(args.slice(1));
        if (isErr(n)) return n;
        return n.reduce((a, x, i) => a + x / Math.pow(1 + rate, i + 1), 0);
      }
      // ---- dynamic arrays (spill) ----
      case "SEQUENCE": {
        const rows = num(0);
        const cols = args[1] ? num(1) : 1;
        const start = args[2] ? num(2) : 1;
        const step = args[3] ? num(3) : 1;
        if (isErr(rows)) return rows;
        if (isErr(cols)) return cols;
        if (isErr(start)) return start;
        if (isErr(step)) return step;
        return Array.from({ length: rows }, (_, i) =>
          Array.from({ length: cols }, (_, j) => start + (i * cols + j) * step),
        );
      }
      case "TRANSPOSE": {
        const g = asGrid(arg(0));
        if (!g) return arg(0);
        return g[0]!.map((_, j) => g.map((r) => r[j] ?? null));
      }
      case "FILTER": {
        need(2);
        const g = asGrid(arg(0));
        const inc = flat(arg(1));
        if (!g) return new FormulaError("#VALUE!");
        const rows = g.filter((_, i) => {
          const b = toBool(inc[i] ?? false);
          return b === true;
        });
        if (!rows.length) return args[2] ? arg(2) : new FormulaError("#N/A");
        return rows;
      }
      case "UNIQUE": {
        const g = asGrid(arg(0));
        if (!g) return arg(0);
        const seen = new Set<string>();
        return g.filter((r) => {
          const k = r.map((x) => toStr(x).toLowerCase()).join("\u0000");
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
      }
      case "SORT": {
        const g = asGrid(arg(0));
        if (!g) return arg(0);
        const idx = (args[1] ? (num(1) as number) : 1) - 1;
        const order = args[2] ? (num(2) as number) : 1;
        return [...g].sort((a, b) => {
          const x = a[idx] ?? null;
          const y = b[idx] ?? null;
          const d =
            typeof x === "number" && typeof y === "number"
              ? x - y
              : toStr(x).localeCompare(toStr(y));
          return order < 0 ? -d : d;
        });
      }
      case "SORTBY": {
        const g = asGrid(arg(0));
        const by = flat(arg(1));
        const order = args[2] ? (num(2) as number) : 1;
        if (!g) return arg(0);
        return g
          .map((r, i) => [r, by[i] ?? null] as const)
          .sort(([, x], [, y]) => {
            const d =
              typeof x === "number" && typeof y === "number"
                ? x - y
                : toStr(x).localeCompare(toStr(y));
            return order < 0 ? -d : d;
          })
          .map(([r]) => r);
      }
      case "ARRAYFORMULA":
        return arg(0);
      case "COUNTUNIQUE":
        return new Set(
          args
            .flatMap((a) => flat(this.eval(a)))
            .filter((x) => x !== null && x !== "")
            .map((x) => toStr(x).toLowerCase()),
        ).size;
      case "PI":
        return Math.PI;
      default:
        throw new FormulaError("#NAME?");
    }
  }
}

export type Evaluated = {
  values: Record<string, CellValue | FormulaError>;
  /** Cells filled by a neighbouring dynamic-array formula. */
  spilled: Set<string>;
};

/** Evaluate every non-empty cell, spilling array results into empty neighbours. */
export function evaluateSheetFull(sheet: Sheet): Evaluated {
  const first = new Engine(sheet);
  for (const k of Object.keys(sheet)) first.value(k);
  const ghosts = new Map<string, CellValue | FormulaError>();
  const blocked = new Set<string>();
  for (const [anchor, rows] of first.spills) {
    const p = parseAddr(anchor)!;
    const cells: [string, CellValue | FormulaError][] = [];
    let clash = false;
    rows.forEach((row, i) =>
      row.forEach((v, j) => {
        if (i === 0 && j === 0) return;
        const a = addr(p.c + j, p.r + i);
        if ((sheet[a] ?? "").trim() !== "" || ghosts.has(a)) clash = true;
        cells.push([a, Array.isArray(v) ? null : (v as CellValue | FormulaError)]);
      }),
    );
    if (clash) blocked.add(anchor);
    else cells.forEach(([a, v]) => ghosts.set(a, v));
  }
  const e = new Engine(sheet, ghosts);
  const values: Record<string, CellValue | FormulaError> = {};
  for (const k of Object.keys(sheet))
    values[k] = blocked.has(k) ? new FormulaError("#SPILL!") : e.value(k);
  for (const [a] of ghosts) values[a] = e.value(a);
  return { values, spilled: new Set(ghosts.keys()) };
}

export function evaluateSheet(sheet: Sheet): Record<string, CellValue | FormulaError> {
  return evaluateSheetFull(sheet).values;
}

export function display(v: CellValue | FormulaError | undefined): string {
  if (v === undefined || v === null) return "";
  if (v instanceof FormulaError) return v.code;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return formatNumber(v);
  return v;
}

/** Move relative references when a formula is copied (fill down / right). */
export function shiftFormula(raw: string, dr: number, dc: number): string {
  if (!raw.startsWith("=")) return raw;
  let out = "";
  let inStr = false;
  const s = raw;
  for (let i = 0; i < s.length;) {
    const ch = s[i]!;
    if (ch === '"') {
      inStr = !inStr;
      out += ch;
      i++;
      continue;
    }
    if (!inStr) {
      const m = /^(\$?)([A-Za-z]{1,2})(\$?)(\d+)(?![A-Za-z0-9(])/.exec(s.slice(i));
      const prev = s[i - 1] ?? "";
      if (m && !/[A-Za-z0-9_]/.test(prev)) {
        const [all, dcAbs, col, drAbs, row] = m as unknown as [
          string,
          string,
          string,
          string,
          string,
        ];
        const c = dcAbs ? colIndex(col) : colIndex(col) + dc;
        const r = drAbs ? Number(row) - 1 : Number(row) - 1 + dr;
        out += c < 0 || r < 0 ? "#REF!" : `${dcAbs}${colName(c)}${drAbs}${r + 1}`;
        i += all.length;
        continue;
      }
    }
    out += ch;
    i++;
  }
  return out;
}
