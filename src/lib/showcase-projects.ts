import { photos, type SitePhoto } from "@/lib/photography";

/**
 * The two flagship projects shown on /projects, with full write-ups.
 * Text is Swahili (the dictionary key); English lives in i18n.en.projects.ts.
 */

export type ShowcasePart = {
  name: string;
  qty: string;
  role: string;
  /** Equipment Sourcing category, so buyers can jump to the item. */
  category?: string;
};

export type ShowcaseProject = {
  slug: "gari-la-roboti" | "umwagiliaji-janja";
  title: string;
  tagline: string;
  badge: string;
  level: string;
  duration: string;
  cover: SitePhoto;
  gallery: { photo: SitePhoto; caption: string; contain?: boolean }[];
  overview: string[];
  problem: { title: string; text: string };
  steps: { title: string; text: string }[];
  features: { title: string; text: string }[];
  parts: ShowcasePart[];
  uses: string[];
  learn: string[];
  simulation?: string;
  /** System diagram: inputs → controller → outputs, with power and connectivity. */
  diagram: {
    inputs: { label: string; sub: string }[];
    brain: { label: string; sub: string };
    outputs: { label: string; sub: string }[];
    power: string;
    link?: string;
  };
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    slug: "gari-la-roboti",
    title: "Gari la Roboti Linalokwepa Vizuizi",
    tagline:
      "Gari dogo linalojiendesha lenyewe: linaona kizuizi mbele yake kwa sensor ya ultrasonic, linasimama, linaangalia pande zote mbili na kuchagua njia iliyo wazi.",
    badge: "Robotiki",
    level: "Mwanzo hadi Kati",
    duration: "Siku 2–3",
    cover: photos.robotCar,
    gallery: [
      {
        photo: photos.robotCar,
        caption: "Gari lililokamilika: Arduino, motor driver na breadboard juu ya chasisi",
      },
      {
        photo: photos.studentsSoldering,
        caption: "Wanafunzi wakiunganisha na ku-solder nyaya za gari",
      },
      {
        photo: photos.workbenchTools,
        caption: "Benchi la kazi: magari kadhaa yakijengwa na kupimwa",
      },
      {
        photo: photos.ultrasonic,
        caption: "Sensor ya ultrasonic HC-SR04: ‘macho’ ya gari",
        contain: true,
      },
      {
        photo: photos.motors,
        caption: "Motors za DC zenye gia zinazoendesha magurudumu",
        contain: true,
      },
      { photo: photos.arduino, caption: "Arduino Uno: ubongo unaofanya maamuzi", contain: true },
    ],
    overview: [
      "Huu ni mradi bora wa kwanza kwa yeyote anayetaka kuingia kwenye robotiki. Kwa vifaa vichache na vya bei nafuu, unajenga gari linalofanya maamuzi lenyewe bila mtu kulishika.",
      "Sensor ya ultrasonic hutuma sauti isiyosikika na kupima muda inaporudi baada ya kugonga kitu. Arduino hubadilisha muda huo kuwa umbali kwa sentimita. Kizuizi kikiwa karibu kuliko sentimita 20, gari husimama, hurudi nyuma kidogo, hugeuza sensor kushoto na kulia, kisha huenda upande wenye nafasi kubwa zaidi.",
      "Mradi unaunganisha elektroniki, programu na ufundi: unajifunza kuunganisha saketi, kuandika code ya Arduino, kudhibiti motors kwa PWM na kutatua matatizo halisi gari linapokataa kufanya unachotaka.",
    ],
    problem: {
      title: "Kwa nini mradi huu ni muhimu",
      text: "Magari yanayojiendesha, roboti za maghala na hata mashine za kufagia nyumbani zote zinatumia wazo hili hili: kuhisi mazingira, kufanya uamuzi na kutenda. Ukilielewa kwenye gari dogo, umeelewa msingi wa robotiki yote.",
    },
    steps: [
      { title: "Kuhisi", text: "HC-SR04 hupima umbali wa kitu kilicho mbele mara 20 kwa sekunde." },
      {
        title: "Kufikiri",
        text: "Arduino hulinganisha umbali na kiwango cha usalama (mf. sm 20) na kuamua: endelea, simama au geuka.",
      },
      {
        title: "Kuangalia pande",
        text: "Servo huzungusha sensor kushoto na kulia; Arduino huchagua upande wenye nafasi kubwa.",
      },
      {
        title: "Kutenda",
        text: "Motor driver L298N hupokea amri na kuendesha motors mbele, nyuma au kugeuka, kwa kasi inayodhibitiwa na PWM.",
      },
    ],
    features: [
      {
        title: "Hujiendesha lenyewe",
        text: "Hakuna remote: gari huamua njia lenyewe kwa wakati halisi.",
      },
      {
        title: "Kasi inayodhibitiwa",
        text: "PWM hupunguza kasi karibu na vizuizi na kuongeza kwenye njia wazi.",
      },
      {
        title: "Linaweza kuongezewa",
        text: "Ongeza Bluetooth (HC-05) kuliendesha kwa simu, au sensor za mstari kulifanya lifuate mstari.",
      },
      {
        title: "Jaribu kwanza mtandaoni",
        text: "Endesha toleo lake kwenye Maabara ya Simulation kabla ya kununua kifaa chochote.",
      },
    ],
    parts: [
      {
        name: "Arduino Uno R3 + kebo ya USB",
        qty: "1",
        role: "Ubongo wa gari",
        category: "development-boards",
      },
      {
        name: "Sensor ya ultrasonic HC-SR04",
        qty: "1",
        role: "Kupima umbali wa vizuizi",
        category: "sensors-modules",
      },
      { name: "Servo motor SG90", qty: "1", role: "Kugeuza sensor kushoto na kulia" },
      {
        name: "Motor driver L298N",
        qty: "1",
        role: "Kuendesha motors kwa nguvu ya kutosha",
        category: "sensors-modules",
      },
      { name: "Motors za DC zenye gia + magurudumu", qty: "2", role: "Kusukuma gari" },
      { name: "Chasisi ya gari + gurudumu la mbele", qty: "1", role: "Mwili wa gari" },
      { name: "Betri 18650 (3.7V) + kishikio", qty: "2", role: "Nguvu ya motors na Arduino" },
      {
        name: "Breadboard ndogo + jumper wires",
        qty: "1 seti",
        role: "Kuunganisha bila solder",
        category: "prototyping",
      },
      {
        name: "Swichi ya kuwasha/kuzima",
        qty: "1",
        role: "Kudhibiti nguvu",
        category: "basic-electronics",
      },
    ],
    uses: [
      "Mashindano ya robotiki ya shule na vyuo",
      "Mradi wa mwisho wa mwaka kwa wanafunzi wa uhandisi",
      "Msingi wa roboti za maghala na usafirishaji",
      "Kufundishia sensor, motors na programu kwa vitendo",
    ],
    learn: [
      "Kusoma sensor ya ultrasonic na kuhesabu umbali",
      "Kudhibiti motors za DC kwa motor driver na PWM",
      "Kutumia servo motor",
      "Kuandika logic ya maamuzi (if / else) kwenye Arduino",
      "Kugawa nguvu ya betri kwa usalama",
      "Kutatua matatizo ya mzunguko na code",
    ],
    simulation: "rover-obstacle-avoider",
    diagram: {
      inputs: [
        { label: "HC-SR04", sub: "Umbali wa kizuizi" },
        { label: "Servo SG90", sub: "Kuangalia kushoto/kulia" },
      ],
      brain: { label: "Arduino Uno", sub: "Hufanya maamuzi" },
      outputs: [
        { label: "L298N", sub: "Motor driver" },
        { label: "Motors 2 za DC", sub: "Mbele, nyuma, kugeuka" },
      ],
      power: "Betri 2 × 18650 (7.4V) → L298N → 5V kwa Arduino",
      link: "Hiari: Bluetooth HC-05 kuendesha kwa simu",
    },
  },
  {
    slug: "umwagiliaji-janja",
    title: "Mfumo wa Umwagiliaji Janja (Smart Irrigation)",
    tagline:
      "Mfumo unaotumia nishati ya jua, unaopima unyevu wa udongo na hali ya hewa, kisha unamwagilia shamba lenyewe kwa kiasi sahihi — na unadhibitiwa kwa simu kutoka popote.",
    badge: "IoT na Kilimo",
    level: "Kati hadi Juu",
    duration: "Wiki 1–2",
    cover: photos.smartIrrigation,
    gallery: [
      {
        photo: photos.smartIrrigation,
        caption: "Mfano wa mfumo shambani: paneli ya jua, kidhibiti na valvu ya maji",
      },
      { photo: photos.iotPrototype, caption: "Mfano wetu wa kidhibiti cha IoT ukipimwa maabarani" },
      {
        photo: photos.esp32,
        caption: "ESP32: inapima sensor na kuwasiliana kwa Wi-Fi",
        contain: true,
      },
      {
        photo: photos.breadboardCircuit,
        caption: "Kujaribu saketi ya sensor na relay kwenye breadboard",
        contain: true,
      },
    ],
    overview: [
      "Wakulima wengi humwagilia kwa kukisia: mara nyingine maji yanazidi na kupotea, mara nyingine mimea inakosa maji wakati wa jua kali. Mfumo huu unaondoa kukisia kwa kupima udongo wenyewe.",
      "Sensor za unyevu zilizozikwa karibu na mizizi hutuma vipimo kwa kidhibiti cha ESP32 kila baada ya dakika chache. Udongo ukikauka chini ya kiwango ulichoweka, kidhibiti hufungua valvu ya maji au kuwasha pampu kupitia relay, na kufunga tena unyevu unapofikia kiwango sahihi. Kikiona mvua inanyesha, kinaahirisha umwagiliaji.",
      "Mfumo unajitegemea kwa nishati: paneli ndogo ya jua huchaji betri mchana, hivyo unafanya kazi hata shamba lisilo na umeme. Kwa Wi-Fi au moduli ya GSM, mkulima anaona hali ya shamba kwenye simu, anapokea ujumbe (SMS) na anaweza kuwasha au kuzima maji kutoka mbali.",
      "Toleo la ‘AI’ linajifunza kutokana na historia ya vipimo: linatabiri lini udongo utakauka kulingana na joto na unyevu wa hewa, na kupanga kumwagilia mapema asubuhi au jioni ambapo maji machache hupotea kwa mvuke.",
    ],
    problem: {
      title: "Tatizo tunalotatua",
      text: "Maji ni gharama na ni haba hasa kipindi cha kiangazi. Kumwagilia kwa mkono kunachukua muda na nguvu, na mara nyingi si kwa wakati sahihi. Mfumo janja unaweza kupunguza matumizi ya maji kwa kiasi kikubwa huku mavuno yakiboreka, kwa sababu kila mmea unapata maji unapoyahitaji.",
    },
    steps: [
      {
        title: "Kupima",
        text: "Sensor za unyevu wa udongo, joto na unyevu wa hewa (DHT22) na sensor ya mvua hupima shamba.",
      },
      {
        title: "Kuchambua",
        text: "ESP32 hulinganisha vipimo na viwango vya zao husika na kutabiri hitaji la maji.",
      },
      {
        title: "Kumwagilia",
        text: "Relay hufungua valvu ya solenoid au kuwasha pampu; hufunga udongo ukishalowa vya kutosha.",
      },
      {
        title: "Kujulisha",
        text: "Vipimo vinatumwa kwenye dashibodi ya simu kupitia Wi-Fi au GSM; mkulima anapokea SMS na anaweza kudhibiti kwa mbali.",
      },
    ],
    features: [
      {
        title: "Nishati ya jua",
        text: "Paneli ya jua na betri: hakuna gharama ya umeme, linafaa shamba lolote.",
      },
      {
        title: "Bila waya",
        text: "Vidhibiti vinawasiliana kwa wireless; hakuna nyaya ndefu shambani.",
      },
      {
        title: "Udhibiti kwa simu",
        text: "Ona unyevu wa udongo, washa au zima maji, na upate taarifa popote ulipo.",
      },
      {
        title: "Hustahimili hali ya hewa",
        text: "Kisanduku kisichopitisha maji na vumbi (IP65+) kwa mvua na jua kali.",
      },
      {
        title: "Maeneo mengi",
        text: "Valvu kadhaa zinaweza kudhibitiwa na kidhibiti kimoja: kila sehemu ya shamba kwa ratiba yake.",
      },
      {
        title: "Hujifunza",
        text: "Hutumia historia ya vipimo na hali ya hewa kupanga umwagiliaji kwa ufanisi zaidi.",
      },
    ],
    parts: [
      {
        name: "ESP32 DevKit",
        qty: "1",
        role: "Kidhibiti kikuu na Wi-Fi",
        category: "development-boards",
      },
      {
        name: "Sensor ya unyevu wa udongo (capacitive)",
        qty: "2–4",
        role: "Kupima maji kwenye udongo",
        category: "sensors-modules",
      },
      {
        name: "Sensor ya joto na unyevu DHT22",
        qty: "1",
        role: "Hali ya hewa",
        category: "sensors-modules",
      },
      {
        name: "Sensor ya mvua",
        qty: "1",
        role: "Kuahirisha umwagiliaji mvua ikinyesha",
        category: "sensors-modules",
      },
      {
        name: "Moduli ya relay (channel 1–4)",
        qty: "1",
        role: "Kuwasha valvu au pampu",
        category: "sensors-modules",
      },
      { name: "Valvu ya solenoid ya 12V", qty: "1+", role: "Kufungua na kufunga maji" },
      { name: "Paneli ya jua 10–20W + charge controller", qty: "1", role: "Kuchaji betri mchana" },
      { name: "Betri ya 12V (lithium au SLA)", qty: "1", role: "Nishati usiku na siku za mawingu" },
      {
        name: "Buck converter 12V→5V",
        qty: "1",
        role: "Nguvu salama ya ESP32",
        category: "basic-electronics",
      },
      {
        name: "Moduli ya GSM SIM800L (si lazima)",
        qty: "1",
        role: "SMS mahali pasipo na Wi-Fi",
        category: "sensors-modules",
      },
      {
        name: "Kisanduku kisichopitisha maji (IP65)",
        qty: "1",
        role: "Kulinda elektroniki",
        category: "prototyping",
      },
    ],
    uses: [
      "Mashamba ya mbogamboga na matunda",
      "Vitalu vya miche (nurseries) na greenhouses",
      "Bustani za shule, hoteli na makazi",
      "Mashamba yasiyo na umeme wa gridi",
    ],
    learn: [
      "Kusoma sensor za analog na digital kwa ESP32",
      "Kudhibiti mizigo mikubwa kwa usalama kwa relay",
      "Kubuni mfumo wa nishati ya jua na betri",
      "Kutuma data kwenye mtandao (IoT) na kuionyesha kwenye simu",
      "Kuandika logic ya maamuzi kulingana na vipimo",
      "Kulinda elektroniki dhidi ya maji na vumbi shambani",
    ],
    diagram: {
      inputs: [
        { label: "Unyevu wa udongo", sub: "Sensor 2–4 shambani" },
        { label: "DHT22", sub: "Joto na unyevu wa hewa" },
        { label: "Sensor ya mvua", sub: "Huahirisha umwagiliaji" },
      ],
      brain: { label: "ESP32", sub: "Huchambua na kutabiri" },
      outputs: [
        { label: "Relay", sub: "Swichi ya umeme" },
        { label: "Valvu / Pampu", sub: "Hufungua maji" },
      ],
      power: "Paneli ya jua → charge controller → betri 12V → 5V kwa ESP32",
      link: "Wi-Fi au GSM → dashibodi ya simu na SMS",
    },
  },
];

export function findShowcase(slug: string) {
  return showcaseProjects.find((p) => p.slug === slug) ?? null;
}
