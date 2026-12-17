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
  slug: "sensors-actuators-basics",
  app: "sensors",
  title: E("Sensors & Actuators Basics"),
  tagline: E(
    "Understand how devices sense and act: sensor principles, signals, calibration and filtering; temperature, light, distance, motion, gas, water, current and position sensors; motors, servos, steppers, relays, solenoids, pumps and displays, with a lab in every lesson.",
  ),
  chapters: [
    chapter("Sensor fundamentals", "beginner", [
      L(
        "sa-intro",
        "What sensors and actuators are",
        8,
        "Sensors convert physical quantities into electrical signals; actuators convert electrical signals into physical action. Controllers connect the two.",
        [
          TABLE(
            ["Block", "Examples"],
            ["Sensor (input)", "Thermistor, LDR, ultrasonic, PIR, gas, flow"],
            ["Controller", "Arduino, ESP32, PLC"],
            ["Actuator (output)", "Motor, pump, relay, buzzer, valve, display"],
          ),
          UL(
            "Measure → decide → act is the basic control loop.",
            "Open-loop: act without feedback (timer watering).",
            "Closed-loop: use feedback (water until moisture reached).",
            "Every sensor has range, resolution, accuracy and response time.",
            "Actuators need correct drivers and power.",
            "Safety: fail-safe defaults when sensors fail.",
          ),
        ],
        {
          about: [
            "Closed-loop systems adjust based on measurements: a thermostat turns heating on and off to hold a set temperature.",
            "Choosing sensors: what to measure, range, accuracy needed, environment (water, dust, heat), interface, cost.",
            "Choosing actuators: force/torque, speed, power supply, control method, duty cycle and noise.",
          ],
          steps: [
            "Define what to measure.",
            "Choose the sensor.",
            "Define the action.",
            "Choose the actuator and driver.",
            "Design the control logic.",
          ],
          example:
            "An automatic hand-wash station: an IR proximity sensor detects hands; the controller turns on a pump for 3 seconds: a simple sensor–controller–actuator system.",
          mistakes: [
            "Choosing sensors without checking the environment.",
            "No driver for actuators.",
            "No fail-safe behaviour.",
          ],
          practice: [
            "Identify sensors and actuators in 5 devices.",
            "Draw a control loop for a project.",
            "Classify systems as open or closed loop.",
          ],
        },
        [
          Q("A pump is a…", ["Actuator", "Sensor", "Controller", "Bus"], 0, "Produces action."),
          Q(
            "Closed-loop control uses…",
            ["Feedback from sensors", "Only timers", "No controller", "Random actions"],
            0,
            "Feedback.",
          ),
          Q(
            "Thermostat example of…",
            ["Closed-loop control", "Open-loop", "No control", "Manual only"],
            0,
            "Feedback.",
          ),
        ],
        matchLab(
          "Sensor or actuator?",
          ["Sensor", "Actuator"],
          [
            ["Thermistor", "Sensor"],
            ["Servo motor", "Actuator"],
            ["Ultrasonic module", "Sensor"],
            ["Solenoid valve", "Actuator"],
            ["PIR motion detector", "Sensor"],
            ["Buzzer", "Actuator"],
          ],
          "Inputs sense; outputs act.",
        ),
      ),
      L(
        "sa-specs",
        "Sensor specifications explained",
        9,
        "Datasheet specs tell you whether a sensor fits your needs.",
        [
          TABLE(
            ["Spec", "Meaning", "Example"],
            ["Range", "Min–max measurable", "DHT22: −40 to 80 °C"],
            ["Accuracy", "Closeness to true value", "±0.5 °C"],
            ["Resolution", "Smallest detectable change", "0.1 °C"],
            ["Precision/repeatability", "Consistency of repeated readings", "±0.2 °C"],
            ["Response time", "How fast it reacts", "2 s"],
            ["Operating voltage", "Supply needed", "3.3–5 V"],
          ),
        ],
        {
          about: [
            "Resolution isn't accuracy: a display showing 0.01 °C doesn't mean the sensor is accurate to 0.01 °C.",
            "Drift: sensors change over time (humidity sensors, gas sensors). Plan recalibration.",
            "Environmental limits: temperature, humidity, water/dust (IP ratings) and chemical exposure affect life and accuracy.",
          ],
          steps: [
            "List requirements.",
            "Compare datasheets.",
            "Check accuracy vs resolution.",
            "Check environment limits.",
            "Choose and test.",
          ],
          example:
            "For a vaccine fridge (2–8 °C), a DS18B20 (±0.5 °C) is adequate, while a DHT11 (±2 °C) is not.",
          mistakes: [
            "Confusing resolution with accuracy.",
            "Ignoring drift.",
            "Exceeding environmental limits.",
          ],
          practice: [
            "Compare DHT11 and DHT22 specs.",
            "Choose a sensor for a fridge monitor.",
            "Explain accuracy vs precision with a target diagram.",
          ],
        },
        [
          Q(
            "Resolution is…",
            ["Smallest detectable change", "Closeness to true value", "Range", "Cost"],
            0,
            "Fineness.",
          ),
          Q(
            "DHT11 accuracy about ±2 °C is…",
            [
              "Not suitable for vaccine fridges",
              "Perfect for labs",
              "Better than DS18B20",
              "Irrelevant",
            ],
            0,
            "Too coarse.",
          ),
          Q(
            "Drift means…",
            ["Readings change over time", "Fast response", "Long range", "Waterproof"],
            0,
            "Recalibrate.",
          ),
        ],
        matchLab(
          "Accuracy, precision or resolution?",
          ["Accuracy", "Precision", "Resolution"],
          [
            ["Readings are always 0.5 °C above a reference thermometer", "Accuracy"],
            ["Ten readings of the same water vary by only 0.05 °C", "Precision"],
            ["Display shows steps of 0.1 °C", "Resolution"],
            ["Sensor within ±1% of true value", "Accuracy"],
            ["Repeatability ±0.2 °C", "Precision"],
            ["12-bit ADC gives 4096 levels", "Resolution"],
          ],
          "True value, consistency, smallest step.",
        ),
      ),
      L(
        "sa-signals",
        "Signal types: analog, digital and buses",
        9,
        "Sensors provide outputs in different forms; your controller must read them correctly.",
        [
          TABLE(
            ["Output", "Example", "How to read"],
            ["Analog voltage", "LM35, soil sensor", "ADC"],
            ["Resistance", "LDR, thermistor", "Voltage divider + ADC"],
            ["Digital ON/OFF", "PIR, float switch", "digitalRead"],
            ["Pulse/frequency", "Flow sensor, HC-SR04 echo", "Interrupts, pulseIn"],
            ["I²C/SPI/UART", "BME280, GPS", "Libraries"],
            ["Current loop 4–20 mA", "Industrial sensors", "Shunt resistor + ADC"],
          ),
        ],
        {
          about: [
            "4–20 mA is standard in industry: robust over long cables. A 250 Ω resistor converts it to 1–5 V for an ADC.",
            "Digital sensors with protocols handle conversion internally and usually give calibrated values.",
            "Level compatibility: 5 V sensor outputs into 3.3 V MCUs need dividers or level shifters.",
          ],
          steps: [
            "Identify output type.",
            "Choose reading method.",
            "Check voltage levels.",
            "Wire and test.",
            "Convert to units.",
          ],
          example:
            "A factory tank level transmitter outputs 4–20 mA. Through a 165 Ω resistor, it gives 0.66–3.3 V to an ESP32 ADC.",
          mistakes: [
            "Reading resistance sensors without a divider.",
            "5 V outputs into 3.3 V pins.",
            "Wrong shunt value for current loops.",
          ],
          practice: [
            "Read an LDR via a divider.",
            "Count pulses from a flow sensor.",
            "Calculate a 4–20 mA shunt.",
          ],
        },
        [
          Q(
            "Industrial current loop standard?",
            ["4–20 mA", "0–100 A", "5–12 V", "1–2 µA"],
            0,
            "Robust.",
          ),
          Q(
            "Resistive sensors need…",
            ["A voltage divider", "Nothing", "AC", "A relay"],
            0,
            "Convert to voltage.",
          ),
          Q(
            "Pulse outputs are read with…",
            ["Interrupts or pulse timing", "analogRead only", "Serial", "PWM output"],
            0,
            "Counting.",
          ),
        ],
        calcLab(
          "4–20 mA conversion with a 165 Ω shunt.",
          [
            { label: "Voltage at 4 mA (V)", answer: 0.66, tol: 0.001, unit: "V" },
            { label: "Voltage at 20 mA (V)", answer: 3.3, tol: 0, unit: "V" },
            { label: "At 12 mA on a 0–100% scale: level (%)", answer: 50, tol: 0, unit: "%" },
          ],
          "0.004 × 165; 0.02 × 165; (12−4)/(20−4).",
        ),
      ),
      L(
        "sa-calibration",
        "Calibration",
        9,
        "Calibration compares sensor readings with known references and corrects errors.",
        [
          UL(
            "One-point (offset): add/subtract a fixed amount.",
            "Two-point: correct offset and slope (gain).",
            "Use reliable references (ice water 0 °C, boiling ~100 °C at sea level).",
            "Calibrate in the actual operating range.",
            "Record calibration values per device.",
            "Recalibrate periodically.",
          ),
        ],
        {
          about: [
            "Two-point linear calibration: corrected = (raw − rawLow) × (refHigh − refLow) ÷ (rawHigh − rawLow) + refLow.",
            "Boiling point drops with altitude (about 1 °C per 300 m). Dar es Salaam is near sea level; Arusha (~1,400 m) boils near 95 °C.",
            "Soil and gas sensors need calibration in real conditions (your soil type, your gas concentration references).",
          ],
          steps: [
            "Choose references.",
            "Record raw readings at each.",
            "Compute correction.",
            "Apply in code.",
            "Verify with a third point.",
          ],
          example:
            "A thermometer reads 1.2 °C in ice water and 99.0 °C in boiling water at sea level. Two-point calibration corrects all readings across the range.",
          mistakes: [
            "Calibrating outside the operating range.",
            "Unreliable references.",
            "Not recording calibration constants.",
          ],
          practice: [
            "Calibrate a temperature sensor with ice water.",
            "Calculate a two-point correction.",
            "Verify with a reference thermometer.",
          ],
        },
        [
          Q(
            "Two-point calibration corrects…",
            ["Offset and slope", "Only colour", "Only range", "Nothing"],
            0,
            "Linear correction.",
          ),
          Q("Ice water reference?", ["0 °C", "10 °C", "100 °C", "−20 °C"], 0, "Standard."),
          Q(
            "Boiling point at higher altitude is…",
            ["Lower than 100 °C", "Higher", "Always 100 °C", "0 °C"],
            0,
            "Pressure effect.",
          ),
        ],
        codeLab(
          "Write a two-point calibration in Python. The sensor reads 1.2 at 0 °C and 99.0 at 100 °C. Correct the readings [1.2, 50.1, 99.0] and print each rounded to 1 decimal: 0.0, 50.0, 100.0",
          "raw_low, raw_high = 1.2, 99.0\nref_low, ref_high = 0.0, 100.0\nreadings = [1.2, 50.1, 99.0]\n",
          [
            {
              type: "outputLines",
              equals: ["0.0", "50.0", "100.0"],
              label: "Prints the corrected values",
            },
            { type: "codeHas", words: ["def", "round("], label: "Uses a function and round()" },
          ],
          "corrected = (r - raw_low) * (ref_high - ref_low) / (raw_high - raw_low) + ref_low",
          "raw_low, raw_high = 1.2, 99.0\nref_low, ref_high = 0.0, 100.0\nreadings = [1.2, 50.1, 99.0]\n\ndef calibrate(r):\n    return (r - raw_low) * (ref_high - ref_low) / (raw_high - raw_low) + ref_low\n\nfor r in readings:\n    print(round(calibrate(r), 1))",
        ),
      ),
      L(
        "sa-filtering",
        "Noise and filtering",
        9,
        "Real sensor signals are noisy. Filtering gives stable, useful readings.",
        [
          UL(
            "Hardware: RC filter, decoupling capacitors, shielded cables.",
            "Averaging: mean of N samples.",
            "Moving average: average of last N readings.",
            "Median filter: removes spikes.",
            "Exponential smoothing: y = α·x + (1 − α)·y.",
            "Trade-off: smoother = slower response.",
          ),
        ],
        {
          about: [
            "Median filters are great for ultrasonic sensors that occasionally return wild values; averaging would be skewed by spikes.",
            "Exponential smoothing needs only one stored value, ideal for microcontrollers. α = 0.1 is smooth but slow; α = 0.5 is responsive.",
            "Fix noise at the source: good grounding, short wires, separate power for motors, twisted pairs.",
          ],
          steps: [
            "Observe raw noise.",
            "Fix wiring/power issues.",
            "Choose a filter.",
            "Tune parameters.",
            "Verify response time.",
          ],
          example:
            "A tank level sensor reading jumps by ±3 cm. A median of 5 readings removes spikes; exponential smoothing then gives a steady level display.",
          mistakes: [
            "Over-smoothing (slow alarms).",
            "Averaging spikes instead of removing them.",
            "Ignoring wiring noise.",
          ],
          practice: [
            "Plot raw vs filtered readings.",
            "Implement median of 5.",
            "Tune α for smoothing.",
          ],
        },
        [
          Q(
            "Best filter for occasional spikes?",
            ["Median filter", "Simple average", "No filter", "Bigger LED"],
            0,
            "Ignores outliers.",
          ),
          Q(
            "Smaller α in exponential smoothing gives…",
            ["Smoother but slower response", "Faster response", "No change", "More noise"],
            0,
            "Trade-off.",
          ),
          Q(
            "First fix for noise?",
            ["Wiring, grounding and power", "Heavier filtering only", "Ignore it", "Change colour"],
            0,
            "Source.",
          ),
        ],
        codeLab(
          "Implement a median-of-5 filter. For readings [101, 99, 250, 100, 98], print the median (100). Then print the simple average rounded to 1 decimal (129.6) to show how the spike affects it.",
          "readings = [101, 99, 250, 100, 98]\n",
          [
            { type: "outputLines", equals: ["100", "129.6"], label: "Prints median then average" },
            { type: "codeHas", words: ["sorted"], label: "Sorts to find the median" },
          ],
          "sorted(readings)[2] gives the middle value; average = sum/len.",
          "readings = [101, 99, 250, 100, 98]\nprint(sorted(readings)[2])\nprint(round(sum(readings) / len(readings), 1))",
        ),
      ),
      L(
        "sa-temperature",
        "Temperature sensors",
        9,
        "Temperature is the most measured quantity. Several sensor types suit different needs.",
        [
          TABLE(
            ["Sensor", "Range", "Accuracy", "Notes"],
            ["NTC thermistor", "−40–125 °C", "Depends on calibration", "Cheap, analog, non-linear"],
            ["LM35", "0–100 °C", "±0.5 °C", "10 mV/°C analog"],
            ["DS18B20", "−55–125 °C", "±0.5 °C", "One-wire digital; waterproof probes"],
            ["DHT22", "−40–80 °C", "±0.5 °C", "Also humidity"],
            ["Thermocouple K + MAX6675/31855", "Up to ~1000 °C", "±2 °C", "Ovens, kilns"],
            ["MLX90614", "Non-contact IR", "±0.5 °C", "Surface temperature"],
          ),
        ],
        {
          about: [
            "NTC thermistors use the Beta equation: 1/T = 1/T0 + (1/β)·ln(R/R0), with T in kelvin.",
            "Placement matters: sensors measure their own temperature. Thermal contact, airflow and sunlight affect readings.",
            "Use stainless-steel probe sensors (DS18B20) for liquids and food applications.",
          ],
          steps: [
            "Choose sensor for range/accuracy.",
            "Wire and read.",
            "Convert to °C.",
            "Calibrate.",
            "Place correctly.",
          ],
          example:
            "A poultry farmer monitors brooder temperature with DS18B20 probes; alerts at below 30 °C help reduce chick losses.",
          mistakes: [
            "Sensor heated by nearby electronics.",
            "Wrong probe type for liquids.",
            "Ignoring non-linearity.",
          ],
          practice: [
            "Compare two sensors side by side.",
            "Calculate NTC temperature with Beta.",
            "Place a sensor correctly in an enclosure.",
          ],
        },
        [
          Q(
            "For measuring 600 °C in a kiln use…",
            ["Thermocouple with amplifier", "DHT22", "LM35", "LDR"],
            0,
            "High temperature.",
          ),
          Q(
            "Non-contact temperature sensor?",
            ["MLX90614", "DS18B20", "LM35", "DHT11"],
            0,
            "Infrared.",
          ),
          Q("LM35 output?", ["10 mV/°C", "1 V/°C", "Digital", "Pulse"], 0, "Linear analog."),
        ],
        calcLab(
          "NTC thermistor (R0 = 10 kΩ at 25 °C = 298.15 K, β = 3950).",
          [
            { label: "Kelvin for 25 °C", answer: 298.15, tol: 0, unit: "K" },
            { label: "Measured R = 10 kΩ → temperature (°C)", answer: 25, tol: 0, unit: "°C" },
            { label: "Measured R = 6.53 kΩ → temperature (°C)", answer: 35, tol: 0.01, unit: "°C" },
          ],
          "25 + 273.15; equal to R0; 1/T = 1/298.15 + ln(0.653)/3950 → T ≈ 308.2 K.",
        ),
      ),
      L(
        "sa-light",
        "Light and color sensors",
        8,
        "Light sensors measure brightness, presence and color for lighting control, solar monitoring and sorting.",
        [
          TABLE(
            ["Sensor", "Output", "Use"],
            ["LDR", "Resistance", "Night lights (slow, cheap)"],
            ["Photodiode/phototransistor", "Current", "Fast detection, IR"],
            ["BH1750", "I²C, lux", "Accurate light level"],
            ["TSL2591", "I²C, wide range", "Sun to dim light"],
            ["TCS34725", "I²C, RGB", "Color detection"],
            ["Solar cell", "Voltage/current", "Irradiance estimate"],
          ),
        ],
        {
          about: [
            "Lux levels: office ~500 lux, overcast day ~1,000–10,000 lux, direct sun ~100,000 lux.",
            "LDRs are slow and vary between units; BH1750 gives calibrated lux readings.",
            "Solar irradiance (W/m²) can be estimated from a small reference cell's short-circuit current, useful for solar prediction projects.",
          ],
          steps: [
            "Choose sensor.",
            "Wire and read.",
            "Convert to lux.",
            "Set thresholds.",
            "Test in real lighting.",
          ],
          example:
            "A classroom lighting controller uses BH1750 to keep desk light at 400 lux, dimming LEDs when sunlight is strong and saving energy.",
          mistakes: [
            "Using LDRs for precise measurement.",
            "Sensor shaded by enclosure.",
            "Saturation in direct sunlight.",
          ],
          practice: [
            "Measure lux in different rooms.",
            "Build an automatic light.",
            "Detect colours with TCS34725.",
          ],
        },
        [
          Q("Calibrated lux sensor?", ["BH1750", "LDR", "PIR", "HC-SR04"], 0, "Digital lux."),
          Q(
            "Typical office lighting?",
            ["~500 lux", "~100,000 lux", "~5 lux", "~0 lux"],
            0,
            "Standard.",
          ),
          Q("Colour detection sensor?", ["TCS34725", "DS18B20", "MQ-2", "INA219"], 0, "RGB."),
        ],
        matchLab(
          "Choose the light sensor.",
          ["LDR", "BH1750", "TCS34725"],
          [
            ["Cheap automatic night light", "LDR"],
            ["Measure desk illumination in lux", "BH1750"],
            ["Sort red and green objects", "TCS34725"],
            ["Simple dusk detector", "LDR"],
            ["Energy-saving lighting control", "BH1750"],
            ["Check fruit ripeness by colour", "TCS34725"],
          ],
          "Cheap, accurate, colour.",
        ),
      ),
      L(
        "sa-distance",
        "Distance and proximity sensors",
        9,
        "Distance sensors measure how far objects are: robots, parking aids, tank levels and counting.",
        [
          TABLE(
            ["Sensor", "Range", "Notes"],
            ["HC-SR04 ultrasonic", "2–400 cm", "Cheap; affected by soft surfaces/angles"],
            ["JSN-SR04T", "20–600 cm", "Waterproof ultrasonic (tanks)"],
            ["VL53L0X/L1X ToF", "Up to 2–4 m", "Laser, small, precise"],
            ["Sharp IR GP2Y0A21", "10–80 cm", "Analog, non-linear"],
            ["IR obstacle module", "2–30 cm", "Digital on/off"],
            ["Capacitive proximity", "mm–cm", "Detects through plastic"],
          ),
        ],
        {
          about: [
            "Ultrasonic speed of sound changes with temperature: v ≈ 331.3 + 0.606 × T (m/s). Hot tanks need compensation for accuracy.",
            "Soft materials (cloth, foam) absorb ultrasound; angled surfaces reflect it away.",
            "ToF sensors work well indoors but strong sunlight reduces range.",
          ],
          steps: [
            "Choose range and environment.",
            "Mount the sensor correctly.",
            "Read and filter.",
            "Compensate temperature if needed.",
            "Validate with a tape measure.",
          ],
          example:
            "A borehole tank monitor uses a waterproof JSN-SR04T on the tank lid with temperature compensation, giving accurate levels throughout the hot day.",
          mistakes: [
            "Mounting at an angle.",
            "Ignoring minimum range (dead zone).",
            "Using non-waterproof sensors in tanks.",
          ],
          practice: [
            "Measure distances and compare with a tape.",
            "Apply temperature compensation.",
            "Test different target materials.",
          ],
        },
        [
          Q(
            "Waterproof ultrasonic for tanks?",
            ["JSN-SR04T", "HC-SR04", "LDR", "DHT22"],
            0,
            "Sealed.",
          ),
          Q(
            "Speed of sound increases with…",
            ["Temperature", "Humidity only", "Light", "Altitude only"],
            0,
            "Compensation.",
          ),
          Q(
            "Ultrasonic struggles with…",
            ["Soft or angled surfaces", "Hard flat walls", "Water surfaces always", "Metal plates"],
            0,
            "Reflection.",
          ),
        ],
        calcLab(
          "Ultrasonic with temperature compensation.",
          [
            { label: "Speed of sound at 30 °C (m/s)", answer: 349.48, tol: 0.003, unit: "m/s" },
            {
              label: "Echo 3,000 µs at 30 °C → distance (cm)",
              answer: 52.42,
              tol: 0.003,
              unit: "cm",
            },
            { label: "Same echo assuming 343 m/s (cm)", answer: 51.45, tol: 0.003, unit: "cm" },
          ],
          "331.3 + 0.606×30; 0.003 × 349.48/2; 0.003 × 343/2.",
        ),
      ),
    ]),
    chapter("More sensors", "intermediate", [
      L(
        "sa-motion",
        "Motion, vibration and orientation",
        9,
        "Motion sensors detect people, movement, tilt and vibration.",
        [
          TABLE(
            ["Sensor", "Detects", "Use"],
            ["PIR HC-SR501", "Moving warm bodies", "Lights, alarms"],
            ["Microwave RCWL-0516", "Motion through thin materials", "Hidden detection"],
            ["MPU6050", "Acceleration + rotation (6-axis)", "Robots, tilt, vibration"],
            ["SW-420", "Vibration on/off", "Simple vibration alarm"],
            ["Reed switch", "Magnet nearby", "Doors/windows"],
            ["Hall sensor", "Magnetic field", "Speed, position"],
          ),
        ],
        {
          about: [
            "PIR sensors need 30–60 s warm-up, have adjustable sensitivity and hold time, and detect changes in infrared, not stationary people.",
            "Accelerometers measure gravity too: tilt angle = atan2(ax, az) when stationary.",
            "Vibration monitoring of motors/pumps can predict failures (predictive maintenance).",
          ],
          steps: [
            "Choose sensor type.",
            "Mount appropriately.",
            "Adjust sensitivity.",
            "Read and filter.",
            "Implement logic (alarm, count).",
          ],
          example:
            "A pump vibration monitor using MPU6050 detects rising vibration levels a week before a bearing failure, allowing planned maintenance.",
          mistakes: [
            "Expecting PIR to detect stationary people.",
            "No warm-up time.",
            "Loose mounting for vibration sensors.",
          ],
          practice: [
            "Test PIR range and timing.",
            "Read tilt from MPU6050.",
            "Build a door alarm with a reed switch.",
          ],
        },
        [
          Q(
            "PIR detects…",
            [
              "Changes in infrared from moving warm bodies",
              "Sound",
              "Stationary objects",
              "Magnets",
            ],
            0,
            "Motion.",
          ),
          Q(
            "MPU6050 is…",
            ["6-axis accelerometer + gyroscope", "Temperature only", "Gas sensor", "Display"],
            0,
            "IMU.",
          ),
          Q("Reed switches detect…", ["Magnets", "Light", "Heat", "Gas"], 0, "Doors."),
        ],
        calcLab(
          "Accelerometer tilt (stationary).",
          [
            { label: "ax = 0, az = 1 g → tilt (°)", answer: 0, tol: 0, unit: "°" },
            { label: "ax = 0.5 g, az = 0.866 g → tilt (°)", answer: 30, tol: 0.003, unit: "°" },
            { label: "ax = 1 g, az = 0 → tilt (°)", answer: 90, tol: 0, unit: "°" },
          ],
          "atan2(ax, az) in degrees.",
        ),
      ),
      L(
        "sa-gas",
        "Gas, air quality and smoke sensors",
        9,
        "Gas sensors detect LPG, smoke, CO, CO₂ and air pollutants for safety and health.",
        [
          TABLE(
            ["Sensor", "Detects", "Notes"],
            ["MQ-2", "LPG, smoke, methane", "Heater; relative readings"],
            ["MQ-7", "Carbon monoxide", "Cycling heater"],
            ["MQ-135", "General air quality", "Needs calibration"],
            ["SCD40/MH-Z19", "CO₂ (NDIR)", "Accurate CO₂ ppm"],
            ["PMS5003/SDS011", "Particulate matter PM2.5/PM10", "Laser particle counter"],
            ["SGP30/ENS160", "VOCs/eCO₂", "I²C, digital"],
          ),
        ],
        {
          about: [
            "MQ sensors are cheap but give relative values; they need warm-up (24–48 h burn-in for best stability) and calibration in clean air.",
            "For life-safety (gas leaks, CO), use certified detectors. DIY sensors are for learning and supplementary monitoring.",
            "CO₂ above ~1,000 ppm indoors indicates poor ventilation, affecting concentration in classrooms.",
          ],
          steps: [
            "Choose gas sensor.",
            "Power and warm up.",
            "Calibrate in clean air.",
            "Set thresholds.",
            "Test safely.",
          ],
          example:
            "A classroom CO₂ monitor (SCD40) shows levels above 1,500 ppm in afternoon lessons; opening windows brings it below 800 ppm.",
          mistakes: [
            "Trusting MQ readings as precise ppm.",
            "Using DIY sensors as the only life-safety device.",
            "No warm-up.",
          ],
          practice: [
            "Warm up and log an MQ-2.",
            "Monitor CO₂ in a room.",
            "Design an LPG leak alert (supplementary).",
          ],
        },
        [
          Q(
            "Accurate CO₂ measurement uses…",
            ["NDIR sensors (SCD40, MH-Z19)", "MQ-2", "LDR", "PIR"],
            0,
            "Optical.",
          ),
          Q(
            "MQ sensors need…",
            ["Heater warm-up and calibration", "No power", "Sunlight", "Water"],
            0,
            "Chemistry.",
          ),
          Q(
            "Indoor CO₂ above ~1,000 ppm indicates…",
            ["Poor ventilation", "Fire", "Clean air", "Nothing"],
            0,
            "Air quality.",
          ),
        ],
        matchLab(
          "Match the sensor to the gas/particle.",
          ["MQ-2", "SCD40", "PMS5003"],
          [
            ["LPG cooking gas leak (supplementary)", "MQ-2"],
            ["Classroom CO₂ ppm", "SCD40"],
            ["PM2.5 dust from roads", "PMS5003"],
            ["Smoke detection experiments", "MQ-2"],
            ["Ventilation monitoring", "SCD40"],
            ["Air pollution particles", "PMS5003"],
          ],
          "Combustible gas, CO₂, particles.",
        ),
      ),
      L(
        "sa-water",
        "Water level, flow and quality sensors",
        9,
        "Water sensors support tanks, irrigation, pumps and water quality monitoring.",
        [
          TABLE(
            ["Sensor", "Measures", "Notes"],
            ["Float switch", "Level on/off", "Simple, reliable"],
            ["Ultrasonic (JSN-SR04T)", "Level (distance)", "Non-contact"],
            ["Pressure transducer", "Level by depth", "Submersible, accurate"],
            ["YF-S201 flow", "Flow (pulses)", "~450 pulses/L"],
            ["Capacitive soil moisture", "Soil water", "Calibrate per soil"],
            ["TDS / pH probes", "Water quality", "Need calibration solutions"],
          ),
        ],
        {
          about: [
            "Pressure level: depth (m) ≈ pressure (kPa) ÷ 9.81 for water. A 0–10 m submersible sensor gives level in deep tanks or boreholes.",
            "TDS (total dissolved solids, ppm) indicates water mineral content; pH probes need calibration with buffer solutions (pH 4, 7).",
            "Float switches make excellent safety backups (dry-run protection for pumps).",
          ],
          steps: [
            "Choose sensor for tank/flow/quality.",
            "Install correctly.",
            "Calibrate.",
            "Combine with safety switches.",
            "Log and alert.",
          ],
          example:
            "A school borehole system uses a pressure sensor for level and a float switch to stop the pump if the tank overflows; flow sensor tracks daily usage.",
          mistakes: [
            "No dry-run protection.",
            "Uncalibrated pH probes.",
            "Flow sensor installed against arrow direction.",
          ],
          practice: [
            "Calculate litres from flow pulses.",
            "Convert pressure to depth.",
            "Calibrate a TDS probe.",
          ],
        },
        [
          Q(
            "Pressure-based level: depth ≈",
            ["kPa ÷ 9.81 (m)", "kPa × 100", "V × I", "pulses ÷ 7.5"],
            0,
            "Hydrostatic.",
          ),
          Q(
            "Float switches are great for…",
            ["Safety backups (overflow/dry-run)", "Measuring pH", "Distance", "Colour"],
            0,
            "Simple.",
          ),
          Q(
            "pH probes calibrate with…",
            ["Buffer solutions (pH 4, 7)", "Tap water only", "Sugar", "Nothing"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Water measurements.",
          [
            { label: "Pressure 19.62 kPa → depth (m)", answer: 2, tol: 0.003, unit: "m" },
            {
              label: "Flow sensor 9,000 pulses at 450 pulses/L → litres",
              answer: 20,
              tol: 0,
              unit: "L",
            },
            {
              label: "Round tank 1.5 m diameter, 2 m water depth → litres (πr²h × 1000)",
              answer: 3534.3,
              tol: 0.003,
              unit: "L",
            },
          ],
          "19.62/9.81; 9000/450; π × 0.75² × 2 × 1000.",
        ),
      ),
      L(
        "sa-current",
        "Current, voltage and power sensors",
        9,
        "Electrical sensors monitor energy use, solar systems and battery health.",
        [
          TABLE(
            ["Sensor", "Measures", "Notes"],
            ["INA219/INA226", "DC voltage, current, power", "I²C, accurate"],
            ["ACS712", "DC/AC current (Hall)", "5/20/30 A versions, 5 V"],
            ["SCT-013 CT clamp", "AC current", "Non-invasive"],
            ["Voltage divider", "DC voltage", "Scale to ADC range"],
            ["ZMPT101B", "AC voltage", "Isolated module (mains safety)"],
            ["PZEM-004T", "AC V, I, P, kWh", "UART energy meter module"],
          ),
        ],
        {
          about: [
            "ACS712-20A: 100 mV/A sensitivity around 2.5 V zero point. Current = (Vout − 2.5) ÷ 0.1.",
            "Mains measurement modules must be installed by qualified people in enclosures; keep low-voltage electronics isolated.",
            "Energy (kWh) monitoring helps households and shops reduce bills by finding big consumers.",
          ],
          steps: [
            "Choose DC or AC sensor.",
            "Check current range.",
            "Wire safely.",
            "Calibrate with a multimeter/clamp meter.",
            "Compute power and energy.",
          ],
          example:
            "A shop installs a PZEM-004T (by an electrician) and discovers an old freezer uses 40% of its electricity; replacing it pays back in 10 months.",
          mistakes: [
            "Exceeding sensor range.",
            "DIY mains wiring without training.",
            "No calibration.",
          ],
          practice: [
            "Measure DC current with INA219.",
            "Calculate current from ACS712 output.",
            "Estimate monthly kWh of a device.",
          ],
        },
        [
          Q(
            "Non-invasive AC current sensing?",
            ["CT clamp (SCT-013)", "Shunt in series", "LDR", "PIR"],
            0,
            "Clamp.",
          ),
          Q(
            "ACS712-20A sensitivity?",
            ["100 mV/A", "1 V/A", "10 mV/A", "185 mV/A"],
            0,
            "20 A version.",
          ),
          Q(
            "Mains sensor modules require…",
            ["Qualified installation and isolation", "Nothing special", "Wet hands", "Open wiring"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "ACS712-20A (2.5 V zero, 0.1 V/A).",
          [
            { label: "Vout 3.0 V → current (A)", answer: 5, tol: 0, unit: "A" },
            { label: "Vout 2.2 V → current (A)", answer: -3, tol: 0, unit: "A" },
            { label: "5 A at 230 V: power (W)", answer: 1150, tol: 0, unit: "W" },
          ],
          "(3.0−2.5)/0.1; (2.2−2.5)/0.1; 5 × 230.",
        ),
      ),
      L(
        "sa-position",
        "Position, rotation and force sensors",
        8,
        "These sensors measure angles, rotation speed, weight and pressure.",
        [
          TABLE(
            ["Sensor", "Measures", "Use"],
            ["Potentiometer", "Angle (analog)", "Knobs, joints"],
            ["Rotary encoder (KY-040)", "Rotation steps/direction", "Menus, motor feedback"],
            ["Hall sensor + magnet", "RPM, position", "Wheel speed"],
            ["Load cell + HX711", "Weight", "Scales"],
            ["FSR", "Force (approx.)", "Touch pressure"],
            ["BMP280", "Air pressure/altitude", "Weather, altitude"],
          ),
        ],
        {
          about: [
            "Load cells output tiny voltages (mV); the HX711 amplifier and 24-bit ADC make them readable. Calibrate with known weights.",
            "Encoders give pulses per revolution (PPR); RPM = pulses per minute ÷ PPR.",
            "Altitude from pressure: roughly 8.3 m per 1 hPa near sea level.",
          ],
          steps: [
            "Choose sensor.",
            "Mount mechanically.",
            "Wire and read.",
            "Calibrate (weights, known speeds).",
            "Convert units.",
          ],
          example:
            "A market vendor's digital scale prototype uses a 20 kg load cell + HX711, calibrated with 1 kg and 5 kg weights, accurate to about 10 g.",
          mistakes: [
            "Load cell mounted incorrectly (no flex).",
            "No calibration weights.",
            "Ignoring encoder bounce.",
          ],
          practice: [
            "Build and calibrate a scale.",
            "Read a rotary encoder.",
            "Measure RPM with a hall sensor.",
          ],
        },
        [
          Q(
            "Load cells need…",
            ["An amplifier like HX711", "Nothing", "AC mains", "A relay"],
            0,
            "Tiny signals.",
          ),
          Q(
            "RPM from encoder?",
            ["Pulses per minute ÷ PPR", "PPR × voltage", "Pulses × 60 × PPR", "Unknown"],
            0,
            "Formula.",
          ),
          Q(
            "Calibrate a scale with…",
            ["Known weights", "Guessing", "A ruler", "Light"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Rotation and weight.",
          [
            { label: "Encoder 20 PPR, 600 pulses in 30 s → RPM", answer: 60, tol: 0, unit: "RPM" },
            {
              label: "HX711 raw 84,000 at 2 kg, 0 at empty → counts per kg",
              answer: 42000,
              tol: 0,
              unit: "counts/kg",
            },
            { label: "Raw 147,000 → weight (kg)", answer: 3.5, tol: 0, unit: "kg" },
          ],
          "(600/20)/0.5 min; 84,000/2; 147,000/42,000.",
        ),
      ),
      L(
        "sa-biometric",
        "Biometric and human-interface sensors",
        7,
        "Sensors that interact with people: fingerprint, heart rate, touch, keypads and RFID.",
        [
          UL(
            "Fingerprint modules (R307/AS608) for access control.",
            "MAX30102 for heart rate and SpO₂ (learning only, not medical).",
            "Capacitive touch (TTP223, ESP32 touch pins).",
            "Keypads (4×4 matrix).",
            "RFID (RC522) and NFC.",
            "Privacy and consent are essential.",
          ),
        ],
        {
          about: [
            "DIY health sensors are not medical devices; don't use them for diagnosis.",
            "Biometric data is sensitive personal data under privacy laws (PDPA 2022 in Tanzania). Store minimal data securely and get consent.",
            "Matrix keypads scan rows and columns to detect keys with few pins.",
          ],
          steps: [
            "Choose interface.",
            "Wire and test examples.",
            "Design user feedback.",
            "Protect personal data.",
            "Test with users.",
          ],
          example:
            "A school lab uses an RFID + keypad two-factor lock for equipment storage, logging who accessed it and when.",
          mistakes: [
            "Using DIY sensors for medical decisions.",
            "Storing fingerprints insecurely.",
            "No user feedback.",
          ],
          practice: [
            "Read a 4×4 keypad.",
            "Use ESP32 touch pins.",
            "Write a privacy note for a biometric project.",
          ],
        },
        [
          Q(
            "MAX30102 heart rate readings are…",
            ["For learning, not medical diagnosis", "Medical grade", "Exact always", "Illegal"],
            0,
            "Limitations.",
          ),
          Q(
            "Biometric data is…",
            ["Sensitive personal data", "Public", "Unimportant", "Free to share"],
            0,
            "Privacy.",
          ),
          Q(
            "4×4 keypads detect keys by…",
            ["Scanning rows and columns", "Wi-Fi", "Temperature", "Sound"],
            0,
            "Matrix.",
          ),
        ],
        matchLab(
          "Match the interface to the use.",
          ["RFID", "Keypad", "Touch sensor"],
          [
            ["Tap a card to enter", "RFID"],
            ["Enter a 4-digit PIN", "Keypad"],
            ["Touch a metal plate to turn on a lamp", "Touch sensor"],
            ["Student ID card attendance", "RFID"],
            ["Menu number selection", "Keypad"],
            ["Hidden button behind plastic", "Touch sensor"],
          ],
          "Card, code, touch.",
        ),
      ),
      L(
        "sa-sound",
        "Sound and vibration sensing",
        7,
        "Microphones and sound modules detect noise levels, claps and audio signals.",
        [
          TABLE(
            ["Sensor", "Output", "Use"],
            [
              "KY-038/KY-037 sound module",
              "Digital threshold + analog",
              "Clap switches, noise detection",
            ],
            ["MAX4466/MAX9814 mic amp", "Analog audio", "Sound level measurement"],
            ["INMP441", "I²S digital audio", "Voice, sound analysis on ESP32"],
            ["Piezo disc", "Voltage on vibration/knock", "Knock detection"],
          ),
        ],
        {
          about: [
            "Sound level meters measure dB; DIY modules give relative levels unless calibrated against a reference meter.",
            "Classroom noise monitors use thresholds and averaging to avoid triggering on single loud events.",
            "Digital I²S microphones on ESP32 enable FFT analysis (frequency content) for machine monitoring or voice projects.",
          ],
          steps: [
            "Choose module.",
            "Read analog/digital output.",
            "Average over a time window.",
            "Set thresholds.",
            "Calibrate with a reference app/meter.",
          ],
          example:
            "A school builds a classroom noise light: green below 60 dB, yellow 60–75 dB, red above 75 dB, calibrated against a phone sound meter app.",
          mistakes: [
            "Treating module readings as exact dB.",
            "No averaging.",
            "Mic placed near fans/vibration.",
          ],
          practice: [
            "Build a clap switch.",
            "Average sound levels over 1 s.",
            "Compare with a phone sound meter.",
          ],
        },
        [
          Q(
            "KY-038 provides…",
            ["Digital threshold and analog output", "Exact dB values", "Wi-Fi", "GPS"],
            0,
            "Simple module.",
          ),
          Q(
            "I²S microphones are used for…",
            ["Digital audio and analysis", "Temperature", "Distance", "Light"],
            0,
            "Audio.",
          ),
          Q(
            "Noise monitors should average to…",
            ["Avoid triggering on single events", "Increase noise", "Save power only", "Nothing"],
            0,
            "Stability.",
          ),
        ],
        matchLab(
          "Choose the sound sensor.",
          ["KY-038 module", "INMP441 I²S mic", "Piezo disc"],
          [
            ["Simple clap-activated lamp", "KY-038 module"],
            ["Voice recording on ESP32", "INMP441 I²S mic"],
            ["Detect a knock on a door", "Piezo disc"],
            ["Basic loud-noise alarm", "KY-038 module"],
            ["Frequency analysis of a motor", "INMP441 I²S mic"],
            ["Vibration tap detection on a table", "Piezo disc"],
          ],
          "Threshold, audio quality, knocks.",
        ),
      ),
      L(
        "sa-gps",
        "GPS and location sensors",
        8,
        "GPS modules give position, speed and time, enabling tracking and location-based projects.",
        [
          UL(
            "NEO-6M/NEO-M8N modules (UART, 9600 baud).",
            "NMEA sentences ($GPGGA, $GPRMC).",
            "TinyGPS++ library parses data.",
            "Needs clear sky view; first fix can take minutes (cold start).",
            "Accuracy ~2.5–5 m typical.",
            "Also provides accurate UTC time.",
          ),
        ],
        {
          about: [
            "Indoors, GPS often fails. Place the antenna with a clear view of the sky.",
            "Tracking systems combine GPS + GSM/4G or LoRa to send locations; consider privacy and consent when tracking people.",
            "Distance between coordinates uses the haversine formula; libraries handle it.",
          ],
          steps: [
            "Wire TX/RX.",
            "Read NMEA data.",
            "Parse with TinyGPS++.",
            "Display coordinates.",
            "Send/log locations.",
          ],
          example:
            "A delivery bike tracker logs GPS points every 30 s to SD; the owner reviews routes to optimise deliveries in Dar es Salaam.",
          mistakes: ["Testing indoors.", "Wrong baud rate.", "Tracking people without consent."],
          practice: [
            "Get a GPS fix outdoors.",
            "Print latitude/longitude.",
            "Calculate distance between two points.",
          ],
        },
        [
          Q("Common GPS module baud rate?", ["9600", "115200 always", "300", "1"], 0, "Default."),
          Q("GPS data format?", ["NMEA sentences", "JSON", "HTML", "CSV only"], 0, "Standard."),
          Q(
            "Tracking people requires…",
            ["Consent and privacy care", "Nothing", "Bluetooth", "5 GHz"],
            0,
            "Ethics.",
          ),
        ],
        calcLab(
          "GPS basics.",
          [
            {
              label: "1° of latitude ≈ 111 km. 0.01° ≈ ? (km)",
              answer: 1.11,
              tol: 0.001,
              unit: "km",
            },
            { label: "0.0001° latitude ≈ ? (m)", answer: 11.1, tol: 0.001, unit: "m" },
            { label: "Logging every 30 s: points per hour", answer: 120, tol: 0, unit: "points" },
          ],
          "111 × 0.01; 111,000 × 0.0001; 3600/30.",
        ),
      ),
      L(
        "sa-selection",
        "Choosing and sourcing sensors",
        7,
        "Choosing the right sensor balances accuracy, environment, interface, cost and availability.",
        [
          UL(
            "Start from requirements: range, accuracy, response time.",
            "Environment: water, heat, dust, chemicals.",
            "Interface: analog, digital, I²C/SPI/UART.",
            "Power consumption for batteries.",
            "Availability locally (Kariakoo) vs import.",
            "Datasheet and library support.",
          ),
        ],
        {
          about: [
            "Selection matrix: score candidates on requirements (e.g. 1–5) and choose the best total, not just the cheapest.",
            "Local availability matters for repairs and scaling; design with parts you can buy again.",
            "Check community support (libraries, tutorials) to reduce development time.",
          ],
          steps: [
            "List requirements.",
            "Shortlist 3 sensors.",
            "Score them.",
            "Buy and test samples.",
            "Decide and document.",
          ],
          example:
            "For a soil project, a team compares resistive, capacitive v1.2 and a commercial probe; capacitive v1.2 wins on durability, cost and local availability.",
          mistakes: [
            "Choosing on price alone.",
            "Ignoring environment ratings.",
            "Unavailable replacement parts.",
          ],
          practice: [
            "Make a selection matrix for a sensor.",
            "Check local prices.",
            "Test two sensors side by side.",
          ],
        },
        [
          Q(
            "Sensor choice should start with…",
            ["Requirements", "Price only", "Brand", "Colour"],
            0,
            "Fit.",
          ),
          Q(
            "Local availability matters for…",
            ["Repairs and scaling", "Nothing", "Colour", "Wi-Fi"],
            0,
            "Supply.",
          ),
          Q(
            "A selection matrix helps…",
            ["Compare options objectively", "Hide data", "Avoid testing", "Nothing"],
            0,
            "Decision tool.",
          ),
        ],
        calcLab(
          "Selection matrix scores (1–5).",
          [
            {
              label: "Sensor A: accuracy 4, durability 3, cost 5, availability 5 → total",
              answer: 17,
              tol: 0,
              unit: "",
            },
            {
              label: "Sensor B: accuracy 5, durability 5, cost 2, availability 3 → total",
              answer: 15,
              tol: 0,
              unit: "",
            },
            { label: "With accuracy weighted ×2: Sensor B total", answer: 20, tol: 0, unit: "" },
          ],
          "Sum scores; add accuracy again for weighting.",
        ),
      ),
    ]),
    chapter("Actuators", "advanced", [
      L(
        "sa-dc-motors",
        "DC motors and drivers",
        9,
        "DC motors are the most common actuators: fans, pumps, wheels.",
        [
          TABLE(
            ["Driver", "Current", "Features"],
            ["MOSFET (IRLZ44N)", "High, one direction", "Speed via PWM"],
            ["L298N", "~2 A/channel", "Two motors, direction; inefficient"],
            ["L9110S", "~0.8 A/channel", "Small robots"],
            ["DRV8833/TB6612FNG", "1–1.5 A/channel", "Efficient, low voltage"],
            ["BTS7960", "Up to ~40 A", "Large motors"],
          ),
        ],
        {
          about: [
            "Speed ∝ voltage; torque ∝ current. Stall current (when blocked) can be 5–10× running current; size drivers for stall.",
            "H-bridges reverse polarity for direction. Never turn on both sides of the same leg (shoot-through); drivers handle this internally.",
            "Gear motors trade speed for torque (e.g. 1:48 gearbox in robot kits).",
          ],
          steps: [
            "Measure motor currents.",
            "Choose driver with margin.",
            "Wire power separately.",
            "Control speed/direction.",
            "Add protection.",
          ],
          example:
            "A conveyor prototype uses a BTS7960 driver for a 12 V gear motor drawing 6 A, with PWM speed control and an emergency stop button.",
          mistakes: [
            "Driver sized for running, not stall current.",
            "L298N heat at high currents.",
            "No emergency stop.",
          ],
          practice: [
            "Measure stall current safely.",
            "Control direction with an H-bridge.",
            "Add soft-start PWM ramp.",
          ],
        },
        [
          Q(
            "Motor drivers should be sized for…",
            ["Stall current", "Idle current only", "LED current", "Average only"],
            0,
            "Peak.",
          ),
          Q(
            "H-bridges allow…",
            ["Direction control", "Measuring temperature", "Wi-Fi", "Charging"],
            0,
            "Reverse polarity.",
          ),
          Q(
            "Gearboxes increase…",
            ["Torque (reduce speed)", "Speed and torque", "Voltage", "Noise only"],
            0,
            "Trade-off.",
          ),
        ],
        calcLab(
          "DC motor sizing.",
          [
            { label: "Running 0.8 A, stall 6×: stall current (A)", answer: 4.8, tol: 0, unit: "A" },
            {
              label: "Motor 3,000 RPM with 1:48 gearbox → output RPM",
              answer: 62.5,
              tol: 0,
              unit: "RPM",
            },
            { label: "12 V × 0.8 A running power (W)", answer: 9.6, tol: 0, unit: "W" },
          ],
          "0.8 × 6; 3000/48; 12 × 0.8.",
        ),
      ),
      L(
        "sa-servos",
        "Servo motors",
        8,
        "Servos move to a commanded angle and hold it: steering, robot arms, valves.",
        [
          TABLE(
            ["Servo", "Torque", "Notes"],
            ["SG90", "~1.8 kg·cm", "Small, plastic gears"],
            ["MG90S", "~2.2 kg·cm", "Metal gears"],
            ["MG996R", "~10 kg·cm", "Larger, needs strong 5–6 V supply"],
            ["Continuous rotation", "—", "Speed control, not angle"],
          ),
        ],
        {
          about: [
            "Control: 50 Hz signal, pulse 0.5–2.5 ms mapping to 0–180° (varies by servo). Libraries handle details.",
            "Torque check: torque needed = force × distance. Lifting 200 g at 5 cm needs 1 kg·cm (plus margin).",
            "Power: servos draw peaks of 0.5–2 A; use a dedicated 5–6 V supply and capacitors.",
          ],
          steps: [
            "Calculate torque needed.",
            "Choose servo with margin.",
            "Power separately.",
            "Control with library.",
            "Calibrate end points.",
          ],
          example:
            "A robotic arm uses MG996R servos at the shoulder (high torque) and SG90 at the gripper, all powered by a 6 V 5 A supply.",
          mistakes: [
            "Undersized servos stalling and overheating.",
            "Powering from MCU 5 V pin.",
            "Driving beyond mechanical limits.",
          ],
          practice: [
            "Sweep a servo.",
            "Calculate torque for an arm.",
            "Calibrate min/max pulse widths.",
          ],
        },
        [
          Q("Servo control signal frequency?", ["50 Hz", "5 kHz", "1 MHz", "1 Hz"], 0, "Standard."),
          Q(
            "Torque formula?",
            ["Force × distance", "Voltage × current", "Speed × time", "Mass ÷ distance"],
            0,
            "Moment.",
          ),
          Q(
            "Continuous rotation servos control…",
            ["Speed/direction, not angle", "Angle precisely", "Temperature", "Nothing"],
            0,
            "Modified.",
          ),
        ],
        calcLab(
          "Servo torque (1 kg·cm = 1 kg at 1 cm).",
          [
            { label: "Lift 0.2 kg at 5 cm: torque (kg·cm)", answer: 1, tol: 0, unit: "kg·cm" },
            { label: "With 2× safety margin (kg·cm)", answer: 2, tol: 0, unit: "kg·cm" },
            {
              label: "Pulse for 90° (0.5 ms = 0°, 2.5 ms = 180°) (ms)",
              answer: 1.5,
              tol: 0,
              unit: "ms",
            },
          ],
          "0.2 × 5; × 2; 0.5 + 90/180 × 2.",
        ),
      ),
      L(
        "sa-steppers",
        "Stepper motors",
        9,
        "Steppers move in precise steps: 3D printers, CNC machines, camera sliders.",
        [
          TABLE(
            ["Motor", "Steps/rev", "Driver"],
            ["28BYJ-48 (geared)", "~2048 (half-step ~4096)", "ULN2003"],
            ["NEMA 17 (1.8°)", "200", "A4988, DRV8825, TMC2209"],
            ["NEMA 23", "200", "Larger drivers (DM542)"],
          ),
        ],
        {
          about: [
            "Microstepping divides steps for smoother motion: 1/16 microstepping gives 3,200 microsteps per revolution on a 200-step motor.",
            "Current limiting on drivers (Vref adjustment) prevents overheating; set it to the motor's rated current.",
            "Steps per mm for lead screws: (steps/rev × microsteps) ÷ lead (mm/rev).",
          ],
          steps: [
            "Choose motor and driver.",
            "Set current limit.",
            "Wire coils correctly.",
            "Send step/direction pulses.",
            "Calibrate steps/mm.",
          ],
          example:
            "A student builds a camera slider with a NEMA 17, TMC2209 driver (silent) and a T8 lead screw: 3,200 × ÷ 8 = 400 steps per mm.",
          mistakes: [
            "Disconnecting motors while driver is powered (damage).",
            "No current limit setting.",
            "Wrong coil pairs.",
          ],
          practice: [
            "Run a 28BYJ-48 one full revolution.",
            "Set Vref on an A4988.",
            "Calculate steps/mm.",
          ],
        },
        [
          Q(
            "NEMA 17 typical steps per revolution?",
            ["200 (1.8°)", "360", "1024", "50"],
            0,
            "Standard.",
          ),
          Q(
            "Microstepping gives…",
            ["Smoother motion", "More torque always", "Higher voltage", "Wi-Fi"],
            0,
            "Finer steps.",
          ),
          Q(
            "Don't disconnect a stepper while…",
            ["The driver is powered", "Off", "Cold", "Stopped and unpowered"],
            0,
            "Damage.",
          ),
        ],
        calcLab(
          "Stepper calculations.",
          [
            {
              label: "200 steps × 1/16 microstepping: microsteps/rev",
              answer: 3200,
              tol: 0,
              unit: "",
            },
            { label: "Lead screw 8 mm/rev: steps per mm", answer: 400, tol: 0, unit: "steps/mm" },
            { label: "Steps to move 25 mm", answer: 10000, tol: 0, unit: "steps" },
          ],
          "200 × 16; 3200/8; 400 × 25.",
        ),
      ),
      L(
        "sa-relays-solenoids",
        "Relays, solenoids and valves",
        9,
        "On/off actuators switch loads, lock doors and control water flow.",
        [
          TABLE(
            ["Device", "Use", "Notes"],
            ["Relay module", "Switch lamps, pumps, appliances", "Isolation; contact ratings"],
            ["Solid-state relay (SSR)", "Silent AC switching", "Needs heatsink at high current"],
            ["Solenoid lock", "Doors, cabinets", "High current pulses"],
            ["Solenoid valve (12 V)", "Water/irrigation", "Normally closed types common"],
            ["Motorised ball valve", "Water control", "Low power holding"],
          ),
        ],
        {
          about: [
            "Solenoid valves hold open only while powered (continuous current); motorised ball valves use power only while moving, better for solar systems.",
            "Inductive loads need flyback diodes (DC) or snubbers (AC) to protect contacts and electronics.",
            "Many cheap solenoid valves need minimum water pressure (e.g. 0.02 MPa) to work; gravity tanks may need zero-pressure valves.",
          ],
          steps: [
            "Choose device for the load.",
            "Check voltage/current and ratings.",
            "Choose driver (MOSFET/relay).",
            "Add protection.",
            "Test under real conditions.",
          ],
          example:
            "A rooftop tank irrigation system fails with a standard solenoid valve due to low pressure. A zero-pressure motorised ball valve fixes it.",
          mistakes: [
            "Ignoring minimum pressure.",
            "No flyback diode.",
            "Relay contacts underrated.",
          ],
          practice: [
            "Control a 12 V solenoid valve with a MOSFET.",
            "Compare valve power consumption.",
            "Choose relay ratings for a pump.",
          ],
        },
        [
          Q(
            "Solenoid valves consume power…",
            ["Continuously while open", "Only when moving", "Never", "Only at night"],
            0,
            "Holding current.",
          ),
          Q(
            "Low-pressure gravity tanks need…",
            ["Zero-pressure valves", "Standard high-pressure valves", "No valve", "AC valves only"],
            0,
            "Pressure spec.",
          ),
          Q(
            "DC coils need…",
            ["Flyback diodes", "No protection", "Capacitors only", "Fuses only"],
            0,
            "Spikes.",
          ),
        ],
        calcLab(
          "Valve energy comparison (12 V).",
          [
            { label: "Solenoid valve 0.5 A open 2 h/day: Wh/day", answer: 12, tol: 0, unit: "Wh" },
            {
              label: "Motorised valve 0.3 A for 10 s twice a day: Wh/day",
              answer: 0.02,
              tol: 0.003,
              unit: "Wh",
            },
            { label: "Ratio solenoid/motorised energy", answer: 600, tol: 0.003, unit: "×" },
          ],
          "12 × 0.5 × 2; 12 × 0.3 × 20/3600; 12/0.02.",
        ),
      ),
      L(
        "sa-pumps-fans",
        "Pumps, fans and heaters",
        8,
        "Fluid and thermal actuators move water, air and heat.",
        [
          UL(
            "DC submersible pumps (5–12 V) for small projects.",
            "Diaphragm pumps for pressure and self-priming.",
            "Peristaltic pumps for precise dosing.",
            "Fans: PWM 4-wire fans allow speed control.",
            "Heaters: resistive elements, controlled via MOSFET/SSR.",
            "Always add timeouts and temperature limits.",
          ),
        ],
        {
          about: [
            "Dry-running damages many pumps; use float switches or flow detection.",
            "PC fans (4-wire) accept 25 kHz PWM on the control wire and report speed on the tach wire.",
            "Heater control: PID or simple on/off with hysteresis; include thermal fuses for safety.",
          ],
          steps: [
            "Choose pump/fan/heater.",
            "Check power and flow/airflow.",
            "Choose driver.",
            "Add safety sensors.",
            "Tune control.",
          ],
          example:
            "An egg incubator uses a 12 V heater via MOSFET with PID control and a 39 °C thermal cut-off, plus a PWM fan for even temperature.",
          mistakes: [
            "Dry-running pumps.",
            "No thermal cut-off on heaters.",
            "Fans running full speed unnecessarily.",
          ],
          practice: [
            "Control a pump with timeout.",
            "PWM-control a 4-wire fan.",
            "Design heater safety features.",
          ],
        },
        [
          Q("Pumps must avoid…", ["Dry running", "Water", "PWM", "Timers"], 0, "Damage."),
          Q(
            "Precise liquid dosing uses…",
            ["Peristaltic pumps", "Fans", "Heaters", "Relays only"],
            0,
            "Accurate volume.",
          ),
          Q(
            "Heaters need…",
            ["Thermal cut-off safety", "No protection", "Wi-Fi", "Higher voltage"],
            0,
            "Fire safety.",
          ),
        ],
        orderLab(
          "Order safety layers for a heater controller.",
          [
            "Temperature sensor feedback",
            "Software hysteresis/PID control",
            "Software maximum temperature limit",
            "Hardware thermal fuse/cut-off",
            "Fuse on supply",
            "Alarm/notification on fault",
          ],
          "Control → limits → hardware protection → alerts.",
        ),
      ),
      L(
        "sa-displays-indicators",
        "Displays, LEDs and sound as outputs",
        7,
        "Outputs that communicate with people: lights, displays, sound.",
        [
          UL(
            "Status LEDs: colour codes (green OK, yellow warning, red fault).",
            "WS2812B addressable RGB LEDs (one data wire).",
            "7-segment, LCD, OLED, e-paper displays.",
            "Buzzers for alerts; speakers with DFPlayer for voice messages.",
            "Clear, minimal information.",
            "Accessibility: combine sound + light.",
          ),
        ],
        {
          about: [
            "WS2812B LEDs draw up to 60 mA each at full white: a 60-LED strip can need 3.6 A at 5 V.",
            "Voice prompts in Swahili (DFPlayer Mini + MP3 files) make devices friendly for users who may not read displays easily.",
            "Design for glanceability: a green/yellow/red LED often communicates better than numbers.",
          ],
          steps: [
            "Decide what users must know.",
            "Choose output type.",
            "Design simple signals.",
            "Test with users.",
            "Ensure power capacity.",
          ],
          example:
            "A tank monitor at a mosque shows green/yellow/red LEDs for water level, with a Swahili voice alert when the tank is nearly empty.",
          mistakes: [
            "Too much information.",
            "Underpowered LED strips.",
            "Annoying constant beeps.",
          ],
          practice: [
            "Design a 3-LED status scheme.",
            "Calculate WS2812B power.",
            "Play a recorded message with DFPlayer.",
          ],
        },
        [
          Q(
            "Max current per WS2812B at full white?",
            ["~60 mA", "~1 A", "~1 mA", "~5 A"],
            0,
            "20 mA × 3.",
          ),
          Q("Good status colour for faults?", ["Red", "Green", "Blue", "White"], 0, "Convention."),
          Q(
            "Voice prompts help users…",
            ["Who may not read displays easily", "Only engineers", "Nobody", "Only at night"],
            0,
            "Accessibility.",
          ),
        ],
        calcLab(
          "LED strip power (5 V).",
          [
            { label: "60 WS2812B at 60 mA: current (A)", answer: 3.6, tol: 0, unit: "A" },
            { label: "Power (W)", answer: 18, tol: 0, unit: "W" },
            {
              label: "At 30% average brightness: current (A)",
              answer: 1.08,
              tol: 0.003,
              unit: "A",
            },
          ],
          "60 × 0.06; 5 × 3.6; 3.6 × 0.3.",
        ),
      ),
      L(
        "sa-control",
        "Control strategies: on/off, hysteresis and PID",
        10,
        "How you control actuators determines stability, efficiency and comfort.",
        [
          TABLE(
            ["Method", "How it works", "Example"],
            ["On/off", "Switch at a set point", "Simple heater"],
            ["Hysteresis", "Different on/off thresholds", "Fridge, pump"],
            ["Proportional", "Output ∝ error", "Fan speed"],
            ["PID", "Proportional + integral + derivative", "Motor speed, temperature, drones"],
          ),
        ],
        {
          about: [
            "PID: output = Kp·error + Ki·∑error·dt + Kd·Δerror/dt. P reacts to current error, I removes steady error, D damps overshoot.",
            "Tuning: start with P only, increase until it oscillates slightly, add I to remove offset, add D to reduce overshoot.",
            "For slow systems (water tanks, rooms) hysteresis is often enough; PID shines for motors and precise temperature.",
          ],
          steps: [
            "Choose control method.",
            "Define set point.",
            "Implement controller.",
            "Tune parameters.",
            "Test disturbances.",
          ],
          example:
            "An incubator with on/off control swings ±1.5 °C. PID control with tuned Kp, Ki, Kd holds ±0.2 °C, improving hatch rates.",
          mistakes: [
            "Using on/off where precision is needed.",
            "Overly aggressive gains (oscillation).",
            "No integral windup protection.",
          ],
          practice: [
            "Implement hysteresis for a fan.",
            "Simulate P control in Python.",
            "Tune a simple PID on a heater or motor.",
          ],
        },
        [
          Q(
            "The I term in PID…",
            ["Removes steady-state error", "Adds noise", "Measures voltage", "Stops the motor"],
            0,
            "Integral.",
          ),
          Q(
            "D term helps…",
            ["Reduce overshoot", "Increase offset", "Raise voltage", "Nothing"],
            0,
            "Damping.",
          ),
          Q(
            "Hysteresis is enough for…",
            ["Slow systems like tanks", "Drone stabilisation", "High-speed motors", "Nothing"],
            0,
            "Simple control.",
          ),
        ],
        codeLab(
          "Simulate proportional control: temperature starts at 20, set point is 30, Kp = 0.5. Each step: error = 30 - temp; temp = temp + Kp * error. Print the temperature after each of 4 steps, rounded to 2 decimals: 25.0, 27.5, 28.75, 29.38",
          "temp = 20.0\nsetpoint = 30.0\nkp = 0.5\n",
          [
            {
              type: "outputLines",
              equals: ["25.0", "27.5", "28.75", "29.38"],
              label: "Prints the 4 steps",
            },
            { type: "codeHas", words: ["for", "kp"], label: "Uses a loop and kp" },
          ],
          "for _ in range(4): temp += kp * (setpoint - temp); print(round(temp, 2))",
          "temp = 20.0\nsetpoint = 30.0\nkp = 0.5\nfor _ in range(4):\n    temp += kp * (setpoint - temp)\n    print(round(temp, 2))",
        ),
      ),
      L(
        "sa-capstone",
        "Capstone: sense-decide-act system",
        10,
        "Design a complete system with sensors, control logic and actuators, including safety and calibration.",
        [
          UL(
            "Choose a real problem (water, energy, agriculture, health, safety).",
            "Select sensors with justification (range, accuracy, environment).",
            "Select actuators and drivers with ratings.",
            "Design control logic and safety layers.",
            "Calibrate and test.",
            "Document results and limitations.",
          ),
        ],
        {
          about: [
            'Justify choices with specs: "DS18B20 ±0.5 °C fits the 2–8 °C requirement".',
            "Failure modes analysis: what if the sensor fails, power is lost, or the actuator sticks? Design safe defaults.",
            "Testing: normal operation, edge cases, disturbances and long-run reliability.",
          ],
          steps: [
            "Define requirements.",
            "Select components.",
            "Design control and safety.",
            "Build, calibrate, test.",
            "Report.",
          ],
          example:
            "A team builds a cold-chain box for vaccine transport: DS18B20 sensors, Peltier cooling with PID, battery monitoring and SMS alerts. Field tests show temperature held within 3–7 °C for 12 hours.",
          mistakes: ["No requirements.", "No failure analysis.", "Untested edge cases."],
          practice: [
            "Write requirements for your system.",
            "Do a failure modes table.",
            "Build and test a prototype.",
          ],
        },
        [
          Q(
            "Component choices should be justified by…",
            ["Specifications vs requirements", "Colour", "Price only", "Popularity"],
            0,
            "Engineering.",
          ),
          Q(
            "Failure modes analysis asks…",
            ["What happens if parts fail", "Which colour to use", "Nothing", "Who pays"],
            0,
            "Safety.",
          ),
          Q(
            "Testing should include…",
            ["Edge cases and long runs", "Only one quick test", "Nothing", "Only photos"],
            0,
            "Reliability.",
          ),
        ],
        orderLab(
          "Order the capstone process.",
          [
            "Define requirements and users",
            "Select sensors with justification",
            "Select actuators and drivers",
            "Design control logic and safety layers",
            "Build, calibrate and test",
            "Document results and limitations",
          ],
          "Requirements → design → build → verify → report.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A display shows 0.01 °C steps but the sensor is ±0.5 °C. This shows…",
      [
        "Resolution is not accuracy",
        "The sensor is very accurate",
        "The display is broken",
        "Nothing",
      ],
      0,
      "Specs.",
    ),
    Q(
      "Ultrasonic tank readings have occasional wild spikes.",
      ["Use a median filter", "Use simple average", "Remove the sensor", "Increase speed"],
      0,
      "Outliers.",
    ),
    Q(
      "A 4–20 mA sensor reads 12 mA. On a 0–100% scale…",
      ["50%", "60%", "12%", "25%"],
      0,
      "(12−4)/16.",
    ),
    Q(
      "Best sensor for liquid temperature in a tank?",
      ["Waterproof DS18B20 probe", "DHT11", "LDR", "PIR"],
      0,
      "Probe.",
    ),
    Q(
      "CO₂ ppm in a classroom should be measured with…",
      ["NDIR sensor (SCD40/MH-Z19)", "MQ-2", "HC-SR04", "BH1750"],
      0,
      "Accurate CO₂.",
    ),
    Q("ACS712-20A outputs 3.0 V. Current?", ["5 A", "3 A", "30 A", "0.5 A"], 0, "(3−2.5)/0.1."),
    Q(
      "Gravity-fed tank valve doesn't open.",
      ["Use a zero-pressure/motorised valve", "Use higher PWM", "Add LEDs", "Use AC"],
      0,
      "Pressure.",
    ),
    Q(
      "Motor driver must handle…",
      ["Stall current", "Only idle current", "LED current", "Nothing"],
      0,
      "Peak.",
    ),
    Q(
      "Servo lifting 0.3 kg at 4 cm needs at least…",
      ["1.2 kg·cm (plus margin)", "0.3 kg·cm", "12 kg·cm", "0.075 kg·cm"],
      0,
      "Torque.",
    ),
    Q(
      "NEMA 17 with 1/16 microstepping and 8 mm lead: steps per mm?",
      ["400", "200", "3200", "25"],
      0,
      "3200/8.",
    ),
    Q(
      "Incubator temperature swings ±1.5 °C with on/off control. Improvement?",
      ["PID control", "Bigger heater", "Remove sensor", "Lower set point"],
      0,
      "Precision.",
    ),
    Q(
      "Pump must be protected from…",
      ["Dry running with float/flow detection", "PWM", "Timers", "Calibration"],
      0,
      "Damage.",
    ),
  ],
};
