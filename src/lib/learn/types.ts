/** Data model for the interactive course notes ("Soma na ujaribu"). */

/** A bilingual string: [Kiswahili, English]. */
export type L = readonly [sw: string, en: string];

export type Block =
  | { k: "p"; t: L }
  | { k: "h"; t: L }
  | { k: "list"; items: L[]; ordered?: boolean }
  | { k: "tip"; t: L }
  | { k: "warn"; t: L }
  | { k: "keys"; rows: (readonly [keys: string, action: L | string])[] }
  | { k: "code"; code: string; t?: L }
  | { k: "table"; head: (L | string)[]; rows: (L | string)[][] };

export type QuickCheck = { q: L; options: L[]; answer: number; why: L };

// ---- Try-it labs --------------------------------------------------------------

export type CellCheck = {
  cell: string;
  /** Expected value (numbers compared with a small tolerance, text case-insensitive). */
  value?: number | string;
  /** Every fragment must appear in the cell's formula (case-insensitive). */
  formulaHas?: string[];
  label: L;
};
export type NumberFormatKind = "comma" | "decimal" | "percent" | "currency" | "date";
export type FeatureCheck =
  | { feature: "cf"; range: string; op: ">" | "<" | "="; value: number | string; label: L }
  | { feature: "dv"; range: string; list: string[]; label: L }
  | { feature: "pivot"; rows: string; values: string; fn: "sum" | "count" | "average"; label: L }
  | { feature: "chart"; type: "column" | "bar" | "line" | "pie"; label: L }
  | { feature: "format"; range: string; kind: NumberFormatKind; label: L };
export type SheetCheck = CellCheck | FeatureCheck;
export type SheetTool = "format" | "cf" | "dv" | "pivot" | "chart";
export type SheetLab = {
  kind: "sheet";
  flavor?: "excel" | "gsheets";
  task: L;
  cols: number;
  rows: number;
  cells: Record<string, string>;
  /** Display formats, keyed by a cell or a range (e.g. "C2:C9": "#,##0"). */
  formats?: Record<string, string>;
  tools?: SheetTool[];
  checks: SheetCheck[];
  hint: L;
  solution: Record<string, string>;
};

export type DocCheck =
  | { type: "contains"; text: string; label: L }
  | { type: "absent"; text: string; label: L }
  | { type: "tag"; tag: string; text?: string; min?: number; label: L }
  | {
      type: "align";
      tag: string;
      text?: string;
      value: "left" | "center" | "right" | "justify";
      label: L;
    }
  | { type: "mark"; mark: "b" | "i" | "u" | "mark"; text: string; label: L }
  | { type: "list"; ordered: boolean; min: number; label: L }
  | { type: "table"; minRows: number; minCols: number; label: L }
  | { type: "comment"; label: L }
  | { type: "toc"; label: L }
  | { type: "footnote"; min?: number; label: L }
  | { type: "noRevisions"; label: L }
  | { type: "header"; text: string; label: L }
  | { type: "pageNumber"; label: L };
export type DocFeature = "toc" | "footnote" | "track" | "headerFooter";
export type DocLab = {
  kind: "doc";
  flavor?: "word" | "gdocs";
  task: L;
  html: string | L;
  features?: DocFeature[];
  checks: DocCheck[];
  hint: L;
};

export type PdfPage = {
  id: string;
  title: string | L;
  blank?: boolean;
  rotation?: number;
  form?: boolean;
  scanned?: boolean;
};
export type PdfFile = { name: string; sizeKb: number; pages: PdfPage[] };
export type PdfCheck =
  | { type: "order"; ids: string[]; label: L }
  | { type: "upright"; label: L }
  | { type: "removed"; id: string; label: L }
  | { type: "signed"; id: string; label: L }
  | { type: "filled"; id: string; label: L }
  | { type: "protected"; label: L }
  | { type: "maxSize"; kb: number; label: L }
  | { type: "merged"; label: L }
  | { type: "extracted"; ids: string[]; label: L }
  | { type: "ocr"; label: L }
  | { type: "watermark"; text: string; label: L }
  | { type: "pageNumbers"; label: L }
  | { type: "bookmark"; id: string; label: L }
  | { type: "exported"; format: "docx" | "xlsx" | "pdfa"; label: L };
export type PdfTool = "ocr" | "watermark" | "pageNumbers" | "bookmark" | "export";
export type PdfLab = {
  kind: "pdf";
  task: L;
  files: PdfFile[];
  tools?: PdfTool[];
  checks: PdfCheck[];
  hint: L;
};

export type MailCheck = {
  field: "to" | "cc" | "bcc" | "subject" | "body" | "attachment";
  includes: string;
  label: L;
};
export type MailLab = { kind: "gmail"; task: L; checks: MailCheck[]; hint: L };

export type ShareRole = "viewer" | "commenter" | "editor";
export type ShareCheck =
  | { type: "person"; email: string; role: ShareRole; label: L }
  | { type: "link"; access: "restricted" | "anyone"; role?: ShareRole; label: L }
  | { type: "notInvited"; email: string; label: L };
export type ShareLab = { kind: "share"; task: L; file: string; checks: ShareCheck[]; hint: L };

export type CalCheck =
  | { type: "title"; includes: string; label: L }
  | { type: "date"; value: string; label: L }
  | { type: "time"; start: string; minutes: number; label: L }
  | { type: "guest"; email: string; label: L }
  | { type: "meet"; label: L };
export type CalendarLab = { kind: "calendar"; task: L; date: string; checks: CalCheck[]; hint: L };

export type MergeCheck =
  | { type: "field"; field: string; label: L }
  | { type: "preview"; label: L }
  | { type: "merged"; label: L };
export type MergeLab = {
  kind: "merge";
  task: L;
  template: string | L;
  records: Record<string, string>[];
  checks: MergeCheck[];
  hint: L;
};

export type SlideLayout =
  "title" | "title-content" | "two-content" | "section" | "title-only" | "blank";
export type SlideSpec = {
  layout: SlideLayout;
  title?: string;
  body?: string;
  notes?: string;
  image?: boolean;
};
export type SlideCheck =
  | { type: "count"; min: number; label: L }
  | { type: "layout"; index: number; layout: SlideLayout; label: L }
  | { type: "title"; index: number; includes: string; label: L }
  | { type: "bullets"; index: number; min: number; label: L }
  | { type: "maxBullets"; max: number; label: L }
  | { type: "theme"; label: L }
  | { type: "transition"; effect?: string; all?: boolean; label: L }
  | {
      type: "animation";
      index: number;
      target: "title" | "body" | "image";
      effect?: string;
      label: L;
    }
  | { type: "animOrder"; index: number; first: "title" | "body" | "image"; label: L }
  | { type: "notes"; index: number; min: number; label: L }
  | { type: "order"; titles: string[]; label: L }
  | { type: "image"; index: number; label: L }
  | { type: "presented"; label: L };
export type SlideLab = {
  kind: "slides";
  flavor?: "powerpoint" | "gslides";
  task: L;
  slides: SlideSpec[];
  checks: SlideCheck[];
  hint: L;
};

export type FormQType =
  "short" | "paragraph" | "multiple" | "checkbox" | "dropdown" | "scale" | "date";
export type FormCheck =
  | { type: "title"; includes: string; label: L }
  | { type: "count"; min: number; label: L }
  | { type: "question"; qtype: FormQType; minOptions?: number; label: L }
  | { type: "required"; min: number; label: L }
  | { type: "quiz"; label: L }
  | { type: "validation"; label: L };
export type FormsLab = { kind: "forms"; task: L; checks: FormCheck[]; hint: L };

// ---- Generic and creative labs -----------------------------------------------------

export type OrderLab = { kind: "order"; task: L; items: string[]; hint: L };
export type MatchLab = {
  kind: "match";
  task: L;
  groups: string[];
  items: { text: string; group: string }[];
  hint: L;
};
export type CalcLab = {
  kind: "calc";
  task: L;
  questions: { label: string; answer: number; tol?: number; unit?: string }[];
  working?: string;
  hint: L;
};

export type DesignEl = {
  id: string;
  type: "text" | "rect" | "circle" | "image";
  x: number;
  y: number;
  w: number;
  h: number;
  text?: string;
  size?: number;
  weight?: number;
  color?: string;
  fill?: string;
  align?: "left" | "center" | "right";
  font?: string;
};
export type DesignCheck =
  | { type: "size"; w: number; h: number; label: L }
  | { type: "text"; includes: string; minSize?: number; label: L }
  | { type: "contrast"; min: number; label: L }
  | { type: "align"; mode: "left" | "center"; minCount: number; label: L }
  | { type: "margin"; min: number; label: L }
  | { type: "maxColors"; max: number; label: L }
  | { type: "maxFonts"; max: number; label: L }
  | { type: "hierarchy"; ratio: number; label: L }
  | { type: "count"; el: DesignEl["type"]; min: number; label: L }
  | { type: "bg"; not: string; label: L };
export type DesignLab = {
  kind: "design";
  task: L;
  width: number;
  height: number;
  bg: string;
  elements: DesignEl[];
  checks: DesignCheck[];
  hint: L;
};

export type TimelineClip = { id: string; name: string; dur: number; color: string };
export type TimelineCheck =
  | { type: "order"; ids: string[]; label: L }
  | { type: "removed"; id: string; label: L }
  | { type: "trimmed"; id: string; maxDur: number; label: L }
  | { type: "maxDuration"; seconds: number; label: L }
  | { type: "transitions"; min: number; label: L }
  | { type: "text"; includes: string; label: L }
  | { type: "music"; label: L }
  | { type: "musicVolume"; max: number; label: L }
  | { type: "aspect"; value: "9:16" | "16:9" | "1:1"; label: L }
  | { type: "captions"; label: L }
  | { type: "speed"; id: string; value: number; label: L }
  | { type: "exported"; resolution?: string; fps?: number; label: L };
export type TimelineLab = {
  kind: "timeline";
  task: L;
  clips: TimelineClip[];
  checks: TimelineCheck[];
  hint: L;
};

export type CameraScene = "portrait" | "landscape" | "night" | "sports" | "food" | "product";
export type CameraCheck =
  | { type: "exposure"; label: L }
  | { type: "shutterMin"; denom: number; label: L }
  | { type: "isoMax"; max: number; label: L }
  | { type: "apertureMax"; f: number; label: L }
  | { type: "apertureMin"; f: number; label: L }
  | { type: "thirds"; label: L }
  | { type: "focus"; label: L }
  | { type: "grid"; label: L }
  | { type: "wb"; value: "auto" | "daylight" | "cloudy" | "tungsten"; label: L }
  | { type: "lens"; value: "0.5x" | "1x" | "2x"; label: L }
  | { type: "flashOff"; label: L };
export type CameraLab = {
  kind: "camera";
  task: L;
  scene: CameraScene;
  checks: CameraCheck[];
  hint: L;
};

export type WriteCheck =
  | { type: "any"; words: string[]; label: L }
  | { type: "all"; words: string[]; label: L }
  | { type: "none"; words: string[]; label: L }
  | { type: "maxChars"; n: number; label: L }
  | { type: "minWords"; n: number; label: L }
  | { type: "maxWords"; n: number; label: L }
  | { type: "count"; pattern: string; min: number; max?: number; label: L };
/** Free-writing exercise (captions, emails, proposals, prompts) checked against simple rules. */
export type WriteLab = {
  kind: "write";
  task: L;
  start?: string;
  placeholder?: string;
  rows?: number;
  checks: WriteCheck[];
  hint: L;
  example?: string;
};

export type CodeCheck =
  | { type: "output"; includes: string; label: L }
  | { type: "outputLines"; equals: string[]; label: L }
  | { type: "codeHas"; words: string[]; label: L }
  | { type: "noError"; label: L };
/** Python exercise run in the browser (Pyodide). */
export type CodeLab = {
  kind: "code";
  lang: "python";
  task: L;
  start: string;
  /** Lines fed to input(), in order. */
  stdin?: string[];
  checks: CodeCheck[];
  hint: L;
  solution: string;
};

export type Lab =
  | CodeLab
  | WriteLab
  | SheetLab
  | DocLab
  | PdfLab
  | MailLab
  | ShareLab
  | CalendarLab
  | MergeLab
  | SlideLab
  | FormsLab
  | OrderLab
  | MatchLab
  | CalcLab
  | DesignLab
  | TimelineLab
  | CameraLab;

export type Lesson = {
  id: string;
  title: L;
  minutes: number;
  intro: L;
  blocks: Block[];
  lab?: Lab;
  quiz: QuickCheck[];
};

export type Level = "beginner" | "intermediate" | "advanced";
export const LEVEL_META: Record<Level, { label: string; cls: string }> = {
  beginner: {
    label: "Ngazi ya mwanzo",
    cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  intermediate: {
    label: "Ngazi ya kati",
    cls: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
  },
  advanced: {
    label: "Ngazi ya juu",
    cls: "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
  },
};
export type Chapter = { title: L; level?: Level; lessons: Lesson[] };

export type LearnCourse = {
  slug: string;
  app: string;
  title: L;
  tagline: L;
  chapters: Chapter[];
  /** Extra scenario questions used only in the professional final exam. */
  exam?: QuickCheck[];
};

export const pick = (l: L, lang: string) => (lang === "en" ? l[1] : l[0]);
export const pickAny = (v: string | L, lang: string) => (typeof v === "string" ? v : pick(v, lang));
export const l = (sw: string, en: string): L => [sw, en] as const;

/** Extended notes for each lesson, keyed by lesson id; appended after the lesson's own blocks. */
export type LessonExtra = Record<string, Block[]>;
