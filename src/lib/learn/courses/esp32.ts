import {
  calcLab,
  chapter,
  CODE,
  codeLab,
  deep,
  E,
  lesson,
  matchLab,
  orderLab,
  Q,
  TABLE,
  UL,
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
  slug: "esp32-for-beginners",
  app: "esp32",
  title: E("ESP32 for Beginners"),
  tagline: E(
    "Build connected devices with the ESP32: setup, GPIO, ADC, PWM, Wi-Fi, web servers, HTTP and JSON, MQTT, Bluetooth, deep sleep, OTA updates, MicroPython and real IoT projects, with a hands-on lab in every lesson.",
  ),
  chapters: [
    chapter("Getting started", "beginner", [
      L(
        "e3-intro",
        "Meet the ESP32",
        8,
        "The ESP32 is a low-cost, powerful microcontroller with built-in Wi-Fi and Bluetooth, ideal for IoT projects.",
        [
          TABLE(
            ["Feature", "ESP32 (classic)", "Arduino Uno"],
            ["CPU", "Dual-core 240 MHz", "8-bit 16 MHz"],
            ["RAM", "~520 KB", "2 KB"],
            ["Flash", "4 MB typical", "32 KB"],
            ["Wi-Fi/Bluetooth", "Yes", "No"],
            ["Logic level", "3.3 V", "5 V"],
            ["ADC", "12-bit (0–4095)", "10-bit"],
          ),
        ],
        {
          about: [
            "Variants: ESP32 (classic), ESP32-S3 (AI, USB), ESP32-C3 (RISC-V, low cost), ESP32-C6 (Wi-Fi 6, Zigbee). DevKit boards add USB, regulator and buttons (BOOT, EN/RESET).",
            "The ESP32 is 3.3 V only: 5 V signals into GPIO pins can damage it. Use dividers or level shifters.",
            "Programming options: Arduino IDE (C++), ESP-IDF (professional), MicroPython (Python).",
          ],
          steps: [
            "Identify your board variant.",
            "Find BOOT and EN buttons.",
            "Locate 3V3, GND, VIN/5V pins.",
            "Check the pinout diagram.",
            "Plan a first project.",
          ],
          example:
            "A student replaces an Uno + Wi-Fi shield with a single ESP32 DevKit (about TSh 25,000), cutting cost and wiring while adding Bluetooth.",
          mistakes: [
            "5 V signals into GPIO.",
            "Assuming all pins are equal (some are input-only or strapping pins).",
            "Weak USB power.",
          ],
          practice: [
            "Download your board's pinout.",
            "List input-only and strapping pins.",
            "Compare 3 ESP32 variants.",
          ],
        },
        [
          Q("ESP32 logic level?", ["3.3 V", "5 V", "12 V", "1.8 V"], 0, "Not 5 V tolerant."),
          Q("ESP32 ADC resolution?", ["12-bit", "8-bit", "10-bit", "16-bit"], 0, "0–4095."),
          Q(
            "Which variant uses RISC-V and is low cost?",
            ["ESP32-C3", "ESP32 classic", "ATmega328P", "STM32"],
            0,
            "C3.",
          ),
        ],
        matchLab(
          "ESP32 or Arduino Uno?",
          ["ESP32", "Arduino Uno"],
          [
            ["Built-in Wi-Fi", "ESP32"],
            ["5 V logic", "Arduino Uno"],
            ["Dual-core 240 MHz", "ESP32"],
            ["2 KB RAM", "Arduino Uno"],
            ["Bluetooth Low Energy", "ESP32"],
            ["10-bit ADC", "Arduino Uno"],
          ],
          "Compare capabilities.",
        ),
      ),
      L(
        "e3-setup",
        "Setting up Arduino IDE for ESP32",
        9,
        "Add ESP32 support to the Arduino IDE and upload your first sketch.",
        [
          UL(
            "File → Preferences → Additional boards URL: Espressif's package_esp32_index.json.",
            'Boards Manager → install "esp32 by Espressif".',
            "Select your board (e.g. ESP32 Dev Module) and port.",
            "Install USB driver (CP2102 or CH340) if needed.",
            "Hold BOOT while uploading if it fails to connect.",
            "Serial Monitor at 115200 baud.",
          ),
          CODE(
            'void setup() {\n  Serial.begin(115200);\n  pinMode(2, OUTPUT);   // many DevKits have an LED on GPIO2\n}\nvoid loop() {\n  digitalWrite(2, !digitalRead(2));\n  Serial.println("Hello from ESP32");\n  delay(500);\n}',
            "First test sketch",
          ),
        ],
        {
          about: [
            '"Failed to connect to ESP32: Timed out waiting for packet header" usually means the board isn\'t in bootloader mode: hold BOOT while upload starts, or add a 10 µF capacitor between EN and GND on some boards.',
            "Ubuntu users: add yourself to dialout group; ports are /dev/ttyUSB0 or /dev/ttyACM0.",
            "Partition scheme matters for big apps or OTA (Tools → Partition Scheme).",
          ],
          steps: [
            "Add board URL.",
            "Install ESP32 core.",
            "Select board and port.",
            "Upload test sketch.",
            "Open Serial Monitor.",
          ],
          example:
            'A student\'s uploads keep timing out. Holding BOOT when "Connecting…" appears fixes it; later she adds a capacitor to make auto-reset reliable.',
          mistakes: [
            "Charge-only cable.",
            "Wrong board selection.",
            "Baud mismatch in Serial Monitor.",
          ],
          practice: [
            "Install ESP32 support.",
            "Upload the blink test.",
            "Print the chip model with ESP.getChipModel().",
          ],
        },
        [
          Q(
            "Upload timeout fix?",
            [
              "Hold BOOT while connecting",
              "Use a longer USB cable",
              "Change Wi-Fi",
              "Remove the antenna",
            ],
            0,
            "Bootloader mode.",
          ),
          Q("Typical ESP32 Serial baud?", ["115200", "300", "1", "9"], 0, "Common default."),
          Q(
            "USB chips needing drivers?",
            ["CP2102 or CH340", "HDMI", "SATA", "None ever"],
            0,
            "USB-serial.",
          ),
        ],
        orderLab(
          "Order the ESP32 setup steps.",
          [
            "Add the Espressif boards URL in Preferences",
            "Install esp32 in Boards Manager",
            "Connect the board with a data cable",
            "Select ESP32 Dev Module and the port",
            "Upload a test sketch (hold BOOT if needed)",
            "Open Serial Monitor at 115200",
          ],
          "Install → connect → select → upload → monitor.",
        ),
      ),
      L(
        "e3-gpio",
        "GPIO pins: what's safe to use",
        9,
        "ESP32 pins have special roles. Choosing the right pins avoids boot problems and damage.",
        [
          TABLE(
            ["Pins", "Notes"],
            [
              "GPIO 0, 2, 12, 15",
              "Strapping pins: affect boot; avoid for inputs that pull at boot",
            ],
            ["GPIO 6–11", "Connected to flash: don't use"],
            ["GPIO 34–39", "Input only, no pull-ups"],
            ["GPIO 1, 3", "UART0 (USB serial)"],
            ["GPIO 21, 22", "Default I²C (SDA, SCL)"],
            ["GPIO 4, 5, 13, 14, 16–19, 23, 25–27, 32, 33", "Generally safe general-purpose"],
          ),
        ],
        {
          about: [
            "Pin current: keep below ~12–20 mA per pin; use transistors/MOSFETs for loads.",
            "Internal pull-ups/pull-downs exist on most GPIOs (not 34–39): INPUT_PULLUP works.",
            "Touch sensing: several GPIOs (T0–T9) can detect touch with touchRead().",
          ],
          steps: [
            "Check pin roles.",
            "Choose safe pins.",
            "Configure pinMode.",
            "Test inputs and outputs.",
            "Document pin assignments.",
          ],
          example:
            "A project won't boot when a sensor is connected to GPIO 12. Moving it to GPIO 27 fixes the boot problem (GPIO 12 is a strapping pin).",
          mistakes: [
            "Using flash pins 6–11.",
            "Strapping pins with pull-ups at boot.",
            "Expecting outputs on 34–39.",
          ],
          practice: [
            "Make a pin plan for a project.",
            "Test touchRead() on a pin.",
            "Use INPUT_PULLUP with a button.",
          ],
        },
        [
          Q(
            "GPIO 34–39 are…",
            ["Input-only", "Output-only", "Flash pins", "Power pins"],
            0,
            "No output.",
          ),
          Q(
            "Don't use GPIO 6–11 because…",
            [
              "They connect to the flash chip",
              "They're broken",
              "They're 5 V",
              "They're analog only",
            ],
            0,
            "Reserved.",
          ),
          Q("Default I²C pins?", ["21 (SDA), 22 (SCL)", "0, 1", "34, 35", "6, 7"], 0, "Default."),
        ],
        matchLab(
          "Is the pin choice good?",
          ["Good choice", "Avoid"],
          [
            ["LED on GPIO 26", "Good choice"],
            ["Sensor input on GPIO 7", "Avoid"],
            ["Button on GPIO 27 with INPUT_PULLUP", "Good choice"],
            ["Output relay on GPIO 36", "Avoid"],
            ["Analog sensor on GPIO 34", "Good choice"],
            ["Pull-up sensor on GPIO 12 at boot", "Avoid"],
          ],
          "Avoid flash, strapping and wrong-direction pins.",
        ),
      ),
      L(
        "e3-adc",
        "Analog inputs (ADC) on ESP32",
        9,
        "The ESP32 has 12-bit ADCs but they need care to read accurately.",
        [
          UL(
            "analogRead() returns 0–4095.",
            "Use ADC1 pins (GPIO 32–39) when Wi-Fi is on.",
            "Attenuation sets input range (default ~0–3.1 V at 11 dB).",
            "Non-linear near 0 V and top of range.",
            "Use analogReadMilliVolts() for calibrated readings.",
            "Average multiple samples.",
          ),
          CODE(
            'int raw = analogRead(34);\nint mv = analogReadMilliVolts(34);\nSerial.printf("raw=%d  mv=%d\\n", raw, mv);',
            "Raw and calibrated millivolts",
          ),
        ],
        {
          about: [
            "ADC2 is used by Wi-Fi: readings fail when Wi-Fi is active. Plan analog sensors on ADC1.",
            "Never exceed 3.3 V on a pin. Use voltage dividers for higher voltages (e.g. battery 4.2 V → divider 100k/100k → 2.1 V).",
            "Noise: add a 100 nF capacitor from the pin to GND and average 16–64 samples.",
          ],
          steps: [
            "Choose an ADC1 pin.",
            "Wire sensor or divider.",
            "Read raw and mV.",
            "Average readings.",
            "Convert to real units.",
          ],
          example:
            "A battery monitor uses a 100k/100k divider on GPIO 35. analogReadMilliVolts × 2 gives battery voltage, shown on a web page.",
          mistakes: ["Using ADC2 with Wi-Fi.", "Inputs over 3.3 V.", "No averaging."],
          practice: [
            "Read a pot on GPIO 34.",
            "Build a battery voltage divider.",
            "Average 32 samples.",
          ],
        },
        [
          Q(
            "ADC pins that work with Wi-Fi?",
            ["ADC1 (GPIO 32–39)", "ADC2", "All", "None"],
            0,
            "Wi-Fi uses ADC2.",
          ),
          Q("Max voltage on an ESP32 pin?", ["3.3 V", "5 V", "12 V", "1 V"], 0, "Protect pins."),
          Q(
            "Better readings come from…",
            [
              "Averaging and analogReadMilliVolts",
              "Faster loops",
              "Longer wires",
              "Higher Wi-Fi power",
            ],
            0,
            "Accuracy.",
          ),
        ],
        calcLab(
          "ESP32 ADC and dividers.",
          [
            {
              label: "Raw 2048 at 3.3 V full scale → volts (approx)",
              answer: 1.65,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "Battery 4.2 V through 100k/100k divider → pin voltage (V)",
              answer: 2.1,
              tol: 0,
              unit: "V",
            },
            {
              label: "Pin reads 1,850 mV with that divider → battery (V)",
              answer: 3.7,
              tol: 0,
              unit: "V",
            },
          ],
          "2048/4095 × 3.3; 4.2/2; 1.85 × 2.",
        ),
      ),
      L(
        "e3-pwm",
        "PWM with LEDC: LEDs, motors and servos",
        8,
        "The ESP32's LEDC peripheral generates PWM with configurable frequency and resolution.",
        [
          CODE(
            "const int PIN = 25;\nvoid setup() {\n  ledcAttach(PIN, 5000, 8);   // 5 kHz, 8-bit (core 3.x)\n}\nvoid loop() {\n  for (int d = 0; d <= 255; d++) { ledcWrite(PIN, d); delay(5); }\n}",
            "Fade an LED with LEDC",
          ),
          UL(
            "Choose frequency (e.g. 5 kHz LEDs, 20 kHz motors to avoid whine, 50 Hz servos).",
            "Resolution up to 16 bits (trade-off with frequency).",
            "ledcWrite(pin, duty).",
            "Servo: 50 Hz, 1–2 ms pulses (ESP32Servo library).",
            "Use MOSFET for loads.",
            "analogWrite() also works in newer cores.",
          ),
        ],
        {
          about: [
            "Resolution vs frequency: higher frequency allows fewer bits. 5 kHz with 13-bit or 20 kHz with 10-bit are common combos.",
            "Motors at audible PWM frequencies whine; 20 kHz is above hearing.",
            "Arduino-ESP32 core 3.x changed LEDC functions (ledcAttach instead of ledcSetup/ledcAttachPin). Check your core version.",
          ],
          steps: [
            "Choose pin and frequency.",
            "Attach LEDC.",
            "Write duty values.",
            "Test with LED.",
            "Drive a fan via MOSFET.",
          ],
          example:
            "A solar fan controller uses 25 kHz PWM via MOSFET for silent speed control based on temperature.",
          mistakes: [
            "Old LEDC function names on new core.",
            "Audible motor whine at 1 kHz.",
            "Driving loads directly.",
          ],
          practice: ["Fade an LED.", "Control a fan at 20 kHz.", "Move a servo with ESP32Servo."],
        },
        [
          Q(
            "Silent motor PWM frequency?",
            ["~20 kHz+", "50 Hz", "500 Hz", "1 Hz"],
            0,
            "Above hearing.",
          ),
          Q(
            "Servos use…",
            ["50 Hz with 1–2 ms pulses", "20 kHz", "1 MHz", "DC only"],
            0,
            "Standard.",
          ),
          Q(
            "In core 3.x, attach PWM with…",
            ["ledcAttach()", "ledcSetup only", "pinMode only", "Serial.begin"],
            0,
            "New API.",
          ),
        ],
        calcLab(
          "LEDC duty cycles.",
          [
            { label: "8-bit max duty value", answer: 255, tol: 0, unit: "" },
            { label: "10-bit duty for 50%", answer: 511.5, tol: 0.003, unit: "" },
            { label: "Servo pulse 1.5 ms at 50 Hz: duty (%)", answer: 7.5, tol: 0, unit: "%" },
          ],
          "2⁸−1; 1023 × 0.5; 1.5/20 × 100.",
        ),
      ),
      L(
        "e3-wifi",
        "Connecting to Wi-Fi",
        9,
        "Wi-Fi turns the ESP32 into an internet-connected device.",
        [
          CODE(
            '#include <WiFi.h>\nconst char* SSID = "MyWiFi";\nconst char* PASS = "secret123";\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(SSID, PASS);\n  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print(\'.\'); }\n  Serial.println(WiFi.localIP());\n  Serial.println(WiFi.RSSI());\n}',
            "Connect and print IP and signal strength",
          ),
          UL(
            "Station mode (STA): joins a router.",
            "Access point mode (AP): creates its own network.",
            "2.4 GHz only (classic ESP32).",
            "Print RSSI (signal strength).",
            "Handle reconnection in loop().",
            "Keep credentials out of shared code.",
          ),
        ],
        {
          about: [
            "RSSI: −50 dBm excellent, −67 dBm good for streaming, −70 to −80 fair, below −80 poor. Antenna orientation and metal enclosures matter.",
            "Reconnect logic: check WiFi.status() periodically; if disconnected, call WiFi.reconnect() with backoff.",
            "Phone hotspots are handy for testing in the field; set them to 2.4 GHz-compatible mode.",
          ],
          steps: [
            "Include WiFi.h.",
            "Set SSID and password.",
            "Connect and wait.",
            "Print IP and RSSI.",
            "Add reconnection handling.",
          ],
          example:
            "A farm sensor disconnects after router restarts. Adding reconnection with a 10 s retry keeps it online without manual resets.",
          mistakes: [
            "5 GHz-only networks.",
            "No reconnection logic.",
            "Hard-coding passwords in public repos.",
          ],
          practice: [
            "Connect to your Wi-Fi.",
            "Print RSSI every 5 s while walking around.",
            "Create an AP mode network.",
          ],
        },
        [
          Q(
            "Classic ESP32 Wi-Fi band?",
            ["2.4 GHz", "5 GHz", "60 GHz", "900 MHz only"],
            0,
            "2.4 GHz.",
          ),
          Q("RSSI −85 dBm is…", ["Poor", "Excellent", "Perfect", "Too strong"], 0, "Weak."),
          Q(
            "AP mode means the ESP32…",
            ["Creates its own network", "Joins a router", "Turns off Wi-Fi", "Uses Bluetooth"],
            0,
            "Access point.",
          ),
        ],
        orderLab(
          "Order a robust Wi-Fi connection routine.",
          [
            "Set Wi-Fi mode to station",
            "Call WiFi.begin with credentials",
            "Wait with timeout while connecting",
            "Print IP address and RSSI",
            "Periodically check connection status in loop()",
            "Reconnect with backoff if disconnected",
          ],
          "Connect → verify → monitor → recover.",
        ),
      ),
      L(
        "e3-webserver",
        "Building a web server",
        10,
        "The ESP32 can host web pages to show data and control devices from any phone or computer on the network.",
        [
          CODE(
            '#include <WiFi.h>\n#include <WebServer.h>\nWebServer server(80);\n\nvoid handleRoot() {\n  server.send(200, "text/html", "<h1>Pump</h1><a href=\'/on\'>ON</a> <a href=\'/off\'>OFF</a>");\n}\nvoid setup() {\n  // connect Wi-Fi first...\n  server.on("/", handleRoot);\n  server.on("/on", [](){ digitalWrite(26, HIGH); server.send(200, "text/plain", "ON"); });\n  server.on("/off", [](){ digitalWrite(26, LOW); server.send(200, "text/plain", "OFF"); });\n  server.begin();\n}\nvoid loop() { server.handleClient(); }',
            "Control a pump from a web page",
          ),
          UL(
            "Routes map URLs to functions.",
            "Return HTML, text or JSON.",
            "Visit the ESP32's IP in a browser.",
            "Use mDNS (esp32.local) for easy names.",
            "Add simple authentication for control pages.",
            "Async libraries for advanced servers.",
          ),
        ],
        {
          about: [
            "Local web servers work only on the same network unless you use port forwarding/VPN or a cloud service (safer).",
            "Serve sensor data as JSON (/api) and build a nicer page with JavaScript fetching it.",
            "Security: anyone on the network can access unprotected control pages; add a password and avoid exposing to the internet directly.",
          ],
          steps: [
            "Connect Wi-Fi.",
            "Create routes.",
            "Serve a control page.",
            "Add a JSON data route.",
            "Test from a phone.",
          ],
          example:
            "A shop owner controls security lights from her phone at the shop's Wi-Fi through a simple ESP32 web page with ON/OFF buttons.",
          mistakes: [
            "Forgetting server.handleClient().",
            "Exposing control to the internet without security.",
            "Blocking delays in loop().",
          ],
          practice: [
            "Serve a page with sensor values.",
            "Add ON/OFF routes.",
            "Add a /api JSON endpoint.",
          ],
        },
        [
          Q(
            "The ESP32 web server must call…",
            [
              "server.handleClient() in loop()",
              "delay(10000)",
              "Serial.end()",
              "WiFi.disconnect()",
            ],
            0,
            "Process requests.",
          ),
          Q(
            "mDNS lets you use…",
            ["A name like esp32.local", "Bluetooth", "Only IPs", "SMS"],
            0,
            "Friendly name.",
          ),
          Q(
            "Control pages need…",
            ["Authentication", "Nothing", "More LEDs", "5 GHz Wi-Fi"],
            0,
            "Security.",
          ),
        ],
        matchLab(
          "Match the route to its purpose.",
          ["HTML page", "Control action", "JSON data"],
          [
            ["/ (dashboard)", "HTML page"],
            ["/on (turn pump on)", "Control action"],
            ["/api (sensor readings)", "JSON data"],
            ["/settings page", "HTML page"],
            ["/off (turn pump off)", "Control action"],
            ["/api/status", "JSON data"],
          ],
          "Pages for people, actions for control, JSON for apps.",
        ),
      ),
      L(
        "e3-http-json",
        "HTTP requests and JSON",
        9,
        "The ESP32 can send data to web servers and read APIs using HTTP and JSON.",
        [
          CODE(
            '#include <HTTPClient.h>\n#include <ArduinoJson.h>\n\nJsonDocument doc;\ndoc["device"] = "farm-01";\ndoc["temp"] = 27.4;\ndoc["moisture"] = 41;\nString body; serializeJson(doc, body);\n\nHTTPClient http;\nhttp.begin("https://example.com/api/readings");\nhttp.addHeader("Content-Type", "application/json");\nint code = http.POST(body);\nhttp.end();',
            "POST sensor readings as JSON",
          ),
          UL(
            "GET to read; POST to send.",
            "Check HTTP status codes (200 OK, 401, 404, 500).",
            "ArduinoJson builds/parses JSON.",
            "Use HTTPS for security (certificates).",
            "Handle errors and retries.",
            "Don't spam servers: send at sensible intervals.",
          ),
        ],
        {
          about: [
            "Typical IoT backend: ESP32 → HTTPS POST → server (e.g. Supabase, Firebase, your own API) → database → dashboard.",
            "API keys: store securely, not in public code. Use per-device keys you can revoke.",
            "Payload design: include device ID, timestamp (or server time), and values with units documented.",
          ],
          steps: [
            "Build JSON.",
            "POST to an endpoint.",
            "Check status code.",
            "Parse responses.",
            "Add retry and backoff.",
          ],
          example:
            "A water kiosk ESP32 posts litres sold every 5 minutes to a backend; the owner sees daily sales on her phone dashboard.",
          mistakes: [
            "Ignoring status codes.",
            "Hard-coded secrets in GitHub.",
            "Sending every second unnecessarily.",
          ],
          practice: [
            "POST a reading to a test endpoint.",
            "Parse a JSON weather API.",
            "Add retry on failure.",
          ],
        },
        [
          Q("Send data to a server with…", ["POST", "DELETE", "PING", "TRACE"], 0, "Create data."),
          Q("HTTP 200 means…", ["OK", "Not found", "Server error", "Unauthorised"], 0, "Success."),
          Q(
            "Library for JSON on ESP32?",
            ["ArduinoJson", "Servo", "LiquidCrystal", "OneWire"],
            0,
            "JSON.",
          ),
        ],
        codeLab(
          'Build the JSON payload an ESP32 would send (in Python): create a dictionary with device "farm-01", temp 27.4 and moisture 41, convert it with json.dumps using sort_keys=True, and print it. Expected: {"device": "farm-01", "moisture": 41, "temp": 27.4}',
          "import json\n",
          [
            {
              type: "outputLines",
              equals: ['{"device": "farm-01", "moisture": 41, "temp": 27.4}'],
              label: "Prints the JSON payload exactly",
            },
            { type: "codeHas", words: ["json.dumps"], label: "Uses json.dumps" },
          ],
          'payload = {"device": "farm-01", "temp": 27.4, "moisture": 41}; print(json.dumps(payload, sort_keys=True))',
          'import json\npayload = {"device": "farm-01", "temp": 27.4, "moisture": 41}\nprint(json.dumps(payload, sort_keys=True))',
        ),
      ),
    ]),
    chapter("Connected features", "intermediate", [
      L(
        "e3-mqtt",
        "MQTT messaging",
        10,
        "MQTT is a lightweight publish/subscribe protocol widely used in IoT.",
        [
          UL(
            "Broker: server that routes messages (Mosquitto, HiveMQ, EMQX).",
            "Topics: farm/tank1/level.",
            "Publish: send data to a topic.",
            "Subscribe: receive data/commands.",
            "QoS 0/1/2 delivery guarantees.",
            "Retained messages and last will.",
          ),
          CODE(
            'client.publish("farm/tank1/level", "67");\nclient.subscribe("farm/pump1/cmd");',
            "PubSubClient examples",
          ),
        ],
        {
          about: [
            "MQTT is efficient: small headers, persistent connections. Ideal for many sensors and low bandwidth (mobile data).",
            "Topic design: hierarchical and consistent (site/device/measurement). Wildcards: + (single level), # (multi-level).",
            "Security: use usernames/passwords and TLS (port 8883) for production brokers.",
          ],
          steps: [
            "Set up a broker (test or local).",
            "Connect the ESP32.",
            "Publish readings.",
            "Subscribe to commands.",
            "Visualise with a dashboard (Node-RED, Home Assistant).",
          ],
          example:
            "Five water tanks publish levels to farm/+/level. A dashboard subscribes and shows all tanks; a command topic switches pumps.",
          mistakes: ["Unclear topic names.", "No authentication.", "Not handling reconnects."],
          practice: [
            "Publish to a test broker.",
            "Subscribe with MQTT Explorer.",
            "Control an LED via MQTT.",
          ],
        },
        [
          Q(
            "MQTT pattern?",
            ["Publish/subscribe via a broker", "Peer-to-peer only", "Email", "FTP"],
            0,
            "Broker-based.",
          ),
          Q(
            "Wildcard + matches…",
            ["One topic level", "All levels", "Nothing", "Numbers only"],
            0,
            "Single level.",
          ),
          Q("Secure MQTT port typically?", ["8883", "80", "21", "25"], 0, "TLS."),
        ],
        matchLab(
          "Does the subscription match the topic farm/tank1/level?",
          ["Matches", "Doesn't match"],
          [
            ["farm/tank1/level", "Matches"],
            ["farm/+/level", "Matches"],
            ["farm/#", "Matches"],
            ["farm/tank2/level", "Doesn't match"],
            ["farm/+/temp", "Doesn't match"],
            ["home/#", "Doesn't match"],
          ],
          "+ = one level; # = rest of levels.",
        ),
      ),
      L(
        "e3-bluetooth",
        "Bluetooth Classic and BLE",
        9,
        "Bluetooth lets phones and other devices talk to the ESP32 without Wi-Fi.",
        [
          TABLE(
            ["", "Bluetooth Classic", "BLE"],
            ["Use", "Serial data, audio", "Low-power sensors, phone apps"],
            ["Power", "Higher", "Low"],
            ["ESP32 support", "Classic ESP32 only", "Most ESP32 variants"],
            ["Phone apps", "Serial Bluetooth Terminal", "nRF Connect, custom apps"],
          ),
        ],
        {
          about: [
            "BluetoothSerial (Classic) makes wireless serial easy on the classic ESP32. ESP32-S3/C3 support only BLE.",
            "BLE uses services and characteristics (like folders and values). Phones read, write or get notifications.",
            "Range: ~10–30 m indoors; walls and bodies reduce it.",
          ],
          steps: [
            "Choose Classic or BLE.",
            "Run an example.",
            "Connect with a phone app.",
            "Send commands.",
            "Read sensor values.",
          ],
          example:
            "A technician configures field devices by Bluetooth from a phone (Wi-Fi credentials and thresholds) without needing a laptop.",
          mistakes: [
            "Classic Bluetooth on C3/S3.",
            "No pairing security for sensitive control.",
            "Expecting long range.",
          ],
          practice: [
            "Send text from a phone to ESP32 via Bluetooth Serial.",
            "Read a BLE characteristic with nRF Connect.",
            "Control an LED via BLE.",
          ],
        },
        [
          Q(
            "BLE is best for…",
            [
              "Low-power sensor data",
              "High-quality audio streaming",
              "Long-range radio",
              "Wired Ethernet",
            ],
            0,
            "Low energy.",
          ),
          Q(
            "ESP32-C3 supports…",
            ["BLE only", "Classic only", "Both", "Neither"],
            0,
            "No Classic.",
          ),
          Q(
            "BLE data is organised in…",
            ["Services and characteristics", "Folders and files", "Tables", "Emails"],
            0,
            "GATT.",
          ),
        ],
        matchLab(
          "Classic or BLE?",
          ["Bluetooth Classic", "BLE"],
          [
            ["Wireless serial terminal on classic ESP32", "Bluetooth Classic"],
            ["Battery temperature tag for months", "BLE"],
            ["Audio to a speaker", "Bluetooth Classic"],
            ["Fitness band data", "BLE"],
            ["Legacy HC-05 style serial link", "Bluetooth Classic"],
            ["Phone app reading a sensor on ESP32-C3", "BLE"],
          ],
          "Throughput vs low energy.",
        ),
      ),
      L(
        "e3-sleep",
        "Deep sleep and battery life",
        9,
        "Deep sleep cuts ESP32 current from ~80–240 mA to around 10–150 µA, enabling battery-powered IoT.",
        [
          CODE(
            "#define uS_TO_S 1000000ULL\nvoid setup() {\n  // read sensor, send data...\n  esp_sleep_enable_timer_wakeup(300 * uS_TO_S);  // 5 minutes\n  esp_deep_sleep_start();\n}\nvoid loop() {}",
            "Wake every 5 minutes",
          ),
          UL(
            "Wake sources: timer, touch, external pin.",
            "RTC memory keeps small variables across sleeps (RTC_DATA_ATTR).",
            "Wi-Fi reconnect costs time and energy.",
            "Dev boards waste power (USB chip, LED, regulator).",
            "Use bare modules or low-power boards for long life.",
            "Measure real current.",
          ),
        ],
        {
          about: [
            "Each wake: boot, read sensors, connect Wi-Fi (1–3 s at ~120 mA), send, sleep. Fewer sends = longer life.",
            "Static IP and saved channel/BSSID speed up Wi-Fi reconnection.",
            "Battery choice: Li-ion 18650 with a low-quiescent LDO (e.g. HT7333) or LiFePO4 directly (3.2 V).",
          ],
          steps: [
            "Measure awake current and time.",
            "Add deep sleep.",
            "Choose wake interval.",
            "Optimise Wi-Fi time.",
            "Calculate battery life.",
          ],
          example:
            "A soil sensor waking every 15 minutes runs about 4 months on an 18650 cell, and indefinitely with a small solar panel.",
          mistakes: [
            "Dev boards with power LED for battery use.",
            "Sending too often.",
            "Slow Wi-Fi reconnection.",
          ],
          practice: [
            "Implement timer wake-up.",
            "Count boots with RTC memory.",
            "Calculate battery life.",
          ],
        },
        [
          Q(
            "Variables kept across deep sleep use…",
            ["RTC_DATA_ATTR", "const", "String", "EEPROM only"],
            0,
            "RTC memory.",
          ),
          Q(
            "Biggest energy cost per wake?",
            ["Wi-Fi connection and transmit", "Reading a pin", "Printing", "Math"],
            0,
            "Radio.",
          ),
          Q(
            "Wake sources include…",
            ["Timer, touch, external pin", "Only reset", "Sunlight only", "Sound"],
            0,
            "Options.",
          ),
        ],
        calcLab(
          "Battery life with deep sleep (3,000 mAh).",
          [
            {
              label: "Awake 3 s at 120 mA + sleep 897 s at 0.15 mA per 15 min: average (mA)",
              answer: 0.5495,
              tol: 0.003,
              unit: "mA",
            },
            { label: "Battery life (days)", answer: 227.5, tol: 0.005, unit: "days" },
            { label: "Always awake at 120 mA (hours)", answer: 25, tol: 0, unit: "h" },
          ],
          "(3×120 + 897×0.15)/900; 3000/0.5495/24; 3000/120.",
        ),
      ),
      L(
        "e3-ota",
        "OTA updates and reliability",
        8,
        "Over-the-air (OTA) updates let you update firmware without a USB cable, essential for deployed devices.",
        [
          UL(
            "ArduinoOTA for local network updates.",
            "HTTP OTA: device downloads new firmware from a server.",
            "Use a partition scheme with OTA support.",
            "Protect OTA with a password.",
            "Watchdog timer restarts stuck devices.",
            "Keep a rollback plan.",
          ),
        ],
        {
          about: [
            "OTA saves trips to remote sites. A failed update shouldn't brick the device: ESP32 OTA writes to a second partition and switches only after success.",
            "Watchdog timers reset the device if the program hangs, improving reliability in the field.",
            "Versioning: include firmware version in data payloads to know what each device runs.",
          ],
          steps: [
            "Choose OTA partition scheme.",
            "Add ArduinoOTA with password.",
            "Upload once by USB.",
            "Update via network.",
            "Add watchdog and version reporting.",
          ],
          example:
            "A company with 30 water meters fixes a bug by HTTP OTA overnight instead of visiting each site.",
          mistakes: ["No OTA password.", "Wrong partition scheme.", "No version tracking."],
          practice: [
            "Enable ArduinoOTA.",
            "Update a sketch wirelessly.",
            "Report firmware version in Serial.",
          ],
        },
        [
          Q(
            "OTA means…",
            ["Over-the-air updates", "On-time alarm", "Output to analog", "Open tool access"],
            0,
            "Wireless update.",
          ),
          Q(
            "Watchdog timer…",
            ["Resets a stuck device", "Measures time of day", "Waters plants", "Watches Wi-Fi"],
            0,
            "Recovery.",
          ),
          Q(
            "OTA needs…",
            ["Suitable partition scheme", "5 GHz Wi-Fi", "Bluetooth Classic", "A printer"],
            0,
            "Two app slots.",
          ),
        ],
        orderLab(
          "Order a safe OTA rollout.",
          [
            "Test new firmware on one bench device",
            "Increase the version number",
            "Upload firmware to the update server",
            "Update one field device and monitor",
            "Roll out to all devices",
            "Confirm versions reported by each device",
          ],
          "Test → stage → monitor → roll out.",
        ),
      ),
      L(
        "e3-preferences",
        "Saving settings and Wi-Fi provisioning",
        8,
        "Real devices need configurable settings (Wi-Fi, thresholds) saved in flash without reprogramming.",
        [
          CODE(
            '#include <Preferences.h>\nPreferences prefs;\nprefs.begin("app", false);\nint th = prefs.getInt("threshold", 30);\nprefs.putInt("threshold", 35);\nprefs.end();',
            "Preferences: key-value storage in flash",
          ),
          UL(
            "Preferences library (NVS) stores key-value pairs.",
            "WiFiManager: phone-based Wi-Fi setup portal.",
            "BLE provisioning for app-based setup.",
            "Factory reset button (hold 10 s).",
            "Validate saved values.",
            "Don't write too often (flash wear).",
          ),
        ],
        {
          about: [
            "WiFiManager creates an access point with a captive portal if no Wi-Fi is saved; the user selects network and enters the password from a phone.",
            "Store calibration values per device (e.g. dry/wet soil readings) to improve accuracy.",
            "Provide a reset method so users can change networks.",
          ],
          steps: [
            "Use Preferences for settings.",
            "Add WiFiManager.",
            "Add reset button.",
            "Test provisioning flow.",
            "Document setup for users.",
          ],
          example:
            'Farmers set up sensors by connecting their phone to "FarmSensor-Setup" and choosing their home Wi-Fi; no laptop needed.',
          mistakes: [
            "Hard-coded Wi-Fi credentials in products.",
            "No reset method.",
            "Writing settings every loop.",
          ],
          practice: [
            "Save a threshold with Preferences.",
            "Try WiFiManager.",
            "Add a long-press reset.",
          ],
        },
        [
          Q(
            "Preferences stores data in…",
            ["NVS flash (key-value)", "RAM only", "SD card", "Cloud"],
            0,
            "Persistent.",
          ),
          Q(
            "WiFiManager lets users…",
            ["Set Wi-Fi from a phone portal", "Charge batteries", "Update BIOS", "Print"],
            0,
            "Provisioning.",
          ),
          Q(
            "Products should include…",
            ["A reset method", "Hard-coded passwords", "No settings", "Only USB setup"],
            0,
            "Usability.",
          ),
        ],
        orderLab(
          "Order the user setup flow with WiFiManager.",
          [
            "Power on the new device",
            "Device starts setup access point",
            "User connects phone to the setup network",
            "User selects home Wi-Fi and enters password",
            "Device saves credentials and restarts",
            "Device connects and starts sending data",
          ],
          "First-time provisioning.",
        ),
      ),
      L(
        "e3-time",
        "Time with NTP and scheduling",
        7,
        "ESP32 can get accurate time from internet NTP servers for timestamps and schedules.",
        [
          CODE(
            'configTime(3 * 3600, 0, "pool.ntp.org");   // UTC+3 for Tanzania\nstruct tm t;\nif (getLocalTime(&t)) {\n  Serial.println(&t, "%Y-%m-%d %H:%M:%S");\n}',
            "Get East Africa Time",
          ),
          UL(
            "Tanzania is UTC+3 (EAT), no daylight saving.",
            "NTP needs Wi-Fi/internet.",
            "Time persists during deep sleep with RTC (approximately).",
            "Use RTC module for offline accuracy.",
            "Timestamp data in ISO 8601 format.",
            "TLS certificates require correct time.",
          ),
        ],
        {
          about: [
            "configTime(gmtOffset_sec, daylightOffset_sec, server). For EAT: 3 × 3600 = 10800 seconds.",
            "Without internet, the ESP32 clock drifts; add a DS3231 for offline schedules.",
            "Store timestamps in UTC on servers; convert to local time for display.",
          ],
          steps: [
            "Connect Wi-Fi.",
            "Configure NTP with UTC+3.",
            "Read local time.",
            "Format timestamps.",
            "Schedule actions.",
          ],
          example:
            "A school bell system on ESP32 syncs with NTP daily, so bell times are always accurate without manual setting.",
          mistakes: [
            "Wrong timezone offset.",
            "No fallback without internet.",
            "Local times stored on servers inconsistently.",
          ],
          practice: [
            "Print current EAT time.",
            "Turn on a light at 18:30.",
            "Format an ISO 8601 timestamp.",
          ],
        },
        [
          Q("Tanzania's UTC offset?", ["+3 hours", "+2", "0", "−3"], 0, "EAT."),
          Q("gmtOffset for EAT in seconds?", ["10800", "3600", "300", "180"], 0, "3 × 3600."),
          Q(
            "Servers should store timestamps in…",
            ["UTC", "Random local times", "Text only", "No time"],
            0,
            "Consistency.",
          ),
        ],
        calcLab(
          "Time conversions.",
          [
            { label: "UTC 15:20 → EAT hour (24 h)", answer: 18, tol: 0, unit: "h" },
            { label: "Seconds in a day", answer: 86400, tol: 0, unit: "s" },
            { label: "Unix timestamp difference for 1 hour", answer: 3600, tol: 0, unit: "s" },
          ],
          "15 + 3; 24 × 3600; 60 × 60.",
        ),
      ),
      L(
        "e3-micropython",
        "MicroPython on ESP32",
        9,
        "MicroPython lets you program the ESP32 in Python, with an interactive prompt for quick experiments.",
        [
          CODE(
            "from machine import Pin, ADC\nimport time\nled = Pin(2, Pin.OUT)\nadc = ADC(Pin(34))\nadc.atten(ADC.ATTN_11DB)\nwhile True:\n    v = adc.read()\n    led.value(1 if v > 2000 else 0)\n    print(v)\n    time.sleep(1)",
            "Read a sensor and control an LED",
          ),
          UL(
            "Flash MicroPython firmware with esptool or Thonny.",
            "Use Thonny IDE: REPL + file upload.",
            "machine module: Pin, ADC, PWM, I2C.",
            "network module for Wi-Fi.",
            "urequests for HTTP; umqtt for MQTT.",
            "main.py runs at boot.",
          ),
        ],
        {
          about: [
            "MicroPython is great for learning and quick prototypes; C++ (Arduino/ESP-IDF) is faster and better for production.",
            "The REPL lets you type commands and see results immediately: >>> Pin(2, Pin.OUT).value(1).",
            "Your Python skills from SwiftTech's Python course transfer directly.",
          ],
          steps: [
            "Install Thonny.",
            "Flash MicroPython.",
            "Test REPL.",
            "Upload main.py.",
            "Connect to Wi-Fi with network.",
          ],
          example:
            "A student prototypes a soil moisture alert in 30 lines of MicroPython in an afternoon, then ports it to C++ for battery efficiency.",
          mistakes: [
            "Expecting C++ speed.",
            "Forgetting main.py naming.",
            "Blocking loops without sleep.",
          ],
          practice: [
            "Blink an LED in the REPL.",
            "Read an ADC value.",
            "Connect to Wi-Fi with network.WLAN.",
          ],
        },
        [
          Q(
            "Beginner IDE for MicroPython?",
            ["Thonny", "Photoshop", "Excel", "AutoCAD"],
            0,
            "Simple.",
          ),
          Q(
            "File that runs at boot?",
            ["main.py", "boot.exe", "start.txt", "index.html"],
            0,
            "Convention.",
          ),
          Q(
            "MicroPython module for pins?",
            ["machine", "math", "random", "csv"],
            0,
            "Hardware access.",
          ),
        ],
        codeLab(
          "Simulate the MicroPython threshold logic: for ADC readings [1500, 2500, 2000, 3100], print LED ON if the reading is above 2000, otherwise LED OFF (format: 1500 LED OFF).",
          "readings = [1500, 2500, 2000, 3100]\n",
          [
            {
              type: "outputLines",
              equals: ["1500 LED OFF", "2500 LED ON", "2000 LED OFF", "3100 LED ON"],
              label: "Prints the four results",
            },
            { type: "codeHas", words: ["for", "if"], label: "Uses a loop and condition" },
          ],
          'for v in readings: print(v, "LED ON" if v > 2000 else "LED OFF")',
          'readings = [1500, 2500, 2000, 3100]\nfor v in readings:\n    print(v, "LED ON" if v > 2000 else "LED OFF")',
        ),
      ),
      L(
        "e3-buses",
        "I²C and SPI devices on ESP32",
        9,
        "ESP32 can use almost any GPIO for I²C and SPI, and supports multiple buses at once.",
        [
          CODE(
            '#include <Wire.h>\nvoid setup() {\n  Wire.begin(21, 22);   // SDA, SCL (can be other pins)\n  for (byte a = 1; a < 127; a++) {\n    Wire.beginTransmission(a);\n    if (Wire.endTransmission() == 0) Serial.printf("Found 0x%02X\\n", a);\n  }\n}',
            "I²C scanner with custom pins",
          ),
          UL(
            "Default I²C: SDA 21, SCL 22.",
            "Two I²C buses available (Wire, Wire1).",
            "VSPI default: MOSI 23, MISO 19, SCK 18, CS 5.",
            "3.3 V modules connect directly; 5 V modules need level shifting.",
            "Pull-ups (4.7 kΩ) often on modules.",
            "Address conflicts: use second bus or address jumpers.",
          ),
        ],
        {
          about: [
            "Two sensors with the same I²C address (e.g. two BME280 at 0x76) can't share a bus unless one changes address via a jumper (0x77) or you use the second bus.",
            "Long I²C wires (>1 m) cause errors; use lower speed, stronger pull-ups, or differential extenders.",
            "SPI is faster for displays and SD cards; each device needs its own CS pin.",
          ],
          steps: [
            "Choose pins.",
            "Run I²C scanner.",
            "Resolve address conflicts.",
            "Connect SPI devices with separate CS.",
            "Test each device.",
          ],
          example:
            "A greenhouse uses two BME280 sensors (inside/outside) by setting one to 0x77 with its address jumper; both share one I²C bus.",
          mistakes: [
            "Duplicate addresses on one bus.",
            "5 V modules without shifting.",
            "Long unshielded I²C wires.",
          ],
          practice: [
            "Scan your I²C bus.",
            "Use Wire1 on other pins.",
            "Connect an SPI TFT display.",
          ],
        },
        [
          Q(
            "Two BME280s at 0x76 on one bus →",
            [
              "Change one to 0x77 or use a second bus",
              "Works fine",
              "Use more pull-ups only",
              "Impossible always",
            ],
            0,
            "Address conflict.",
          ),
          Q("ESP32 default VSPI SCK pin?", ["18", "21", "2", "34"], 0, "Default."),
          Q(
            "Long I²C cables cause…",
            ["Communication errors", "More speed", "Higher voltage", "Nothing"],
            0,
            "Capacitance.",
          ),
        ],
        matchLab(
          "I²C or SPI?",
          ["I²C", "SPI"],
          [
            ["BME280 with SDA/SCL", "I²C"],
            ["ILI9341 TFT with MOSI/SCK/CS", "SPI"],
            ["SSD1306 4-pin OLED", "I²C"],
            ["SD card module", "SPI"],
            ["DS3231 RTC", "I²C"],
            ["MAX31855 thermocouple amp", "SPI"],
          ],
          "Pin names reveal the bus.",
        ),
      ),
      L(
        "e3-freertos",
        "Multitasking with FreeRTOS",
        8,
        "The ESP32 runs FreeRTOS, allowing multiple tasks on two cores: e.g. one task reads sensors while another handles Wi-Fi.",
        [
          CODE(
            'void sensorTask(void* p) {\n  for (;;) { readSensors(); vTaskDelay(pdMS_TO_TICKS(2000)); }\n}\nvoid setup() {\n  xTaskCreatePinnedToCore(sensorTask, "sensors", 4096, NULL, 1, NULL, 1);\n}',
            "Run a sensor task on core 1",
          ),
          UL(
            "Tasks run independently with their own stack.",
            "vTaskDelay() yields time to other tasks.",
            "Core 0 often handles Wi-Fi; core 1 runs loop().",
            "Use queues to pass data safely between tasks.",
            "Mutexes protect shared resources (I²C, Serial).",
            "Watch stack sizes to avoid crashes.",
          ),
        ],
        {
          about: [
            "millis() timers are enough for many projects; FreeRTOS helps when tasks have different timing needs or blocking operations (network uploads).",
            "Race conditions: two tasks writing to the same variable or bus can corrupt data. Use queues/mutexes.",
            "Stack overflow crashes show as resets; increase stack or reduce local arrays.",
          ],
          steps: [
            "Identify independent jobs.",
            "Create tasks.",
            "Use vTaskDelay.",
            "Share data with queues.",
            "Protect shared buses.",
          ],
          example:
            "A data logger keeps sampling vibration at 100 Hz in one task while another task uploads batches over Wi-Fi without missing samples.",
          mistakes: [
            "Busy loops without delays.",
            "Shared variables without protection.",
            "Too-small stacks.",
          ],
          practice: [
            "Create two blinking tasks at different rates.",
            "Pass readings through a queue.",
            "Protect Serial with a mutex.",
          ],
        },
        [
          Q(
            "vTaskDelay() does…",
            [
              "Pauses a task and lets others run",
              "Stops the CPU",
              "Resets the board",
              "Turns off Wi-Fi",
            ],
            0,
            "Yield.",
          ),
          Q(
            "Safe data passing between tasks?",
            ["Queues", "Global variables without protection", "Serial prints", "Delays"],
            0,
            "Thread-safe.",
          ),
          Q("ESP32 has how many cores (classic)?", ["2", "1", "4", "8"], 0, "Dual-core."),
        ],
        orderLab(
          "Order the steps to split a project into FreeRTOS tasks.",
          [
            "List jobs with their timing needs",
            "Create a task for each independent job",
            "Add vTaskDelay to each task loop",
            "Use a queue to pass sensor data to the upload task",
            "Protect shared buses with a mutex",
            "Monitor stack usage and adjust",
          ],
          "Plan → create → yield → share → protect → tune.",
        ),
      ),
    ]),
    chapter("IoT projects", "advanced", [
      L(
        "e3-weather",
        "Project: Wi-Fi weather station",
        10,
        "Measure temperature, humidity and pressure, show them on a web page and send them to the cloud.",
        [
          UL(
            "BME280 (I²C) for temp, humidity, pressure.",
            "OLED for local display.",
            "Web server for live readings.",
            "HTTP/MQTT upload every 5 minutes.",
            "Deep sleep option for battery.",
            "Radiation shield for outdoor accuracy.",
          ),
        ],
        {
          about: [
            "Outdoor sensors need shade and airflow; direct sun can add 10 °C to readings. A simple stacked-plate shield helps.",
            "Pressure trends predict weather: falling pressure often means rain.",
            "Data analysis: download CSV from the cloud to Excel/Python for charts.",
          ],
          steps: [
            "Wire BME280 and OLED.",
            "Read and display values.",
            "Serve web page.",
            "Upload to cloud.",
            "Deploy outdoors with shield.",
          ],
          example:
            "A school's weather station uploads data that students use in geography lessons to compare rainy and dry season patterns.",
          mistakes: [
            "Sensor in direct sunlight.",
            "No enclosure ventilation.",
            "Uploading too frequently.",
          ],
          practice: ["Build the station.", "Log 3 days of data.", "Chart temperature vs time."],
        },
        [
          Q(
            "BME280 measures…",
            ["Temp, humidity, pressure", "Distance", "Current", "Light"],
            0,
            "Environmental.",
          ),
          Q(
            "Direct sun on a temperature sensor causes…",
            ["Falsely high readings", "Accurate readings", "Lower readings", "No change"],
            0,
            "Radiation shield.",
          ),
          Q(
            "Falling pressure often indicates…",
            ["Approaching rain", "Clear skies always", "Earthquake", "Nothing"],
            0,
            "Weather trend.",
          ),
        ],
        calcLab(
          "Weather station data.",
          [
            { label: "Uploads per day every 5 min", answer: 288, tol: 0, unit: "uploads" },
            {
              label: "Bytes per day at 120 bytes per upload",
              answer: 34560,
              tol: 0,
              unit: "bytes",
            },
            { label: "MB per month (30 days, ÷ 1,000,000)", answer: 1.037, tol: 0.003, unit: "MB" },
          ],
          "24 × 12; × 120; × 30 ÷ 10⁶.",
        ),
      ),
      L(
        "e3-irrigation",
        "Project: smart irrigation controller",
        10,
        "Automate watering based on soil moisture, with remote monitoring and control.",
        [
          UL(
            "Capacitive soil moisture sensors (ADC1 pins).",
            "Relay/MOSFET for 12 V pump or solenoid valve.",
            "Thresholds with hysteresis.",
            "Maximum run time safety limit.",
            "MQTT/web control and alerts.",
            "Solar + battery power for fields.",
          ),
        ],
        {
          about: [
            "Capacitive sensors last longer than resistive ones (no corrosion). Calibrate dry and wet values for your soil.",
            "Safety: pump timeouts prevent flooding if a sensor fails; alerts notify the farmer.",
            "Water savings: watering only when needed can save 20–50% water compared with fixed schedules.",
          ],
          steps: [
            "Calibrate sensors.",
            "Wire pump driver.",
            "Program state machine.",
            "Add remote monitoring.",
            "Field test and adjust.",
          ],
          example:
            "A vegetable farmer in Morogoro uses an ESP32 irrigation controller; WhatsApp alerts (via a web API) tell him when the tank is empty or the pump runs too long.",
          mistakes: [
            "Resistive sensors corroding quickly.",
            "No pump timeout.",
            "Sensor wires unprotected outdoors.",
          ],
          practice: [
            "Calibrate a soil sensor.",
            "Implement hysteresis and timeout.",
            "Add a remote ON/OFF command.",
          ],
        },
        [
          Q(
            "Why capacitive soil sensors?",
            ["Less corrosion, longer life", "Cheaper always", "Digital only", "No calibration"],
            0,
            "Durability.",
          ),
          Q(
            "Pump timeout protects against…",
            ["Flooding if a sensor fails", "Low Wi-Fi", "High prices", "Nothing"],
            0,
            "Fail-safe.",
          ),
          Q(
            "Hysteresis prevents…",
            ["Rapid pump cycling", "Calibration", "Data upload", "Alerts"],
            0,
            "Stability.",
          ),
        ],
        codeLab(
          "Simulate irrigation with hysteresis: pump turns ON when moisture < 30 and OFF when moisture > 60; otherwise it keeps its state. Start with pump OFF. For readings [45, 28, 35, 55, 62, 40], print each line as: 45 OFF",
          "readings = [45, 28, 35, 55, 62, 40]\npump = False\n",
          [
            {
              type: "outputLines",
              equals: ["45 OFF", "28 ON", "35 ON", "55 ON", "62 OFF", "40 OFF"],
              label: "Prints the correct pump states",
            },
            { type: "codeHas", words: ["< 30", "> 60"], label: "Uses both thresholds" },
          ],
          "if m < 30: pump = True; elif m > 60: pump = False; then print.",
          'readings = [45, 28, 35, 55, 62, 40]\npump = False\nfor m in readings:\n    if m < 30:\n        pump = True\n    elif m > 60:\n        pump = False\n    print(m, "ON" if pump else "OFF")',
        ),
      ),
      L(
        "e3-energy",
        "Project: energy and solar monitor",
        9,
        "Measure voltage and current to monitor solar panels, batteries and loads.",
        [
          UL(
            "INA219/INA226 (I²C) for voltage and current.",
            "Voltage divider for battery voltage.",
            "ACS712 or CT clamp (SCT-013) for larger currents.",
            "Calculate power (W) and energy (Wh).",
            "Dashboard with daily totals.",
            "Alerts for low battery.",
          ),
        ],
        {
          about: [
            "INA219 measures bus voltage and shunt current accurately up to ~3.2 A (higher with custom shunts). INA226 supports higher voltages.",
            "Energy integration: Wh += W × (Δt in hours). With readings every 10 s, Δt = 10/3600 h.",
            "Mains current monitoring with CT clamps is non-invasive, but mains safety rules still apply.",
          ],
          steps: [
            "Wire INA219.",
            "Read V and I.",
            "Calculate W and Wh.",
            "Upload data.",
            "Set alerts.",
          ],
          example:
            "A shop's solar system monitor shows the battery drops below 11.8 V every evening. Data proves the fridge needs a larger battery bank.",
          mistakes: [
            "Exceeding sensor current limits.",
            "Wrong energy integration.",
            "Unsafe mains wiring.",
          ],
          practice: [
            "Measure a load's power.",
            "Integrate energy over 1 hour.",
            "Add a low-battery alert.",
          ],
        },
        [
          Q(
            "INA219 measures…",
            ["Voltage and current", "Humidity", "Distance", "Light"],
            0,
            "Power monitor.",
          ),
          Q(
            "Energy formula from power readings?",
            ["Wh += W × Δt(h)", "Wh = V + I", "Wh = W ÷ V", "Wh = I²"],
            0,
            "Integration.",
          ),
          Q(
            "Non-invasive AC current sensing uses…",
            ["CT clamp", "Shunt in mains (beginners)", "LDR", "PIR"],
            0,
            "Clamp.",
          ),
        ],
        calcLab(
          "Energy integration (readings every 10 s).",
          [
            { label: "12.4 V × 3.2 A: power (W)", answer: 39.68, tol: 0.003, unit: "W" },
            { label: "Energy in one 10 s interval (Wh)", answer: 0.1102, tol: 0.003, unit: "Wh" },
            {
              label: "Energy over 1 hour at constant power (Wh)",
              answer: 39.68,
              tol: 0.003,
              unit: "Wh",
            },
          ],
          "12.4 × 3.2; 39.68 × 10/3600; 39.68 × 1.",
        ),
      ),
      L(
        "e3-dashboards",
        "Dashboards and IoT platforms",
        9,
        "Dashboards turn device data into charts, alerts and controls for users.",
        [
          TABLE(
            ["Platform", "Strength"],
            ["Blynk", "Quick phone apps with widgets"],
            ["ThingSpeak", "Free charts and MATLAB analysis"],
            ["Node-RED + InfluxDB + Grafana", "Flexible self-hosted dashboards"],
            ["Home Assistant", "Home automation hub"],
            ["Supabase/Firebase + web app", "Custom products and user accounts"],
          ),
        ],
        {
          about: [
            "Choose based on users: farmers may prefer simple phone apps or WhatsApp/SMS alerts; engineers may want Grafana dashboards.",
            "Self-hosting (on a Raspberry Pi or cloud VM) gives control and privacy; hosted platforms are faster to start but have limits.",
            "Alerts matter more than charts for many users: notify only on actionable events (tank low, fridge warm).",
          ],
          steps: [
            "Choose a platform.",
            "Send test data.",
            "Create charts.",
            "Add controls.",
            "Configure alerts.",
          ],
          example:
            "A pharmacy uses a simple web dashboard showing fridge temperature and a red alert banner; SMS alerts go to the manager when above 8 °C for 10 minutes.",
          mistakes: [
            "Too many charts, no alerts.",
            "Platform limits ignored (message rates).",
            "Alerts too frequent (alert fatigue).",
          ],
          practice: [
            "Send data to ThingSpeak.",
            "Create a Blynk control.",
            "Design an alert rule with a delay.",
          ],
        },
        [
          Q(
            "Best first feature for many users?",
            ["Actionable alerts", "Many charts", "Animations", "Dark mode"],
            0,
            "Value.",
          ),
          Q(
            "Alert fatigue comes from…",
            ["Too many alerts", "No data", "Slow Wi-Fi", "Charts"],
            0,
            "Spam.",
          ),
          Q(
            "Self-hosting gives…",
            ["Control and privacy", "No maintenance", "Unlimited free cloud", "Nothing"],
            0,
            "Trade-offs.",
          ),
        ],
        matchLab(
          "Pick a platform.",
          ["Blynk", "ThingSpeak", "Home Assistant"],
          [
            ["Quick phone app with buttons for a demo", "Blynk"],
            ["Free public charts for a class weather project", "ThingSpeak"],
            ["Controlling lights and sensors at home", "Home Assistant"],
            ["Mobile widget to toggle a pump", "Blynk"],
            ["Logging and plotting sensor data online", "ThingSpeak"],
            ["Local smart home automations", "Home Assistant"],
          ],
          "Phone apps, charts, home hub.",
        ),
      ),
      L(
        "e3-cam",
        "ESP32-CAM basics",
        8,
        "The ESP32-CAM adds a camera for photos and video streaming at low cost.",
        [
          UL(
            "OV2640 camera, microSD slot, flash LED.",
            "No USB on many boards: use FTDI/USB-serial adapter (GPIO0 to GND for flashing).",
            "Needs stable 5 V 1 A+ supply.",
            "CameraWebServer example streams video.",
            "Uses many GPIOs (few left free).",
            "Applications: monitoring, plant growth timelapse, simple security.",
          ),
        ],
        {
          about: [
            "Brownouts are common with weak supplies: use a good 5 V source and short wires.",
            "Privacy: inform people when cameras record; don't place cameras where privacy is expected.",
            "Photos can be saved to SD or uploaded to a server; streaming uses lots of bandwidth.",
          ],
          steps: [
            "Wire USB-serial adapter.",
            "Ground GPIO0 to flash.",
            "Upload CameraWebServer.",
            "Remove GPIO0 link and reset.",
            "Open the stream in a browser.",
          ],
          example:
            "A student builds a timelapse camera that captures plant growth photos every hour to SD, then makes a video for a biology project.",
          mistakes: [
            "Weak power causing resets.",
            "Forgetting GPIO0 boot mode.",
            "Ignoring privacy.",
          ],
          practice: ["Stream video from ESP32-CAM.", "Save a photo to SD.", "Build a timelapse."],
        },
        [
          Q(
            "ESP32-CAM flashing mode requires…",
            ["GPIO0 connected to GND", "5 GHz Wi-Fi", "Bluetooth", "Nothing"],
            0,
            "Boot mode.",
          ),
          Q(
            "Common ESP32-CAM problem?",
            ["Brownouts from weak power", "Too many free pins", "No Wi-Fi", "No camera"],
            0,
            "Power.",
          ),
          Q(
            "Cameras must respect…",
            ["Privacy", "Colour rules", "Brand rules", "Nothing"],
            0,
            "Ethics/law.",
          ),
        ],
        orderLab(
          "Order the ESP32-CAM flashing steps.",
          [
            "Connect USB-serial adapter (5V, GND, TX→U0R, RX→U0T)",
            "Connect GPIO0 to GND",
            "Press reset and upload the sketch",
            "Disconnect GPIO0 from GND",
            "Press reset to run",
            "Open the IP address in a browser",
          ],
          "Boot mode → flash → normal run.",
        ),
      ),
      L(
        "e3-security-iot",
        "Security for ESP32 devices",
        9,
        "Connected devices must be secured to protect users and networks.",
        [
          UL(
            "Unique strong passwords; no defaults.",
            "Use HTTPS/TLS and MQTT over TLS.",
            "Store secrets securely; never in public repos.",
            "OTA with authentication and signed firmware (advanced).",
            "Disable unused services (open AP, debug).",
            "Network segmentation (guest/IoT network).",
          ),
        ],
        {
          about: [
            "Insecure IoT devices are hijacked into botnets or used to enter networks. Basic hygiene prevents most issues.",
            "Flash encryption and secure boot (ESP-IDF) protect firmware and secrets in commercial products.",
            "Privacy: collect only needed data; inform users what is collected (PDPA 2022 in Tanzania).",
          ],
          steps: [
            "Remove default credentials.",
            "Enable TLS.",
            "Protect OTA.",
            "Use separate IoT network.",
            "Review data collected.",
          ],
          example:
            "A startup ships smart meters with per-device credentials, TLS MQTT and signed OTA. A security audit by a client finds no critical issues.",
          mistakes: ["Default passwords.", "Plain HTTP for sensitive data.", "Secrets in GitHub."],
          practice: [
            "Move secrets to a separate untracked file.",
            "Use MQTT over TLS.",
            "Create an IoT guest network.",
          ],
        },
        [
          Q(
            "Where should Wi-Fi/API secrets NOT be?",
            [
              "Public GitHub repositories",
              "Device secure storage",
              "Private config file",
              "Password manager",
            ],
            0,
            "Leak risk.",
          ),
          Q(
            "TLS provides…",
            ["Encrypted communication", "Faster sensors", "More pins", "Bluetooth"],
            0,
            "Security.",
          ),
          Q(
            "IoT devices should be on…",
            [
              "A separate network segment if possible",
              "The same network as bank PCs",
              "Open Wi-Fi",
              "No network",
            ],
            0,
            "Segmentation.",
          ),
        ],
        matchLab(
          "Secure or insecure practice?",
          ["Secure", "Insecure"],
          [
            ["Per-device unique passwords", "Secure"],
            ["Default admin/admin web login", "Insecure"],
            ["MQTT over TLS on 8883", "Secure"],
            ["Wi-Fi password in public repo", "Insecure"],
            ["Password-protected OTA", "Secure"],
            ["Open setup AP always on", "Insecure"],
          ],
          "Protect credentials and communications.",
        ),
      ),
      L(
        "e3-deploy",
        "Deploying devices in the field",
        9,
        "Moving from bench to real-world deployment requires robust hardware and maintenance planning.",
        [
          UL(
            "Enclosure rated for environment (IP65 outdoors).",
            "Cable glands and strain relief.",
            "Surge and reverse-polarity protection.",
            "Reliable power (solar, UPS, batteries).",
            "Remote monitoring of device health (uptime, RSSI, battery).",
            "Maintenance schedule and documentation.",
          ),
        ],
        {
          about: [
            "Heat inside enclosures in the sun can exceed 60 °C; use ventilation, shading and light colours.",
            "Device health telemetry: send RSSI, battery voltage, firmware version and uptime with data to spot problems early.",
            "Plan installation: mounting, cable routes, antenna placement, access for maintenance.",
          ],
          steps: [
            "Choose enclosure and protection.",
            "Bench test for 72 hours.",
            "Install and verify readings.",
            "Monitor health remotely.",
            "Schedule maintenance visits.",
          ],
          example:
            "A pilot deployment of 10 tank sensors reveals two sites with weak RSSI. External antennas fix them before scaling to 100 sites.",
          mistakes: ["Indoor enclosures outdoors.", "No health telemetry.", "No pilot test."],
          practice: [
            "Write a deployment checklist.",
            "Add health data to payloads.",
            "Plan a 2-week pilot.",
          ],
        },
        [
          Q(
            "Outdoor enclosure rating?",
            ["IP65 or better", "IP20", "None", "Paper"],
            0,
            "Weatherproof.",
          ),
          Q(
            "Device health data includes…",
            ["RSSI, battery, uptime, version", "Only temperature", "Nothing", "Owner's name"],
            0,
            "Diagnostics.",
          ),
          Q(
            "Before scaling to 100 sites…",
            ["Run a pilot", "Deploy all at once", "Skip testing", "Remove monitoring"],
            0,
            "Reduce risk.",
          ),
        ],
        orderLab(
          "Order the deployment process.",
          [
            "Bench test for 72 hours",
            "Assemble in weatherproof enclosure",
            "Install at a pilot site",
            "Verify readings and signal strength",
            "Monitor health for two weeks",
            "Scale to more sites",
          ],
          "Test → protect → pilot → verify → monitor → scale.",
        ),
      ),
      L(
        "e3-capstone",
        "Capstone: your ESP32 IoT product",
        10,
        "Design, build and present a complete ESP32 device solving a real problem.",
        [
          UL(
            "Problem statement and users.",
            "Sensors/actuators and power design.",
            "Firmware: state machine, Wi-Fi, data upload, OTA.",
            "Dashboard/app.",
            "Enclosure and deployment plan.",
            "Testing results and cost estimate.",
          ),
        ],
        {
          about: [
            "Example ideas: Kariakoo waste bin fill monitor, mama lishe gas level alert, water tank monitor, cold-chain temperature logger for pharmacies, solar system monitor.",
            "Cost estimate (BOM + enclosure + labour) shows feasibility for a business.",
            "Present with a live demo, data charts and user feedback.",
          ],
          steps: [
            "Define problem and users.",
            "Design hardware and firmware.",
            "Build and test.",
            "Deploy pilot.",
            "Present results.",
          ],
          example:
            "A team builds a pharmacy fridge monitor sending alerts when temperature exceeds 8 °C. A local pharmacy pilots it and reports fewer spoiled vaccines.",
          mistakes: ["Technology without a real user.", "No cost analysis.", "No field testing."],
          practice: [
            "Write a one-page product brief.",
            "Create a BOM with costs.",
            "Build and demo a prototype.",
          ],
        },
        [
          Q(
            "A strong capstone starts with…",
            ["A real problem and users", "Buying parts", "Choosing colours", "Writing code"],
            0,
            "Need.",
          ),
          Q(
            "BOM cost estimates show…",
            ["Feasibility", "Wi-Fi speed", "Code quality", "Nothing"],
            0,
            "Business case.",
          ),
          Q(
            "Best presentation includes…",
            ["Live demo, data and user feedback", "Only slides", "Only code", "Nothing"],
            0,
            "Evidence.",
          ),
        ],
        calcLab(
          "Product cost estimate (TSh).",
          [
            {
              label: "ESP32 25,000 + sensor 12,000 + power 18,000 + enclosure 15,000: BOM",
              answer: 70000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Add 30% for assembly and overheads", answer: 91000, tol: 0, unit: "TSh" },
            { label: "Price with 40% margin on cost", answer: 127400, tol: 0, unit: "TSh" },
          ],
          "Sum; × 1.3; × 1.4.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A sensor on GPIO 12 stops the ESP32 booting.",
      [
        "Move it from the strapping pin to a safe GPIO",
        "Increase baud rate",
        "Use 5 V logic",
        "Add more delay",
      ],
      0,
      "Strapping pins.",
    ),
    Q(
      "Analog readings fail when Wi-Fi is on.",
      ["Use ADC1 pins (32–39)", "Use ADC2", "Turn off Serial", "Use 5 V"],
      0,
      "ADC2 conflict.",
    ),
    Q(
      "Upload says 'Timed out waiting for packet header'.",
      ["Hold BOOT during upload", "Change Wi-Fi password", "Use 5 GHz", "Remove antenna"],
      0,
      "Bootloader.",
    ),
    Q(
      "Device must run months on a battery.",
      [
        "Deep sleep with timer wake and fewer uploads",
        "Stay connected always",
        "Bright LEDs",
        "Faster CPU",
      ],
      0,
      "Power.",
    ),
    Q(
      "MQTT subscription farm/+/level matches…",
      ["farm/tank1/level", "farm/tank1/temp", "home/tank/level", "farm/level"],
      0,
      "Single-level wildcard.",
    ),
    Q(
      "Which is safest for sending readings to the cloud?",
      [
        "HTTPS/MQTT over TLS with per-device credentials",
        "Plain HTTP with shared password",
        "Open FTP",
        "SMS with PIN",
      ],
      0,
      "Security.",
    ),
    Q(
      "Battery 4.2 V measured via 100k/100k divider reads at the pin…",
      ["2.1 V", "4.2 V", "8.4 V", "0 V"],
      0,
      "Half.",
    ),
    Q(
      "Pump keeps switching on/off near the threshold.",
      ["Add hysteresis", "Lower Wi-Fi power", "Use ADC2", "Remove timeout"],
      0,
      "Stability.",
    ),
    Q(
      "Tanzania timezone offset for configTime?",
      ["10800 seconds", "3600", "0", "7200"],
      0,
      "UTC+3.",
    ),
    Q(
      "Updating 50 deployed devices remotely uses…",
      ["OTA updates", "USB visits", "SMS", "Bluetooth Classic only"],
      0,
      "Over-the-air.",
    ),
    Q(
      "Field device health data should include…",
      ["RSSI, battery, uptime, firmware version", "Only colour", "Nothing", "User passwords"],
      0,
      "Monitoring.",
    ),
    Q(
      "ESP32-C3 supports…",
      ["BLE (not Classic)", "Classic only", "No Bluetooth", "5 GHz Wi-Fi"],
      0,
      "Variant.",
    ),
  ],
};
