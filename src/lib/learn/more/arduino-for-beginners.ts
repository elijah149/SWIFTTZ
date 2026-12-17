import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ar-what": M(
    "Arduino is an open-source platform combining boards (Uno, Nano, Mega), a simple programming environment and a huge library ecosystem. The Uno uses an ATmega328P microcontroller running at 16 MHz with 32 KB flash, 2 KB RAM, 14 digital pins (6 PWM) and 6 analogue inputs at 5 V logic. Because it is open source, low-cost compatible clones are widely available.",
    "Students across Tanzania use Arduino to build automatic irrigation, smart dustbins, gas leak alarms and water level indicators for science fairs and final-year projects.",
    [
      ["Microcontroller", "Small computer on a chip"],
      ["Flash memory", "Stores the uploaded program"],
      ["Clone", "Compatible board made by another manufacturer"],
    ],
    "Clones often use the CH340 USB chip; install its driver if the board does not appear as a port.",
  ),
  "ar-ide": M(
    "The Arduino IDE edits, compiles and uploads sketches. Select the correct board (Tools → Board) and port (Tools → Port), then upload. The bootloader on the chip receives code over USB. Common upload errors include wrong port, missing drivers, a charge-only USB cable or something connected to pins 0 and 1 (serial) during upload.",
    "A student cannot upload until she replaces her phone's charge-only cable with a data cable; Blink uploads instantly.",
    [
      ["Sketch", "An Arduino program"],
      ["Bootloader", "Small program enabling USB uploads"],
      ["Compile", "Translate code into machine instructions"],
    ],
    "Read the error message at the bottom of the IDE; it usually names the exact problem.",
  ),
  "ar-structure": M(
    "Every sketch has setup() (runs once at start) and loop() (repeats forever). Variables need types: int (whole numbers, −32768 to 32767 on Uno), long, float, bool, char, byte. Use const for fixed values like pin numbers, and #define or const for configuration. Comments (// and /* */) explain intent, and consistent indentation keeps code readable.",
    "const int LED_PIN = 13; makes code clearer than writing 13 everywhere, and changing the pin later means editing one line.",
    [
      ["setup()", "Function running once at startup"],
      ["loop()", "Function repeating continuously"],
      ["Data type", "Kind of value a variable stores"],
    ],
    "Use unsigned long for millis() values; int overflows after about 32 seconds.",
  ),
  "ar-digital-out": M(
    "pinMode(pin, OUTPUT) configures a pin; digitalWrite(pin, HIGH/LOW) sets it to 5 V or 0 V. Each pin can safely supply about 20 mA (40 mA absolute maximum), with a total limit for the chip. LEDs need series resistors; buzzers and small loads may connect directly, while motors and relays need transistor drivers.",
    "A traffic light project uses three outputs with 220 Ω resistors and timed sequences, teaching both electronics and logic.",
    [
      ["OUTPUT mode", "Pin drives voltage out"],
      ["HIGH / LOW", "5 V or 0 V on Uno"],
      ["Sink / source", "Pin absorbing or supplying current"],
    ],
    "Never connect an output pin directly to ground or 5 V; it can damage the pin.",
  ),
  "ar-digital-in": M(
    "digitalRead(pin) returns HIGH or LOW. Inputs must not float: use pinMode(pin, INPUT_PULLUP) to enable the internal pull-up (button to ground reads LOW when pressed) or an external pull-down. Mechanical buttons bounce, so debounce in software by ignoring changes for about 20–50 ms, or detect state changes instead of levels.",
    "A counter counts 5 presses for each single press until debouncing is added; then counting becomes accurate.",
    [
      ["INPUT_PULLUP", "Input with internal pull-up resistor"],
      ["Bounce", "Rapid on/off when a switch changes"],
      ["Edge detection", "Detecting a change from LOW to HIGH or vice versa"],
    ],
    "With INPUT_PULLUP, remember the logic is inverted: pressed = LOW.",
  ),
  "ar-serial": M(
    "Serial.begin(9600) starts serial communication; Serial.print() and Serial.println() send text to the Serial Monitor; Serial.read() receives data. The baud rate in code must match the monitor setting. Serial printing is the main debugging tool, showing variable values and program flow. The Serial Plotter graphs numbers live.",
    "Printing sensor values reveals a temperature sensor reads 125 °C constantly, indicating a wiring fault rather than a code bug.",
    [
      ["Baud rate", "Serial communication speed"],
      ["Serial Monitor", "IDE window showing serial data"],
      ["Serial Plotter", "Live graph of serial numbers"],
    ],
    'Print labels with values, e.g. Serial.print("temp="); Serial.println(t);',
  ),
  "ar-analog-in": M(
    "The Uno's 10-bit ADC converts 0–5 V into 0–1023 via analogRead(). Voltage = reading × 5.0 / 1023. Sensors like potentiometers, LDRs (in dividers) and analogue temperature sensors produce varying voltages. map() rescales ranges and constrain() limits values. Averaging several readings reduces noise.",
    "An LDR divider reads 200 in daylight and 850 in darkness; the sketch turns on a light above 700.",
    [
      ["ADC", "Analogue-to-digital converter"],
      ["Resolution", "Number of steps, 1024 for 10-bit"],
      ["map()", "Rescales a number from one range to another"],
    ],
    "Analogue pins can also be used as digital pins (A0–A5) when needed.",
  ),
  "ar-pwm": M(
    "PWM (pulse-width modulation) switches a pin rapidly on and off; the duty cycle sets average power. analogWrite(pin, 0–255) works on PWM pins (~3, 5, 6, 9, 10, 11 on Uno). PWM dims LEDs, controls motor speed via drivers and generates simple signals. The output is still digital, so it needs filtering for true analogue voltage.",
    "analogWrite(9, 64) gives about 25% duty cycle, making an LED appear quarter brightness.",
    [
      ["PWM", "Pulse-width modulation"],
      ["Duty cycle", "Percentage of time the signal is high"],
      ["~ pins", "PWM-capable pins on Arduino"],
    ],
    "Human eyes perceive brightness non-linearly; use a gamma table for smooth fades.",
  ),
  "ar-millis": M(
    "delay() blocks the processor, stopping everything else. millis() returns milliseconds since start, enabling non-blocking timing: store a timestamp and check if (millis() − last >= interval). This lets one sketch blink LEDs, read buttons and update displays simultaneously. Subtraction-based checks handle millis() overflow correctly after about 49 days.",
    "A project using delay(1000) misses button presses; rewriting with millis() makes it responsive while still blinking every second.",
    [
      ["Blocking code", "Code that stops everything while waiting"],
      ["Non-blocking", "Code that keeps running while waiting"],
      ["Overflow", "Counter wrapping back to zero"],
    ],
    "Make each task a small function called from loop() with its own millis() timer.",
  ),
  "ar-functions": M(
    "Functions break code into reusable pieces with clear names: void blinkLed(int pin, int times). Arrays store multiple values: int leds[] = {2, 3, 4}; loops process them. Clean code uses meaningful names, small functions, constants, comments explaining why and consistent formatting (Ctrl + T auto-formats).",
    "A light chaser uses an array of LED pins and a loop instead of eight repeated blocks, cutting code length by 70%.",
    [
      ["Function", "Reusable named block of code"],
      ["Array", "List of values of the same type"],
      ["Refactoring", "Improving code structure"],
    ],
    "If you copy and paste code more than twice, turn it into a function.",
  ),
  "ar-libraries": M(
    "Libraries provide ready code for sensors, displays, motors and protocols. Install via Library Manager, include with #include, then create objects and call methods as shown in examples. Choose well-maintained libraries, check compatibility with your board and read documentation. Library conflicts can cause compile errors.",
    "Installing the 'DHT sensor library' and opening its example sketch gets a DHT22 reading temperature in five minutes.",
    [
      ["Library", "Pre-written reusable code"],
      ["#include", "Directive adding a library"],
      ["Example sketch", "Demo code supplied with a library"],
    ],
    "Always start from a library's example sketch before adding it to your project.",
  ),
  "ar-displays": M(
    "16×2 character LCDs (HD44780) show text; I2C backpacks reduce wiring to four pins (VCC, GND, SDA, SCL) using LiquidCrystal_I2C. OLEDs (SSD1306, 128×64) show text and graphics via the Adafruit SSD1306 and GFX libraries. Common issues: wrong I2C address (use a scanner), contrast setting and insufficient memory on Uno for graphics.",
    "A weather display shows temperature and humidity on a 16×2 LCD; adjusting the contrast pot makes invisible text appear.",
    [
      ["I2C backpack", "Adapter reducing LCD wiring"],
      ["OLED", "Self-lit pixel display"],
      ["I2C address", "Device identifier on the bus, e.g. 0x27"],
    ],
    "If the LCD shows blocks but no text, check the I2C address and contrast.",
  ),
  "ar-sensors": M(
    "Common sensors: DHT11/22 (temperature/humidity), DS18B20 (waterproof temperature), HC-SR04 (ultrasonic distance), PIR (motion), soil moisture, MQ gas sensors, LDR (light), IR obstacle sensors. Each has specific wiring, voltage, timing and library needs. Read datasheets, test individually and calibrate where accuracy matters.",
    "An HC-SR04 measures tank level: distance = echo time × 0.0343 / 2 cm. Subtracting from tank height gives water depth.",
    [
      ["Ultrasonic sensor", "Measures distance with sound echoes"],
      ["PIR sensor", "Detects motion of warm bodies"],
      ["Datasheet", "Technical specification document"],
    ],
    "Cheap moisture probes corrode quickly; capacitive moisture sensors last much longer.",
  ),
  "ar-motors": M(
    "DC motors need drivers (L298N, TB6612) for speed and direction; servos (SG90) take PWM position control via the Servo library; steppers need driver boards; relays switch high-power loads. All motors need external power with common ground, and inductive loads need flyback protection. Startup currents can be many times running current.",
    "A smart curtain uses a servo for small windows and a geared DC motor with an L298N for large curtains.",
    [
      ["H-bridge", "Circuit reversing motor direction"],
      ["Servo", "Motor with controlled angle"],
      ["Flyback diode", "Protects against inductive spikes"],
    ],
    "Power servos from a separate 5 V supply; USB power is not enough for several servos.",
  ),
  "ar-communication": M(
    "UART (Serial) uses TX/RX lines between two devices at an agreed baud rate. I2C uses two shared lines (SDA, SCL) with device addresses, ideal for many sensors. SPI uses MOSI, MISO, SCK and a chip-select per device, offering high speed for SD cards and displays. Choosing the right bus depends on speed, pins and device support.",
    "An Uno connects an I2C LCD and RTC on A4/A5 while an SD card uses SPI on pins 10–13.",
    [
      ["UART", "Asynchronous serial communication"],
      ["I2C", "Two-wire addressed bus"],
      ["SPI", "Fast four-wire bus"],
    ],
    "On UART, connect TX of one device to RX of the other.",
  ),
  "ar-state": M(
    "A state machine organises behaviour into states (e.g. IDLE, FILLING, FULL, ALARM) with clear transitions triggered by events. Implemented with an enum and switch statement, it avoids tangled if statements and makes complex projects reliable and easy to extend.",
    "A water pump controller with states IDLE, PUMPING and DRY_RUN_ALARM is easier to debug and safer than nested conditions.",
    [
      ["State", "Current mode of a system"],
      ["Transition", "Change from one state to another"],
      ["enum", "Named set of constant values"],
    ],
    "Draw the state diagram on paper before coding.",
  ),
  "ar-interrupts": M(
    "Interrupts run a function (ISR) immediately when a pin changes, useful for fast events like encoder pulses or flow sensor counts. On Uno, pins 2 and 3 support attachInterrupt(). ISRs must be short, avoid delay() and Serial, and shared variables must be volatile. Disable interrupts briefly when reading multi-byte shared variables.",
    "A water flow meter outputs pulses too fast for polling; an interrupt counts every pulse accurately.",
    [
      ["ISR", "Interrupt service routine"],
      ["volatile", "Keyword for variables changed in interrupts"],
      ["Polling", "Repeatedly checking a pin in loop()"],
    ],
    "Keep ISRs to a few lines: set a flag or increment a counter, then handle work in loop().",
  ),
  "ar-eeprom": M(
    "EEPROM keeps data when power is off. The Uno has 1 KB. Use EEPROM.put() and EEPROM.get() to store variables like thresholds or calibration values. EEPROM cells endure about 100,000 writes, so write only when values change (EEPROM.update writes only if different).",
    "A thermostat saves the user's target temperature to EEPROM so it is remembered after power cuts.",
    [
      ["EEPROM", "Non-volatile memory for small data"],
      ["Write endurance", "Number of times memory can be rewritten"],
      ["Non-volatile", "Retains data without power"],
    ],
    "Never write EEPROM in every loop iteration; it will wear out quickly.",
  ),
  "ar-rtc": M(
    "Arduino has no built-in clock that keeps time when off. RTC modules (DS3231 accurate, DS1307 basic) with coin cell batteries keep date and time. Libraries like RTClib read time over I2C. Scheduling compares current time with events, such as turning lights on at 18:30.",
    "An automatic school bell rings at programmed times using a DS3231, keeping accurate time through power cuts.",
    [
      ["RTC", "Real-time clock"],
      ["DS3231", "Temperature-compensated accurate RTC"],
      ["Coin cell", "Small battery backing the RTC"],
    ],
    "Set the RTC time once from the compile time, then remove that code so it doesn't reset each boot.",
  ),
  "ar-datalogger": M(
    "A data logger reads sensors at intervals and stores timestamped values on an SD card in CSV format for analysis in Excel. Components: Arduino, SD module (SPI), RTC, sensors and power. Consider file handling (open, write, close), card formatting (FAT32), power interruptions and logging interval versus storage.",
    "A greenhouse logger records temperature and humidity every 10 minutes for a month, helping a farmer improve ventilation.",
    [
      ["CSV", "Comma-separated values file"],
      ["SD card module", "Board for reading/writing SD cards"],
      ["Logging interval", "Time between saved readings"],
    ],
    "Close or flush the file after each write so data survives sudden power loss.",
  ),
  "ar-security": M(
    "An RFID or keypad door lock reads a card UID (RC522 module) or code (keypad), compares it with authorised values and controls a solenoid lock or servo through a driver. Add feedback (buzzer, LEDs), lockout after wrong attempts and power backup. Simple RFID cards can be cloned, so this is suitable for learning and low-security uses.",
    "A lab door opens for authorised student cards and logs entries to the Serial Monitor, teaching access control concepts.",
    [
      ["RFID", "Radio-frequency identification"],
      ["UID", "Unique ID of an RFID card"],
      ["Solenoid lock", "Electrically operated lock"],
    ],
    "Provide a mechanical override for doors in case of power failure.",
  ),
  "ar-robot": M(
    "An obstacle-avoiding robot combines a chassis, two geared DC motors, a motor driver, an ultrasonic sensor (often on a servo for scanning), batteries and Arduino code using a sense–decide–act loop. Tuning involves stopping distance, turn times and speed. Batteries must supply motor current without resetting the Arduino.",
    "A student robot scans left and right with a servo-mounted sensor and turns towards the more open direction, navigating a maze.",
    [
      ["Chassis", "Robot body"],
      ["Sense–decide–act", "Basic robot control loop"],
      ["Differential drive", "Steering by varying wheel speeds"],
    ],
    "Test motors and sensor separately before combining them.",
  ),
  "ar-power-saving": M(
    "Battery-powered projects must save energy: use sleep modes (LowPower library), turn off unused peripherals, remove power LEDs and regulators with high quiescent current, and wake on interrupts or timers. Bare ATmega chips or low-power boards last far longer than an Uno, whose USB chip and regulator waste power.",
    "A soil sensor on an Uno lasts two days on batteries; a bare ATmega328P with sleep mode lasts months.",
    [
      ["Sleep mode", "Low-power state"],
      ["Quiescent current", "Current drawn by a regulator with no load"],
      ["Wake source", "Event that wakes a sleeping chip"],
    ],
    "Measure your project's current with a multimeter in sleep and active modes to estimate battery life.",
  ),
  "ar-debugging": M(
    "Debug systematically: confirm power and ground, upload a simple test sketch, check wiring against the schematic, print values to Serial, test components individually, comment out parts of code, check library versions and memory use. Most problems are wiring, power or wrong pin numbers rather than complex bugs.",
    "A display shows nothing. Serial prints prove the code runs, an I2C scanner shows no device and a loose SDA wire is found.",
    [
      ["Isolation", "Testing parts separately"],
      ["I2C scanner", "Sketch detecting I2C addresses"],
      ["Memory usage", "RAM and flash used by a sketch"],
    ],
    "When stuck, rebuild the circuit with the simplest possible example.",
  ),
  "ar-next": M(
    "After Arduino basics, move to ESP32 (Wi-Fi, Bluetooth, more power), IoT platforms (MQTT, dashboards), PCB design (KiCad) to make permanent boards, RTOS and professional embedded tools (PlatformIO). Building complete projects with enclosures and documentation prepares you for jobs and entrepreneurship.",
    "A student moves a breadboard Arduino project to an ESP32 with cloud monitoring and a custom PCB, turning it into a sellable product prototype.",
    [
      ["PlatformIO", "Professional embedded development environment"],
      ["KiCad", "Free PCB design software"],
      ["IoT platform", "Cloud service for device data"],
    ],
    "Pick one real problem and build a complete solution; it teaches more than many small tutorials.",
  ),
};
