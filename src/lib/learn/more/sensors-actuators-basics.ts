import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "sa-intro": M(
    "Sensors measure physical quantities and convert them into electrical signals; actuators convert electrical signals into physical action. Between them, a controller (microcontroller, PLC or computer) decides what to do. This sense–decide–act loop underlies thermostats, cars, phones, factories and smart farms. Choosing suitable sensors and actuators determines how accurate, reliable and safe a system is.",
    "An automatic chicken incubator senses temperature and humidity, decides with an Arduino and acts with a heater, fan and egg-turning motor.",
    [
      ["Sensor", "Device detecting a physical quantity"],
      ["Actuator", "Device producing movement or action"],
      ["Controller", "Device making decisions from inputs"],
    ],
    "Define what must be measured, how accurately and how fast before choosing a sensor.",
  ),
  "sa-specs": M(
    "Key specifications: range (minimum to maximum), accuracy (closeness to true value), precision/repeatability (consistency), resolution (smallest detectable change), sensitivity, response time, operating voltage, output type, power consumption and environmental ratings. A high-resolution sensor can still be inaccurate, so accuracy and resolution are different.",
    "A DHT11 has ±2 °C accuracy while a DS18B20 offers ±0.5 °C. For an incubator, the more accurate sensor is worth the small cost difference.",
    [
      ["Accuracy", "Closeness to the true value"],
      ["Resolution", "Smallest change a sensor can detect"],
      ["Response time", "How quickly a sensor reacts"],
    ],
    "Read the datasheet's conditions; accuracy figures often apply only over limited ranges.",
  ),
  "sa-signals": M(
    "Sensor outputs: analogue voltage (read with an ADC), digital on/off, pulse (frequency or pulse width, like flow meters and ultrasonic echoes) and digital buses (I2C, SPI, UART, 1-Wire). Industrial sensors often use 4–20 mA current loops, robust over long cables. Matching voltage levels and interfaces is essential.",
    "A factory uses 4–20 mA pressure sensors 100 m from the controller; current signals are not affected by cable voltage drops.",
    [
      ["4–20 mA loop", "Industrial current signal standard"],
      ["1-Wire", "Single-wire bus used by DS18B20"],
      ["Pulse output", "Signal encoded in pulse timing"],
    ],
    "For long cables, prefer digital or current-loop signals over analogue voltages.",
  ),
  "sa-calibration": M(
    "Calibration compares sensor readings with a trusted reference and corrects errors. One-point calibration adjusts offset; two-point calibration corrects offset and gain (slope) using two known values. Recalibrate periodically because sensors drift. Document calibration dates and values.",
    "A water level sensor is calibrated at empty (0 cm) and full (150 cm), creating a linear formula converting readings to depth.",
    [
      ["Offset", "Constant error added to readings"],
      ["Gain", "Scaling error in readings"],
      ["Drift", "Slow change in sensor output over time"],
    ],
    "Use a reference instrument more accurate than the sensor you calibrate.",
  ),
  "sa-filtering": M(
    "Noise causes readings to fluctuate. Hardware filters (RC low-pass, decoupling capacitors, shielded cables, good grounding) and software filters (averaging, moving average, median filter to remove spikes, exponential smoothing) improve stability. Filtering trades responsiveness for smoothness; choose based on application needs.",
    "A load cell reading jumps ±50 g. A moving average of 10 samples stabilises the display while still responding within a second.",
    [
      ["Moving average", "Average of the last N readings"],
      ["Median filter", "Removes outlier spikes"],
      ["Low-pass filter", "Allows slow changes, blocks fast noise"],
    ],
    "Remove noise sources first (wiring, grounding) before relying on software filtering.",
  ),
  "sa-temperature": M(
    "Temperature sensors: NTC thermistors (cheap, non-linear, need calibration), LM35/TMP36 (analogue, linear), DS18B20 (digital, waterproof versions), DHT11/22 (temperature and humidity), thermocouples (high temperatures with MAX6675/MAX31855 amplifiers) and RTDs (PT100, precise industrial). Placement and housing affect readings as much as the sensor itself.",
    "A cold room uses waterproof DS18B20 probes at different shelf heights, revealing uneven cooling.",
    [
      ["Thermistor", "Temperature-dependent resistor"],
      ["Thermocouple", "Two-metal junction producing voltage with temperature"],
      ["RTD", "Resistance temperature detector"],
    ],
    "Keep temperature sensors away from heat sources on the circuit board itself.",
  ),
  "sa-light": M(
    "Light sensors include LDRs (simple, slow), photodiodes and phototransistors (fast), digital lux sensors (BH1750, TSL2561, calibrated in lux), colour sensors (TCS34725) and UV sensors. Uses: automatic lighting, solar trackers, colour sorting and display brightness. Lux sensors give meaningful, comparable values.",
    "A streetlight controller uses a BH1750 to switch on below 20 lux, avoiding premature switching on cloudy afternoons.",
    [
      ["Lux", "Unit of illuminance"],
      ["Photodiode", "Diode producing current from light"],
      ["Colour sensor", "Measures red, green, blue light components"],
    ],
    "Add hysteresis to light switching so lights don't flicker at dusk.",
  ),
  "sa-distance": M(
    "Distance sensors: ultrasonic (HC-SR04, 2–400 cm, affected by soft surfaces and temperature), infrared (Sharp GP2Y, short range), time-of-flight laser (VL53L0X/VL53L1X, accurate, narrow beam), LiDAR (long range) and capacitive or inductive proximity sensors (industrial detection). Choose based on range, accuracy, beam width and surface type.",
    "A parking assistant uses ultrasonic sensors for wide coverage, while a robot arm uses a VL53L0X for precise short distances.",
    [
      ["Time of flight", "Distance from signal travel time"],
      ["Beam angle", "Width of detection zone"],
      ["Proximity sensor", "Detects nearby objects without contact"],
    ],
    "Ultrasonic distance = time × speed of sound ÷ 2; speed varies with temperature.",
  ),
  "sa-motion": M(
    "Motion sensing includes PIR sensors (detect warm moving bodies), microwave radar sensors (RCWL-0516, detect through thin materials), accelerometers and gyroscopes (MPU6050, measure tilt and rotation), vibration sensors (SW-420, piezo) and magnetometers (compass). IMUs combine several for orientation.",
    "A fall detection device for elderly people uses an accelerometer to detect sudden impacts followed by stillness.",
    [
      ["PIR", "Passive infrared motion sensor"],
      ["IMU", "Inertial measurement unit"],
      ["Gyroscope", "Measures rotation rate"],
    ],
    "PIR sensors need a warm-up period and cannot see through glass.",
  ),
  "sa-gas": M(
    "Gas sensors include MQ series (MQ-2 smoke/LPG, MQ-7 CO, MQ-135 air quality; heated, need burn-in and calibration), electrochemical sensors (accurate CO, O₂), NDIR CO₂ sensors (MH-Z19, SCD30) and particulate sensors (PMS5003 for PM2.5). Low-cost MQ sensors indicate changes but are not certified safety devices.",
    "A kitchen LPG alarm uses an MQ-2 to sound a buzzer and close a valve when gas concentration rises.",
    [
      ["PPM", "Parts per million concentration"],
      ["Burn-in", "Initial heating period for stable readings"],
      ["NDIR", "Non-dispersive infrared CO₂ sensing"],
    ],
    "Use certified detectors for life-safety applications; hobby sensors are for learning and monitoring.",
  ),
  "sa-water": M(
    "Water sensors: float switches (simple level), ultrasonic level sensors, pressure sensors (submersible level), flow meters (hall-effect pulse output), pH, TDS/EC (dissolved solids), turbidity and dissolved oxygen sensors. Water quality sensors need regular cleaning and calibration with standard solutions.",
    "A borehole system uses a pressure sensor for tank level and a flow meter to track daily water use per household.",
    [
      ["Float switch", "Switch operated by water level"],
      ["TDS", "Total dissolved solids"],
      ["Flow meter", "Measures flow rate of liquid"],
    ],
    "Calibrate pH probes with buffer solutions regularly; readings drift quickly.",
  ),
  "sa-current": M(
    "Electrical sensors: voltage dividers (DC voltage), INA219/INA226 (precise DC current and voltage via shunt), ACS712 (hall-effect current, isolated), CT clamps (AC current, non-invasive), PZEM modules (AC voltage, current, power, energy) and isolated voltage transformers for AC. Safety and isolation are critical with mains.",
    "A shop installs a PZEM-004T energy monitor to track daily kWh use and discovers a fridge consuming more than expected.",
    [
      ["Shunt resistor", "Low resistor measuring current by voltage drop"],
      ["Hall-effect sensor", "Measures magnetic field from current"],
      ["CT clamp", "Clip-on current transformer"],
    ],
    "Mains energy monitors must be installed in enclosures by qualified people.",
  ),
  "sa-position": M(
    "Position and force sensors: potentiometers (angle), rotary encoders (incremental rotation counting), absolute encoders, hall-effect sensors and magnets, limit switches, flex sensors, force-sensitive resistors (FSR) and load cells with HX711 amplifiers for weight. Encoders and limit switches are key for motor positioning.",
    "A digital market scale uses a load cell and HX711, calibrated with known weights, to weigh produce accurately.",
    [
      ["Rotary encoder", "Sensor measuring rotation steps"],
      ["Load cell", "Force sensor using strain gauges"],
      ["Limit switch", "Switch detecting end of travel"],
    ],
    "Calibrate scales with at least two known weights across the measuring range.",
  ),
  "sa-biometric": M(
    "Human-interface sensors: fingerprint modules (R307, AS608), pulse oximeters (MAX30102), heart-rate sensors, RFID/NFC readers, capacitive touch sensors, keypads and joysticks. Biometric data is sensitive personal data and must be protected; hobby health sensors are not medical devices.",
    "A school attendance system uses fingerprint scanners and stores templates securely, not raw fingerprint images.",
    [
      ["Biometric", "Measurement of human characteristics"],
      ["Capacitive touch", "Detects touch through capacitance change"],
      ["Template", "Encoded biometric data for matching"],
    ],
    "Handle biometric data under data protection rules, with consent and secure storage.",
  ),
  "sa-sound": M(
    "Sound sensors: electret microphones with amplifiers (MAX9814, KY-038 modules for threshold detection), MEMS microphones (I2S digital) and piezo elements for vibration or knocks. Sound level meters measure decibels; audio processing needs fast sampling. Simple modules detect loud events, not speech.",
    "A classroom noise monitor shows green, yellow or red LEDs based on sound level, encouraging quieter study time.",
    [
      ["Decibel (dB)", "Logarithmic unit of sound level"],
      ["MEMS microphone", "Tiny silicon microphone"],
      ["I2S", "Digital audio interface"],
    ],
    "Threshold sound modules only detect loudness; use proper microphones for audio analysis.",
  ),
  "sa-gps": M(
    "GPS modules (NEO-6M, NEO-M8N) receive satellite signals to determine latitude, longitude, altitude, speed and time, outputting NMEA sentences over UART. Libraries like TinyGPS++ parse data. GPS needs open sky; first fix may take minutes (cold start). Accuracy is typically a few metres.",
    "A boda boda tracking device sends GPS location via GSM every minute, helping owners monitor vehicles.",
    [
      ["NMEA", "Standard text format for GPS data"],
      ["Fix", "Successful position calculation"],
      ["Cold start", "First fix without saved satellite data"],
    ],
    "Test GPS modules outdoors; they rarely get a fix indoors.",
  ),
  "sa-selection": M(
    "Choosing sensors balances requirements (range, accuracy, speed), environment (temperature, water, dust), interface, power, size, cost, availability and support (libraries, documentation). Source from reputable suppliers, buy spares and prototype with modules before designing custom boards.",
    "A project compares three soil moisture sensors over a month; capacitive sensors last while resistive probes corrode.",
    [
      ["Requirements", "What the sensor must achieve"],
      ["Environmental rating", "Ability to survive conditions"],
      ["Availability", "How easily parts can be bought"],
    ],
    "Check local availability; a perfect sensor you cannot buy locally may delay your project.",
  ),
  "sa-dc-motors": M(
    "DC motor speed is roughly proportional to voltage; torque to current. Gear motors trade speed for torque. Drivers (L298N, TB6612FNG, BTS7960 for high current) provide direction via H-bridges and speed via PWM. Consider stall current, supply voltage and heat. Add capacitors across motors to reduce electrical noise.",
    "A conveyor uses a geared DC motor driven by a BTS7960, with PWM speed control adjustable by a potentiometer.",
    [
      ["H-bridge", "Circuit controlling motor direction"],
      ["Stall current", "Maximum current when blocked"],
      ["Gear ratio", "Speed reduction from gears"],
    ],
    "Choose a driver rated above the motor's stall current, not just its running current.",
  ),
  "sa-servos": M(
    "Hobby servos move to an angle based on pulse width (about 1–2 ms in a 20 ms period). Standard servos rotate about 180°; continuous rotation servos control speed instead. Torque ratings (kg·cm) determine load capacity. Servos draw high current when moving or stalled, so use separate supplies.",
    "A solar tracker uses two servos to tilt a small panel towards the brightest light, increasing energy capture.",
    [
      ["Pulse width", "Duration of control pulse setting position"],
      ["Torque", "Rotational force"],
      ["Continuous servo", "Servo rotating fully with speed control"],
    ],
    "Avoid forcing servos past their limits; stalled servos overheat and fail.",
  ),
  "sa-steppers": M(
    "Stepper motors move in fixed steps (often 200 per revolution), allowing precise positioning without feedback. Drivers (A4988, DRV8825, TMC2209) control steps and microstepping for smoother motion. Unipolar 28BYJ-48 motors with ULN2003 suit light tasks. Missed steps occur if load or speed is too high.",
    "A small CNC plotter uses NEMA 17 steppers with A4988 drivers, drawing precise shapes.",
    [
      ["Step angle", "Degrees moved per step"],
      ["Microstepping", "Dividing steps for smoother motion"],
      ["Holding torque", "Torque when stationary and energised"],
    ],
    "Set the driver current limit correctly to avoid overheating motors and drivers.",
  ),
  "sa-relays-solenoids": M(
    "Relays switch high-power loads with low-power signals and provide isolation; solid-state relays (SSRs) switch silently without moving parts. Solenoids create linear motion (locks, valves). Solenoid valves control water or gas flow. All coils need flyback diodes when driven by transistors, and contacts must be rated for the load.",
    "An irrigation system uses 12 V solenoid valves controlled by relays, opening different field zones on a schedule.",
    [
      ["SSR", "Solid-state relay"],
      ["Solenoid valve", "Electrically controlled valve"],
      ["Contact rating", "Maximum load a relay can switch"],
    ],
    "Inductive loads like motors need relays rated higher than resistive loads of the same current.",
  ),
  "sa-pumps-fans": M(
    "Pumps (DC submersible, diaphragm, AC pumps via relays), fans (DC brushless, AC) and heaters (resistive elements, PTC heaters) are common actuators. Size them for flow, pressure, airflow or heat requirements. Protect pumps from running dry, fans from blockage and heaters with thermal cut-offs.",
    "A hydroponics system uses a small DC pump on a timer and a float switch to prevent dry running.",
    [
      ["Head", "Height a pump can lift water"],
      ["CFM", "Airflow unit for fans"],
      ["Thermal cut-off", "Safety switch opening at high temperature"],
    ],
    "Never control heaters without an independent safety cut-off.",
  ),
  "sa-displays-indicators": M(
    "Output indicators communicate with users: LEDs (status colours), 7-segment displays, LCDs, OLEDs, TFTs, buzzers and speakers, and vibration motors. Good design uses clear colour meanings (green OK, red fault), readable text, meaningful sounds and minimal power use for battery devices.",
    "A water tank indicator uses green, yellow and red LEDs plus a buzzer when nearly empty, understandable without reading.",
    [
      ["Status LED", "LED showing system state"],
      ["7-segment", "Display showing digits"],
      ["Haptic feedback", "Vibration signals"],
    ],
    "Design indicators so users understand them without a manual.",
  ),
  "sa-control": M(
    "Control strategies: on/off (simple, causes oscillation), hysteresis (separate on/off thresholds reduce switching), proportional control (output proportional to error) and PID (proportional, integral and derivative terms for accurate, stable control). PID tuning balances speed, overshoot and stability.",
    "A water heater uses hysteresis: on at 55 °C, off at 60 °C. A motor speed controller uses PID to hold speed under changing loads.",
    [
      ["Setpoint", "Desired target value"],
      ["Error", "Setpoint minus measured value"],
      ["PID", "Proportional–integral–derivative control"],
    ],
    "Start PID tuning with only P, then add I and D gradually.",
  ),
  "sa-capstone": M(
    "A sense–decide–act capstone integrates sensors, controller logic and actuators to solve a real problem. Include requirements, sensor and actuator selection, wiring, control strategy, calibration, safety features, testing and documentation. Demonstrate reliability over time, not just one successful run.",
    "A team builds an automatic poultry house controller: temperature and ammonia sensors drive fans, heaters and alarms with hysteresis and fail-safes.",
    [
      ["Fail-safe", "Design that goes to a safe state on failure"],
      ["Integration", "Combining parts into one system"],
      ["Reliability test", "Long-duration testing"],
    ],
    "Plan what happens if a sensor fails; the system should default to safe behaviour.",
  ),
};
