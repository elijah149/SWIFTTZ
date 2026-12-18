import {
  Cpu,
  CircuitBoard,
  Radar,
  Wrench,
  Network,
  Gauge,
  PackageSearch,
  GraduationCap,
  Users,
  Hammer,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  slug: string;
  name: string;
  /** English name, also accepted as a product category. */
  en: string;
  icon: LucideIcon;
  division: "components" | "networking";
  items: string[];
};

export const categories: Category[] = [
  {
    slug: "basic-electronics",
    name: "Elektroniki ya Msingi",
    en: "Basic Electronics",
    icon: Cpu,
    division: "components",
    items: [
      "Resistors",
      "Capacitors",
      "Diodes",
      "Transistors",
      "LED",
      "Integrated Circuits",
      "Inductors",
      "Switches",
      "Connectors",
    ],
  },
  {
    slug: "development-boards",
    name: "Bodi za Maendeleo",
    en: "Development Boards",
    icon: CircuitBoard,
    division: "components",
    items: ["Arduino", "ESP32", "Raspberry Pi", "Microcontrollers", "Moduli za maendeleo"],
  },
  {
    slug: "sensors-modules",
    name: "Sensor na Moduli",
    en: "Sensors & Modules",
    icon: Radar,
    division: "components",
    items: [
      "Sensor za ultrasonic",
      "Sensor za IR",
      "Sensor za joto",
      "Sensor za unyevu",
      "Moduli za GSM",
      "Moduli za GPS",
      "Moduli za relay",
      "Moduli za wireless",
    ],
  },
  {
    slug: "prototyping",
    name: "Prototyping",
    en: "Prototyping",
    icon: Wrench,
    division: "components",
    items: [
      "Breadboards",
      "Jumper wires",
      "Bodi za PCB",
      "Zana za soldering",
      "Vifuniko vya elektroniki",
    ],
  },
  {
    slug: "networking",
    name: "Networking",
    en: "Networking",
    icon: Network,
    division: "networking",
    items: [
      "Routers",
      "Switches",
      "Access points",
      "Ethernet cables",
      "RJ45 connectors",
      "Zana za crimping",
      "Network adapters",
      "Vifaa vya fiber optic",
    ],
  },
  {
    slug: "testing-equipment",
    name: "Vifaa vya Kupima",
    en: "Testing Equipment",
    icon: Gauge,
    division: "components",
    items: [
      "Digital multimeters",
      "Oscilloscopes",
      "Power supplies",
      "Signal generators",
      "Vifaa vya kupima elektroniki",
    ],
  },
];

/* ---------- Stock: match published products to catalogue items ---------- */

export type StockProduct = {
  id: string;
  title: string;
  category: string | null;
  level: string | null;
  stock: number | null;
  price: number | null;
  cover_image?: string | null;
  summary?: string | null;
};

export type ItemStock = {
  item: string;
  /** "in" = available now, "out" = listed but sold out, "order" = not listed, we source it. */
  status: "in" | "out" | "order";
  quantity: number;
  products: StockProduct[];
};

const norm = (v: string | null | undefined) =>
  (v ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
/** "Resistors" → "resistor", "Integrated Circuits" → "integrated circuit". */
const stem = (v: string) =>
  norm(v)
    .split(" ")
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w))
    .join(" ");

export function categoryMatches(category: Category, value: string | null) {
  const v = norm(value);
  return v !== "" && [category.slug, category.name, category.en].some((n) => norm(n) === v);
}

export function itemMatches(item: string, product: StockProduct) {
  const want = stem(item);
  if (!want) return false;
  if (product.level && stem(product.level) === want) return true;
  return ` ${stem(product.title)} `.includes(` ${want} `);
}

/** Stock state for every item of a category, from published products. */
export function categoryStock(category: Category, products: StockProduct[]): ItemStock[] {
  const own = products.filter(
    (p) => categoryMatches(category, p.category) || (!p.category && p.level),
  );
  return category.items.map((item) => {
    const matched = own.filter((p) => itemMatches(item, p));
    const quantity = matched.reduce((sum, p) => sum + Math.max(0, p.stock ?? 0), 0);
    // A product with no stock number is treated as available (quantity unknown).
    const available = matched.some((p) => p.stock === null || p.stock > 0);
    const status: ItemStock["status"] = matched.length === 0 ? "order" : available ? "in" : "out";
    return { item, status, quantity, products: matched };
  });
}

export const kits = [
  { name: "Kit ya Msingi ya Elektroniki", level: "Anayeanza" },
  { name: "Kit ya Arduino kwa Wanaoanza", level: "Anayeanza" },
  { name: "Kit ya ESP32 IoT", level: "Kati" },
  { name: "Kit ya Vitendo ya Networking", level: "Kati" },
  { name: "Kit ya Power Electronics", level: "Kati" },
  { name: "Kit ya Vitendo ya Telecommunications", level: "Mzoefu" },
  { name: "Kit ya Robotic kwa Wanaoanza", level: "Kati" },
  { name: "Kit ya Embedded Systems", level: "Mzoefu" },
];

export const divisions: { title: string; text: string; icon: LucideIcon; to: string }[] = [
  {
    title: "Upatikanaji wa Vifaa",
    text: "Tunakutafutia vipengele, zana na vifaa kwa bei na muda unaojulikana.",
    icon: PackageSearch,
    to: "/sourcing",
  },
  {
    title: "Miradi na Prototyping",
    text: "Chagua mradi, pata vipengele vyote vinavyohitajika.",
    icon: Hammer,
    to: "/projects",
  },
  {
    title: "Academy ya Kujifunza",
    text: "Kozi za vitendo kutoka mzunguko wa kwanza hadi IoT.",
    icon: GraduationCap,
    to: "/academy",
  },
  {
    title: "Kituo cha Wanafunzi",
    text: "Jumuiya ya wanafunzi wa DIT na wahandisi vijana.",
    icon: Users,
    to: "/student-hub",
  },
];

export const services = [
  "Uongozi wa miradi ya mwaka wa mwisho",
  "Usanifu na simulasyon ya mizunguko",
  "Usanifu wa PCB na prototyping",
  "Maendeleo ya firmware ya embedded",
  "Ufungaji na usanidi wa mtandao",
  "Upimaji na ukarabati wa vifaa",
];
