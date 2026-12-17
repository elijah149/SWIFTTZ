import {
  calcLab,
  chapter,
  CODE,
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
  slug: "arduino-for-beginners",
  app: "arduino",
  title: E("Arduino for Beginners"),
  tagline: E(
    "Program real hardware with Arduino: the IDE, digital and analog I/O, PWM, sensors, serial, timing with millis(), libraries, displays, motors, communication buses, state machines and complete projects, with a hands-on lab in every lesson.",
  ),
  chapters: [
    chapter("Getting started", "beginner", [
      L(
        "ar-what",
        "What Arduino is",
        8,
        "Arduino is an open-source platform of microcontroller boards and simple software that makes programming electronics easy for beginners and professionals.",
        [
          TABLE(
            ["Board", "MCU", "Notes"],
            ["Uno R3", "ATmega328P, 16 MHz, 5 V", "Classic learning board"],
            ["Nano", "ATmega328P", "Small, breadboard-friendly"],
            ["Mega 2560", "ATmega2560", "Many pins (54 digital)"],
            [
              "Uno R4 Minima/WiFi",
              "Renesas RA4M1",
              "Newer, more memory (WiFi version has ESP32-S3)",
            ],
            ["Pro Mini", "ATmega328P", "Tiny, no USB (needs adapter)"],
          ),
        ],
        {
          about: [
            "An Arduino board has a microcontroller, USB interface, voltage regulator, crystal, reset button and headers for pins. You write programs (sketches) on a PC and upload them via USB.",
            "Clones (with CH340 USB chips) are common and cheap in Tanzania. They work the same but may need the CH340 driver on Windows.",
            "Arduino is used for prototypes, education, automation, data loggers, robots and IoT (with Wi-Fi boards like ESP32).",
          ],
          steps: [
            "Identify your board.",
            "Locate USB, power jack, pins, reset button.",
            "Note operating voltage (5 V for Uno/Nano).",
            "Find digital, analog and power pins.",
            "Plan your first project.",
          ],
          example:
            "A student uses an Arduino Nano clone (about TSh 15,000) to build a classroom temperature monitor that shows readings on an LCD.",
          mistakes: [
            "Confusing 5 V and 3.3 V boards.",
            "Not installing CH340 drivers for clones.",
            "Powering motors from the board.",
          ],
          practice: [
            "Label your board's parts in a photo.",
            "List 5 projects you'd like to build.",
            "Compare Uno and Nano pin counts.",
          ],
        },
        [
          Q(
            "Arduino Uno's microcontroller?",
            ["ATmega328P", "ESP32", "STM32", "Raspberry Pi"],
            0,
            "Classic.",
          ),
          Q(
            "Clones often need which USB driver?",
            ["CH340", "HDMI", "Bluetooth", "None ever"],
            0,
            "USB-serial chip.",
          ),
          Q(
            "Arduino programs are called…",
            ["Sketches", "Slides", "Docs", "Apps only"],
            0,
            "Arduino term.",
          ),
        ],
        matchLab(
          "Match the board to its strength.",
          ["Uno", "Nano", "Mega"],
          [
            ["Beginner learning with shields", "Uno"],
            ["Small breadboard project", "Nano"],
            ["Project needing 40+ I/O pins", "Mega"],
            ["Classic classroom kit", "Uno"],
            ["Compact wearable prototype", "Nano"],
            ["3D printer controller", "Mega"],
          ],
          "Size and pin needs.",
        ),
      ),
      L(
        "ar-ide",
        "Installing the IDE and uploading Blink",
        9,
        "The Arduino IDE lets you write, compile and upload sketches. Blink is the first test that your setup works.",
        [
          CODE(
            "void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}",
            "Blink: the built-in LED on pin 13 flashes every second",
          ),
          UL(
            "Install Arduino IDE 2 (Windows, macOS, Linux).",
            "Select board (Tools → Board) and port.",
            "Verify (compile) then Upload.",
            "On Ubuntu, add your user to the dialout group for port access.",
            "Install CH340 driver if needed.",
            "Use a data-capable USB cable.",
          ),
        ],
        {
          about: [
            "setup() runs once at power-up or reset; loop() repeats forever. Every Arduino sketch has these two functions.",
            "Ubuntu: sudo usermod -a -G dialout $USER, then log out/in. Ports appear as /dev/ttyUSB0 (CH340) or /dev/ttyACM0 (genuine Uno).",
            "Upload errors are usually wrong board/port, charge-only cables, or another program using the port (Serial Monitor in another window).",
          ],
          steps: [
            "Install the IDE.",
            "Connect the board.",
            "Select board and port.",
            "Open File → Examples → Basics → Blink.",
            "Upload and watch the LED.",
          ],
          example:
            'A student on Ubuntu gets "permission denied" on /dev/ttyUSB0. Adding her user to dialout and re-logging fixes uploads.',
          mistakes: [
            "Wrong board selected.",
            "Charge-only cable.",
            "Missing dialout permission on Linux.",
          ],
          practice: ["Upload Blink.", "Change delays to 200 ms.", "Make an SOS pattern."],
        },
        [
          Q(
            "setup() runs…",
            ["Once at start", "Forever", "Never", "Every second"],
            0,
            "Initialisation.",
          ),
          Q(
            "loop() runs…",
            ["Repeatedly forever", "Once", "Only on errors", "Only at night"],
            0,
            "Main loop.",
          ),
          Q(
            "Ubuntu port permission fix?",
            [
              "Add user to dialout group",
              "Reinstall Ubuntu",
              "Use sudo for everything always",
              "Change cable colour",
            ],
            0,
            "Serial access.",
          ),
        ],
        orderLab(
          "Order the steps to upload your first sketch.",
          [
            "Install the Arduino IDE",
            "Connect the board with a data USB cable",
            "Select the board type",
            "Select the correct port",
            "Open the Blink example",
            "Click Upload and watch the LED",
          ],
          "Install → connect → configure → upload.",
        ),
      ),
      L(
        "ar-structure",
        "Sketch structure, variables and comments",
        9,
        "Arduino uses C/C++. Learning its basic structure helps you read and write any sketch.",
        [
          CODE(
            "const int LED_PIN = 9;   // constant pin number\nint brightness = 0;      // variable\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(LED_PIN, brightness);\n  brightness = brightness + 5;\n  if (brightness > 255) brightness = 0;\n  delay(30);\n}",
            "Constants, variables, comments and statements end with ;",
          ),
          TABLE(
            ["Type", "Range/use"],
            ["int", "−32,768 to 32,767 (Uno)"],
            ["long", "±2 billion"],
            ["unsigned long", "0 to 4 billion (time)"],
            ["float", "Decimals"],
            ["bool", "true/false"],
            ["char / String", "Text"],
          ),
        ],
        {
          about: [
            "Every statement ends with a semicolon; blocks use curly braces { }. Arduino is case-sensitive.",
            "Use const for values that never change (pin numbers). It makes code clearer and uses less memory.",
            "int on Uno is 16-bit; overflow happens above 32,767. Use long or unsigned long for big values like millis().",
          ],
          steps: [
            "Declare constants for pins.",
            "Declare variables with correct types.",
            "Write setup().",
            "Write loop().",
            "Comment your code.",
          ],
          example:
            "A counter using int stops working correctly after 32,767 counts and becomes negative. Changing to unsigned long fixes the overflow.",
          mistakes: [
            "Missing semicolons.",
            "Wrong data type (overflow).",
            "Magic numbers instead of named constants.",
          ],
          practice: [
            "Rewrite Blink with named constants.",
            "Create a fade sketch.",
            "Explain overflow with an example.",
          ],
        },
        [
          Q(
            "Statements end with…",
            ["A semicolon", "A colon", "A full stop", "Nothing"],
            0,
            "C/C++ syntax.",
          ),
          Q(
            "Best type for millis() values?",
            ["unsigned long", "int", "bool", "char"],
            0,
            "Large positive.",
          ),
          Q(
            "const is used for…",
            ["Values that never change", "Changing counters", "Strings only", "Loops"],
            0,
            "Constants.",
          ),
        ],
        calcLab(
          "Data type limits.",
          [
            { label: "Max int on Uno (2¹⁵ − 1)", answer: 32767, tol: 0, unit: "" },
            { label: "Max unsigned long (2³² − 1)", answer: 4294967295, tol: 0, unit: "" },
            {
              label: "Days until millis() overflows (unsigned long ms)",
              answer: 49.71,
              tol: 0.003,
              unit: "days",
            },
          ],
          "2^15−1; 2^32−1; 4,294,967,295 ÷ 86,400,000.",
        ),
      ),
      L(
        "ar-digital-out",
        "Digital outputs: LEDs and buzzers",
        9,
        "digitalWrite() sets a pin HIGH (5 V) or LOW (0 V) to control LEDs, buzzers and transistor switches.",
        [
          CODE(
            "const int LEDS[] = {2, 3, 4};\n\nvoid setup() {\n  for (int i = 0; i < 3; i++) pinMode(LEDS[i], OUTPUT);\n}\n\nvoid loop() {\n  for (int i = 0; i < 3; i++) {\n    digitalWrite(LEDS[i], HIGH);\n    delay(200);\n    digitalWrite(LEDS[i], LOW);\n  }\n}",
            "LED chaser using an array and for loop",
          ),
          UL(
            "pinMode(pin, OUTPUT) in setup.",
            "Each LED needs a resistor (220–330 Ω).",
            "Uno pin max ~20 mA recommended (40 mA absolute).",
            "Total board current limits apply.",
            "Use transistors for higher loads.",
            "Active buzzers work with digitalWrite.",
          ),
        ],
        {
          about: [
            "Traffic light project: red, yellow, green LEDs with timing patterns teaches sequencing and timing.",
            "Pin current: keep each pin ≤20 mA and the total of all pins well under ~200 mA on Uno.",
            "Arrays and loops make code shorter when controlling many outputs.",
          ],
          steps: [
            "Wire LEDs with resistors.",
            "Set pinMode.",
            "Write the pattern.",
            "Upload and test.",
            "Refactor with arrays.",
          ],
          example:
            "A student builds a traffic light model for a road-safety class: green 5 s, yellow 2 s, red 5 s, with a pedestrian button added later.",
          mistakes: ["No resistors.", "Forgetting pinMode.", "Overloading pins."],
          practice: ["Build a traffic light.", "Make a 5-LED chaser.", "Add a buzzer beep at red."],
        },
        [
          Q(
            "digitalWrite(pin, HIGH) on Uno outputs about…",
            ["5 V", "3.3 V", "12 V", "0 V"],
            0,
            "Logic HIGH.",
          ),
          Q(
            "Recommended max current per Uno pin?",
            ["~20 mA", "2 A", "500 mA", "1 µA"],
            0,
            "Protect MCU.",
          ),
          Q(
            "To control many LEDs neatly use…",
            ["Arrays and loops", "Copy-paste lines", "Delays only", "Strings"],
            0,
            "Clean code.",
          ),
        ],
        calcLab(
          "Pin current budget (Vf 2 V, 5 V supply).",
          [
            { label: "Current with 220 Ω resistor (mA)", answer: 13.64, tol: 0.003, unit: "mA" },
            { label: "10 such LEDs total current (mA)", answer: 136.4, tol: 0.003, unit: "mA" },
            { label: "Resistor for 10 mA per LED (Ω)", answer: 300, tol: 0, unit: "Ω" },
          ],
          "3/220; × 10; 3/0.01.",
        ),
      ),
      L(
        "ar-digital-in",
        "Digital inputs: buttons and switches",
        9,
        "digitalRead() reads whether a pin is HIGH or LOW: buttons, switches, PIR sensors and limit switches.",
        [
          CODE(
            "const int BTN = 2, LED = 13;\n\nvoid setup() {\n  pinMode(BTN, INPUT_PULLUP);   // internal pull-up\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  bool pressed = digitalRead(BTN) == LOW;  // pressed = LOW\n  digitalWrite(LED, pressed ? HIGH : LOW);\n}",
            "INPUT_PULLUP: button between pin and GND",
          ),
          UL(
            "INPUT_PULLUP avoids external resistors.",
            "Pressed = LOW with pull-up wiring.",
            "Debounce in software (20–50 ms).",
            "Detect edges (press events) by comparing with previous state.",
            "Toggle state on each press.",
            "Limit switches and PIR outputs work the same way.",
          ),
        ],
        {
          about: [
            "Edge detection: store the last state; when it changes from HIGH to LOW, a press just happened. This lets one press toggle an LED.",
            "Debouncing with millis(): ignore changes within 50 ms of the last change.",
            "Long-press detection: measure how long the button stays pressed for extra functions.",
          ],
          steps: [
            "Wire button to pin and GND.",
            "Use INPUT_PULLUP.",
            "Read and act.",
            "Add edge detection.",
            "Add debounce.",
          ],
          example:
            "A visitor counter at a school gate counts presses with edge detection and debounce, showing the total on Serial Monitor.",
          mistakes: [
            "Floating inputs (no pull-up).",
            "Counting held buttons repeatedly.",
            "No debounce.",
          ],
          practice: [
            "Toggle an LED with one button.",
            "Count presses on Serial Monitor.",
            "Detect a 2-second long press.",
          ],
        },
        [
          Q(
            "With INPUT_PULLUP, pressed button reads…",
            ["LOW", "HIGH", "Random", "Analog"],
            0,
            "Connected to GND.",
          ),
          Q(
            "Edge detection finds…",
            ["The moment state changes", "Voltage level", "Temperature", "Resistance"],
            0,
            "Events.",
          ),
          Q("Debounce time typical?", ["20–50 ms", "5 s", "1 µs", "1 hour"], 0, "Contact bounce."),
        ],
        orderLab(
          "Order the logic for a toggle button.",
          [
            "Read the current button state",
            "Compare with the previous state",
            "If changed from HIGH to LOW and debounce time passed, a press happened",
            "Toggle the LED state",
            "Write the LED output",
            "Save current state as previous",
          ],
          "Read → compare → detect → toggle → output → remember.",
        ),
      ),
      L(
        "ar-serial",
        "Serial Monitor and debugging",
        8,
        "Serial communication sends text between the Arduino and your computer, essential for debugging and data logging.",
        [
          CODE(
            'void setup() {\n  Serial.begin(9600);\n  Serial.println("Ready");\n}\n\nvoid loop() {\n  int value = analogRead(A0);\n  Serial.print("A0 = ");\n  Serial.println(value);\n  delay(500);\n}',
            "Print readings to the Serial Monitor",
          ),
          UL(
            "Serial.begin(baud) in setup (9600 or 115200).",
            "Serial Monitor baud must match.",
            "print() vs println() (adds new line).",
            "Serial Plotter graphs numbers.",
            "Read input with Serial.available() and Serial.read().",
            "Pins 0/1 are used by serial on Uno.",
          ),
        ],
        {
          about: [
            "Debugging pattern: print variable values and messages at key points to see what the program is doing.",
            "Serial Plotter: print comma-separated numbers on one line to graph multiple values in real time.",
            "Too much printing slows loops; use higher baud (115200) and print only what you need.",
          ],
          steps: [
            "Start serial in setup.",
            "Print readings.",
            "Open Serial Monitor at the same baud.",
            "Try Serial Plotter.",
            "Send commands from the PC.",
          ],
          example:
            "A sensor reading seems wrong. Printing raw values shows them jumping between 0 and 1023: a loose wire. Fixing it makes readings stable.",
          mistakes: [
            "Baud mismatch (garbage characters).",
            "Using pins 0/1 for other things.",
            "Printing too much.",
          ],
          practice: [
            "Print a counter every second.",
            "Plot a potentiometer value.",
            "Control an LED by typing 1 or 0.",
          ],
        },
        [
          Q(
            "Garbage characters in Serial Monitor usually mean…",
            ["Baud rate mismatch", "Broken board", "No sensor", "Wrong LED"],
            0,
            "Match baud.",
          ),
          Q("println() adds…", ["A new line", "A beep", "A number", "Nothing"], 0, "Line end."),
          Q(
            "Serial Plotter shows…",
            ["Graphs of numbers", "Images", "Video", "Schematics"],
            0,
            "Visual.",
          ),
        ],
        calcLab(
          "Serial speed.",
          [
            {
              label: "At 9600 baud (~10 bits per character), characters per second",
              answer: 960,
              tol: 0,
              unit: "chars/s",
            },
            {
              label: "At 115200 baud, characters per second",
              answer: 11520,
              tol: 0,
              unit: "chars/s",
            },
            {
              label: "Time to send 48 characters at 9600 baud (ms)",
              answer: 50,
              tol: 0,
              unit: "ms",
            },
          ],
          "9600/10; 115200/10; 48/960 s.",
        ),
      ),
      L(
        "ar-analog-in",
        "Analog inputs: potentiometers and sensors",
        9,
        "analogRead() converts a voltage (0–5 V on Uno) into a number from 0 to 1023.",
        [
          CODE(
            "int raw = analogRead(A0);            // 0..1023\nfloat volts = raw * 5.0 / 1023.0;    // convert to volts\nint percent = map(raw, 0, 1023, 0, 100);",
            "Convert raw readings to volts and percent",
          ),
          UL(
            "Uno ADC: 10-bit (0–1023), reference 5 V.",
            "map(value, fromLow, fromHigh, toLow, toHigh).",
            "Resistive sensors need a voltage divider.",
            "Average several readings to reduce noise.",
            "constrain() keeps values within limits.",
            "Calibrate with real min/max readings.",
          ),
        ],
        {
          about: [
            "Resolution: 5 V / 1023 ≈ 4.9 mV per step. Small changes below this aren't visible.",
            "Calibration: record the sensor's dry/wet or dark/bright values and map between them instead of 0–1023.",
            "Noise reduction: average 10 readings or use a moving average; add a 100 nF capacitor at the input.",
          ],
          steps: [
            "Connect a pot to A0.",
            "Read and print raw values.",
            "Convert to volts.",
            "Map to a useful range.",
            "Average and calibrate.",
          ],
          example:
            "A soil sensor reads 620 dry and 280 wet. map(raw, 620, 280, 0, 100) gives moisture percentage; constrain keeps it within 0–100.",
          mistakes: [
            "Assuming 0–1023 range for all sensors.",
            "Integer division errors (use 5.0).",
            "No averaging.",
          ],
          practice: ["Print voltage from a pot.", "Calibrate an LDR.", "Average 10 readings."],
        },
        [
          Q("Uno analogRead range?", ["0–1023", "0–255", "0–4095", "0–100"], 0, "10-bit."),
          Q(
            "Why write 5.0 instead of 5?",
            ["Avoid integer division", "Faster", "Required by law", "No reason"],
            0,
            "Float math.",
          ),
          Q(
            "map() is used to…",
            ["Rescale values between ranges", "Draw maps", "Find GPS", "Store files"],
            0,
            "Range conversion.",
          ),
        ],
        calcLab(
          "Analog conversions (Uno, 5 V reference).",
          [
            { label: "Raw 300 → volts", answer: 1.466, tol: 0.003, unit: "V" },
            { label: "Voltage step size (mV)", answer: 4.888, tol: 0.003, unit: "mV" },
            {
              label: "Soil: dry 620, wet 280, reading 450 → moisture %",
              answer: 50,
              tol: 0,
              unit: "%",
            },
          ],
          "300 × 5/1023; 5000/1023; (620−450)/(620−280) × 100.",
        ),
      ),
      L(
        "ar-pwm",
        "PWM: dimming and speed control",
        8,
        "analogWrite() produces PWM on pins marked ~ to dim LEDs and control motor speed.",
        [
          CODE(
            "const int LED = 9;\nvoid loop() {\n  int pot = analogRead(A0);\n  analogWrite(LED, pot / 4);   // 0..1023 -> 0..255\n}",
            "Pot controls LED brightness",
          ),
          UL(
            "Uno PWM pins: 3, 5, 6, 9, 10, 11.",
            "Value 0–255 sets duty cycle.",
            "Frequency ~490 Hz (pins 5/6 ~980 Hz).",
            "Use MOSFET for motors/LED strips.",
            "Human eyes perceive brightness non-linearly.",
            "tone() for sound frequencies.",
          ),
        ],
        {
          about: [
            "PWM isn't a true analog voltage; it switches quickly. Adding an RC filter can smooth it to a DC level if needed.",
            "Gamma correction makes LED fading look smoother: brightness = 255 × (x/255)^2.2.",
            "Motor control via MOSFET + flyback diode, PWM on the gate.",
          ],
          steps: [
            "Choose a PWM pin.",
            "Wire LED with resistor.",
            "Read pot and map to 0–255.",
            "Write PWM.",
            "Try a motor via MOSFET.",
          ],
          example:
            "A student builds a fan speed controller: temperature from a sensor sets PWM duty on a MOSFET-driven 12 V fan.",
          mistakes: [
            "analogWrite on non-PWM pins.",
            "Motors on pins directly.",
            "Expecting linear perceived brightness.",
          ],
          practice: [
            "Fade an LED smoothly.",
            "Control LED with a pot.",
            "Drive a fan through a MOSFET.",
          ],
        },
        [
          Q("analogWrite range?", ["0–255", "0–1023", "0–100", "0–4095"], 0, "8-bit PWM."),
          Q(
            "PWM pins on Uno include…",
            ["3, 5, 6, 9, 10, 11", "All pins", "A0–A5 only", "0 and 1"],
            0,
            "~ pins.",
          ),
          Q(
            "pot / 4 converts…",
            ["0–1023 to 0–255", "Volts to amps", "Time", "Nothing"],
            0,
            "Scaling.",
          ),
        ],
        calcLab(
          "PWM values.",
          [
            { label: "Duty cycle at analogWrite(64) (%)", answer: 25.1, tol: 0.003, unit: "%" },
            {
              label: "Average voltage at that duty (5 V) (V)",
              answer: 1.255,
              tol: 0.003,
              unit: "V",
            },
            { label: "Value for 80% duty (integer, ×255)", answer: 204, tol: 0, unit: "" },
          ],
          "64/255; 5 × 0.251; 0.8 × 255.",
        ),
      ),
    ]),
    chapter("Building skills", "intermediate", [
      L(
        "ar-millis",
        "Timing without delay(): millis()",
        10,
        "delay() freezes your program. millis() lets you do several things at once (non-blocking timing).",
        [
          CODE(
            "unsigned long last = 0;\nconst unsigned long INTERVAL = 500;\nbool on = false;\n\nvoid loop() {\n  unsigned long now = millis();\n  if (now - last >= INTERVAL) {\n    last = now;\n    on = !on;\n    digitalWrite(13, on);\n  }\n  // other code keeps running here\n}",
            "Blink without delay",
          ),
          UL(
            "millis() returns ms since start.",
            "Compare now − last ≥ interval.",
            "Use unsigned long for times.",
            "Subtraction handles overflow correctly.",
            "Run multiple timers independently.",
            "Keep loop() fast.",
          ),
        ],
        {
          about: [
            "With delay(1000), a button press during that second is missed. Non-blocking code checks inputs continuously.",
            "Multiple timers: one for blinking, one for reading sensors every 2 s, one for sending data every minute.",
            "Use (now − last ≥ interval), not (now ≥ last + interval), so overflow after ~49.7 days doesn't break timing.",
          ],
          steps: [
            "Store last time.",
            "Check elapsed time.",
            "Do the task and update last.",
            "Add another timer.",
            "Test responsiveness.",
          ],
          example:
            "A greenhouse controller reads sensors every 2 s, updates a display every 1 s and checks a button constantly, all with millis() timers.",
          mistakes: [
            "Using delay() in responsive programs.",
            "int for time variables.",
            "Wrong overflow-unsafe comparisons.",
          ],
          practice: [
            "Blink 2 LEDs at different rates.",
            "Read a button while blinking.",
            "Add a sensor timer.",
          ],
        },
        [
          Q(
            "Problem with delay()?",
            ["It blocks other code", "It's too fast", "It uses Wi-Fi", "Nothing"],
            0,
            "Blocking.",
          ),
          Q(
            "Overflow-safe check?",
            ["now - last >= interval", "now >= last + interval", "now == last", "now < last"],
            0,
            "Unsigned subtraction.",
          ),
          Q("Time variables should be…", ["unsigned long", "int", "float", "bool"], 0, "Range."),
        ],
        calcLab(
          "Multiple timers.",
          [
            { label: "Events in 1 minute with a 500 ms timer", answer: 120, tol: 0, unit: "" },
            { label: "Events in 1 hour with a 2 s timer", answer: 1800, tol: 0, unit: "" },
            {
              label: "LCM of 500 ms and 2000 ms timers (both fire together every … ms)",
              answer: 2000,
              tol: 0,
              unit: "ms",
            },
          ],
          "60,000/500; 3600/2; LCM.",
        ),
      ),
      L(
        "ar-functions",
        "Functions, arrays and clean code",
        9,
        "Functions and arrays keep sketches organised and reusable as projects grow.",
        [
          CODE(
            "float readTempC(int pin) {\n  int raw = analogRead(pin);\n  float v = raw * 5.0 / 1023.0;\n  return v * 100.0;   // LM35: 10 mV per °C\n}\n\nvoid loop() {\n  float t = readTempC(A0);\n  if (t > 30) alarm(true); else alarm(false);\n}",
            "Functions with parameters and return values",
          ),
          UL(
            "One function = one job.",
            "Name functions clearly (readTempC, updateDisplay).",
            "Pass parameters; return results.",
            "Arrays store lists (pins, readings).",
            "Avoid global variables when possible.",
            "Split big sketches into tabs/files.",
          ),
        ],
        {
          about: [
            "Functions make testing easier: you can test readTempC() separately from display code.",
            "Arrays of readings enable averages and moving windows: readings[i] = analogRead(A0).",
            "Structs group related data: struct Sensor { int pin; float value; };",
          ],
          steps: [
            "Identify repeated code.",
            "Move it into a function.",
            "Use parameters.",
            "Use arrays for lists.",
            "Comment and test.",
          ],
          example:
            "A 300-line sketch for a smart farm becomes 120 lines after creating functions for reading sensors, controlling pumps and updating the display.",
          mistakes: ["Giant loop() with everything.", "Unclear names.", "Copy-pasted code."],
          practice: [
            "Write readTempC().",
            "Average 10 readings with an array.",
            "Refactor a long sketch.",
          ],
        },
        [
          Q(
            "A good function does…",
            ["One clear job", "Everything", "Nothing", "Only printing"],
            0,
            "Single responsibility.",
          ),
          Q(
            "LM35 outputs…",
            ["10 mV per °C", "1 V per °C", "5 V always", "Digital data"],
            0,
            "Linear sensor.",
          ),
          Q(
            "Arrays are useful for…",
            ["Lists of pins or readings", "Single values only", "Images only", "Wi-Fi"],
            0,
            "Collections.",
          ),
        ],
        calcLab(
          "LM35 temperature (10 mV/°C, Uno 5 V).",
          [
            { label: "Raw 61 → voltage (V)", answer: 0.298, tol: 0.003, unit: "V" },
            { label: "Temperature (°C)", answer: 29.8, tol: 0.003, unit: "°C" },
            { label: "Raw value expected at 25 °C", answer: 51.15, tol: 0.003, unit: "" },
          ],
          "61 × 5/1023; × 100; 0.25/5 × 1023.",
        ),
      ),
      L(
        "ar-libraries",
        "Using libraries",
        8,
        "Libraries are ready-made code for sensors, displays and communication. They save time and reduce errors.",
        [
          UL(
            "Install via Library Manager (Sketch → Include Library → Manage Libraries).",
            "#include <LibraryName.h> at the top.",
            "Open the library's examples first.",
            "Check compatibility with your board.",
            "Read documentation for functions.",
            "Keep libraries updated (but test after updates).",
          ),
          TABLE(
            ["Library", "Use"],
            ["DHT sensor library", "DHT11/DHT22"],
            ["LiquidCrystal_I2C", "16×2 I²C LCD"],
            ["Adafruit SSD1306 + GFX", "OLED displays"],
            ["Servo", "Servo motors"],
            ["OneWire + DallasTemperature", "DS18B20"],
            ["RTClib", "Real-time clocks"],
          ),
        ],
        {
          about: [
            "Library examples are tested starting points: run them first, then adapt to your project.",
            "Name conflicts happen when multiple libraries have similar names; choose well-maintained ones with many users.",
            "Libraries use memory; on Uno (2 KB RAM), too many large libraries can cause crashes.",
          ],
          steps: [
            "Search the library.",
            "Install.",
            "Open an example.",
            "Upload and test.",
            "Integrate into your sketch.",
          ],
          example:
            "A student displays DHT22 readings on an I²C LCD in 15 minutes by combining two library examples.",
          mistakes: ["Skipping examples.", "Wrong library version.", "Running out of RAM on Uno."],
          practice: [
            "Install the DHT library and run its example.",
            "Show text on an LCD.",
            "Check memory use after compiling.",
          ],
        },
        [
          Q(
            "Libraries are installed through…",
            ["Library Manager", "Device Manager", "BIOS", "Paint"],
            0,
            "IDE tool.",
          ),
          Q(
            "First thing to try with a new library?",
            ["Its examples", "Write everything from scratch", "Delete it", "Edit source code"],
            0,
            "Tested start.",
          ),
          Q("Uno RAM size?", ["2 KB", "2 MB", "2 GB", "512 KB"], 0, "Limited."),
        ],
        matchLab(
          "Match the library to the device.",
          ["DHT library", "LiquidCrystal_I2C", "Servo"],
          [
            ["DHT22 sensor", "DHT library"],
            ["16×2 LCD with backpack", "LiquidCrystal_I2C"],
            ["SG90 motor", "Servo"],
            ["DHT11 sensor", "DHT library"],
            ["20×4 I²C LCD", "LiquidCrystal_I2C"],
            ["MG996R motor", "Servo"],
          ],
          "Device-specific libraries.",
        ),
      ),
      L(
        "ar-displays",
        "LCD and OLED displays",
        9,
        "Displays let your project show readings without a computer.",
        [
          CODE(
            '#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.print("Temp: 27.5 C");\n  lcd.setCursor(0, 1);\n  lcd.print("Hum : 64 %");\n}',
            "16×2 I²C LCD",
          ),
          UL(
            "I²C LCD: 4 wires (VCC, GND, SDA=A4, SCL=A5 on Uno).",
            "Address often 0x27 or 0x3F (use I²C scanner).",
            "Adjust contrast pot if blank.",
            "OLED SSD1306 128×64 at 0x3C.",
            "Update display only when values change.",
            "Use custom characters for symbols (°).",
          ),
        ],
        {
          about: [
            "Flicker comes from clearing the whole display each loop. Overwrite only the changed characters instead.",
            "OLEDs have higher contrast and graphics but use more RAM (1 KB buffer on Uno for 128×64).",
            "For larger projects, organise screens (pages) and switch with a button.",
          ],
          steps: [
            "Wire the display.",
            "Find I²C address.",
            "Run example.",
            "Display sensor values.",
            "Optimise updates.",
          ],
          example:
            "A solar battery monitor shows voltage, current and state of charge on a 16×2 LCD, updating every second without flicker.",
          mistakes: ["Wrong I²C address.", "Clearing every loop (flicker).", "Ignoring contrast."],
          practice: [
            "Display a counter.",
            "Show sensor values with units.",
            "Create a degree symbol.",
          ],
        },
        [
          Q(
            "Uno I²C pins?",
            ["A4 (SDA), A5 (SCL)", "D0, D1", "D13 only", "A0, A1"],
            0,
            "Hardware I²C.",
          ),
          Q(
            "Common LCD backpack addresses?",
            ["0x27 or 0x3F", "0xFF", "0x00", "192.168.1.1"],
            0,
            "I²C addresses.",
          ),
          Q(
            "Display flicker fix?",
            ["Update only changed text", "Clear every loop", "Add delays everywhere", "Use AC"],
            0,
            "Efficient updates.",
          ),
        ],
        orderLab(
          "Order the steps to show sensor data on an I²C LCD.",
          [
            "Wire VCC, GND, SDA and SCL",
            "Run an I²C scanner to find the address",
            "Install the LCD library",
            "Initialise the LCD in setup()",
            "Print labels once",
            "Update values in loop() when they change",
          ],
          "Wire → find → install → init → layout → update.",
        ),
      ),
      L(
        "ar-sensors",
        "Common sensors with Arduino",
        10,
        "Sensors bring real-world data into your projects.",
        [
          TABLE(
            ["Sensor", "Pins", "Library/method"],
            ["DHT22", "Digital pin", "DHT library, read every ≥2 s"],
            ["DS18B20", "One-wire + 4.7 kΩ pull-up", "OneWire + DallasTemperature"],
            ["HC-SR04", "TRIG, ECHO", "pulseIn() timing"],
            ["LDR", "Analog divider", "analogRead"],
            ["PIR HC-SR501", "Digital", "digitalRead"],
            ["Soil moisture (capacitive)", "Analog", "Calibrate dry/wet"],
          ),
        ],
        {
          about: [
            "Ultrasonic distance: distance (cm) = duration (µs) × 0.0343 ÷ 2. Readings above ~4 m or below ~2 cm are unreliable.",
            "DS18B20 waterproof probes are great for water tanks and soil; multiple sensors can share one pin.",
            "Validate sensors against references (thermometer, tape measure) before trusting data.",
          ],
          steps: [
            "Choose sensor.",
            "Wire per datasheet.",
            "Run example.",
            "Convert/calibrate.",
            "Integrate with logic.",
          ],
          example:
            "A water tank monitor uses HC-SR04 on the tank lid: distance to water converts to percentage full, displayed and alerting when below 20%.",
          mistakes: ["Reading DHT too fast.", "No pull-up for DS18B20.", "Not calibrating."],
          practice: [
            "Measure distance with HC-SR04.",
            "Read temperature with DS18B20.",
            "Detect motion with PIR.",
          ],
        },
        [
          Q(
            "DS18B20 needs…",
            ["A 4.7 kΩ pull-up on data", "No resistor", "AC power", "PWM"],
            0,
            "One-wire bus.",
          ),
          Q(
            "HC-SR04 distance formula (cm)?",
            ["duration × 0.0343 ÷ 2", "duration × 2", "duration ÷ 1000", "duration × 343"],
            0,
            "Round trip.",
          ),
          Q("Read DHT22 every…", ["≥2 s", "1 ms", "10 µs", "Continuously"], 0, "Slow sensor."),
        ],
        calcLab(
          "Water tank level with HC-SR04 (tank depth 150 cm from sensor to bottom).",
          [
            { label: "Echo 2,915 µs → distance to water (cm)", answer: 50, tol: 0.003, unit: "cm" },
            { label: "Water depth (cm)", answer: 100, tol: 0.003, unit: "cm" },
            { label: "Tank % full", answer: 66.67, tol: 0.003, unit: "%" },
          ],
          "2915 × 0.0343/2; 150 − 50; 100/150.",
        ),
      ),
      L(
        "ar-motors",
        "Motors, servos and relays",
        9,
        "Arduino controls movement and switching through drivers.",
        [
          CODE(
            "#include <Servo.h>\nServo s;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  for (int a = 0; a <= 180; a += 10) { s.write(a); delay(100); }\n}",
            "Servo sweep",
          ),
          UL(
            "Servo: Servo library; separate 5 V supply for big servos.",
            "DC motor: MOSFET or L298N/L9110S driver.",
            "Stepper: A4988/ULN2003 driver, Stepper/AccelStepper library.",
            "Relay module: digital pin; check active-LOW/HIGH.",
            "Common ground with external supplies.",
            "Flyback diodes on coils.",
          ),
        ],
        {
          about: [
            "Many relay modules are active-LOW: digitalWrite(LOW) turns the relay ON. Check before connecting loads.",
            "Motor noise can reset the Arduino: use capacitors, separate supplies and twisted motor wires.",
            "Mains loads through relays need proper enclosures and qualified wiring.",
          ],
          steps: [
            "Choose a driver.",
            "Wire power and grounds.",
            "Upload example code.",
            "Test with low-power loads.",
            "Add safety features.",
          ],
          example:
            "A smart irrigation system uses a relay module to switch a 12 V pump when soil moisture is low, with a 10-minute maximum run time for safety.",
          mistakes: [
            "Servo powered from Arduino 5 V under load.",
            "Active-LOW confusion.",
            "No common ground.",
          ],
          practice: [
            "Sweep a servo.",
            "Control motor speed with PWM via a driver.",
            "Toggle a relay module.",
          ],
        },
        [
          Q(
            "Active-LOW relay turns ON with…",
            ["digitalWrite(LOW)", "digitalWrite(HIGH)", "analogRead", "Serial.print"],
            0,
            "Inverted logic.",
          ),
          Q(
            "Servo library function to set angle?",
            ["write()", "read()", "print()", "map()"],
            0,
            "Servo.write.",
          ),
          Q(
            "Motor causes Arduino resets. Fix?",
            [
              "Separate supply, capacitors, common ground",
              "Longer delays",
              "Bigger LEDs",
              "Remove ground",
            ],
            0,
            "Noise.",
          ),
        ],
        matchLab(
          "Which driver fits?",
          ["Servo library", "MOSFET/H-bridge", "Relay module"],
          [
            ["Positioning a camera at 45°", "Servo library"],
            ["Varying a 12 V fan speed", "MOSFET/H-bridge"],
            ["Switching a 230 V lamp (qualified wiring)", "Relay module"],
            ["Robot arm joint", "Servo library"],
            ["Robot wheel direction and speed", "MOSFET/H-bridge"],
            ["Turning a water pump on/off", "Relay module"],
          ],
          "Angle, speed, on/off isolation.",
        ),
      ),
      L(
        "ar-communication",
        "I²C, SPI and UART basics",
        9,
        "Arduino talks to modules using standard communication buses.",
        [
          TABLE(
            ["Bus", "Wires", "Typical devices"],
            ["UART (Serial)", "TX, RX, GND", "GPS, GSM (SIM800), Bluetooth HC-05"],
            ["I²C", "SDA, SCL (+pull-ups)", "LCD backpacks, OLED, BME280, RTC"],
            ["SPI", "MOSI, MISO, SCK, CS", "SD cards, TFT displays, RFID (RC522)"],
            ["One-Wire", "1 data wire", "DS18B20"],
          ),
        ],
        {
          about: [
            "I²C supports many devices on two wires, each with an address. SPI is faster but needs a CS (chip select) pin per device.",
            "UART: cross TX to RX. SoftwareSerial creates extra serial ports on other pins for modules like GPS.",
            "Logic levels: many modules (SD cards, ESP modules) are 3.3 V; use level shifters with 5 V Arduinos.",
          ],
          steps: [
            "Identify module interface.",
            "Wire correct pins.",
            "Check voltage levels.",
            "Run example.",
            "Combine multiple devices.",
          ],
          example:
            "A data logger uses I²C for an RTC and OLED, SPI for an SD card and UART for a GPS: four devices on an Uno.",
          mistakes: [
            "TX to TX wiring.",
            "Two SPI devices without separate CS.",
            "5 V signals into 3.3 V SD cards.",
          ],
          practice: ["Run an I²C scanner.", "Log to an SD card.", "Read GPS with SoftwareSerial."],
        },
        [
          Q(
            "UART wiring: Arduino TX connects to module…",
            ["RX", "TX", "SDA", "VCC"],
            0,
            "Cross over.",
          ),
          Q(
            "SPI device selection uses…",
            ["CS pin", "Address only", "Ground", "PWM"],
            0,
            "Chip select.",
          ),
          Q(
            "SD card modules often need…",
            ["3.3 V logic (level shifting)", "12 V", "AC", "Nothing"],
            0,
            "Voltage.",
          ),
        ],
        matchLab(
          "Which bus does the module use?",
          ["I²C", "SPI", "UART"],
          [
            ["BME280 sensor (4-pin)", "I²C"],
            ["SD card module", "SPI"],
            ["NEO-6M GPS", "UART"],
            ["DS3231 RTC", "I²C"],
            ["RC522 RFID reader", "SPI"],
            ["HC-05 Bluetooth", "UART"],
          ],
          "Pins tell you: SDA/SCL, MOSI/MISO/SCK, TX/RX.",
        ),
      ),
      L(
        "ar-state",
        "State machines for reliable projects",
        9,
        "State machines organise behaviour into clear modes, making complex projects predictable.",
        [
          CODE(
            "enum State { IDLE, WATERING, ALARM };\nState state = IDLE;\n\nvoid loop() {\n  switch (state) {\n    case IDLE:\n      if (moisture() < 30) { pumpOn(); state = WATERING; }\n      break;\n    case WATERING:\n      if (moisture() > 60) { pumpOff(); state = IDLE; }\n      if (runTime() > 600000) { pumpOff(); state = ALARM; }\n      break;\n    case ALARM:\n      beep();\n      break;\n  }\n}",
            "Irrigation controller as a state machine",
          ),
          UL(
            "Define states with enum.",
            "Use switch-case in loop().",
            "Each state checks conditions and transitions.",
            "Actions happen on transitions or inside states.",
            "Combine with millis() timers.",
            "Draw a state diagram first.",
          ),
        ],
        {
          about: [
            "Hysteresis in states (on below 30%, off above 60%) prevents rapid on/off cycling.",
            "Safety states (ALARM, FAULT) handle sensor failures and timeouts.",
            "State diagrams are great for documentation and project defences.",
          ],
          steps: [
            "List states.",
            "Draw transitions with conditions.",
            "Code with enum and switch.",
            "Add timers.",
            "Test each transition.",
          ],
          example:
            "A garage door controller uses states CLOSED, OPENING, OPEN, CLOSING, STOPPED; limit switches and a timeout make it safe and predictable.",
          mistakes: ["Spaghetti if-statements.", "No timeout/fault states.", "No hysteresis."],
          practice: [
            "Draw a traffic light state diagram.",
            "Code an irrigation state machine.",
            "Add a fault state.",
          ],
        },
        [
          Q(
            "State machines are coded with…",
            ["enum and switch-case", "Only delay()", "Strings", "Random"],
            0,
            "Structure.",
          ),
          Q(
            "Hysteresis prevents…",
            ["Rapid on/off cycling", "Wi-Fi drops", "Memory overflow", "Wrong pins"],
            0,
            "Stability.",
          ),
          Q(
            "Safety timeout leads to…",
            ["A fault/alarm state", "Infinite watering", "Restarting Windows", "Nothing"],
            0,
            "Fail safe.",
          ),
        ],
        orderLab(
          "Order the irrigation states in a normal cycle.",
          [
            "IDLE (monitor soil)",
            "Moisture drops below 30%",
            "WATERING (pump on)",
            "Moisture rises above 60%",
            "Pump off",
            "IDLE again",
          ],
          "Hysteresis loop.",
        ),
      ),
      L(
        "ar-interrupts",
        "Interrupts for fast events",
        9,
        "Interrupts let the Arduino react instantly to events like pulses from flow meters, encoders or buttons, even while doing other work.",
        [
          CODE(
            "volatile unsigned long pulses = 0;\nvoid countPulse() { pulses++; }\n\nvoid setup() {\n  pinMode(2, INPUT_PULLUP);\n  attachInterrupt(digitalPinToInterrupt(2), countPulse, FALLING);\n}",
            "Count pulses from a water flow sensor on pin 2",
          ),
          UL(
            "Uno external interrupt pins: 2 and 3.",
            "attachInterrupt(pin, function, mode).",
            "Modes: RISING, FALLING, CHANGE, LOW.",
            "Keep ISRs very short (no delay, no Serial).",
            "Shared variables must be volatile.",
            "Disable interrupts briefly when reading multi-byte variables.",
          ),
        ],
        {
          about: [
            "Flow sensors (YF-S201) output pulses proportional to flow (~7.5 pulses per second per L/min). Counting pulses per second gives flow rate.",
            "ISR rules: do the minimum (increment a counter, set a flag), then handle the rest in loop().",
            "Reading a multi-byte volatile variable: copy it with interrupts paused (noInterrupts(); x = pulses; interrupts();) to avoid corrupted values.",
          ],
          steps: [
            "Choose an interrupt pin.",
            "Write a short ISR.",
            "Declare shared variables volatile.",
            "Process data in loop().",
            "Test with real pulses.",
          ],
          example:
            "A water vending kiosk measures litres dispensed with a flow sensor on pin 2. The interrupt counts pulses accurately while the LCD and keypad keep working.",
          mistakes: [
            "Serial.print inside ISRs.",
            "Missing volatile.",
            "Using non-interrupt pins on Uno.",
          ],
          practice: [
            "Count button presses with an interrupt.",
            "Measure pulses per second.",
            "Calculate flow from a YF-S201.",
          ],
        },
        [
          Q(
            "Uno external interrupt pins?",
            ["2 and 3", "A0 and A1", "13 only", "All pins"],
            0,
            "INT0/INT1.",
          ),
          Q(
            "Variables shared with ISRs must be…",
            ["volatile", "const", "String", "float only"],
            0,
            "Prevent caching.",
          ),
          Q(
            "Inside an ISR you should…",
            ["Do minimal work", "Use delay()", "Print to Serial", "Read sensors slowly"],
            0,
            "Keep short.",
          ),
        ],
        calcLab(
          "Flow sensor (YF-S201: pulses per second ÷ 7.5 = L/min).",
          [
            { label: "45 pulses in 1 s → flow (L/min)", answer: 6, tol: 0, unit: "L/min" },
            { label: "Litres in 10 minutes at that rate", answer: 60, tol: 0, unit: "L" },
            { label: "Pulses per litre (7.5 × 60)", answer: 450, tol: 0, unit: "pulses" },
          ],
          "45/7.5; 6 × 10; 7.5 × 60.",
        ),
      ),
      L(
        "ar-eeprom",
        "Saving settings in EEPROM",
        7,
        "EEPROM keeps small data (settings, counters) after power is removed.",
        [
          CODE(
            "#include <EEPROM.h>\nint threshold;\nvoid setup() {\n  EEPROM.get(0, threshold);\n  if (threshold < 0 || threshold > 100) threshold = 30;  // default\n}\nvoid saveThreshold(int t) { EEPROM.put(0, t); }",
            "Load and save a setting",
          ),
          UL(
            "Uno EEPROM: 1,024 bytes.",
            "EEPROM.put/get for any data type.",
            "Limited write cycles (~100,000 per cell).",
            "Write only when values change (update/put do this).",
            "Validate data on startup (first boot may contain 255s).",
            "Good for thresholds, calibration, counters.",
          ),
        ],
        {
          about: [
            "Frequent writes wear EEPROM. Saving a counter every second would wear a cell in about a day; save on changes or periodically.",
            "Layout planning: assign addresses for each setting (0: threshold int, 2: mode byte…).",
            "ESP32 uses Preferences (flash-based) instead of true EEPROM; the concept is similar.",
          ],
          steps: [
            "Plan addresses.",
            "Load settings at boot.",
            "Validate values.",
            "Save only when changed.",
            "Test after power cycle.",
          ],
          example:
            "A watering controller lets the farmer set the moisture threshold with buttons; it's saved in EEPROM, so a power cut doesn't reset the setting.",
          mistakes: [
            "Writing every loop.",
            "No validation of first-boot values.",
            "Overlapping addresses.",
          ],
          practice: [
            "Save and load a threshold.",
            "Count power-ups in EEPROM.",
            "Calculate EEPROM lifetime for your write rate.",
          ],
        },
        [
          Q("Uno EEPROM size?", ["1 KB", "32 KB", "2 MB", "1 GB"], 0, "1,024 bytes."),
          Q(
            "EEPROM write endurance per cell is about…",
            ["100,000 writes", "Unlimited", "10 writes", "1 billion"],
            0,
            "Wear.",
          ),
          Q(
            "Best practice?",
            ["Write only when values change", "Write every loop", "Never read", "Store images"],
            0,
            "Reduce wear.",
          ),
        ],
        calcLab(
          "EEPROM wear.",
          [
            {
              label: "Writing every second: days to 100,000 writes",
              answer: 1.157,
              tol: 0.003,
              unit: "days",
            },
            {
              label: "Writing every 10 minutes: years to 100,000 writes",
              answer: 1.9,
              tol: 0.005,
              unit: "years",
            },
            {
              label: "Bytes needed for 3 ints and 2 bytes on Uno (int = 2 bytes)",
              answer: 8,
              tol: 0,
              unit: "bytes",
            },
          ],
          "100,000/86,400; 100,000 × 10 min/525,600; 3×2 + 2.",
        ),
      ),
    ]),
    chapter("Projects", "advanced", [
      L(
        "ar-rtc",
        "Real-time clocks and scheduling",
        8,
        "An RTC module keeps accurate time even when power is off, enabling schedules and timestamps.",
        [
          UL(
            "DS3231 (accurate, temperature-compensated) or DS1307.",
            "I²C interface (address 0x68).",
            "Coin cell keeps time during power loss.",
            "RTClib library.",
            "Schedule tasks (e.g. lights 18:30–22:00).",
            "Timestamp data logs.",
          ),
        ],
        {
          about: [
            "millis() resets on power loss and drifts; RTCs keep real date and time for months.",
            "Set the time once from your computer's compile time, then comment out the setting line.",
            "Schedules: compare current hour and minute with start/end times; handle overnight ranges carefully (e.g. 22:00–06:00).",
          ],
          steps: [
            "Wire the RTC.",
            "Install RTClib.",
            "Set time.",
            "Read time and display.",
            "Implement a schedule.",
          ],
          example:
            "A school bell system rings at lesson times using a DS3231 and relay. After a power cut, it keeps correct time thanks to the coin cell.",
          mistakes: [
            "Setting time on every boot.",
            "Overnight range logic errors.",
            "Dead coin cell.",
          ],
          practice: [
            "Display date and time.",
            "Turn an LED on at a set time.",
            "Timestamp sensor readings.",
          ],
        },
        [
          Q(
            "RTC keeps time during power loss using…",
            ["A coin cell", "Wi-Fi", "The USB cable", "A capacitor only always"],
            0,
            "Backup battery.",
          ),
          Q("DS3231 I²C address?", ["0x68", "0x27", "0x3C", "0x00"], 0, "Common."),
          Q(
            "Overnight schedule 22:00–06:00 needs…",
            ["Special logic (OR condition)", "Simple between check", "No logic", "Two Arduinos"],
            0,
            "Wraps midnight.",
          ),
        ],
        calcLab(
          "Scheduling maths.",
          [
            { label: "Minutes since midnight at 18:30", answer: 1110, tol: 0, unit: "min" },
            { label: "Duration 18:30 → 22:00 (min)", answer: 210, tol: 0, unit: "min" },
            { label: "Duration 22:00 → 06:00 (min)", answer: 480, tol: 0, unit: "min" },
          ],
          "18×60+30; 1320−1110; 8 h.",
        ),
      ),
      L(
        "ar-datalogger",
        "Project: data logger with SD card",
        10,
        "Log sensor data with timestamps to an SD card for later analysis in Excel.",
        [
          UL(
            "Sensors: DHT22 (temp/humidity), LDR (light).",
            "DS3231 RTC for timestamps.",
            "SD card module (SPI) with level shifting.",
            "Write CSV lines: date,time,temp,hum,light.",
            "Log every minute with millis().",
            "Open the CSV in Excel/Sheets to chart.",
          ),
        ],
        {
          about: [
            "CSV (comma-separated values) is easy to analyse. Write a header row once, then append data rows.",
            "Flush or close the file after each write to avoid data loss on power cuts.",
            "Card size: one 40-byte line per minute ≈ 21 MB per year, tiny for modern cards.",
          ],
          steps: [
            "Wire sensors, RTC and SD.",
            "Test each separately.",
            "Write header and rows.",
            "Log for 24 hours.",
            "Analyse in Excel.",
          ],
          example:
            "A student logs classroom temperature for a week and shows it exceeds 32 °C after 1 pm daily, supporting a proposal for ventilation.",
          mistakes: ["Not closing files.", "No timestamps.", "Testing everything at once."],
          practice: ["Build the logger.", "Log 24 hours.", "Create a chart from the data."],
        },
        [
          Q(
            "CSV stands for…",
            [
              "Comma-separated values",
              "Computer system values",
              "Coded sensor variables",
              "Central storage volume",
            ],
            0,
            "Spreadsheet format.",
          ),
          Q(
            "To avoid data loss on power cut…",
            [
              "Close/flush the file after writing",
              "Never close",
              "Write once per day",
              "Use delays",
            ],
            0,
            "Commit data.",
          ),
          Q("SD card module uses…", ["SPI", "I²C", "UART", "One-wire"], 0, "Bus."),
        ],
        calcLab(
          "Logging storage.",
          [
            { label: "Lines per day logging every minute", answer: 1440, tol: 0, unit: "lines" },
            { label: "Bytes per day at 40 bytes/line", answer: 57600, tol: 0, unit: "bytes" },
            { label: "MB per year (÷ 1,000,000)", answer: 21.02, tol: 0.003, unit: "MB" },
          ],
          "24 × 60; × 40; × 365 ÷ 10⁶.",
        ),
      ),
      L(
        "ar-security",
        "Project: RFID/keypad door lock",
        9,
        "Combine input devices and outputs to build an access control prototype.",
        [
          UL(
            "RC522 RFID reader (SPI) or 4×4 keypad.",
            "Store authorised card UIDs or PIN.",
            "Servo or relay controls the lock (solenoid via MOSFET/relay).",
            "Buzzer/LED feedback.",
            "Lockout after several wrong attempts.",
            "Log access events (optional).",
          ),
        ],
        {
          about: [
            "RFID cards have unique IDs (UIDs). Read your card's UID with an example sketch, then add it to an authorised list.",
            "Security note: basic RFID UIDs can be cloned; for real security use encrypted cards and professional systems. This is a learning prototype.",
            "Solenoid locks draw large currents (≈0.5–1 A at 12 V): use a MOSFET or relay and a flyback diode.",
          ],
          steps: [
            "Read card UIDs.",
            "Store authorised UIDs.",
            "Check scanned cards.",
            "Unlock for 3 s if valid.",
            "Add lockout and feedback.",
          ],
          example:
            "A club room uses an RFID prototype that unlocks for members and beeps twice for unknown cards; after 3 wrong attempts it locks out for 1 minute.",
          mistakes: [
            "Driving solenoids from pins.",
            "No lockout.",
            "Treating the prototype as high security.",
          ],
          practice: [
            "Read your card's UID.",
            "Implement a 3-attempt lockout.",
            "Add access logging to Serial.",
          ],
        },
        [
          Q("RFID cards are identified by…", ["UID", "Colour", "Weight", "Size"], 0, "Unique ID."),
          Q(
            "Solenoid locks should be driven by…",
            ["MOSFET/relay with flyback diode", "Arduino pin directly", "LED", "Capacitor only"],
            0,
            "Current.",
          ),
          Q(
            "Basic RFID UIDs are…",
            ["Clonable; prototype security only", "Unbreakable", "Encrypted always", "Biometric"],
            0,
            "Limitations.",
          ),
        ],
        orderLab(
          "Order the access check logic.",
          [
            "Wait for a card",
            "Read the card UID",
            "Compare with the authorised list",
            "If valid: unlock for 3 seconds and beep once",
            "If invalid: increase failed attempts and beep twice",
            "Lock out after 3 failures",
          ],
          "Read → check → act → protect.",
        ),
      ),
      L(
        "ar-robot",
        "Project: obstacle-avoiding robot",
        10,
        "A classic project combining motors, sensors and logic.",
        [
          UL(
            "Chassis with 2 DC motors and caster.",
            "Motor driver (L298N or L9110S).",
            "HC-SR04 on a servo to scan.",
            "Battery pack (e.g. 2S Li-ion 7.4 V) with switch.",
            "Logic: forward; if obstacle < 20 cm, stop, scan, turn to clearer side.",
            "Tune speeds and distances.",
          ),
        ],
        {
          about: [
            "Power: motors and Arduino from the same battery need care; use the driver's 5 V regulator or a separate buck converter for the Arduino.",
            "Differential drive: turning by running wheels at different speeds/directions.",
            "Testing: lift the robot off the ground first to check wheel directions.",
          ],
          steps: [
            "Assemble chassis.",
            "Wire driver and motors.",
            "Test motor directions.",
            "Add ultrasonic sensor.",
            "Program avoidance logic.",
          ],
          example:
            "A team's robot avoids chairs in a classroom using scan-left/scan-right logic and wins a school robotics challenge.",
          mistakes: ["Reversed motor wiring not checked.", "Weak batteries.", "No common ground."],
          practice: [
            "Make the robot drive a square.",
            "Add obstacle stopping.",
            "Add scanning and turning.",
          ],
        },
        [
          Q(
            "Differential drive turns by…",
            ["Different wheel speeds/directions", "A steering wheel", "Magnets", "Changing colour"],
            0,
            "Two motors.",
          ),
          Q(
            "First test of motor directions should be…",
            ["With the robot lifted", "On a table edge", "At full speed on the floor", "Never"],
            0,
            "Safety.",
          ),
          Q("Obstacle threshold example?", ["20 cm", "20 m", "2 mm", "200 m"], 0, "Practical."),
        ],
        calcLab(
          "Robot movement.",
          [
            {
              label: "Wheel diameter 6.5 cm: circumference (cm)",
              answer: 20.42,
              tol: 0.003,
              unit: "cm",
            },
            { label: "At 120 RPM, speed (cm/s)", answer: 40.84, tol: 0.003, unit: "cm/s" },
            { label: "Time to travel 2 m (s)", answer: 4.9, tol: 0.005, unit: "s" },
          ],
          "π × 6.5; × 120/60; 200/40.84.",
        ),
      ),
      L(
        "ar-power-saving",
        "Power and battery operation",
        8,
        "Battery-powered projects need careful power management.",
        [
          UL(
            "Uno draws ~45–50 mA even idle (USB chip, regulator, LED).",
            "Nano/Pro Mini use less; remove power LED for savings.",
            "Sleep modes (LowPower library) reduce current to µA levels (Pro Mini).",
            "Turn sensors off when not reading (power via MOSFET/pin).",
            "Use efficient regulators (buck) instead of linear from high voltages.",
            "Calculate battery life.",
          ),
        ],
        {
          about: [
            "Average current = (active current × active time + sleep current × sleep time) ÷ total time.",
            "A modified Pro Mini (LED and regulator removed) can sleep at a few µA, running for months on batteries.",
            "Solar + Li-ion with a TP4056 module enables autonomous outdoor sensors.",
          ],
          steps: [
            "Measure current draw.",
            "Identify wasteful parts.",
            "Add sleep modes.",
            "Power sensors only when needed.",
            "Calculate and test battery life.",
          ],
          example:
            "A soil logger on an Uno lasts 2 days on 4×AA. Switching to a Pro Mini with sleep and a MOSFET-switched sensor extends it to 4 months.",
          mistakes: [
            "Using Uno for long battery projects.",
            "Sensors always on.",
            "Not measuring current.",
          ],
          practice: [
            "Measure board current.",
            "Use LowPower sleep for 8 s cycles.",
            "Calculate battery life for your project.",
          ],
        },
        [
          Q(
            "Arduino Uno idle current is about…",
            ["45–50 mA", "5 µA", "2 A", "0 mA"],
            0,
            "High for batteries.",
          ),
          Q(
            "Best board for long battery life?",
            ["Modified Pro Mini with sleep", "Mega", "Uno with LEDs", "Any with Wi-Fi always on"],
            0,
            "Low power.",
          ),
          Q(
            "Battery life depends on…",
            ["Average current", "Board colour", "Code comments", "Wire length only"],
            0,
            "Energy use.",
          ),
        ],
        calcLab(
          "Battery life (2,500 mAh AA pack).",
          [
            { label: "Uno at 50 mA: hours", answer: 50, tol: 0, unit: "h" },
            {
              label: "Average: 20 mA for 1 s every 60 s, 0.01 mA otherwise (mA)",
              answer: 0.3432,
              tol: 0.003,
              unit: "mA",
            },
            { label: "Life at that average (days)", answer: 303.5, tol: 0.005, unit: "days" },
          ],
          "2500/50; (20×1 + 0.01×59)/60; 2500/0.3432/24.",
        ),
      ),
      L(
        "ar-debugging",
        "Debugging Arduino projects",
        9,
        "Systematic debugging saves hours of frustration.",
        [
          TABLE(
            ["Problem", "Checks"],
            ["Upload fails", "Board/port, cable, drivers, Serial Monitor closed"],
            ["Nothing happens", "Power, pinMode, wiring, correct pins"],
            ["Random behaviour", "Floating inputs, power dips, memory"],
            ["Sensor values wrong", "Wiring, library, voltage, calibration"],
            ["Code compiles but logic wrong", "Serial prints, check conditions"],
          ),
        ],
        {
          about: [
            "Divide and conquer: test each module with its own example before combining.",
            'Memory issues on Uno: use F("text") to store strings in flash, avoid large String objects.',
            "Multimeter checks complement Serial debugging: verify pin voltages match your code's intent.",
          ],
          steps: [
            "Reproduce the bug.",
            "Test hardware separately.",
            "Add Serial prints.",
            "Check memory and power.",
            "Fix one thing at a time.",
          ],
          example:
            "A sketch with an OLED and SD card crashes randomly. Compiling shows 92% RAM used. Moving strings to flash with F() brings it to 70% and the crashes stop.",
          mistakes: [
            "Combining everything at once.",
            "Ignoring compiler memory warnings.",
            "Guessing without measuring.",
          ],
          practice: [
            "Use F() for strings.",
            "Debug a deliberately broken sketch.",
            "Check memory usage after compiling.",
          ],
        },
        [
          Q(
            'F("text") stores strings in…',
            ["Flash memory", "RAM", "EEPROM", "SD card"],
            0,
            "Save RAM.",
          ),
          Q(
            "Best first step with multiple modules?",
            ["Test each separately", "Combine everything", "Add more modules", "Change board"],
            0,
            "Isolation.",
          ),
          Q(
            "Upload fails while Serial Monitor open in another app →",
            ["Close it (port busy)", "Reinstall Windows", "Replace board", "Change LED"],
            0,
            "Port conflict.",
          ),
        ],
        matchLab(
          "Match the symptom to the fix.",
          ["Close other serial apps", "Add pull-up resistor", "Use F() strings"],
          [
            ['"Port busy" upload error', "Close other serial apps"],
            ["Button reads random values", "Add pull-up resistor"],
            ["Random crashes at 90% RAM", "Use F() strings"],
            ["Upload works only after closing PuTTY", "Close other serial apps"],
            ["Input flickers HIGH/LOW untouched", "Add pull-up resistor"],
            ["Compiler warns 'low memory available'", "Use F() strings"],
          ],
          "Port, floating input, memory.",
        ),
      ),
      L(
        "ar-next",
        "Next steps: ESP32, IoT and PCBs",
        7,
        "After Arduino basics, move to Wi-Fi boards, IoT platforms and custom PCBs.",
        [
          UL(
            "ESP32: Wi-Fi + Bluetooth, more memory, 3.3 V logic.",
            "IoT platforms: MQTT, Blynk, ThingSpeak, Home Assistant.",
            "PlatformIO in VS Code for bigger projects.",
            "Version control with Git.",
            "Custom PCBs with KiCad/EasyEDA.",
            "Enclosures and power design for real deployments.",
          ),
        ],
        {
          about: [
            "Much Arduino code ports to ESP32 with small changes (pins, 3.3 V, analog resolution 12-bit).",
            "Real products need reliability: watchdog timers, error handling, power protection and enclosures.",
            "SwiftTech Academy path continues with ESP32 for Beginners, Sensors & Actuators Basics and Introduction to IoT.",
          ],
          steps: [
            "Get an ESP32 board.",
            "Port one Arduino project.",
            "Send data to an IoT platform.",
            "Design a PCB for it.",
            "Document and share.",
          ],
          example:
            "A student ports her data logger to ESP32 and uploads readings to a web dashboard, accessible to her supervisor from anywhere.",
          mistakes: [
            "5 V signals on ESP32.",
            "No version control.",
            "Prototypes deployed without enclosures.",
          ],
          practice: [
            "Install ESP32 support in the IDE.",
            "Port Blink to ESP32.",
            "Plan an IoT version of a past project.",
          ],
        },
        [
          Q("ESP32 logic level?", ["3.3 V", "5 V", "12 V", "1.2 V"], 0, "Careful wiring."),
          Q(
            "ESP32 ADC resolution?",
            ["12-bit (0–4095)", "10-bit", "8-bit", "16-bit"],
            0,
            "Higher resolution.",
          ),
          Q(
            "Professional IDE option?",
            ["PlatformIO in VS Code", "Notepad only", "Paint", "Excel"],
            0,
            "Advanced workflow.",
          ),
        ],
        orderLab(
          "Order the path from Arduino prototype to product.",
          [
            "Prototype on breadboard with Arduino",
            "Port to ESP32 for connectivity",
            "Add IoT dashboard",
            "Design a custom PCB",
            "Add enclosure and power protection",
            "Field test and document",
          ],
          "Prototype → connect → productise.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Blink with delay(1000) misses button presses. Fix?",
      ["Use millis() non-blocking timing", "Increase delay", "Use more LEDs", "Remove setup()"],
      0,
      "Non-blocking.",
    ),
    Q(
      "Button wired to GND with INPUT_PULLUP reads when pressed…",
      ["LOW", "HIGH", "1023", "Random"],
      0,
      "Pull-up logic.",
    ),
    Q(
      "analogRead(A0) returns 512 on Uno (5 V). Voltage?",
      ["~2.5 V", "~5 V", "~1 V", "~0.5 V"],
      0,
      "Half scale.",
    ),
    Q(
      "analogWrite works only on…",
      ["PWM pins (~)", "Any pin", "A0–A5", "Pins 0 and 1"],
      0,
      "Hardware PWM.",
    ),
    Q(
      "Serial Monitor shows garbage characters.",
      ["Baud rate mismatch", "Broken sensor", "Wrong LED", "Low RAM"],
      0,
      "Match baud.",
    ),
    Q(
      "Servo jitters and Arduino resets when moving.",
      [
        "Separate 5 V supply with common ground",
        "Longer USB cable",
        "More code comments",
        "Smaller servo library",
      ],
      0,
      "Power.",
    ),
    Q(
      "Relay module turns on when pin is LOW. It is…",
      ["Active-LOW", "Broken", "Active-HIGH", "Analog"],
      0,
      "Inverted logic.",
    ),
    Q(
      "UART wiring between Arduino and GPS…",
      ["TX→RX and RX→TX", "TX→TX", "SDA→SCL", "VCC→GND"],
      0,
      "Crossed.",
    ),
    Q(
      "Uno sketch crashes at 90% RAM usage.",
      ["Move strings to flash with F()", "Add more Strings", "Increase delays", "Use int for time"],
      0,
      "Memory.",
    ),
    Q(
      "Irrigation turns pump on/off rapidly near threshold.",
      ["Add hysteresis (on <30%, off >60%)", "Use delay(1)", "Bigger pump", "Remove sensor"],
      0,
      "Stability.",
    ),
    Q(
      "Best variable type for millis() timing?",
      ["unsigned long", "int", "byte", "float"],
      0,
      "Range.",
    ),
    Q(
      "HC-SR04 echo 1,166 µs means distance about…",
      ["20 cm", "2 m", "1 cm", "11 cm"],
      0,
      "×0.0343/2.",
    ),
  ],
};
