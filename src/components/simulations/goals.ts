import type { Goal } from "./types";
// Goal lists live here so pages can show goal counts without loading every simulator.

export const CIRCUIT_GOALS: Goal[] = [
  { id: "led-on", label: ["Washa LED (mkondo kati ya 5 na 25 mA)", "Light the LED (5–25 mA)"] },
  {
    id: "led-10ma",
    label: ["Weka mkondo wa LED kuwa 10 mA (±1 mA)", "Set the LED current to 10 mA (±1 mA)"],
  },
  {
    id: "measure",
    label: [
      "Pima voltage ya R1 kwa multimeter",
      "Measure the voltage across R1 with the multimeter",
    ],
  },
  {
    id: "burn",
    label: [
      "Choma LED kwa makusudi — ujifunze kwa nini resistor inahitajika",
      "Burn an LED on purpose — learn why a resistor is needed",
    ],
  },
  {
    id: "parallel",
    label: [
      "Tengeneza saketi ya parallel ambapo matawi yote mawili yana mkondo",
      "Build a parallel circuit with current in both branches",
    ],
  },
];

export const LOGIC_GOALS: Goal[] = [
  {
    id: "and-all",
    label: ["Jaribu michanganyiko yote 4 ya AND", "Try all 4 input combinations on AND"],
  },
  { id: "all-gates", label: ["Fungua milango yote 7", "Open all 7 gates"] },
  {
    id: "xor-diff",
    label: ["Pata XOR ikitoa 1 (pembejeo tofauti)", "Get XOR to output 1 (different inputs)"],
  },
  {
    id: "half-adder",
    label: [
      "Kwenye half adder, hesabu 1 + 1 (Carry = 1)",
      "On the half adder, compute 1 + 1 (Carry = 1)",
    ],
  },
];

export const METER_GOALS: Goal[] = [
  {
    id: "dc",
    label: [
      "Pima betri ya 9 V kwenye safu sahihi ya V⎓ (9.42)",
      "Measure the 9 V battery on the right V⎓ range (9.42)",
    ],
  },
  {
    id: "range",
    label: [
      "Pima resistor ya 4.7 kΩ kwenye safu bora (tarakimu nyingi bila OL)",
      "Measure the 4.7 kΩ resistor on the best range (most digits, no OL)",
    ],
  },
  {
    id: "fuse",
    label: ["Tumia continuity kugundua fuse iliyoungua", "Use continuity to find the blown fuse"],
  },
  {
    id: "current",
    label: [
      "Pima mkondo wa saketi ya LED kwa meter katika series",
      "Measure the LED circuit current with the meter in series",
    ],
  },
  {
    id: "mains",
    label: [
      "Pima soketi ya ukutani kwa usalama (V~ 600, jack ya VΩ)",
      "Measure the wall socket safely (V~ 600, VΩ jack)",
    ],
  },
  {
    id: "diode",
    label: ["Pima Vf ya LED kwa jaribio la diode", "Read the LED's Vf with the diode test"],
  },
  {
    id: "mistake",
    label: [
      "Unguza fuse ya mA kwa makusudi — ujifunze kosa hili",
      "Blow the mA fuse on purpose — learn this mistake",
    ],
  },
  {
    id: "cap",
    label: [
      "Pima capacitor kwa safu ya capacitance (F)",
      "Measure a capacitor on the capacitance (F) range",
    ],
  },
  {
    id: "sensor",
    label: [
      "Ona sensa ikibadilika: songa kitelezi cha LDR, thermistor au sola",
      "Watch a sensor change: move the LDR, thermistor or solar slider",
    ],
  },
];

export const NETWORK_GOALS: Goal[] = [
  {
    id: "lan",
    label: [
      "Ping kati ya kompyuta mbili kwenye LAN moja",
      "Ping between two computers on the same LAN",
    ],
  },
  {
    id: "cli",
    label: [
      "Sanidi router kwa Cisco CLI (conf t, interface, ip address)",
      "Configure a router with the Cisco CLI (conf t, interface, ip address)",
    ],
  },
  {
    id: "router-up",
    label: [
      "Washa interface ya router (no shutdown) iwe up/up",
      "Bring a router interface up/up (no shutdown)",
    ],
  },
  {
    id: "route",
    label: [
      "Ping kupitia router kwenda mtandao mwingine",
      "Ping through a router to another network",
    ],
  },
  {
    id: "dhcp",
    label: ["Pata IP kwa DHCP (ipconfig /renew)", "Get an IP address by DHCP (ipconfig /renew)"],
  },
  {
    id: "dns",
    label: ["Ping kwa jina: www.swifttech.tz (DNS)", "Ping by name: www.swifttech.tz (DNS)"],
  },
  {
    id: "static",
    label: [
      "Ping kupitia routers mbili kwa static routes",
      "Ping across two routers with static routes",
    ],
  },
  {
    id: "fix",
    label: [
      "Rekebisha mtandao mbovu: PC1 i-ping www.swifttech.tz",
      "Fix the broken network: PC1 pings www.swifttech.tz",
    ],
  },
  {
    id: "wifi",
    label: [
      "Unganisha simu kwenye Wi-Fi (SSID na password sahihi) na upate IP kwa DHCP",
      "Join a phone to Wi-Fi (right SSID and password) and get an IP from DHCP",
    ],
  },
  {
    id: "internet",
    label: [
      "Fika kwenye Internet: ping google.com kupitia ISP",
      "Reach the Internet: ping google.com through the ISP",
    ],
  },
];

export const RC_GOALS: Goal[] = [
  { id: "tau-1ms", label: ["Weka τ = 1 ms (±10%)", "Set τ = 1 ms (±10%)"] },
  {
    id: "full",
    label: [
      "Fanya capacitor ijae kabisa kila nusu-mzunguko (½T ≥ 5τ)",
      "Let the capacitor fully charge each half cycle (½T ≥ 5τ)",
    ],
  },
  {
    id: "filter",
    label: [
      "Tengeneza low-pass filter: mtikisiko wa Vc chini ya 0.5 V",
      "Make a low-pass filter: Vc ripple under 0.5 V",
    ],
  },
  {
    id: "cursor",
    label: [
      "Tumia kipimo (cursor) kusoma Vc kwenye skrini",
      "Use the cursor to read Vc on the screen",
    ],
  },
];

export const ROVER_GOALS: Goal[] = [
  {
    id: "drive-2m",
    label: ["Endesha gari mwenyewe umbali wa mita 2", "Drive the car yourself for 2 metres"],
  },
  {
    id: "auto-3",
    label: [
      "Washa Auto na liache likwepe vizuizi mara 3",
      "Switch to Auto and let it avoid 3 obstacles",
    ],
  },
  {
    id: "add-box",
    label: ["Weka kizuizi kipya kwa kubonyeza ramani", "Add an obstacle by clicking the map"],
  },
  { id: "led", label: ["Washa LED ya gari", "Turn on the car's LED"] },
  {
    id: "code",
    label: ["Fungua code ya Arduino inayoendesha Auto", "Open the Arduino code behind Auto"],
  },
];

export const SOLAR_GOALS: Goal[] = [
  {
    id: "no-outage",
    label: ["Hakikisha hakuna kukatika kwa umeme kwa saa 24", "Run 24 hours with no outage"],
  },
  {
    id: "balanced",
    label: [
      "Maliza siku na betri iliyojaa kama ulivyoanza (au zaidi)",
      "End the day with at least the charge you started with",
    ],
  },
  {
    id: "pump",
    label: ["Endesha pampu ya maji bila kukatika kwa umeme", "Run the water pump with no outage"],
  },
  {
    id: "lifepo4",
    label: ["Linganisha betri ya LiFePO4 na lead-acid", "Compare a LiFePO4 battery with lead-acid"],
  },
];
