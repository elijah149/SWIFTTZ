import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "iot-what": M(
    "The Internet of Things connects physical objects (sensors, machines, meters, vehicles) to networks so they can report data and receive commands. Value comes not from the connection itself but from decisions it enables: alerts, automation, efficiency, maintenance before failure and new services. IoT combines electronics, networking, software, data and business thinking.",
    "Prepaid smart water meters and remote borehole monitors help utilities in East Africa reduce losses and respond to faults faster.",
    [
      ["IoT", "Network of connected physical devices"],
      ["Telemetry", "Automatic remote measurement and reporting"],
      ["Actuation", "Remote control of physical devices"],
    ],
    "Start every IoT idea with the decision it improves, not with the sensor.",
  ),
  "iot-architecture": M(
    "A common model has layers: perception (sensors and actuators), network (Wi-Fi, cellular, LoRa), middleware/platform (brokers, databases, processing), application (dashboards, apps, alerts) and business (processes and value). Gateways and edge devices may sit between devices and cloud. Clear layers make systems easier to design, scale and troubleshoot.",
    "A cold-chain system: temperature sensors (perception), GSM modules (network), cloud database (platform), web dashboard and SMS (application), and fewer spoiled vaccines (business).",
    [
      ["Perception layer", "Sensors and actuators"],
      ["Middleware", "Software connecting devices and applications"],
      ["Gateway", "Device bridging local devices to the internet"],
    ],
    "Draw the architecture before building; it reveals missing pieces such as power or data storage.",
  ),
  "iot-devices": M(
    "Hardware choices range from microcontrollers (ESP32, STM32, Arduino) for low power and cost, to single-board computers (Raspberry Pi) for heavier processing, to industrial controllers and certified modules. Selection depends on connectivity, power budget, processing needs, environment, cost at scale and supply availability.",
    "A battery soil sensor uses an ESP32-C3 sleeping most of the time, while a camera-based traffic counter needs a Raspberry Pi.",
    [
      ["SBC", "Single-board computer"],
      ["MCU", "Microcontroller unit"],
      ["Certified module", "Radio module with regulatory approvals"],
    ],
    "Prototype with development boards, but plan the production hardware early.",
  ),
  "iot-connectivity": M(
    "Options trade range, bandwidth, power and cost: Bluetooth/BLE (short range, low power), Wi-Fi (high bandwidth, needs infrastructure), Zigbee/Thread (mesh, smart homes), LoRaWAN (km range, very low data, low power), NB-IoT/LTE-M (cellular low power) and 2G/4G (wide coverage, higher power and data costs). Coverage in the deployment area is decisive.",
    "Farms far from Wi-Fi use LoRaWAN sensors reporting to one gateway several kilometres away.",
    [
      ["Bandwidth", "Data rate a link can carry"],
      ["Mesh network", "Devices relaying for each other"],
      ["Coverage", "Area where a network is available"],
    ],
    "Test signal strength at the actual installation site before choosing technology.",
  ),
  "iot-protocols": M(
    "HTTP/REST is simple and universal but heavier; MQTT is lightweight publish/subscribe for many devices; CoAP is designed for constrained devices over UDP; WebSockets enable live two-way web communication; LwM2M manages devices. Protocol choice affects power use, latency, reliability and cloud compatibility.",
    "Hundreds of sensors publish to MQTT topics, while a mobile app reads summaries through a REST API.",
    [
      ["REST API", "Web interface using HTTP methods"],
      ["Publish/subscribe", "Messaging via topics and broker"],
      ["Latency", "Delay in message delivery"],
    ],
    "MQTT is a strong default for device-to-cloud messaging.",
  ),
  "iot-data": M(
    "Payload design affects data costs and battery life. JSON is readable but larger; compact JSON keys, CBOR or binary formats save bytes. Include device ID, timestamp, measurements with units defined in documentation, and status codes. Send on change or at sensible intervals rather than constantly.",
    "Shortening JSON keys from 'temperature' to 't' and sending only changes cuts a cellular device's data use by over half.",
    [
      ["Payload", "Data content of a message"],
      ["CBOR", "Compact binary JSON-like format"],
      ["Report-by-exception", "Sending only when values change significantly"],
    ],
    "Document every field name and unit so future developers understand the data.",
  ),
  "iot-cloud": M(
    "Backends receive, store, process and expose data: managed IoT platforms (AWS IoT, Azure IoT Hub), maker platforms (ThingSpeak, Blynk, Arduino Cloud), or custom stacks (MQTT broker + database + API, e.g. Mosquitto, InfluxDB, Supabase/Firebase). Consider cost per device, scalability, data location, vendor lock-in and offline handling.",
    "A startup begins on Firebase for speed, then moves time-series data to InfluxDB as devices grow.",
    [
      ["Time-series database", "Database optimised for timestamped data"],
      ["Vendor lock-in", "Difficulty leaving a provider"],
      ["Scalability", "Ability to handle growth"],
    ],
    "Estimate monthly cost at 10× your current device count before committing.",
  ),
  "iot-dashboards": M(
    "Dashboards should help users act: clear key numbers, trends, status colours, alerts with context and controls with confirmations. Alerts must be meaningful to avoid alert fatigue; include thresholds, delays and escalation. Mobile-friendly design and SMS or WhatsApp notifications suit many users.",
    "A dairy cooperative's dashboard shows each cooler as green/red, sending SMS only if temperature stays high for 15 minutes.",
    [
      ["Alert fatigue", "Ignoring too-frequent alerts"],
      ["Threshold", "Value triggering an action"],
      ["UX", "User experience"],
    ],
    "Design for the least technical user who must act on the data.",
  ),
  "iot-power": M(
    "Power design determines whether devices run for days or years. Calculate average current from active and sleep currents and duty cycle; battery life ≈ capacity ÷ average current. Options: mains adapters, batteries, solar with storage, energy harvesting. Low quiescent regulators and switching off peripherals are essential.",
    "Waking 5 s every 15 min at 150 mA and sleeping at 50 µA averages about 0.88 mA, giving roughly 100 days from 2,000 mAh.",
    [
      ["Duty cycle", "Fraction of time a device is active"],
      ["Average current", "Time-weighted current consumption"],
      ["Energy harvesting", "Powering devices from ambient energy"],
    ],
    "Measure real currents; datasheet sleep values ignore board components.",
  ),
  "iot-security": M(
    "IoT security covers devices, networks, cloud and users: unique credentials per device, encrypted communication (TLS), secure boot and signed OTA updates, minimal open services, least-privilege cloud access, monitoring and patching. Physical access, default passwords and unencrypted protocols are common weaknesses.",
    "The Mirai botnet hijacked hundreds of thousands of IoT cameras using default passwords to launch huge attacks.",
    [
      ["Botnet", "Network of compromised devices"],
      ["Signed firmware", "Firmware verified by cryptographic signature"],
      ["Attack surface", "All points where attacks can happen"],
    ],
    "Plan how you will update device firmware securely before deploying anything.",
  ),
  "iot-edge": M(
    "Edge computing processes data near devices, reducing bandwidth, latency and cloud dependence. Gateways (Raspberry Pi, industrial gateways) collect data from local devices, filter or analyse it, and forward summaries. Edge AI runs models locally, for example counting objects in camera feeds without uploading video.",
    "A factory gateway analyses vibration data locally and sends only alerts and hourly summaries to the cloud.",
    [
      ["Edge computing", "Processing close to data sources"],
      ["Gateway", "Device aggregating local devices"],
      ["Edge AI", "Running AI models on local devices"],
    ],
    "Design edge devices to keep working when the internet is down.",
  ),
  "iot-lpwan": M(
    "LPWAN technologies send small amounts of data over long distances with low power. LoRa is the radio; LoRaWAN is the network protocol with gateways and network servers (e.g. The Things Network, ChirpStack). NB-IoT uses licensed cellular spectrum through operators. LPWAN suits meters, agriculture and environmental sensors, not video.",
    "Water meters across a town report daily readings via LoRaWAN gateways on tall buildings, running years on batteries.",
    [
      ["LoRa", "Long-range radio modulation"],
      ["LoRaWAN", "Network protocol for LoRa devices"],
      ["NB-IoT", "Narrowband cellular IoT"],
    ],
    "Check regional frequency plans; East Africa commonly uses specific LoRaWAN bands set by regulators.",
  ),
  "iot-cellular": M(
    "Cellular modules (SIM800 for 2G, SIM7600 for 4G, NB-IoT modules) connect devices anywhere with mobile coverage using AT commands or libraries. They need adequate power (2G bursts up to 2 A), good antennas, data plans and handling of network registration. 2G networks are being phased out in some countries, so check operator plans.",
    "A vehicle tracker uses a 4G module with GPS, sending location every minute through a local mobile operator.",
    [
      ["AT commands", "Text commands controlling modems"],
      ["APN", "Access point name for mobile data"],
      ["Registration", "Module joining the mobile network"],
    ],
    "Use a supply that can deliver peak current; weak power causes random modem resets.",
  ),
  "iot-data-analytics": M(
    "Data becomes valuable through analysis: cleaning, aggregation, trends, anomaly detection, correlations and predictions. Tools include spreadsheets, Python (pandas), dashboards (Grafana) and machine learning. Good analysis links data to decisions, such as maintenance schedules or irrigation timing.",
    "Analysing pump current data reveals rising current before failures, enabling preventive maintenance.",
    [
      ["Anomaly detection", "Finding unusual data patterns"],
      ["Aggregation", "Summarising data, e.g. hourly averages"],
      ["Predictive maintenance", "Fixing before failure using data"],
    ],
    "Keep raw data as well as summaries; new questions often need the original data.",
  ),
  "iot-integration": M(
    "Integrations make IoT useful in daily workflows: SMS gateways, WhatsApp Business APIs, email, mobile money payments (e.g. paying for water or energy via M-Pesa APIs), ERP systems and mobile apps. Webhooks and APIs connect platforms. Reliable integrations handle failures and retries.",
    "A prepaid water dispenser activates after a customer pays by mobile money; the payment API notifies the device platform instantly.",
    [
      ["Webhook", "HTTP callback triggered by events"],
      ["SMS gateway", "Service sending SMS from software"],
      ["Payment API", "Interface for processing payments"],
    ],
    "Log every integration call and response; they are essential when something fails.",
  ),
  "iot-testing": M(
    "Testing includes unit tests for firmware logic, bench tests with simulated inputs, environmental tests (heat, humidity, water), power interruption tests, connectivity loss tests, long-duration burn-in and field pilots. Reliability features include watchdogs, local buffering when offline and safe default states.",
    "A device buffers readings during a week-long network outage and uploads them when connection returns, losing no data.",
    [
      ["Burn-in", "Extended operation to reveal early failures"],
      ["Buffering", "Storing data temporarily"],
      ["Watchdog", "Automatic reset of stuck devices"],
    ],
    "Test what happens when power and internet fail; real deployments experience both.",
  ),
  "iot-smart-home": M(
    "Smart homes and buildings automate lighting, security, energy, water and comfort using sensors, smart plugs, relays and platforms like Home Assistant. Benefits include savings and convenience, but reliability, privacy and local control matter. Mains wiring must follow electrical safety standards.",
    "An office uses occupancy sensors to switch off lights and AC in empty rooms, cutting electricity bills noticeably.",
    [
      ["Home Assistant", "Open-source home automation platform"],
      ["Occupancy sensor", "Detects presence in a room"],
      ["Local control", "Automation working without internet"],
    ],
    "Prefer systems that keep working locally if the internet goes down.",
  ),
  "iot-agri": M(
    "Agricultural IoT includes soil moisture and weather monitoring, smart irrigation, livestock tracking, greenhouse control, cold storage monitoring and crop disease alerts. Solutions must be rugged, low power, affordable and simple for farmers, often using SMS or local-language interfaces.",
    "A greenhouse in Arusha controls irrigation and ventilation automatically, improving tomato yields and saving water.",
    [
      ["Precision agriculture", "Using data to optimise farming"],
      ["Evapotranspiration", "Water lost from soil and plants"],
      ["Greenhouse control", "Managing climate inside greenhouses"],
    ],
    "Co-design with farmers; usability matters more than advanced features.",
  ),
  "iot-prototype": M(
    "Moving from prototype to pilot means improving robustness (PCB instead of breadboard, proper enclosure, connectors), firmware reliability, cloud setup, user interface, installation procedures and support. Pilots with real users reveal practical issues and validate value before scaling.",
    "A pilot of 20 tank monitors shows users want weekly summaries by SMS, a feature not in the original design.",
    [
      ["Pilot", "Small real-world trial"],
      ["Robustness", "Ability to withstand real conditions"],
      ["Validation", "Proving the solution works and is valuable"],
    ],
    "Define pilot success metrics before starting.",
  ),
  "iot-deployment": M(
    "Field deployment requires site surveys (coverage, power, mounting), installation guides, labelling, commissioning tests, enclosures and protection against weather, theft and animals, plus training users. Record device IDs, locations (GPS) and configuration for each installation.",
    "Installers photograph each device, record GPS location and test data transmission before leaving the site.",
    [
      ["Site survey", "Assessment before installation"],
      ["Commissioning", "Testing a system after installation"],
      ["Asset register", "List of installed devices"],
    ],
    "Never leave a site until you confirm data is arriving in the platform.",
  ),
  "iot-maintenance": M(
    "Operations include monitoring device health (battery, signal, last seen), remote updates, replacing batteries and failed devices, recalibration, data quality checks, user support and security patching. Plan costs and staffing for maintenance; many IoT projects fail after pilot due to neglected operations.",
    "A dashboard flags devices not reporting for 24 hours, so technicians visit only the sites that need attention.",
    [
      ["Device health", "Status metrics of devices"],
      ["Last seen", "Time of last communication"],
      ["Total cost of ownership", "All costs over a system's life"],
    ],
    "Include battery level and signal strength in every device message.",
  ),
  "iot-business": M(
    "IoT business models include hardware sales, subscriptions (SaaS), pay-as-you-go (e.g. solar or water), data services and outcome-based contracts. Pricing must cover hardware, connectivity, cloud, support and maintenance. Clear value for customers (savings, revenue, safety) drives adoption.",
    "Pay-as-you-go solar companies in East Africa combine IoT-enabled devices with mobile money, letting customers pay small daily amounts.",
    [
      ["Subscription", "Recurring payment for service"],
      ["Pay-as-you-go", "Paying per use or period"],
      ["Unit economics", "Revenue and costs per device or customer"],
    ],
    "Calculate cost per device per month, including connectivity and support.",
  ),
  "iot-ethics": M(
    "IoT collects data about people and places, raising privacy, consent, security and fairness issues. Follow data protection laws (Tanzania's Personal Data Protection Act 2022), collect only needed data, secure it, be transparent and respect user control. Radio devices may need regulatory approval (TCRA type approval).",
    "A smart meter project informs customers what data is collected, stores it securely and limits access to authorised staff.",
    [
      ["Data minimisation", "Collecting only necessary data"],
      ["Consent", "Permission to collect and use data"],
      ["Type approval", "Regulatory approval for radio equipment"],
    ],
    "Consider how your system could be misused, and design protections.",
  ),
  "iot-future": M(
    "Trends include AI at the edge, digital twins (virtual models of physical systems), 5G and satellite IoT, smart cities (traffic, lighting, waste), energy management and sustainability tracking. Skills combining electronics, software and data will be in demand.",
    "A city pilots smart streetlights that dim when streets are empty and report faults automatically.",
    [
      ["Digital twin", "Virtual replica of a physical system"],
      ["Satellite IoT", "IoT connectivity via satellites"],
      ["Smart city", "City using data and connected infrastructure"],
    ],
    "Learn fundamentals deeply; trends change, but core skills transfer.",
  ),
  "iot-capstone": M(
    "An IoT solution design capstone includes problem and users, architecture diagram, device and sensor choices, connectivity, data model, cloud and dashboard, power budget, security plan, deployment and maintenance plan, costs and business model. A working prototype or simulation strengthens the design.",
    "A team designs a school water monitoring system with ESP32 sensors, MQTT, a dashboard, SMS alerts and a maintenance plan, presenting cost per school.",
    [
      ["Architecture diagram", "Visual overview of system components"],
      ["Power budget", "Estimate of energy needs"],
      ["Business model", "How the solution creates and captures value"],
    ],
    "Make your design realistic for the local context: power, coverage, cost and skills.",
  ),
};
