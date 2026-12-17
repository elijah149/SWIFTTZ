import {
  Cpu,
  CircuitBoard,
  Radar,
  Wrench,
  Network,
  Gauge,
  Package,
  PackageSearch,
  GraduationCap,
  Users,
  Hammer,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  slug: string;
  name: string;
  icon: LucideIcon;
  division: "components" | "networking";
  items: string[];
};

export const categories: Category[] = [
  {
    slug: "basic-electronics",
    name: "Elektroniki ya Msingi",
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
    icon: CircuitBoard,
    division: "components",
    items: ["Arduino", "ESP32", "Raspberry Pi", "Microcontrollers", "Moduli za maendeleo"],
  },
  {
    slug: "sensors-modules",
    name: "Sensor na Moduli",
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
    title: "Duka la Vipengele",
    text: "Vipuri, bodi, sensor na zana kwa kila mradi.",
    icon: Package,
    to: "/components",
  },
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
