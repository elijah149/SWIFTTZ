import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "e3-intro": M(
    "The ESP32 is a low-cost dual-core 240 MHz microcontroller with built-in Wi-Fi and Bluetooth, about 520 KB RAM, typically 4 MB flash, many GPIOs, 12-bit ADCs, touch pins, PWM, I2C, SPI and UART. It runs at 3.3 V logic. Variants include ESP32-S3 (AI acceleration, USB), ESP32-C3 (RISC-V, low cost) and ESP32-CAM.",
    "Tanzanian startups use ESP32 boards for smart meters, water monitoring and agricultural sensors because they connect directly to Wi-Fi at low cost.",
    [
      ["SoC", "System on chip combining CPU, radio and peripherals"],
      ["Dual-core", "Two processor cores"],
      ["3.3 V logic", "Signals use 3.3 V as HIGH"],
    ],
    "Never feed 5 V signals into ESP32 pins; use dividers or level shifters.",
  ),
  "e3-setup": M(
    "Add the ESP32 board package via Boards Manager using Espressif's URL, select the correct board (e.g. ESP32 Dev Module) and port, and install USB drivers (CP210x or CH340) if needed. Some boards need the BOOT button held during upload. Serial Monitor at 115200 baud shows boot messages and debugging output.",
    "An upload fails with 'Failed to connect'. Holding BOOT when 'Connecting...' appears lets the upload succeed.",
    [
      ["Boards Manager", "IDE tool for installing board support"],
      ["BOOT button", "Puts the ESP32 in download mode"],
      ["Baud rate", "Serial speed, commonly 115200"],
    ],
    "Use a short, good-quality USB cable; many upload failures come from bad cables.",
  ),
  "e3-gpio": M(
    "Not all ESP32 pins are equal: GPIO 34–39 are input-only without pull-ups; GPIO 6–11 connect to flash and must not be used; strapping pins (0, 2, 5, 12, 15) affect boot. Safe general pins include 4, 13, 14, 16–19, 21–23, 25–27, 32 and 33 (check your board). Each pin supplies limited current (aim under 20 mA).",
    "A project fails to boot when a sensor holds GPIO 12 high at startup; moving it to GPIO 27 fixes the problem.",
    [
      ["Strapping pin", "Pin read at boot to set mode"],
      ["Input-only pin", "Pin that cannot drive outputs"],
      ["Pinout", "Diagram of pin functions"],
    ],
    "Keep a pinout diagram for your exact board next to you while wiring.",
  ),
  "e3-adc": M(
    "ESP32 ADCs are 12-bit (0–4095) with attenuation settings for input ranges up to about 3.3 V. They are somewhat non-linear, especially near the ends, so calibrate or use analogReadMilliVolts(). ADC2 pins cannot be used while Wi-Fi is active; prefer ADC1 pins (GPIO 32–39). Average readings to reduce noise.",
    "A battery monitor uses a 100 kΩ/100 kΩ divider on GPIO 34 and analogReadMilliVolts() to measure a Li-ion cell accurately.",
    [
      ["Attenuation", "Setting that changes ADC input range"],
      ["ADC1 / ADC2", "Two ADC units; ADC2 conflicts with Wi-Fi"],
      ["Non-linearity", "Deviation from a straight-line response"],
    ],
    "For precise measurements, use an external ADC like ADS1115.",
  ),
  "e3-pwm": M(
    "ESP32 uses the LEDC peripheral for PWM with configurable frequency and resolution on almost any output pin. Newer Arduino cores use ledcAttach(pin, freq, resolution) and ledcWrite(pin, duty). Servos need 50 Hz; LEDs work well around 5 kHz; motors via drivers often use 1–20 kHz. Higher resolution reduces maximum frequency.",
    "An RGB LED fades smoothly using three PWM channels at 5 kHz with 8-bit resolution.",
    [
      ["LEDC", "ESP32 LED control (PWM) peripheral"],
      ["Resolution", "Number of duty levels, e.g. 8-bit = 256"],
      ["Frequency", "PWM cycles per second"],
    ],
    "Use the ESP32Servo library for servos; it handles timing for you.",
  ),
  "e3-wifi": M(
    "WiFi.begin(ssid, password) connects in station mode; WiFi.status() reports connection state; WiFi.localIP() shows the address. Access point mode creates its own network. ESP32 supports only 2.4 GHz. Handle disconnections by checking status and reconnecting. Weak signal (RSSI below about −80 dBm) causes unreliable operation.",
    "A tank monitor reconnects automatically after the router restarts because the sketch checks WiFi.status() every 30 seconds.",
    [
      ["Station mode", "ESP32 joins an existing network"],
      ["Access point mode", "ESP32 creates its own network"],
      ["RSSI", "Received signal strength"],
    ],
    "Do not hard-code credentials in shared code; use a separate secrets.h file.",
  ),
  "e3-webserver": M(
    "The ESP32 can host web pages using the WebServer or ESPAsyncWebServer library: define routes (/, /on, /off, /data) and handlers that send HTML or JSON. Pages can include buttons, forms and JavaScript fetching live data. mDNS allows access by name (esp32.local). Keep pages small because memory is limited.",
    "A greenhouse controller serves a page showing temperature and buttons to switch fans, accessible from any phone on the Wi-Fi.",
    [
      ["Route", "URL path handled by the server"],
      ["Handler", "Function responding to a request"],
      ["mDNS", "Local name resolution like esp32.local"],
    ],
    "Serve sensor data as JSON and let the browser update the page; it keeps the ESP32 code simpler.",
  ),
  "e3-http-json": M(
    "HTTPClient sends GET and POST requests to web APIs; ArduinoJson parses and builds JSON documents. Check HTTP status codes, handle timeouts and keep JSON documents sized appropriately. HTTPS requires certificates or careful configuration. APIs often need keys passed in headers or URLs.",
    "An ESP32 fetches the weather forecast for Arusha from an API and switches irrigation off if rain is expected.",
    [
      ["HTTP GET / POST", "Requests to retrieve or send data"],
      ["JSON", "Text format for structured data"],
      ["Status code", "Server response code, e.g. 200"],
    ],
    "Use the ArduinoJson Assistant website to size and generate parsing code.",
  ),
  "e3-mqtt": M(
    "MQTT is a lightweight publish/subscribe protocol ideal for IoT. Devices publish messages to topics (farm/tank1/level) via a broker (Mosquitto, HiveMQ, EMQX); dashboards and other devices subscribe. QoS levels and retained messages control delivery. PubSubClient is a common ESP32 library. Brokers should use authentication and TLS in production.",
    "Ten water tanks publish levels to an MQTT broker; a Node-RED dashboard shows all tanks and sends alerts when levels drop.",
    [
      ["Broker", "Server routing MQTT messages"],
      ["Topic", "Named channel for messages"],
      ["QoS", "Quality of service level for delivery"],
    ],
    "Design topic names carefully: location/device/measurement keeps systems organised.",
  ),
  "e3-bluetooth": M(
    "ESP32 supports Bluetooth Classic (serial-like communication with phones, audio) and Bluetooth Low Energy (BLE) for low-power data using services and characteristics. BLE suits sensors and phone apps; Classic suits continuous streams. Range is typically tens of metres. Some variants (C3, S3) support only BLE.",
    "A BLE heart-rate style sensor sends readings to a phone app every second while using little power.",
    [
      ["BLE", "Bluetooth Low Energy"],
      ["Characteristic", "BLE data value"],
      ["Pairing", "Establishing a trusted connection"],
    ],
    "Use nRF Connect app to explore and test BLE devices.",
  ),
  "e3-sleep": M(
    "Deep sleep reduces ESP32 current to microamps, waking by timer, external pin or touch. Wi-Fi uses about 100–250 mA when active, so battery devices should wake, measure, transmit quickly and sleep. RTC memory keeps small data across sleep. Board components (regulators, LEDs, USB chips) often consume more than the chip itself.",
    "A soil sensor wakes every 30 minutes, sends data in 3 seconds and sleeps, lasting months on a battery and small solar panel.",
    [
      ["Deep sleep", "Ultra-low-power state"],
      ["Wake source", "Event ending sleep"],
      ["RTC memory", "Memory kept during deep sleep"],
    ],
    "Measure real sleep current; a power LED alone can drain batteries quickly.",
  ),
  "e3-ota": M(
    "Over-the-air (OTA) updates upload new firmware via Wi-Fi without USB, essential for deployed devices. Use ArduinoOTA or HTTP OTA. Protect with passwords, verify firmware and keep a fallback. Reliability also needs watchdog timers, reconnection logic and handling of power interruptions.",
    "A company updates firmware on 50 field sensors remotely, fixing a bug without visiting each site.",
    [
      ["OTA", "Over-the-air firmware update"],
      ["Watchdog", "Timer resetting a stuck device"],
      ["Partition", "Flash memory section for firmware"],
    ],
    "Test OTA updates on one device before rolling out to all.",
  ),
  "e3-preferences": M(
    "The Preferences library stores key-value settings in flash (NVS), replacing EEPROM. Wi-Fi provisioning lets users enter credentials without reprogramming, using WiFiManager (captive portal) or BLE provisioning. This makes products usable by customers with different networks.",
    "A smart plug starts an access point on first boot; the customer enters home Wi-Fi details on a phone, and they are saved for future boots.",
    [
      ["NVS", "Non-volatile storage in flash"],
      ["Provisioning", "Configuring a device for a network"],
      ["Captive portal", "Setup page opened automatically on connection"],
    ],
    "Provide a reset button to clear saved Wi-Fi when the customer changes routers.",
  ),
  "e3-time": M(
    "ESP32 gets accurate time from internet NTP servers via configTime(), with time zone offset (East Africa Time is UTC+3). time() and localtime() provide date and time for scheduling and timestamps. Without internet, use an RTC module. Schedules compare current time with stored events.",
    "A water pump runs at 06:00 and 18:00 using NTP time, adjusting automatically after power cuts once Wi-Fi reconnects.",
    [
      ["NTP", "Network Time Protocol"],
      ["UTC offset", "Difference from Coordinated Universal Time"],
      ["Timestamp", "Recorded date and time"],
    ],
    "Use pool.ntp.org or regional NTP servers and set the offset to 3 × 3600 seconds for EAT.",
  ),
  "e3-micropython": M(
    "MicroPython runs Python on ESP32: flash its firmware with esptool, use Thonny to edit and upload, and control hardware with the machine module (Pin, PWM, ADC, I2C). The REPL allows interactive testing. It is great for rapid prototyping and teaching, though slower and more memory-hungry than C++.",
    "A teacher uses MicroPython on ESP32 so students familiar with Python can build sensor projects quickly.",
    [
      ["MicroPython", "Python for microcontrollers"],
      ["esptool", "Tool to flash ESP firmware"],
      ["REPL", "Interactive prompt"],
    ],
    "Save the main program as main.py so it runs automatically at boot.",
  ),
  "e3-buses": M(
    "ESP32 supports I2C on almost any pins (defaults 21 SDA, 22 SCL), two usable SPI buses and multiple UARTs. Many sensors, displays and SD cards use these buses. Check device voltage (3.3 V), pull-up resistors for I2C and address conflicts. Use Wire.begin(sda, scl) to set custom pins.",
    "A weather station connects BME280, OLED (I2C) and an SD card (SPI) simultaneously on one ESP32.",
    [
      ["SDA / SCL", "I2C data and clock lines"],
      ["Chip select", "SPI line selecting a device"],
      ["Pull-up", "Resistor needed on I2C lines"],
    ],
    "Run an I2C scanner to confirm every device appears before writing project code.",
  ),
  "e3-freertos": M(
    "ESP32 Arduino runs on FreeRTOS, allowing multiple tasks with priorities, possibly on different cores. xTaskCreatePinnedToCore() starts tasks; queues and semaphores share data safely; vTaskDelay() yields time. Multitasking keeps Wi-Fi, sensors and displays responsive, but shared data must be protected.",
    "One task reads sensors every second, another handles MQTT and a third updates the display, without blocking each other.",
    [
      ["Task", "Independent thread of execution"],
      ["Queue", "Safe way to pass data between tasks"],
      ["Semaphore", "Synchronisation tool for shared resources"],
    ],
    "Give each task enough stack memory; stack overflows cause random crashes.",
  ),
  "e3-weather": M(
    "A Wi-Fi weather station reads temperature, humidity, pressure and possibly rain and wind, then displays and uploads data to a dashboard or platform. Considerations: sensor housing (shade and ventilation), sampling interval, power (solar plus battery), reconnection logic and data storage.",
    "A school weather station uploads data to ThingSpeak every 10 minutes; students analyse rainfall patterns over the term.",
    [
      ["Radiation shield", "Housing protecting sensors from sun"],
      ["Dashboard", "Visual display of data"],
      ["Sampling interval", "Time between readings"],
    ],
    "Mount sensors about 1.5 m above ground in shade for meaningful air temperature.",
  ),
  "e3-irrigation": M(
    "A smart irrigation controller uses soil moisture sensors, weather data or schedules to control pumps or valves via relays. Features: thresholds with hysteresis, maximum run times, dry-run protection, manual override and remote monitoring. Water and electricity must be safely separated in enclosures.",
    "A farmer's controller waters only when soil is dry and no rain is forecast, reducing water use by 40%.",
    [
      ["Solenoid valve", "Electrically controlled valve"],
      ["Hysteresis", "Different on and off thresholds"],
      ["Dry-run protection", "Stops pump without water"],
    ],
    "Always include a maximum run time so a failed sensor cannot flood the field.",
  ),
  "e3-energy": M(
    "An energy or solar monitor measures voltage (dividers), current (INA219/INA226, ACS712, or CT clamps for AC with isolation) and calculates power and energy over time. Data shows production, consumption and battery state. Mains measurements require safe, isolated sensors and enclosure.",
    "A solar monitor logs panel output and battery voltage, showing that panels are shaded in the afternoon and need repositioning.",
    [
      ["INA219", "Current and voltage sensor IC"],
      ["CT clamp", "Current transformer for AC measurement"],
      ["Energy (Wh)", "Power integrated over time"],
    ],
    "Never connect ESP32 directly to mains; use isolated sensors.",
  ),
  "e3-dashboards": M(
    "IoT dashboards visualise data and send commands: Blynk, ThingSpeak, Node-RED, Grafana, Home Assistant, Arduino Cloud and custom web apps with Firebase or Supabase. Choose based on cost, ease of use, scalability, data ownership and offline capability. Alerts (SMS, email, WhatsApp) make dashboards actionable.",
    "A cooperative monitors milk cooler temperatures on a Node-RED dashboard and receives SMS alerts if temperature rises.",
    [
      ["Dashboard", "Visual interface for data"],
      ["Alert", "Notification when a condition occurs"],
      ["Data ownership", "Who controls and stores the data"],
    ],
    "Start with a free platform for prototypes; plan for costs as devices grow.",
  ),
  "e3-cam": M(
    "ESP32-CAM includes an OV2640 camera and microSD slot, used for streaming, photos, surveillance and simple image recognition. It needs a stable 5 V supply with enough current, a programmer (FTDI or ESP32-CAM-MB) and careful GPIO use as many pins are taken. Performance is limited, so use modest resolutions.",
    "A low-cost wildlife camera captures photos when a PIR sensor detects motion and saves them to the SD card.",
    [
      ["OV2640", "Camera sensor on ESP32-CAM"],
      ["Streaming", "Sending live video"],
      ["FTDI adapter", "USB-serial programmer"],
    ],
    "Brownouts are common; power ESP32-CAM from a solid 5 V 2 A supply.",
  ),
  "e3-security-iot": M(
    "IoT security includes changing default passwords, encrypting communication (HTTPS, MQTT over TLS), securing OTA updates, not hard-coding secrets in public code, updating firmware, minimising open ports and using secure boot and flash encryption for products. Insecure devices can be hijacked or leak data.",
    "A company enables TLS and unique device credentials on its MQTT broker after discovering unauthenticated devices could be spoofed.",
    [
      ["TLS", "Encryption for network communication"],
      ["Secure boot", "Only signed firmware can run"],
      ["Credential", "Password or key for authentication"],
    ],
    "Give each device unique credentials so one compromised device doesn't expose all.",
  ),
  "e3-deploy": M(
    "Field deployment requires robust enclosures (IP65+ outdoors), stable power (surge protection, solar sizing), good antenna placement, watchdogs and reconnection logic, remote monitoring, labelled installations and maintenance plans. Test devices for days on the bench before installation.",
    "A water monitoring device fails after rain because cable glands were not sealed. Proper IP-rated enclosures fix the next deployment.",
    [
      ["IP rating", "Protection against dust and water"],
      ["Cable gland", "Seal for cables entering enclosures"],
      ["Burn-in test", "Running a device for days before deployment"],
    ],
    "Add a status LED and remote health messages so faults can be diagnosed without opening the enclosure.",
  ),
  "e3-capstone": M(
    "An ESP32 IoT product capstone covers problem definition, hardware design, firmware, connectivity, dashboard, power, enclosure, security, testing and a business view (cost, users, maintenance). Present a working prototype with documentation and a demo.",
    "A team builds a smart water meter for hostels with ESP32, flow sensor, cloud dashboard and alerts, presenting cost per unit and installation plan.",
    [
      ["MVP", "Minimum viable product"],
      ["BOM cost", "Total cost of components"],
      ["User testing", "Testing with real users"],
    ],
    "Test with real users early; their feedback changes designs more than lab tests.",
  ),
};
