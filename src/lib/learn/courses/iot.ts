import {
  calcLab,
  chapter,
  codeLab,
  deep,
  E,
  lesson,
  matchLab,
  orderLab,
  Q,
  TABLE,
  UL,
  writeLab,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

type D = Parameters<typeof deep>[0];
type QQ = ReturnType<typeof Q>;
type LabT = Parameters<typeof lesson>[6];
type B = Parameters<typeof lesson>[4][number];
const L = (
  id: string,
  title: string,
  min: number,
  intro: string,
  key: B[],
  d: D,
  quiz: QQ[],
  lab: LabT,
) => lesson(id, title, min, intro, [...key, ...deep(d)], quiz, lab);

export const course: LearnCourse = {
  slug: "introduction-to-iot",
  app: "iot",
  title: E("Introduction to IoT"),
  tagline: E(
    "Understand and design Internet of Things systems: architecture, devices, connectivity (Wi-Fi, GSM, LoRa, NB-IoT), protocols (HTTP, MQTT), cloud, data, dashboards, security, power, deployment and business models for Tanzania and Africa, with a lab in every lesson.",
  ),
  chapters: [
    chapter("IoT foundations", "beginner", [
      L(
        "iot-what",
        "What the Internet of Things is",
        8,
        "IoT connects physical things (sensors, machines, meters) to the internet so they can be monitored, analysed and controlled remotely.",
        [
          TABLE(
            ["Sector", "Example in Tanzania/Africa"],
            ["Agriculture", "Soil moisture and irrigation control"],
            ["Water", "Tank and borehole level monitoring, smart meters"],
            ["Energy", "Solar home systems with pay-as-you-go (PAYG)"],
            ["Health", "Vaccine fridge temperature monitoring"],
            ["Transport/logistics", "Vehicle and boda boda tracking"],
            ["Cities", "Waste bin fill monitoring, street lights"],
          ),
        ],
        {
          about: [
            "IoT value comes from data and action: knowing a tank is empty before customers complain, or a fridge is warm before vaccines spoil.",
            "PAYG solar (e.g. companies across East Africa) is a major IoT success: devices report usage and unlock with mobile money payments.",
            "IoT is a system, not just a gadget: device, connectivity, cloud, application and people who act on information.",
          ],
          steps: [
            "List problems where remote data helps.",
            "Identify what to measure.",
            "Decide who needs the information.",
            "Decide what action follows.",
            "Estimate value (time, money saved).",
          ],
          example:
            "A water utility installs level sensors on 20 tanks. Instead of daily truck checks, staff get alerts only when tanks are low, saving fuel and time.",
          mistakes: [
            "Building gadgets without a real problem.",
            "Ignoring who acts on data.",
            "Underestimating connectivity costs.",
          ],
          practice: [
            "List 5 IoT opportunities in your area.",
            "Describe value for one in numbers.",
            "Identify users and actions.",
          ],
        },
        [
          Q(
            "IoT value mainly comes from…",
            [
              "Data that leads to action",
              "Expensive hardware",
              "Colourful dashboards",
              "Bluetooth only",
            ],
            0,
            "Outcomes.",
          ),
          Q(
            "PAYG solar uses IoT to…",
            [
              "Report usage and unlock with payments",
              "Change colour",
              "Increase voltage",
              "Make noise",
            ],
            0,
            "Business model.",
          ),
          Q(
            "An IoT system includes…",
            [
              "Device, connectivity, cloud, app, people",
              "Only sensors",
              "Only phones",
              "Only cloud",
            ],
            0,
            "End to end.",
          ),
        ],
        matchLab(
          "Match the IoT solution to the sector.",
          ["Agriculture", "Health", "Water"],
          [
            ["Soil moisture-based irrigation", "Agriculture"],
            ["Vaccine fridge alerts", "Health"],
            ["Borehole tank level monitor", "Water"],
            ["Greenhouse humidity control", "Agriculture"],
            ["Pharmacy cold-chain logger", "Health"],
            ["Smart prepaid water meter", "Water"],
          ],
          "Sector by use case.",
        ),
      ),
      L(
        "iot-architecture",
        "IoT architecture layers",
        9,
        "Most IoT systems follow the same layered architecture.",
        [
          TABLE(
            ["Layer", "Role", "Examples"],
            ["Perception (devices)", "Sense and act", "ESP32 + sensors, actuators"],
            ["Network", "Move data", "Wi-Fi, GSM/4G, LoRaWAN, NB-IoT"],
            ["Edge/gateway", "Aggregate, translate, filter", "LoRa gateway, Raspberry Pi"],
            ["Cloud/platform", "Store, process, rules", "MQTT broker, database, serverless"],
            ["Application", "Users interact", "Dashboards, mobile apps, SMS/WhatsApp alerts"],
          ),
        ],
        {
          about: [
            "Edge computing processes data near devices to reduce bandwidth and latency (e.g. only send alarms, not every reading).",
            "Interfaces between layers use protocols (MQTT, HTTP) and data formats (JSON).",
            "Thinking in layers helps troubleshoot: is the problem in the device, network, cloud or app?",
          ],
          steps: [
            "Draw the five layers for a project.",
            "Choose technology for each.",
            "Define data flows.",
            "Define commands back to devices.",
            "Identify failure points.",
          ],
          example:
            "A farm system: soil sensors (devices) → LoRa (network) → solar gateway (edge) → cloud database → farmer's phone dashboard and SMS (application).",
          mistakes: [
            "Skipping the edge where it helps.",
            "No return path for commands.",
            "Unclear data flows.",
          ],
          practice: [
            "Draw architecture for a water tank monitor.",
            "Decide what to process at the edge.",
            "List failure points per layer.",
          ],
        },
        [
          Q(
            "Gateway role?",
            [
              "Aggregate and translate data from devices",
              "Measure temperature",
              "Display charts only",
              "Charge batteries",
            ],
            0,
            "Bridge.",
          ),
          Q(
            "Edge computing helps…",
            ["Reduce bandwidth and latency", "Increase cloud costs", "Remove sensors", "Nothing"],
            0,
            "Local processing.",
          ),
          Q(
            "Dashboards belong to…",
            ["Application layer", "Perception layer", "Network layer", "Hardware only"],
            0,
            "User layer.",
          ),
        ],
        orderLab(
          "Order the data path in an IoT system.",
          [
            "Sensor measures soil moisture",
            "Microcontroller formats the reading",
            "Radio sends it over the network",
            "Gateway forwards to the cloud",
            "Cloud stores and checks rules",
            "Farmer receives dashboard update or alert",
          ],
          "Device → network → gateway → cloud → user.",
        ),
      ),
      L(
        "iot-devices",
        "IoT devices and hardware choices",
        9,
        "Choosing device hardware depends on connectivity, power, cost and environment.",
        [
          TABLE(
            ["Hardware", "Best for"],
            ["ESP32/ESP8266", "Wi-Fi devices, low cost"],
            ["ESP32 + SIM7600/SIM800", "Cellular where no Wi-Fi"],
            ["LoRa boards (RAK, Heltec, TTGO)", "Long range, low power"],
            ["Raspberry Pi", "Gateways, cameras, edge processing"],
            ["Industrial PLC/RTU", "Factories, utilities"],
            ["Commercial sensors", "Certified, rugged deployments"],
          ),
        ],
        {
          about: [
            "Device design checklist: sensors, controller, connectivity, power (battery/solar/mains), enclosure, protection, firmware updates.",
            "For many sites in Tanzania, cellular (2G/3G/4G) is more available than Wi-Fi. Check coverage and data costs.",
            "Prototype with dev boards; production uses custom PCBs or modules for reliability and cost.",
          ],
          steps: [
            "List requirements.",
            "Choose connectivity.",
            "Choose controller.",
            "Design power.",
            "Choose enclosure and protection.",
          ],
          example:
            "A rural clinic fridge monitor uses ESP32 + SIM800 (2G) because there's no Wi-Fi, powered from the clinic's solar battery with an 18650 backup.",
          mistakes: [
            "Wi-Fi devices where no Wi-Fi exists.",
            "No power plan.",
            "Dev boards in harsh environments.",
          ],
          practice: [
            "Choose hardware for 3 scenarios.",
            "Check cellular coverage at a site.",
            "Write a device requirements list.",
          ],
        },
        [
          Q(
            "No Wi-Fi at a rural site → choose…",
            ["Cellular or LoRa", "Wi-Fi only", "Bluetooth only", "USB"],
            0,
            "Coverage.",
          ),
          Q(
            "Gateways often run on…",
            ["Raspberry Pi or dedicated gateways", "LED drivers", "Relays", "Resistors"],
            0,
            "Edge computers.",
          ),
          Q(
            "Production devices usually use…",
            ["Custom PCBs/modules", "Breadboards", "Jumper wires", "Tape"],
            0,
            "Reliability.",
          ),
        ],
        matchLab(
          "Pick the hardware.",
          ["ESP32 (Wi-Fi)", "ESP32 + cellular modem", "LoRa node"],
          [
            ["Shop fridge with Wi-Fi", "ESP32 (Wi-Fi)"],
            ["Remote borehole with mobile coverage only", "ESP32 + cellular modem"],
            ["50 soil sensors across a 3 km farm", "LoRa node"],
            ["Home weather station", "ESP32 (Wi-Fi)"],
            ["Vehicle tracker", "ESP32 + cellular modem"],
            ["Battery sensors on a large estate", "LoRa node"],
          ],
          "Match connectivity to the site.",
        ),
      ),
      L(
        "iot-connectivity",
        "Connectivity options",
        10,
        "Connectivity choice affects range, power, cost and data rate.",
        [
          TABLE(
            ["Technology", "Range", "Power", "Data", "Cost"],
            ["Wi-Fi", "~50 m", "High", "High", "Low (existing router)"],
            ["Bluetooth LE", "~10–30 m", "Very low", "Low", "Low"],
            ["GSM/2G/4G", "km (towers)", "Medium–high", "Medium–high", "SIM + data bundles"],
            ["LoRa/LoRaWAN", "2–15 km", "Very low", "Very low", "Gateway + low running cost"],
            ["NB-IoT/LTE-M", "km (towers)", "Low", "Low", "Operator plans"],
            ["Satellite", "Global", "High", "Low", "Expensive"],
          ),
        ],
        {
          about: [
            "Trade-off triangle: range, power and data rate. You can usually optimise two but not all three.",
            "LoRaWAN suits sensors sending small messages occasionally (e.g. 20 bytes every 15 min). It's not for video.",
            "Data cost estimates: bytes per message × messages per month → MB per month → bundle cost.",
          ],
          steps: [
            "Estimate data size and frequency.",
            "Check site coverage.",
            "Estimate power budget.",
            "Compare costs.",
            "Pilot test.",
          ],
          example:
            "A cooperative monitors 100 maize storage bins with LoRaWAN sensors and one solar gateway, avoiding 100 SIM cards and monthly bundles.",
          mistakes: [
            "Choosing LoRa for large data.",
            "Ignoring coverage tests.",
            "Underestimating monthly data costs.",
          ],
          practice: [
            "Calculate monthly data for a sensor.",
            "Compare costs of SIM vs LoRa for 50 devices.",
            "Map coverage at a site.",
          ],
        },
        [
          Q(
            "Best for small infrequent data over km with batteries?",
            ["LoRaWAN", "Wi-Fi", "4G video", "USB"],
            0,
            "LPWAN.",
          ),
          Q(
            "Trade-off triangle includes…",
            ["Range, power, data rate", "Colour, size, weight", "Cost only", "Brand"],
            0,
            "Physics.",
          ),
          Q(
            "Streaming video needs…",
            ["High data rate (Wi-Fi/4G)", "LoRa", "BLE beacons", "NB-IoT"],
            0,
            "Bandwidth.",
          ),
        ],
        calcLab(
          "Monthly data for a cellular sensor.",
          [
            {
              label: "200 bytes every 5 min: messages per month (30 days)",
              answer: 8640,
              tol: 0,
              unit: "msgs",
            },
            { label: "Data per month (MB, ÷ 1,000,000)", answer: 1.728, tol: 0.003, unit: "MB" },
            { label: "With 3× protocol overhead (MB)", answer: 5.184, tol: 0.003, unit: "MB" },
          ],
          "12 × 24 × 30; × 200 ÷ 10⁶; × 3.",
        ),
      ),
      L(
        "iot-protocols",
        "IoT protocols: HTTP, MQTT and more",
        9,
        "Protocols define how devices and servers exchange messages.",
        [
          TABLE(
            ["Protocol", "Pattern", "Best for"],
            ["HTTP/HTTPS", "Request/response", "Simple uploads, REST APIs"],
            ["MQTT", "Publish/subscribe", "Many devices, commands, low bandwidth"],
            ["WebSocket", "Bidirectional stream", "Live dashboards"],
            ["CoAP", "Lightweight request/response (UDP)", "Constrained devices"],
            ["LoRaWAN", "LPWAN network protocol", "Long-range sensors"],
            ["Modbus", "Industrial request/response", "PLCs, meters"],
          ),
        ],
        {
          about: [
            "HTTP is easy to start (many APIs), but each request has overhead. MQTT keeps a connection open with small messages, ideal for frequent data and commands.",
            "Message design: compact JSON or binary payloads for LPWAN (bytes matter).",
            "Industrial systems often speak Modbus RTU/TCP; gateways translate to MQTT for cloud.",
          ],
          steps: [
            "Choose protocol for your needs.",
            "Design topics/endpoints.",
            "Design payloads.",
            "Implement and test.",
            "Monitor message rates.",
          ],
          example:
            "A utility gateway reads 30 electricity meters via Modbus RS-485 and publishes readings to MQTT topics for a cloud dashboard.",
          mistakes: [
            "HTTP polling every second from many devices.",
            "Huge JSON over LoRa.",
            "No message versioning.",
          ],
          practice: [
            "Compare HTTP and MQTT message sizes.",
            "Design an MQTT topic tree.",
            "Shrink a JSON payload.",
          ],
        },
        [
          Q(
            "MQTT advantage over HTTP for many devices?",
            ["Lightweight persistent pub/sub", "Bigger messages", "No broker", "Only for video"],
            0,
            "Efficiency.",
          ),
          Q(
            "Industrial meters often use…",
            ["Modbus", "BLE beacons", "HDMI", "SMS only"],
            0,
            "Industry standard.",
          ),
          Q(
            "LoRaWAN payloads should be…",
            ["Very small (bytes)", "Large JSON", "Images", "Videos"],
            0,
            "Limited data.",
          ),
        ],
        matchLab(
          "Choose the protocol.",
          ["HTTP", "MQTT", "Modbus"],
          [
            ["Device posts a reading to a REST API once an hour", "HTTP"],
            ["1,000 sensors publishing and receiving commands", "MQTT"],
            ["Reading an industrial energy meter over RS-485", "Modbus"],
            ["Fetching weather data from a public API", "HTTP"],
            ["Real-time pump control via broker", "MQTT"],
            ["PLC communication in a factory", "Modbus"],
          ],
          "Simple requests, pub/sub, industrial.",
        ),
      ),
      L(
        "iot-data",
        "Data formats and payload design",
        8,
        "Good payloads are small, clear and versioned.",
        [
          UL(
            'JSON: readable, flexible ({"t":27.4,"h":61}).',
            "Short keys save bytes.",
            "Include device ID and timestamp (or server time).",
            "Units documented (°C, %, V).",
            "Version field for future changes.",
            "Binary/CBOR for LPWAN.",
          ),
        ],
        {
          about: [
            "Scaling numbers into integers saves bytes: 27.4 °C → 274 (×10) in 2 bytes instead of text.",
            "Server-side timestamps simplify devices without RTCs; devices with buffering should send their own timestamps.",
            "Schema documentation keeps teams aligned: field names, types, units, ranges.",
          ],
          steps: [
            "List fields.",
            "Choose names and units.",
            "Decide format (JSON/binary).",
            "Add version and ID.",
            "Document schema.",
          ],
          example:
            "A LoRa soil node sends 6 bytes: moisture (1 byte), temperature ×10 (2 bytes), battery mV/10 (1 byte), status (1 byte), version (1 byte).",
          mistakes: ["Long verbose JSON over LPWAN.", "No units.", "No versioning."],
          practice: [
            "Design a JSON payload.",
            "Convert it to a 6-byte binary format.",
            "Write a schema table.",
          ],
        },
        [
          Q(
            "Why include a version field?",
            ["To handle future format changes", "To make messages bigger", "For colour", "Nothing"],
            0,
            "Compatibility.",
          ),
          Q("27.4 °C scaled ×10 becomes…", ["274", "2.74", "27", "2740"], 0, "Integer."),
          Q(
            "Short keys help…",
            ["Reduce payload size", "Add errors", "Increase cost", "Nothing"],
            0,
            "Efficiency.",
          ),
        ],
        codeLab(
          'Compare payload sizes. Create the JSON string for {"device": "tank-07", "level": 67, "battery": 3.91} with json.dumps (no spaces: separators=(",", ":")), then the short-key version {"d": "tank-07", "l": 67, "b": 3.91}. Print the length of each: 46 then 31',
          "import json\n",
          [
            { type: "outputLines", equals: ["46", "31"], label: "Prints 46 then 31" },
            { type: "codeHas", words: ["json.dumps", "len("], label: "Uses json.dumps and len()" },
          ],
          'len(json.dumps(obj, separators=(",", ":")))',
          'import json\nlong = {"device": "tank-07", "level": 67, "battery": 3.91}\nshort = {"d": "tank-07", "l": 67, "b": 3.91}\nprint(len(json.dumps(long, separators=(",", ":"))))\nprint(len(json.dumps(short, separators=(",", ":"))))',
        ),
      ),
      L(
        "iot-cloud",
        "Cloud platforms and backends",
        9,
        "The cloud receives, stores and processes IoT data, and sends commands back.",
        [
          TABLE(
            ["Option", "Examples", "Notes"],
            [
              "IoT platforms",
              "AWS IoT Core, Azure IoT Hub, Google (partners)",
              "Scalable, more complex",
            ],
            ["Hobby/education", "ThingSpeak, Blynk, Adafruit IO", "Quick start, limits"],
            [
              "Self-hosted",
              "Mosquitto + Node-RED + InfluxDB + Grafana",
              "Control, maintenance needed",
            ],
            ["App backends", "Supabase, Firebase", "Auth, database, APIs for custom apps"],
          ),
        ],
        {
          about: [
            "Core backend functions: device authentication, data ingestion, storage (time-series DB), rules/alerts, APIs for apps.",
            "Time-series databases (InfluxDB, TimescaleDB) handle timestamped sensor data efficiently.",
            "Costs scale with messages and storage; estimate early. Self-hosting on a small VPS can be cheap for small deployments.",
          ],
          steps: [
            "Choose platform.",
            "Set up device authentication.",
            "Ingest data.",
            "Store and visualise.",
            "Add rules and APIs.",
          ],
          example:
            "A startup uses Supabase to store readings from 200 water meters, with row-level security so each customer sees only their meters.",
          mistakes: [
            "No device authentication.",
            "Storing all raw data forever without plan.",
            "Ignoring cost growth.",
          ],
          practice: [
            "Send data to ThingSpeak.",
            "Set up Mosquitto locally.",
            "Estimate cloud costs for 100 devices.",
          ],
        },
        [
          Q(
            "Time-series databases store…",
            ["Timestamped sensor data efficiently", "Images only", "Passwords only", "Nothing"],
            0,
            "IoT data.",
          ),
          Q(
            "Device authentication ensures…",
            ["Only authorised devices send data", "Faster Wi-Fi", "Lower power", "More colours"],
            0,
            "Security.",
          ),
          Q(
            "Self-hosting gives…",
            [
              "Control but needs maintenance",
              "No work",
              "Unlimited free scale",
              "No security needs",
            ],
            0,
            "Trade-off.",
          ),
        ],
        calcLab(
          "Storage estimate.",
          [
            {
              label: "100 devices × 1 reading/min: readings per day",
              answer: 144000,
              tol: 0,
              unit: "",
            },
            { label: "At 50 bytes each: MB per day", answer: 7.2, tol: 0, unit: "MB" },
            { label: "GB per year (÷ 1000)", answer: 2.628, tol: 0.003, unit: "GB" },
          ],
          "100 × 1440; × 50 ÷ 10⁶; × 365 ÷ 1000.",
        ),
      ),
      L(
        "iot-dashboards",
        "Dashboards, alerts and user experience",
        9,
        "Users need clear information and timely alerts, not raw data.",
        [
          UL(
            "Show what matters: current status, trends, alerts.",
            "Use simple visuals (gauges, colours, sparkline trends).",
            "Alerts: SMS, WhatsApp, email, push.",
            "Alert rules with thresholds and delays.",
            "Language: Swahili/English for local users.",
            "Mobile-first design.",
          ),
        ],
        {
          about: [
            'Alert design: "Tank 3 below 20% (now 18%). Estimated empty in 4 hours." is better than "ALERT 0x12".',
            "Avoid alert fatigue: require conditions to persist (e.g. 10 minutes) and send reminders sparingly.",
            "Different users need different views: operators (actions), managers (summaries), technicians (diagnostics).",
          ],
          steps: [
            "Identify users.",
            "Define key metrics.",
            "Design dashboard views.",
            "Define alert rules.",
            "Test with users.",
          ],
          example:
            "A pharmacy chain's dashboard shows each fridge as green/yellow/red; SMS alerts in Swahili go to the branch manager when red for 10 minutes.",
          mistakes: ["Technical jargon in alerts.", "Too many alerts.", "Desktop-only dashboards."],
          practice: [
            "Write 3 alert messages.",
            "Design a mobile dashboard sketch.",
            "Define alert rules with delays.",
          ],
        },
        [
          Q(
            "A good alert message includes…",
            [
              "What, where, value and suggested action",
              "Only an error code",
              "Nothing",
              "Random text",
            ],
            0,
            "Actionable.",
          ),
          Q(
            "Alert fatigue is reduced by…",
            [
              "Persistence conditions and fewer alerts",
              "More alerts",
              "Louder sounds",
              "Ignoring users",
            ],
            0,
            "Relevance.",
          ),
          Q(
            "Dashboards for field users should be…",
            [
              "Mobile-first and simple",
              "Desktop only",
              "Full of raw numbers",
              "English only always",
            ],
            0,
            "UX.",
          ),
        ],
        writeLab(
          "Write an SMS alert (max 160 characters) for a water tank that dropped to 15%, including tank name, level, and a suggested action.",
          [
            { type: "maxChars", n: 160, label: "160 characters or fewer" },
            { type: "any", words: ["tank", "tanki"], label: "Names the tank" },
            { type: "count", pattern: "15\\s?%", min: 1, label: "Includes the level 15%" },
            {
              type: "any",
              words: ["pump", "refill", "check", "start", "washa", "jaza"],
              label: "Suggests an action",
            },
          ],
          "Location + value + action, short.",
          {
            rows: 2,
            example:
              "ALERT: Mbezi School Tank 2 is at 15% (low). Please start the borehole pump or arrange refill today.",
          },
        ),
      ),
    ]),
    chapter("Designing IoT systems", "intermediate", [
      L(
        "iot-power",
        "Power design for IoT devices",
        9,
        "Power often determines whether an IoT deployment succeeds.",
        [
          UL(
            "Mains + backup battery for fixed sites.",
            "Battery-only for small sensors (sleep modes).",
            "Solar + battery for remote sites.",
            "Energy budget: daily Wh consumption.",
            "Size battery for days of autonomy (cloudy days).",
            "Protect batteries (BMS, temperature).",
          ),
        ],
        {
          about: [
            "Solar sizing: panel W ≈ daily Wh ÷ (peak sun hours × system efficiency). Tanzania often has 4.5–6 peak sun hours.",
            "Autonomy: battery Wh ≈ daily Wh × days of autonomy ÷ usable depth of discharge.",
            "Radios dominate energy: transmitting less often extends battery life dramatically.",
          ],
          steps: [
            "List components' currents.",
            "Calculate daily Wh.",
            "Choose battery for autonomy.",
            "Size solar panel.",
            "Test real consumption.",
          ],
          example:
            "A LoRa weather node uses 0.5 Wh/day. A 6 Wh battery gives ~10 days of autonomy, and a 1 W panel recharges it easily.",
          mistakes: [
            "No autonomy for rainy days.",
            "Ignoring radio energy.",
            "Battery overheating in enclosures.",
          ],
          practice: [
            "Do an energy budget.",
            "Size solar for a cellular node.",
            "Measure actual consumption.",
          ],
        },
        [
          Q(
            "Largest energy consumer in many IoT nodes?",
            ["Radio transmissions", "LED indicators always", "Resistors", "Enclosure"],
            0,
            "Radio.",
          ),
          Q(
            "Days of autonomy means…",
            ["Days device runs without charging", "Days of shipping", "Warranty days", "Nothing"],
            0,
            "Backup.",
          ),
          Q(
            "Typical Tanzanian peak sun hours?",
            ["4.5–6", "0.5", "12", "24"],
            0,
            "Solar resource.",
          ),
        ],
        calcLab(
          "Solar IoT node sizing (cellular node uses 6 Wh/day).",
          [
            {
              label: "Battery Wh for 3 days autonomy at 80% usable DoD",
              answer: 22.5,
              tol: 0,
              unit: "Wh",
            },
            {
              label: "Panel W with 5 peak sun hours and 60% efficiency",
              answer: 2,
              tol: 0,
              unit: "W",
            },
            { label: "Battery capacity at 3.7 V (mAh)", answer: 6081, tol: 0.003, unit: "mAh" },
          ],
          "6 × 3/0.8; 6/(5 × 0.6); 22.5/3.7 × 1000.",
        ),
      ),
      L(
        "iot-security",
        "IoT security fundamentals",
        10,
        "Insecure IoT devices can leak data, be hijacked or become entry points to networks.",
        [
          UL(
            "Unique credentials per device; no defaults.",
            "Encrypt communication (TLS, LoRaWAN AES keys).",
            "Secure firmware updates (signed OTA).",
            "Least privilege: devices access only their topics/data.",
            "Physical security: tamper detection, sealed enclosures.",
            "Monitor for anomalies and revoke compromised devices.",
          ),
          TABLE(
            ["Threat", "Mitigation"],
            ["Default passwords", "Unique credentials"],
            ["Eavesdropping", "TLS/encryption"],
            ["Malicious firmware", "Signed updates, secure boot"],
            ["Device cloning", "Per-device keys, revocation"],
            ["Data breach", "Access control, encryption at rest"],
          ),
        ],
        {
          about: [
            "Botnets like Mirai hijacked hundreds of thousands of IoT devices with default passwords, using them for massive attacks.",
            "Privacy: collect only what's necessary, inform users, and protect personal data (PDPA 2022 in Tanzania).",
            "Security is ongoing: patch vulnerabilities, rotate keys and monitor devices.",
          ],
          steps: [
            "Threat model your system.",
            "Remove defaults.",
            "Encrypt data in transit.",
            "Secure updates.",
            "Monitor and respond.",
          ],
          example:
            "A smart meter company issues per-device certificates; when a device is stolen, its certificate is revoked and it can no longer send data.",
          mistakes: [
            "Shared passwords across devices.",
            "Unencrypted MQTT on the internet.",
            "No update mechanism.",
          ],
          practice: [
            "Write a threat model for a project.",
            "Configure MQTT with TLS and per-device users.",
            "Plan a key revocation process.",
          ],
        },
        [
          Q(
            "Mirai botnet exploited…",
            ["Default passwords", "Strong encryption", "Solar panels", "LoRa"],
            0,
            "Weak credentials.",
          ),
          Q(
            "Per-device keys allow…",
            ["Revoking a compromised device", "Sharing keys", "Faster Wi-Fi", "Nothing"],
            0,
            "Isolation.",
          ),
          Q(
            "Least privilege means devices…",
            [
              "Access only what they need",
              "Access everything",
              "Have admin rights",
              "Share accounts",
            ],
            0,
            "Limit damage.",
          ),
        ],
        matchLab(
          "Match threat to mitigation.",
          ["Unique credentials", "TLS encryption", "Signed OTA updates"],
          [
            ["Attackers try admin/admin on devices", "Unique credentials"],
            ["Someone sniffs sensor data on public Wi-Fi", "TLS encryption"],
            ["Fake firmware pushed to devices", "Signed OTA updates"],
            ["Shared password leaked online", "Unique credentials"],
            ["MQTT messages read in transit", "TLS encryption"],
            ["Malicious update installs backdoor", "Signed OTA updates"],
          ],
          "Defend each layer.",
        ),
      ),
      L(
        "iot-edge",
        "Edge computing and gateways",
        8,
        "Processing data near devices reduces costs, improves reliability and enables local control.",
        [
          UL(
            "Filter: send changes or summaries, not every reading.",
            "Aggregate: min/max/average per period.",
            "Local rules: act even when internet is down.",
            "Protocol translation: Modbus/BLE/LoRa to MQTT.",
            "Store-and-forward during outages.",
            "Edge AI: simple models on devices (TinyML).",
          ),
        ],
        {
          about: [
            "Report-by-exception: send only when values change significantly (e.g. >2%) plus a periodic heartbeat.",
            "Local control is critical in places with unreliable internet: irrigation should continue even when the cloud is unreachable.",
            "TinyML runs small ML models on microcontrollers for tasks like anomaly detection or keyword spotting.",
          ],
          steps: [
            "Identify data reduction opportunities.",
            "Implement filtering/aggregation.",
            "Add local rules.",
            "Add buffering.",
            "Test offline behaviour.",
          ],
          example:
            "A gateway aggregates 1-second vibration data into 1-minute RMS values, reducing data by 60× while still detecting pump problems.",
          mistakes: [
            "Cloud-only control logic.",
            "Sending raw high-rate data.",
            "No buffering during outages.",
          ],
          practice: [
            "Implement report-by-exception.",
            "Calculate data reduction.",
            "Test device behaviour offline.",
          ],
        },
        [
          Q(
            "Report-by-exception sends data…",
            [
              "When values change significantly (+ heartbeat)",
              "Every millisecond",
              "Never",
              "Only at midnight",
            ],
            0,
            "Efficiency.",
          ),
          Q(
            "Why local rules?",
            ["Keep working when internet is down", "Increase costs", "Slow responses", "Nothing"],
            0,
            "Resilience.",
          ),
          Q(
            "Store-and-forward means…",
            ["Buffer data during outages, send later", "Delete data", "Print data", "Encrypt only"],
            0,
            "Reliability.",
          ),
        ],
        codeLab(
          "Implement report-by-exception: send a reading only if it differs from the last sent value by more than 2 (start by sending the first reading). For readings [50, 51, 53, 54, 57, 56, 60], print the values that would be sent: 50, 53, 57, 60",
          "readings = [50, 51, 53, 54, 57, 56, 60]\n",
          [
            {
              type: "outputLines",
              equals: ["50", "53", "57", "60"],
              label: "Prints the sent values",
            },
            { type: "codeHas", words: ["abs("], label: "Uses abs() for the change" },
          ],
          "last = None; for r in readings: if last is None or abs(r - last) > 2: print(r); last = r",
          "readings = [50, 51, 53, 54, 57, 56, 60]\nlast = None\nfor r in readings:\n    if last is None or abs(r - last) > 2:\n        print(r)\n        last = r",
        ),
      ),
      L(
        "iot-lpwan",
        "LoRa, LoRaWAN and NB-IoT",
        9,
        "Low-power wide-area networks (LPWAN) connect battery sensors over kilometres.",
        [
          TABLE(
            ["", "LoRa (raw)", "LoRaWAN", "NB-IoT"],
            [
              "Infrastructure",
              "Your own radios",
              "Gateways + network server (e.g. TTN, ChirpStack)",
              "Mobile operator",
            ],
            ["Range", "km", "2–15 km", "Cellular coverage"],
            ["Cost", "Hardware only", "Gateway + server", "SIM/data plan"],
            [
              "Use",
              "Point-to-point links",
              "Many sensors, managed network",
              "Operator-managed sensors",
            ],
          ),
        ],
        {
          about: [
            "Tanzania uses the EU868 or AS923 bands depending on regulations; check TCRA rules and use correct frequency plans.",
            "LoRaWAN spreading factors trade range for data rate and airtime. Duty-cycle and fair-use limits apply.",
            "The Things Network (TTN) offers community LoRaWAN; private ChirpStack servers suit companies.",
          ],
          steps: [
            "Check regulations and frequency plan.",
            "Choose LoRa/LoRaWAN/NB-IoT.",
            "Set up gateway/server or SIM.",
            "Send small payloads.",
            "Test range and reliability.",
          ],
          example:
            "A farm uses a single LoRaWAN gateway on a water tower to cover 40 soil sensors spread over 5 km, each sending 10 bytes every 20 minutes.",
          mistakes: [
            "Wrong frequency band.",
            "Large payloads.",
            "No range test before deployment.",
          ],
          practice: [
            "Send LoRa messages between two boards.",
            "Register a device on TTN.",
            "Do a range walk test.",
          ],
        },
        [
          Q(
            "LoRaWAN needs…",
            [
              "Gateways and a network server",
              "Mobile SIM cards always",
              "Wi-Fi routers",
              "Bluetooth phones",
            ],
            0,
            "Infrastructure.",
          ),
          Q(
            "NB-IoT is provided by…",
            ["Mobile operators", "Your own gateway only", "Bluetooth", "Satellites only"],
            0,
            "Cellular.",
          ),
          Q(
            "Before using LoRa frequencies…",
            ["Check national regulations (TCRA)", "Pick any frequency", "Use 5 GHz", "Nothing"],
            0,
            "Legal.",
          ),
        ],
        matchLab(
          "LoRa, LoRaWAN or NB-IoT?",
          ["LoRa point-to-point", "LoRaWAN", "NB-IoT"],
          [
            ["Two boards linking a tank to a house 1 km away", "LoRa point-to-point"],
            ["Hundreds of sensors managed via TTN", "LoRaWAN"],
            ["Operator SIM-based meter with low power", "NB-IoT"],
            ["Simple remote button to sound a farm bell", "LoRa point-to-point"],
            ["Company private network with ChirpStack", "LoRaWAN"],
            ["Smart meters on operator network", "NB-IoT"],
          ],
          "Own link, managed LPWAN, operator LPWAN.",
        ),
      ),
      L(
        "iot-cellular",
        "Cellular IoT with GSM/4G modules",
        9,
        "Cellular modules connect devices anywhere with mobile coverage.",
        [
          UL(
            "Modules: SIM800L (2G), SIM7600 (4G), A7670, SIM7000 (LTE-M/NB-IoT).",
            "AT commands control the modem.",
            "Power: peaks up to 2 A (2G) — strong supply and capacitors.",
            "SIM data plans and APN settings.",
            "SMS for simple alerts.",
            "Check network sunset plans (2G/3G).",
          ),
        ],
        {
          about: [
            "SIM800L brownouts are the #1 issue: provide 4.0 V at 2 A peaks with a large capacitor (1000 µF).",
            "APN settings depend on the operator (e.g. internet, or operator-specific APNs). Check with your provider.",
            "SMS alerts work even without data and are understood by everyone; costs add up with frequency.",
          ],
          steps: [
            "Choose module for network availability.",
            "Provide strong power.",
            "Insert SIM and set APN.",
            "Test AT commands.",
            "Send HTTP/MQTT or SMS.",
          ],
          example:
            "A generator monitor at a remote telecom site sends SMS alerts when fuel is low and uploads hourly data over 4G.",
          mistakes: [
            "Weak power to GSM modules.",
            "Wrong APN.",
            "Relying on 2G where networks are being phased out.",
          ],
          practice: [
            "Send an AT command and read signal quality (AT+CSQ).",
            "Send an SMS from a module.",
            "Upload data via HTTP over cellular.",
          ],
        },
        [
          Q(
            "Common SIM800L issue?",
            ["Brownouts from weak power", "Too much RAM", "No SMS", "Too fast"],
            0,
            "2 A peaks.",
          ),
          Q(
            "APN settings are required for…",
            ["Mobile data connections", "SMS only", "Bluetooth", "Wi-Fi"],
            0,
            "Data.",
          ),
          Q(
            "AT+CSQ returns…",
            ["Signal quality", "Battery colour", "GPS position", "Time"],
            0,
            "Signal.",
          ),
        ],
        calcLab(
          "Cellular costs (example: TSh 1,000 per 100 MB bundle, TSh 30 per SMS).",
          [
            { label: "Device uses 6 MB/month: bundle cost (TSh)", answer: 60, tol: 0, unit: "TSh" },
            { label: "20 SMS alerts per month (TSh)", answer: 600, tol: 0, unit: "TSh" },
            { label: "Total for 50 devices per month (TSh)", answer: 33000, tol: 0, unit: "TSh" },
          ],
          "6/100 × 1000; 20 × 30; (60 + 600) × 50.",
        ),
      ),
      L(
        "iot-data-analytics",
        "Data analysis and insights",
        9,
        "IoT data becomes valuable when turned into insights and decisions.",
        [
          UL(
            "Descriptive: what happened (averages, trends).",
            "Diagnostic: why (correlations, events).",
            "Predictive: what will happen (forecasting, ML).",
            "Prescriptive: what to do (recommendations, automation).",
            "Data cleaning: gaps, spikes, sensor faults.",
            "Visualise with charts and maps.",
          ),
        ],
        {
          about: [
            "Simple analytics often bring most value: daily usage, peak times, anomalies.",
            "Predictive maintenance: rising vibration or current indicates future failure; schedule repairs before breakdown.",
            "Solar output prediction (e.g. from weather data) helps plan battery usage and maintenance.",
          ],
          steps: [
            "Collect clean data.",
            "Compute basic statistics.",
            "Visualise trends.",
            "Find anomalies.",
            "Act and measure impact.",
          ],
          example:
            "Analysis of water meter data shows a constant night-time flow at one school: a leak. Fixing it saves 3,000 litres per day.",
          mistakes: [
            "Collecting data without analysis.",
            "Ignoring data quality.",
            "Complex ML before basics.",
          ],
          practice: [
            "Compute daily averages from a log.",
            "Find night-time anomalies.",
            "Plot trends in Excel/Python.",
          ],
        },
        [
          Q(
            "Predictive maintenance uses data to…",
            ["Repair before failure", "Paint machines", "Increase failures", "Nothing"],
            0,
            "Prevention.",
          ),
          Q(
            "Constant flow at night in a school suggests…",
            ["A leak", "Perfect use", "Sensor colour", "Solar power"],
            0,
            "Anomaly.",
          ),
          Q(
            "Start analytics with…",
            ["Simple statistics and trends", "Deep learning", "Nothing", "Guessing"],
            0,
            "Basics.",
          ),
        ],
        codeLab(
          "Find a leak: hourly flow readings in litres for 00:00–05:00 are [120, 118, 125, 122, 119, 121]. Print the average night flow rounded to 1 decimal (120.8), then LEAK if the average is above 20, else OK.",
          "night = [120, 118, 125, 122, 119, 121]\n",
          [
            { type: "outputLines", equals: ["120.8", "LEAK"], label: "Prints average and LEAK" },
            { type: "codeHas", words: ["sum(", "len("], label: "Computes the average" },
          ],
          "avg = sum(night)/len(night)",
          'night = [120, 118, 125, 122, 119, 121]\navg = sum(night) / len(night)\nprint(round(avg, 1))\nprint("LEAK" if avg > 20 else "OK")',
        ),
      ),
      L(
        "iot-integration",
        "Integrations: SMS, WhatsApp, payments and apps",
        8,
        "IoT becomes useful when it connects to the tools people already use.",
        [
          UL(
            "SMS gateways (e.g. Africa's Talking, Beem) for alerts.",
            "WhatsApp Business API for richer messages.",
            "Mobile money APIs (M-Pesa, Airtel Money, Tigo Pesa) for PAYG services.",
            "Email and push notifications.",
            "Webhooks to other systems (ERP, spreadsheets).",
            "Google Sheets for simple data sharing.",
          ),
        ],
        {
          about: [
            "PAYG model: customer pays via mobile money → backend receives payment callback → sends unlock command/credit to the device.",
            "Messaging APIs cost per message; design alert frequency carefully.",
            "Webhooks let IoT platforms push events to other services instantly.",
          ],
          steps: [
            "Choose integration channel.",
            "Register API account.",
            "Implement and test in sandbox.",
            "Handle errors and retries.",
            "Monitor costs.",
          ],
          example:
            "A water kiosk accepts M-Pesa payments; the backend credits the customer's token and the ESP32 dispenses the paid litres.",
          mistakes: [
            "Testing on production payment systems.",
            "No retries for failed messages.",
            "Ignoring message costs.",
          ],
          practice: [
            "Send a test SMS via an API sandbox.",
            "Design a PAYG flow diagram.",
            "Push data to Google Sheets.",
          ],
        },
        [
          Q(
            "PAYG IoT relies on…",
            [
              "Mobile money payment callbacks",
              "Bluetooth only",
              "Manual counting",
              "Paper receipts",
            ],
            0,
            "Automation.",
          ),
          Q(
            "Test payment integrations in…",
            ["Sandbox environments", "Production first", "Customers' accounts", "Never"],
            0,
            "Safety.",
          ),
          Q(
            "Webhooks…",
            ["Push events to other systems", "Are hardware", "Store power", "Measure flow"],
            0,
            "Integration.",
          ),
        ],
        orderLab(
          "Order a PAYG water kiosk flow.",
          [
            "Customer pays via mobile money",
            "Payment provider sends a callback to the backend",
            "Backend verifies the payment",
            "Backend sends credit to the kiosk device",
            "Device dispenses the paid litres",
            "Device reports usage back to the backend",
          ],
          "Pay → verify → credit → dispense → report.",
        ),
      ),
      L(
        "iot-testing",
        "Testing and reliability",
        8,
        "IoT systems must work for months or years with little attention.",
        [
          UL(
            "Unit tests for firmware logic.",
            "Bench tests: long runs, power cycling, network loss.",
            "Environmental tests: heat, humidity, dust.",
            "Field pilots before scaling.",
            "Watchdogs and automatic recovery.",
            "Health monitoring (heartbeats).",
          ),
        ],
        {
          about: [
            "Network outages are normal: devices should buffer and retry with backoff, not crash or spam reconnects.",
            "Heartbeat messages (e.g. every hour) confirm devices are alive even when values don't change.",
            "Mean time between failures (MTBF) and uptime targets help define reliability requirements.",
          ],
          steps: [
            "Define reliability targets.",
            "Test failure scenarios.",
            "Add recovery mechanisms.",
            "Run a pilot.",
            "Monitor and improve.",
          ],
          example:
            "A 72-hour bench test with random Wi-Fi drops reveals a memory leak that would have crashed devices after 3 days in the field.",
          mistakes: ["Only testing ideal conditions.", "No heartbeats.", "Skipping pilots."],
          practice: [
            "Run a 24-hour soak test.",
            "Simulate Wi-Fi loss.",
            "Add a heartbeat message.",
          ],
        },
        [
          Q(
            "Heartbeat messages confirm…",
            ["Devices are alive", "Values changed", "Battery is full", "Nothing"],
            0,
            "Liveness.",
          ),
          Q(
            "Soak tests reveal…",
            ["Long-run bugs like memory leaks", "Colour issues", "Nothing", "Only syntax errors"],
            0,
            "Endurance.",
          ),
          Q(
            "During network loss devices should…",
            ["Buffer and retry with backoff", "Crash", "Spam reconnects", "Delete data"],
            0,
            "Resilience.",
          ),
        ],
        calcLab(
          "Uptime calculations.",
          [
            { label: "99% uptime: downtime per 30 days (hours)", answer: 7.2, tol: 0, unit: "h" },
            {
              label: "99.9% uptime: downtime per 30 days (minutes)",
              answer: 43.2,
              tol: 0,
              unit: "min",
            },
            { label: "Heartbeats per day at one per hour", answer: 24, tol: 0, unit: "" },
          ],
          "720 × 0.01; 720 × 0.001 × 60; 24.",
        ),
      ),
      L(
        "iot-smart-home",
        "Smart home and building automation",
        8,
        "Smart homes and buildings automate lighting, security, energy and comfort using IoT devices.",
        [
          TABLE(
            ["Function", "Devices"],
            ["Lighting", "Smart switches, bulbs, motion sensors"],
            ["Security", "Door sensors, cameras, alarms"],
            ["Energy", "Smart plugs, energy meters, solar monitors"],
            ["Comfort", "Fans, AC control, temperature sensors"],
            ["Water", "Tank level, leak detection, pump control"],
          ),
        ],
        {
          about: [
            "Hubs like Home Assistant integrate many brands locally, keeping working when the internet is down.",
            "Standards (Zigbee, Z-Wave, Matter, Wi-Fi) affect compatibility; choose carefully to avoid lock-in.",
            'Automations follow trigger → condition → action: "If motion after 19:00 and lights off, turn on corridor light for 2 minutes".',
          ],
          steps: [
            "List the home's needs.",
            "Choose a hub/platform.",
            "Add devices gradually.",
            "Create automations.",
            "Review energy savings.",
          ],
          example:
            "A guest house in Zanzibar automates corridor lights with motion sensors and monitors the water tank, cutting electricity costs by 20%.",
          mistakes: [
            "Mixing incompatible ecosystems.",
            "Cloud-only devices without local fallback.",
            "Too many complex automations.",
          ],
          practice: [
            "Write 3 automations as trigger-condition-action.",
            "Compare Zigbee and Wi-Fi devices.",
            "Plan a smart home for a small shop.",
          ],
        },
        [
          Q(
            "Automation structure?",
            ["Trigger → condition → action", "Action only", "Random", "Code only"],
            0,
            "Rules.",
          ),
          Q(
            "Local hubs help when…",
            ["Internet is down", "Power is off", "Never", "Only at night"],
            0,
            "Resilience.",
          ),
          Q(
            "Matter is…",
            ["A smart home interoperability standard", "A sensor", "A battery", "A cable"],
            0,
            "Standard.",
          ),
        ],
        matchLab(
          "Trigger, condition or action?",
          ["Trigger", "Condition", "Action"],
          [
            ["Motion detected in corridor", "Trigger"],
            ["Time is after 19:00", "Condition"],
            ["Turn on corridor light", "Action"],
            ["Tank level drops below 20%", "Trigger"],
            ["Pump not already running", "Condition"],
            ["Send SMS to caretaker", "Action"],
          ],
          "Event, check, response.",
        ),
      ),
      L(
        "iot-agri",
        "IoT in agriculture",
        9,
        "Agriculture employs most Tanzanians; IoT can improve yields, save water and reduce losses.",
        [
          UL(
            "Soil moisture and weather stations for irrigation.",
            "Grain storage temperature/humidity monitoring.",
            "Livestock tracking and health.",
            "Greenhouse climate control.",
            "Market price and weather SMS services.",
            "Cold storage for fresh produce.",
          ),
        ],
        {
          about: [
            "Post-harvest losses are large; monitoring storage humidity and temperature prevents mould and aflatoxin risk.",
            "Farmers often prefer simple outputs: SMS in Swahili, coloured lights, or voice calls.",
            "Affordability matters: shared devices for cooperatives, PAYG pricing and solar power make solutions accessible.",
          ],
          steps: [
            "Talk to farmers about problems.",
            "Choose 1–2 key measurements.",
            "Design a simple, robust device.",
            "Deliver insights in local language.",
            "Pilot with a cooperative.",
          ],
          example:
            "A cooperative in Mbeya monitors maize stores with humidity sensors; SMS alerts prompt drying, reducing spoiled grain during the rainy season.",
          mistakes: [
            "Complex apps for low-connectivity users.",
            "Expensive devices per farmer.",
            "No farmer involvement in design.",
          ],
          practice: [
            "Interview a farmer about a problem.",
            "Design an SMS alert in Swahili.",
            "Estimate cost per farmer for a shared device.",
          ],
        },
        [
          Q(
            "Grain storage monitoring helps prevent…",
            ["Mould and spoilage", "Rain", "Theft only", "Nothing"],
            0,
            "Post-harvest.",
          ),
          Q(
            "Best output for many smallholder farmers?",
            ["Simple SMS in Swahili", "Complex web dashboard", "English PDFs", "Code"],
            0,
            "Accessibility.",
          ),
          Q(
            "Affordability can come from…",
            ["Shared devices and PAYG", "More features", "Imports only", "Nothing"],
            0,
            "Business model.",
          ),
        ],
        calcLab(
          "Water saved with sensor-based irrigation.",
          [
            {
              label: "Fixed schedule: 2,000 L/day × 30 days (L)",
              answer: 60000,
              tol: 0,
              unit: "L",
            },
            { label: "Sensor-based saves 35%: litres saved", answer: 21000, tol: 0, unit: "L" },
            {
              label: "At TSh 5 per litre pumped: money saved (TSh)",
              answer: 105000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "2000 × 30; × 0.35; × 5.",
        ),
      ),
      L(
        "iot-prototype",
        "From prototype to pilot",
        8,
        "Moving from a working prototype to a reliable pilot requires engineering and planning.",
        [
          UL(
            "Freeze requirements and design.",
            "Replace breadboards with PCBs or robust wiring.",
            "Enclosures and connectors suited to the site.",
            "Firmware with logging, watchdog and OTA.",
            "Documentation for installers and users.",
            "Pilot plan with success metrics and feedback.",
          ),
        ],
        {
          about: [
            "Most prototypes fail in the field due to power, connectors, water ingress and network issues, not the core idea.",
            "Build a few extra units: spares speed up fixes during pilots.",
            "Collect user feedback systematically (short surveys, calls) during the pilot.",
          ],
          steps: [
            "Review prototype weaknesses.",
            "Harden hardware and firmware.",
            "Build pilot units + spares.",
            "Deploy and monitor.",
            "Gather feedback and iterate.",
          ],
          example:
            "A team's first tank sensor used jumper wires; in the pilot version they used a PCB, IP65 box and cable glands, and uptime rose from 60% to 98%.",
          mistakes: ["Deploying breadboards.", "No spares.", "No feedback collection."],
          practice: [
            "List weaknesses of your prototype.",
            "Write a pilot plan.",
            "Create a short user feedback survey.",
          ],
        },
        [
          Q(
            "Prototypes often fail in the field due to…",
            [
              "Power, connectors, water and network issues",
              "The idea itself always",
              "Colours",
              "Nothing",
            ],
            0,
            "Robustness.",
          ),
          Q(
            "Why build spare units?",
            ["Faster fixes during pilots", "Waste money", "Decoration", "Nothing"],
            0,
            "Support.",
          ),
          Q(
            "Pilots should collect…",
            ["Metrics and user feedback", "Only photos", "Nothing", "Only costs"],
            0,
            "Learning.",
          ),
        ],
        orderLab(
          "Order the prototype-to-pilot steps.",
          [
            "Review prototype weaknesses",
            "Design PCB/robust wiring and enclosure",
            "Add logging, watchdog and OTA to firmware",
            "Build pilot units plus spares",
            "Deploy and monitor metrics",
            "Collect feedback and iterate",
          ],
          "Harden → build → deploy → learn.",
        ),
      ),
    ]),
    chapter("Deployment and business", "advanced", [
      L(
        "iot-deployment",
        "Field deployment",
        9,
        "Deployment turns prototypes into working installations.",
        [
          UL(
            "Site survey: coverage, power, mounting, security.",
            "Weatherproof enclosures (IP65+), UV-resistant cables.",
            "Lightning/surge protection, grounding.",
            "Installation checklist and photos.",
            "Commissioning: verify data and alerts.",
            "Train local users and caretakers.",
          ),
        ],
        {
          about: [
            "Site surveys prevent surprises: no signal, no power, theft risk, flooding.",
            "Local caretakers (e.g. school staff) can do simple checks and resets if trained, reducing travel costs.",
            "Commissioning records (device ID, location, GPS, photos, readings) are essential for maintenance.",
          ],
          steps: [
            "Survey the site.",
            "Prepare kits and checklists.",
            "Install and photograph.",
            "Commission and verify.",
            "Train users and hand over.",
          ],
          example:
            "A team installs 15 tank monitors in schools in Pwani region; each install takes 45 minutes with a checklist, and teachers are trained to report issues via WhatsApp.",
          mistakes: ["No site survey.", "No commissioning records.", "No local training."],
          practice: [
            "Write a site survey form.",
            "Create an installation checklist.",
            "Plan a user training session.",
          ],
        },
        [
          Q(
            "Site survey checks…",
            ["Coverage, power, mounting, security", "Only colour", "Nothing", "Only price"],
            0,
            "Preparation.",
          ),
          Q(
            "Commissioning means…",
            [
              "Verifying the installed system works end to end",
              "Paying commission",
              "Ordering parts",
              "Painting",
            ],
            0,
            "Verification.",
          ),
          Q(
            "Training local caretakers helps…",
            ["Reduce downtime and travel costs", "Nothing", "Increase failures", "Hide problems"],
            0,
            "Sustainability.",
          ),
        ],
        orderLab(
          "Order the deployment steps.",
          [
            "Conduct site survey",
            "Prepare equipment and checklist",
            "Install device and protection",
            "Commission: verify data, alerts and signal",
            "Record ID, location and photos",
            "Train local users",
          ],
          "Survey → prepare → install → verify → record → train.",
        ),
      ),
      L(
        "iot-maintenance",
        "Operations and maintenance",
        8,
        "IoT fleets need ongoing monitoring, updates and support.",
        [
          UL(
            "Fleet dashboard: online/offline, battery, RSSI, firmware.",
            "Preventive maintenance schedule (cleaning, batteries).",
            "OTA updates in stages.",
            "Spare parts and replacement units.",
            "Support process for users.",
            "Track costs per device per year.",
          ),
        ],
        {
          about: [
            "Battery replacement and sensor cleaning are predictable tasks; schedule them to avoid surprises.",
            "Staged rollouts (5% → 25% → 100%) reduce the impact of firmware bugs.",
            "Total cost of ownership (TCO) includes hardware, connectivity, cloud, maintenance visits and support.",
          ],
          steps: [
            "Set up fleet monitoring.",
            "Create maintenance schedule.",
            "Plan OTA rollouts.",
            "Stock spares.",
            "Review costs regularly.",
          ],
          example:
            "A fleet dashboard flags 3 devices with weak batteries; the technician replaces them during a single planned trip rather than three emergency visits.",
          mistakes: [
            "Reactive-only maintenance.",
            "Updating all devices at once.",
            "Not tracking TCO.",
          ],
          practice: [
            "Design a fleet health dashboard.",
            "Plan a staged OTA rollout.",
            "Estimate yearly TCO per device.",
          ],
        },
        [
          Q(
            "Staged rollouts reduce…",
            ["Impact of firmware bugs", "Data", "Battery life", "Coverage"],
            0,
            "Risk.",
          ),
          Q(
            "TCO includes…",
            [
              "Hardware, connectivity, cloud, maintenance, support",
              "Only hardware",
              "Only cloud",
              "Nothing",
            ],
            0,
            "Total cost.",
          ),
          Q(
            "Fleet dashboards show…",
            ["Device health status", "Only sensor values", "Prices", "Nothing"],
            0,
            "Operations.",
          ),
        ],
        calcLab(
          "Yearly TCO per device (TSh).",
          [
            {
              label: "Hardware 150,000 spread over 3 years (per year)",
              answer: 50000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Connectivity 1,000/month (per year)", answer: 12000, tol: 0, unit: "TSh" },
            {
              label: "Add cloud 6,000 + maintenance 20,000: total per year",
              answer: 88000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "150,000/3; 1,000 × 12; 50,000 + 12,000 + 6,000 + 20,000.",
        ),
      ),
      L(
        "iot-business",
        "IoT business models",
        9,
        "Sustainable IoT solutions need a business model, not just technology.",
        [
          TABLE(
            ["Model", "Example"],
            ["Hardware sale", "Sell sensors once"],
            ["Subscription (SaaS)", "Monthly monitoring fee"],
            ["Pay-as-you-go", "Solar/water paid via mobile money"],
            ["Outcome-based", "Pay per litre saved or uptime"],
            ["Data/insights", "Aggregated analytics for planners"],
            ["Service contracts", "Installation + maintenance packages"],
          ),
        ],
        {
          about: [
            "Customers pay for outcomes (water available, vaccines safe), not sensors. Price based on value delivered.",
            "Unit economics: revenue per device per month − cost per device per month = margin. Must be positive to scale.",
            "Partnerships with NGOs, utilities, cooperatives or government can fund deployments and reach users.",
          ],
          steps: [
            "Identify customer and value.",
            "Choose model.",
            "Calculate unit economics.",
            "Pilot with a paying customer.",
            "Refine and scale.",
          ],
          example:
            "A startup charges schools TSh 15,000/month for tank monitoring and alerts. With costs of TSh 7,000/month per site, each school yields positive margin.",
          mistakes: [
            "Pricing below cost.",
            "No paying pilot customers.",
            "Selling technology instead of value.",
          ],
          practice: [
            "Calculate unit economics for a solution.",
            "Write a value proposition.",
            "Identify a pilot customer.",
          ],
        },
        [
          Q(
            "Customers mainly pay for…",
            ["Outcomes/value", "Sensors themselves", "Code lines", "Colours"],
            0,
            "Value.",
          ),
          Q(
            "Unit economics compares…",
            ["Revenue vs cost per device", "Voltage vs current", "Wi-Fi vs LoRa", "Nothing"],
            0,
            "Profitability.",
          ),
          Q(
            "PAYG solar is an example of…",
            ["Pay-as-you-go model", "Hardware sale only", "Free service", "Data selling only"],
            0,
            "Model.",
          ),
        ],
        calcLab(
          "Unit economics (TSh per month per site).",
          [
            {
              label: "Revenue 15,000 − cost 7,000: margin per site",
              answer: 8000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Margin for 120 sites per month", answer: 960000, tol: 0, unit: "TSh" },
            {
              label: "Months to recover 2,400,000 setup cost",
              answer: 2.5,
              tol: 0,
              unit: "months",
            },
          ],
          "15,000 − 7,000; × 120; 2,400,000 ÷ 960,000.",
        ),
      ),
      L(
        "iot-ethics",
        "Privacy, ethics and regulation",
        8,
        "IoT collects data about people and places. Responsible design builds trust and complies with law.",
        [
          UL(
            "Collect only necessary data (data minimisation).",
            "Inform users and get consent where required.",
            "Secure storage and access control.",
            "Comply with Tanzania's PDPA 2022 and sector rules.",
            "Radio equipment type approval and frequency rules (TCRA).",
            "Consider social impact (jobs, fairness, surveillance).",
          ),
        ],
        {
          about: [
            "Location and usage data can reveal personal routines. Aggregate or anonymise where possible.",
            "Radio devices may need type approval before sale; check TCRA requirements for importing and selling equipment.",
            "Design for inclusion: interfaces in Swahili, SMS alternatives for feature phones, affordable pricing.",
          ],
          steps: [
            "List data collected.",
            "Assess personal data risks.",
            "Write a privacy notice.",
            "Check regulatory requirements.",
            "Design inclusively.",
          ],
          example:
            "A boda boda tracking service shares only aggregated traffic data with the city, not individual riders' routes, protecting privacy while helping planning.",
          mistakes: [
            "Collecting everything 'just in case'.",
            "Ignoring type approval.",
            "Excluding users without smartphones.",
          ],
          practice: [
            "Write a privacy notice for a project.",
            "List regulatory checks.",
            "Design an SMS-based alternative interface.",
          ],
        },
        [
          Q(
            "Data minimisation means…",
            [
              "Collect only what's necessary",
              "Collect everything",
              "Delete all data",
              "Share data publicly",
            ],
            0,
            "Privacy.",
          ),
          Q(
            "Radio equipment in Tanzania may need…",
            ["TCRA type approval", "No checks", "Only a sticker", "Nothing"],
            0,
            "Regulation.",
          ),
          Q(
            "Inclusive design includes…",
            [
              "Swahili interfaces and SMS options",
              "English-only apps",
              "Smartphones only",
              "Expensive pricing",
            ],
            0,
            "Access.",
          ),
        ],
        writeLab(
          "Write a short privacy notice (40–100 words) for a water tank monitoring service: what data is collected, why, who can see it, and how users can contact you.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["collect", "we record", "we measure"],
              label: "What data is collected",
            },
            { type: "any", words: ["to ", "so that", "purpose", "in order"], label: "Why" },
            { type: "any", words: ["only", "access", "share", "see"], label: "Who can see it" },
            {
              type: "any",
              words: ["contact", "email", "call", "+255", "whatsapp"],
              label: "Contact details",
            },
          ],
          "Data → purpose → access → contact.",
          {
            rows: 5,
            example:
              "We collect tank water levels, device battery voltage and signal strength every 15 minutes to send low-water alerts and plan maintenance. Only your school's staff and our support team can see this data; we do not sell or share it. Data is stored securely for 12 months. Contact us on +255 712 345 678 or support@example.co.tz with questions.",
          },
        ),
      ),
      L(
        "iot-future",
        "Trends: AI, digital twins and smart cities",
        7,
        "IoT is evolving with AI, better networks and new applications.",
        [
          UL(
            "AIoT: AI on devices and in the cloud.",
            "Digital twins: virtual models of physical assets.",
            "5G and satellite IoT expanding coverage.",
            "Energy harvesting devices.",
            "Smart cities: waste, lighting, traffic, water.",
            "Open data and interoperability standards (Matter, LwM2M).",
          ),
        ],
        {
          about: [
            "Satellite IoT services now offer low-cost messaging for very remote areas without cellular coverage.",
            "Digital twins let engineers simulate changes (e.g. pump schedules) before applying them in reality.",
            "African innovators increasingly build IoT for local problems: agriculture, energy access, water and health.",
          ],
          steps: [
            "Follow IoT news and communities.",
            "Experiment with TinyML.",
            "Explore satellite IoT options.",
            "Build a small digital twin in a spreadsheet.",
            "Join hackathons.",
          ],
          example:
            "A student team builds a digital twin of a school's solar system in Python, predicting battery levels from weather forecasts and usage patterns.",
          mistakes: [
            "Chasing trends without problems to solve.",
            "Ignoring cost and maintenance realities.",
            "Not learning fundamentals.",
          ],
          practice: [
            "Research one satellite IoT service.",
            "Try a TinyML example.",
            "Write a smart city idea for your area.",
          ],
        },
        [
          Q(
            "A digital twin is…",
            [
              "A virtual model of a physical asset",
              "Two identical devices",
              "A backup battery",
              "A phone app only",
            ],
            0,
            "Simulation.",
          ),
          Q(
            "Satellite IoT helps…",
            ["Very remote areas without cellular", "Indoor Wi-Fi", "Short-range BLE", "Nothing"],
            0,
            "Coverage.",
          ),
          Q(
            "AIoT means…",
            ["AI combined with IoT", "Advanced internet of televisions", "Analog IoT", "Nothing"],
            0,
            "Intelligence.",
          ),
        ],
        matchLab(
          "Match the trend to the description.",
          ["Digital twin", "TinyML", "Satellite IoT"],
          [
            ["Virtual model predicting a pump's behaviour", "Digital twin"],
            ["Anomaly detection running on a microcontroller", "TinyML"],
            ["Messages from a remote game reserve sensor via space", "Satellite IoT"],
            ["Simulate battery levels from weather forecasts", "Digital twin"],
            ["Keyword spotting on ESP32-S3", "TinyML"],
            ["Tracking livestock beyond cellular coverage", "Satellite IoT"],
          ],
          "Model, on-device AI, space connectivity.",
        ),
      ),
      L(
        "iot-capstone",
        "Capstone: design an IoT solution",
        10,
        "Design a complete IoT solution for a real problem, from device to business model.",
        [
          UL(
            "Problem, users and value.",
            "Architecture diagram (5 layers).",
            "Device design (sensors, connectivity, power).",
            "Data, cloud, dashboard and alerts.",
            "Security and privacy plan.",
            "Costs, business model and pilot plan.",
          ),
        ],
        {
          about: [
            "A strong IoT proposal shows understanding of the whole system and its sustainability, not just a prototype.",
            "Pilot plan: number of devices, sites, duration, success metrics (uptime, alerts acted on, savings).",
            "Present to stakeholders: problem first, then solution, evidence, costs and next steps.",
          ],
          steps: [
            "Define problem and metrics.",
            "Design architecture.",
            "Prototype key parts.",
            "Estimate costs and model.",
            "Plan and pitch the pilot.",
          ],
          example:
            "A team proposes a Kariakoo waste bin monitoring system: ultrasonic fill sensors with LoRaWAN, a city dashboard and SMS for collection crews. Their pilot plan covers 20 bins for 3 months with a target of 30% fewer overflowing bins.",
          mistakes: ["Prototype only, no system design.", "No metrics.", "No cost/business model."],
          practice: [
            "Write a 2-page solution proposal.",
            "Draw the architecture diagram.",
            "Create a pilot plan with metrics.",
          ],
        },
        [
          Q(
            "A complete IoT proposal includes…",
            [
              "Architecture, security, costs, business model and pilot",
              "Only a prototype",
              "Only a logo",
              "Nothing",
            ],
            0,
            "System view.",
          ),
          Q(
            "Pilot success metrics example?",
            [
              "Uptime and % fewer overflowing bins",
              "Colour of devices",
              "Number of slides",
              "Lines of code",
            ],
            0,
            "Measurable.",
          ),
          Q(
            "Start your pitch with…",
            ["The problem", "The microcontroller model", "The code", "The price only"],
            0,
            "Why first.",
          ),
        ],
        orderLab(
          "Order the IoT solution design process.",
          [
            "Define the problem, users and value",
            "Design the 5-layer architecture",
            "Design devices, connectivity and power",
            "Plan data, cloud, dashboard and alerts",
            "Plan security, privacy and costs",
            "Plan and pitch the pilot",
          ],
          "Problem → architecture → details → business → pilot.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "50 battery soil sensors across a 4 km farm, small data every 20 min. Best connectivity?",
      ["LoRaWAN", "Wi-Fi", "4G video", "Bluetooth Classic"],
      0,
      "LPWAN.",
    ),
    Q(
      "Rural clinic fridge with mobile coverage but no Wi-Fi.",
      ["ESP32 + cellular modem", "Wi-Fi only", "Bluetooth only", "Ethernet"],
      0,
      "Coverage.",
    ),
    Q(
      "Many devices need to publish data and receive commands efficiently.",
      ["MQTT", "FTP", "Email", "HTTP polling every second"],
      0,
      "Pub/sub.",
    ),
    Q(
      "Irrigation must work when internet is down.",
      ["Local control rules at the edge", "Cloud-only logic", "Manual only", "Delete device"],
      0,
      "Resilience.",
    ),
    Q(
      "Best defence against Mirai-style attacks?",
      ["Unique per-device credentials", "Default passwords", "Bigger antennas", "More LEDs"],
      0,
      "Security.",
    ),
    Q(
      "Device sends a reading only when it changes >2% plus hourly heartbeat. This is…",
      ["Report-by-exception", "Polling", "Streaming", "Broadcasting"],
      0,
      "Efficiency.",
    ),
    Q(
      "Cellular node uses 6 Wh/day; 3 days autonomy at 80% DoD needs…",
      ["22.5 Wh", "18 Wh", "6 Wh", "4.8 Wh"],
      0,
      "6×3/0.8.",
    ),
    Q(
      "Water meter shows constant flow at night.",
      ["Likely a leak", "Normal", "Sensor colour", "Low battery"],
      0,
      "Analytics.",
    ),
    Q(
      "Customers of a monitoring service mainly pay for…",
      ["Outcomes like water availability", "Sensors", "Code", "Dashboards' colours"],
      0,
      "Value.",
    ),
    Q(
      "Collecting only needed data follows…",
      ["Data minimisation", "Big data", "Data selling", "Nothing"],
      0,
      "Privacy.",
    ),
    Q(
      "Before scaling a deployment to 200 sites…",
      ["Run a pilot with metrics", "Deploy all at once", "Skip testing", "Remove monitoring"],
      0,
      "Risk.",
    ),
    Q(
      "LoRa frequency use in Tanzania requires checking…",
      ["TCRA regulations", "Nothing", "Facebook", "Wi-Fi settings"],
      0,
      "Legal.",
    ),
  ],
};
