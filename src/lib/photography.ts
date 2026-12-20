import benchAsset from "@/assets/photos/electronics-bench.png.asset.json";
import studentsAsset from "@/assets/photos/students-workshop.png.asset.json";
import siteVisitAsset from "@/assets/photos/students-site-visit.png.asset.json";
import studentsGroupAsset from "@/assets/photos/students-scaffolding.png.asset.json";
import workbenchAsset from "@/assets/photos/workbench-robot.png.asset.json";
import arduinoAsset from "@/assets/photos/arduino-uno.png.asset.json";
import ultrasonicAsset from "@/assets/photos/ultrasonic-sensor.png.asset.json";
import esp32Asset from "@/assets/photos/esp32-board.png.asset.json";
import rackAsset from "@/assets/photos/network-rack.png.asset.json";
import routerAsset from "@/assets/photos/wireless-router.png.asset.json";
import cableAsset from "@/assets/photos/ethernet-cable.png.asset.json";
import oscilloscopeAsset from "@/assets/photos/oscilloscope.png.asset.json";
import componentsKitAsset from "@/assets/photos/components-kit.png.asset.json";
import breadboardAsset from "@/assets/photos/breadboard.png.asset.json";
import breadboardCircuitAsset from "@/assets/photos/breadboard-circuit.png.asset.json";
import resistorsAsset from "@/assets/photos/resistors.png.asset.json";
import multimeterAsset from "@/assets/photos/digital-multimeter.png.asset.json";
import solderingIronAsset from "@/assets/photos/soldering-iron.png.asset.json";
import solderingStationAsset from "@/assets/photos/soldering-station.png.asset.json";
import lcdAsset from "@/assets/photos/lcd-module.png.asset.json";
import potentiometerAsset from "@/assets/photos/potentiometer.png.asset.json";
import motorsAsset from "@/assets/photos/geared-motors.png.asset.json";
import jumperWiresAsset from "@/assets/photos/jumper-wires.png.asset.json";
import capacitorsAsset from "@/assets/photos/capacitors.png.asset.json";

export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  framing?: "people";
  credit: string;
  // Only set for third-party photography: the page the licence comes from and its deed.
  source?: string;
  license?: string;
  licenseUrl?: string;
  // Optional CSS object-position for wide crops, e.g. "center 70%".
  focus?: string;
  // Poster-style artwork with text: show it whole, never cropped.
  poster?: boolean;
};

// Use the owner's supplied workshop and component photography.
// Alt text is written in Swahili (the source language) and translated through t().
const own = (asset: { url: string }, alt: string, width: number, height: number): SitePhoto => ({
  src: asset.url,
  alt,
  width,
  height,
  credit: "SwiftTech Tz",
  license: "Picha zetu wenyewe",
});

// Photos stored in /public/photos (owner's own work, plus two Unsplash photos).
const local = (
  file: string,
  alt: string,
  width: number,
  height: number,
  people = false,
): SitePhoto => ({
  src: `/photos/${file}`,
  alt,
  width,
  height,
  credit: "SwiftTech Tz",
  license: "Picha zetu wenyewe",
  ...(people ? { framing: "people" as const } : {}),
});

const unsplash = (
  file: string,
  alt: string,
  width: number,
  height: number,
  source: string,
): SitePhoto => ({
  src: `/photos/${file}`,
  alt,
  width,
  height,
  credit: "Unsplash",
  source,
  license: "Unsplash License",
  licenseUrl: "https://unsplash.com/license",
});

export const photos = {
  bench: own(
    benchAsset,
    "Benchi ya elektroniki yenye oscilloscope, bodi ya Arduino, breadboard na kit ya vipengele",
    1536,
    1024,
  ),
  students: {
    ...own(
      studentsAsset,
      "Wanafunzi wakiunganisha mizunguko kwenye benchi katika warsha ya SwiftTech Tz",
      1008,
      756,
    ),
    framing: "people",
  },
  siteVisit: {
    ...own(
      siteVisitAsset,
      "Wanafunzi wakiwa na helmeti ngumu na jaketi za kuakisi kwenye ziara ya tovuti ya ujenzi",
      735,
      490,
    ),
    framing: "people",
  },
  studentsGroup: {
    ...own(
      studentsGroupAsset,
      "Wanafunzi wakiwa na helmeti za bluu na jaketi za kuakisi mbele ya kiunzi cha ujenzi",
      735,
      490,
    ),
    framing: "people",
  },
  workbench: own(
    workbenchAsset,
    "Benchi ya kazi yenye multimeter, gari la roboti, betri na zana za mkono",
    756,
    1008,
  ),
  arduino: own(arduinoAsset, "Bodi ya maendeleo ya Arduino Uno yenye kebo ya USB", 800, 800),
  ultrasonic: own(
    ultrasonicAsset,
    "Moduli ya sensor ya ultrasonic HC-SR04 yenye pini za header",
    800,
    800,
  ),
  esp32: own(
    esp32Asset,
    "Bodi ya maendeleo ya ESP32 yenye moduli ya wireless iliyowekwa",
    1000,
    1000,
  ),
  rack: own(
    rackAsset,
    "Rack ya mtandao yenye switches, panel ya patch na nyaya zilizopangwa",
    1200,
    900,
  ),
  router: own(routerAsset, "Router ya wireless yenye antena nne za nje", 1080, 1350),
  cable: own(cableAsset, "Kebo ya Ethernet ya bluu iliyokunjwa yenye plugs za RJ45", 1200, 1200),
  oscilloscope: own(
    oscilloscopeAsset,
    "Oscilloscope ya dijitali inayoonyesha wimbi la sine kwenye benchi ya majaribio",
    670,
    300,
  ),
  componentsKit: own(
    componentsKitAsset,
    "Kit ya vipengele vilivyopangwa yenye resistors, LED, capacitors na integrated circuits",
    611,
    530,
  ),
  breadboard: own(
    breadboardAsset,
    "Breadboard isiyo na soldering kando ya moduli ya LCD ya herufi",
    480,
    300,
  ),
  breadboardCircuit: own(
    breadboardCircuitAsset,
    "Mzunguko kwenye breadboard wenye vipengele na jumper wires",
    500,
    493,
  ),
  resistors: own(resistorsAsset, "Resistors za axial zenye mikanda ya rangi ya upinzani", 640, 480),
  multimeter: own(
    multimeterAsset,
    "Multimeter ya dijitali yenye nyaya nyekundu na nyeusi za kupima",
    236,
    326,
  ),
  solderingIron: own(
    solderingIronAsset,
    "Chuma cha soldering cha umeme chenye kebo ya nguvu",
    420,
    424,
  ),
  solderingStation: own(
    solderingStationAsset,
    "Kituo cha soldering na hot-air rework chenye zana",
    736,
    719,
  ),
  lcd: own(lcdAsset, "Moduli ya LCD ya herufi yenye bodi ya kiunganishi", 800, 800),
  potentiometer: own(
    potentiometerAsset,
    "Potentiometer ya rotary yenye shimoni na vituo vitatu",
    480,
    480,
  ),
  motors: own(motorsAsset, "Motors mbili za DC za njano zenye gia kwa robotiki", 800, 800),
  jumperWires: own(
    jumperWiresAsset,
    "Jumper wires za rangi mbalimbali zenye viunganishi vya pini",
    1000,
    1000,
  ),
  capacitors: own(
    capacitorsAsset,
    "Capacitors za electrolytic mchanganyiko zenye waya za risasi",
    600,
    403,
  ),
  aboutSoldering: {
    ...unsplash(
      "about-soldering.jpg",
      "Fundi akiunganisha vipengele kwenye bodi ya saketi kwa soldering iron",
      1092,
      726,
      "https://unsplash.com/photos/man-fixing-the-device-using-soldering-iron-uM9Fz2eVhIM",
    ),
    framing: "people" as const,
    focus: "60% 72%",
  },
  circuitBoard: unsplash(
    "circuit-board.jpg",
    "Bodi ya saketi ya kompyuta yenye chips, heatsinks na vipengele vidogo",
    1122,
    725,
    "https://unsplash.com/s/photos/circuit-board",
  ),
  iotPrototype: local(
    "iot-prototype.jpg",
    "Kifaa cha IoT kilichotengenezwa na wanafunzi kikiwaka taa ya kijani",
    756,
    1008,
  ),
  pcb3dBoard: local(
    "pcb-3d-board.jpg",
    "Muonekano wa 3D wa PCB ya taa za barabarani kwenye Proteus",
    1000,
    728,
  ),
  pcbLayout: local(
    "pcb-layout.jpg",
    "Mpangilio (layout) wa PCB ya taa za barabarani kwenye Proteus",
    1404,
    644,
  ),
  schematicLedChaser: local(
    "schematic-led-chaser.jpg",
    "Mchoro wa saketi ya LED chaser yenye 74LS164 kwenye Proteus",
    691,
    451,
  ),
  pcb3dRender: local(
    "pcb-3d-render.jpg",
    "PCB iliyokamilika ikionyeshwa kwa 3D kwenye Proteus",
    1465,
    763,
  ),
  robotCar: local(
    "robot-car-breadboard.jpg",
    "Gari-roboti lenye breadboard, Arduino na motor driver",
    1008,
    756,
  ),
  studentsSoldering: local(
    "students-soldering.jpg",
    "Wanafunzi wakiunganisha gari-roboti kwa soldering kwenye karakana",
    1008,
    756,
    true,
  ),
  proteusSchematic: local(
    "proteus-schematic.jpg",
    "Mchoro wa saketi ya taa za barabarani kwenye Proteus",
    1356,
    672,
  ),
  workbenchTools: local(
    "workbench-tools.jpg",
    "Benchi la kazi lenye gari-roboti, multimeter, glue gun na zana",
    756,
    1008,
  ),
  websiteDesign: {
    ...local(
      "website-design.jpg",
      "Simu janja ikionyesha tovuti ya kisasa inayoendana na kila kifaa",
      772,
      762,
    ),
    poster: true,
  },
  graphicDesign: {
    ...local(
      "graphic-design.jpg",
      "Mkono ukishika zana za ubunifu wa michoro pamoja na alama za Photoshop na Illustrator",
      772,
      762,
    ),
    poster: true,
  },
  itSupport: {
    ...local(
      "it-support.jpg",
      "Kompyuta, laptop, kamera ya CCTV na router kwa huduma za msaada wa TEHAMA",
      772,
      650,
    ),
    poster: true,
  },
  studentsLab: local(
    "students-lab.jpg",
    "Wanafunzi wa SwiftTech Tz waliovaa makoti meupe ndani ya maabara ya uhandisi",
    1317,
    733,
    true,
  ),
  studentsLabCoats: local(
    "students-lab-coats.jpg",
    "Wanafunzi wa SwiftTech Tz wakiwa wamevaa makoti meupe ya maabara mbele ya jengo la chuo",
    1348,
    770,
    true,
  ),
  studentsElectronicsLab: local(
    "students-electronics-lab.jpg",
    "Wanafunzi wa SwiftTech Tz wakiunganisha na kupima bodi za elektroniki pamoja na mwalimu wao maabarani",
    1080,
    723,
    true,
  ),
  smartIrrigation: {
    src: "/photos/smart-irrigation-field.jpg",
    alt: "Mfumo wa umwagiliaji janja shambani: paneli ya jua juu ya nguzo, kidhibiti kisichotumia waya na valvu ya maji kwenye bomba",
    width: 686,
    height: 772,
    credit: "Mobitech",
    license: "Picha ya mfano",
    focus: "center 40%",
  } as SitePhoto,
  workshopTeam: local(
    "workshop-team.jpg",
    "Timu ya wanafunzi wakijenga gari-roboti pamoja kwenye karakana",
    1008,
    756,
    true,
  ),
} satisfies Record<string, SitePhoto>;

export const categoryPhotos: Record<string, SitePhoto> = {
  "basic-electronics": photos.resistors,
  "development-boards": photos.arduino,
  "sensors-modules": photos.ultrasonic,
  prototyping: photos.breadboardCircuit,
  networking: photos.rack,
  "testing-equipment": photos.multimeter,
};

// Product records can supply their own main image and gallery without changing image rendering.
export type ProductPhotography = { main: SitePhoto; gallery: SitePhoto[] };
