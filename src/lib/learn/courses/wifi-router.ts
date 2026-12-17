import {
  calcLab,
  chapter,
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
  slug: "wifi-router-configuration",
  app: "wifi-router",
  title: E("Wi-Fi & Router Configuration"),
  tagline: E(
    "Set up, secure and optimise home and small-office Wi-Fi: router admin, internet (WAN) setup, SSIDs and WPA3, channels and bands, DHCP, port forwarding, guest networks, parental controls, mesh and access points, MiFi and 4G/5G routers, troubleshooting and a full deployment project, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("Router basics", "beginner", [
      L(
        "wr-what",
        "What a router does",
        8,
        "A home 'router' is usually several devices in one box: modem/WAN port, router, switch, Wi-Fi access point and firewall.",
        [
          TABLE(
            ["Function", "What it does"],
            ["Modem/ONT (sometimes separate)", "Connects to the ISP line (fiber, 4G/5G, DSL)"],
            ["Router", "Connects your local network to the internet, NAT"],
            ["Switch", "LAN ports connect wired devices"],
            ["Access point", "Provides Wi-Fi"],
            ["DHCP server", "Gives devices IP addresses"],
            ["Firewall", "Blocks unsolicited inbound traffic"],
          ),
        ],
        {
          about: [
            "In Tanzania, common home internet comes from fiber (via an ONT from providers like TTCL, Zuku, Airtel, Vodacom), 4G/5G routers and MiFi devices from mobile operators.",
            "The router has a public IP (or carrier-grade NAT) on the WAN side and private IPs (e.g. 192.168.1.x) on the LAN side. NAT lets many devices share one public address.",
            "Understanding these roles helps you troubleshoot: is the problem the ISP line, the router, Wi-Fi coverage or the device?",
          ],
          steps: [
            "Identify your internet type.",
            "Find the router model and label.",
            "Identify WAN and LAN ports.",
            "Note default IP and login details from the label.",
            "Draw your home network.",
          ],
          example:
            "A small office has a TTCL fiber ONT connected to a TP-Link router's WAN port; LAN ports feed a printer and PC; Wi-Fi serves phones and laptops.",
          mistakes: [
            "Plugging the ISP cable into a LAN port.",
            "Confusing ONT with router.",
            "Not knowing where the router is.",
          ],
          practice: [
            "Photograph your router label.",
            "Draw your network diagram.",
            "List all devices connected.",
          ],
        },
        [
          Q(
            "NAT allows…",
            ["Many devices to share one public IP", "Faster cables", "Wi-Fi only", "No internet"],
            0,
            "Translation.",
          ),
          Q(
            "ISP cable goes into…",
            ["WAN port", "Any LAN port", "Power socket", "USB"],
            0,
            "Internet side.",
          ),
          Q(
            "DHCP does…",
            ["Assigns IP addresses", "Encrypts Wi-Fi", "Blocks sites", "Charges devices"],
            0,
            "Addressing.",
          ),
        ],
        matchLab(
          "Match the router function.",
          ["Router/NAT", "Switch", "Access point"],
          [
            ["Shares one internet connection with many devices", "Router/NAT"],
            ["Four yellow LAN ports for PCs", "Switch"],
            ["Broadcasts the SSID", "Access point"],
            ["Translates private to public addresses", "Router/NAT"],
            ["Connects a wired printer", "Switch"],
            ["Provides 2.4 and 5 GHz Wi-Fi", "Access point"],
          ],
          "Think: internet, wires, wireless.",
        ),
      ),
      L(
        "wr-login",
        "Logging into the router admin page",
        8,
        "Configuration happens through a web interface or app.",
        [
          UL(
            "Connect to the router by cable or Wi-Fi.",
            "Find gateway IP: commonly 192.168.0.1, 192.168.1.1, 192.168.8.1 (Huawei MiFi), 192.168.100.1 (some ONTs).",
            "Use default credentials from the label.",
            "Change the admin password immediately.",
            "Some routers use apps (Deco, Tether, AiLife).",
            "Keep firmware updated.",
          ),
        ],
        {
          about: [
            "Find the gateway on Windows with ipconfig (Default Gateway), on Linux/macOS with ip route or netstat -rn, on Android in Wi-Fi details.",
            "Default credentials (admin/admin) are public knowledge; leaving them unchanged lets anyone on the network take over the router.",
            "Some ISP routers lock certain settings; you may need the ISP or a second router.",
          ],
          steps: [
            "Connect to router.",
            "Find gateway IP.",
            "Open in browser.",
            "Log in with label credentials.",
            "Change admin password and save.",
          ],
          example:
            "A student runs ipconfig, finds 192.168.8.1, logs into the Huawei 4G router and changes the admin password from 'admin'.",
          mistakes: [
            "Leaving default admin password.",
            "Confusing Wi-Fi password with admin password.",
            "Typing https when only http works (or vice versa).",
          ],
          practice: [
            "Find your gateway IP.",
            "Log in to your router.",
            "Change the admin password.",
          ],
        },
        [
          Q(
            "Windows command to find gateway?",
            ["ipconfig", "ping", "dir", "cls"],
            0,
            "Default Gateway.",
          ),
          Q(
            "First change after login?",
            ["Admin password", "Router colour", "Time zone only", "Nothing"],
            0,
            "Security.",
          ),
          Q(
            "Huawei 4G routers often use…",
            ["192.168.8.1", "10.0.0.255", "8.8.8.8", "127.0.0.1"],
            0,
            "Default.",
          ),
        ],
        orderLab(
          "Order the steps to log in and secure the admin page.",
          [
            "Connect to the router by cable or Wi-Fi",
            "Find the default gateway IP with ipconfig",
            "Open the gateway IP in a browser",
            "Log in with credentials from the label",
            "Change the admin password",
            "Save and log in again to confirm",
          ],
          "Connect, find, open, log in, change, verify.",
        ),
      ),
      L(
        "wr-wan",
        "Internet (WAN) setup",
        9,
        "The WAN settings tell the router how to connect to your ISP.",
        [
          TABLE(
            ["Connection type", "When used", "What you need"],
            ["Dynamic IP (DHCP)", "Most fiber ONTs in router mode, cable", "Nothing; automatic"],
            ["PPPoE", "Some fiber/DSL ISPs", "Username and password from ISP"],
            ["Static IP", "Business lines", "IP, mask, gateway, DNS from ISP"],
            ["4G/5G (SIM)", "MiFi/CPE routers", "SIM card, APN settings"],
            ["Bridge mode", "ONT passes connection to your router", "Router does PPPoE/DHCP"],
          ),
        ],
        {
          about: [
            "APN (Access Point Name) settings are needed for mobile data routers; operators publish them (e.g. internet for many).",
            "Double NAT happens when both ISP device and your router do routing; it can break gaming and port forwarding. Bridge mode or DMZ solves it.",
            "WAN status pages show connection state, public IP and DNS; use them first when troubleshooting.",
          ],
          steps: [
            "Ask ISP for connection type.",
            "Open WAN/Internet settings.",
            "Enter required details.",
            "Save and reconnect.",
            "Check WAN status.",
          ],
          example:
            "A business with a static IP from its ISP enters IP, mask, gateway and DNS in the router; its CCTV can now be reached remotely.",
          mistakes: ["Wrong PPPoE credentials.", "Wrong APN.", "Double NAT without realising."],
          practice: ["Find your WAN type.", "Read WAN status.", "Explain double NAT."],
        },
        [
          Q(
            "PPPoE needs…",
            ["Username and password from ISP", "Nothing", "SIM only", "Static IP only"],
            0,
            "Authentication.",
          ),
          Q(
            "4G routers need correct…",
            ["APN", "MAC filter", "Port forward", "DMZ"],
            0,
            "Mobile data.",
          ),
          Q(
            "Double NAT can break…",
            ["Port forwarding and gaming", "Wi-Fi names", "Electricity", "Nothing"],
            0,
            "Two routers.",
          ),
        ],
        matchLab(
          "Match ISP scenario to WAN type.",
          ["Dynamic IP (DHCP)", "PPPoE", "Static IP"],
          [
            ["ISP says 'just plug in'", "Dynamic IP (DHCP)"],
            ["ISP gives username and password", "PPPoE"],
            ["ISP gives fixed IP, mask and gateway", "Static IP"],
            ["Router behind ONT in router mode", "Dynamic IP (DHCP)"],
            ["ONT in bridge mode with login details", "PPPoE"],
            ["Business line for hosting a server", "Static IP"],
          ],
          "Look at what the ISP provides.",
        ),
      ),
      L(
        "wr-ssid",
        "SSID and Wi-Fi passwords",
        8,
        "The SSID is the network name; the passphrase protects access.",
        [
          UL(
            "Choose a clear, non-personal SSID.",
            "Use WPA2-PSK (AES) or WPA3.",
            "Passphrase: 12+ characters, mixed, not easily guessed.",
            "Avoid names revealing address or identity.",
            "Hidden SSID is not real security.",
            "Change password when staff/tenants leave.",
          ),
        ],
        {
          about: [
            "Strong passphrases can be memorable phrases: e.g. 'Chai-Na-Maandazi-2026!' is long and hard to brute force.",
            "WEP and WPA (TKIP) are broken; never use them.",
            "Separate SSIDs or a guest network can keep visitors off the main network.",
          ],
          steps: [
            "Open wireless settings.",
            "Set SSID.",
            "Choose WPA2/WPA3.",
            "Set strong passphrase.",
            "Reconnect devices.",
          ],
          example:
            "A café uses 'CafeGuest' with a weekly-changing password printed on receipts and a separate staff network for the POS.",
          mistakes: [
            "Using phone numbers as passwords.",
            "WEP security.",
            "Never changing passwords.",
          ],
          practice: ["Create a strong passphrase.", "Rename your SSID.", "Check security mode."],
        },
        [
          Q("Best Wi-Fi security?", ["WPA3 or WPA2-AES", "WEP", "Open", "WPA-TKIP"], 0, "Modern."),
          Q(
            "Hidden SSID provides…",
            ["Little real security", "Full security", "Faster speeds", "Encryption"],
            0,
            "Discoverable.",
          ),
          Q(
            "Good passphrase length?",
            ["12+ characters", "4 digits", "Phone number", "Name"],
            0,
            "Strength.",
          ),
        ],
        writeLab(
          "Write a strong but memorable Wi-Fi passphrase (no spaces) and a one-line SSID name that does not reveal personal info. Put the SSID on line 1 and the passphrase on line 2.",
          [
            { type: "count", pattern: "[A-Z]", min: 1, label: "Contains an uppercase letter" },
            { type: "count", pattern: "\\d", min: 1, label: "Contains a digit" },
            { type: "count", pattern: "[^A-Za-z0-9\\s]", min: 1, label: "Contains a symbol" },
            {
              type: "none",
              words: ["password", "12345678", "admin", "qwerty"],
              label: "No common weak words",
            },
            { type: "minWords", n: 2, label: "Two lines (SSID and passphrase)" },
          ],
          "Long phrase + numbers + symbol, SSID without names/addresses.",
          { rows: 3, example: "BlueMango_Home\nChai-Na-Maandazi-2026!" },
        ),
      ),
      L(
        "wr-bands",
        "2.4 GHz vs 5 GHz vs 6 GHz",
        9,
        "Wi-Fi bands trade range for speed.",
        [
          TABLE(
            ["Band", "Range", "Speed", "Interference"],
            ["2.4 GHz", "Longest, walls OK", "Lower", "High (neighbours, Bluetooth, microwaves)"],
            ["5 GHz", "Medium", "High", "Lower, more channels"],
            ["6 GHz (Wi-Fi 6E/7)", "Shortest", "Highest", "Very low, needs new devices"],
          ),
        ],
        {
          about: [
            "IoT devices (smart plugs, ESP32) often support only 2.4 GHz; keep 2.4 GHz enabled for them.",
            "Band steering uses one SSID and moves capable devices to 5 GHz; sometimes separate SSIDs help troubleshooting.",
            "Concrete walls common in Tanzanian buildings absorb 5 GHz strongly; access points per floor/room may be needed.",
          ],
          steps: [
            "Check device capabilities.",
            "Enable both bands.",
            "Decide band steering or separate SSIDs.",
            "Test speeds in rooms.",
            "Place APs accordingly.",
          ],
          example:
            "A family gets 150 Mbps on 5 GHz in the lounge but only 2.4 GHz works in the back bedroom behind two concrete walls; an extra AP solves it.",
          mistakes: [
            "Disabling 2.4 GHz with IoT devices.",
            "Expecting 5 GHz through many walls.",
            "Ignoring interference.",
          ],
          practice: [
            "Measure speed on each band in 3 rooms.",
            "List device band support.",
            "Enable band steering.",
          ],
        },
        [
          Q("Best range?", ["2.4 GHz", "5 GHz", "6 GHz", "All equal"], 0, "Lower frequency."),
          Q("ESP32 Wi-Fi supports…", ["2.4 GHz", "5 GHz only", "6 GHz", "None"], 0, "IoT."),
          Q(
            "Band steering…",
            [
              "Moves capable devices to 5 GHz",
              "Turns off Wi-Fi",
              "Changes passwords",
              "Blocks IoT",
            ],
            0,
            "One SSID.",
          ),
        ],
        matchLab(
          "Choose the best band.",
          ["2.4 GHz", "5 GHz"],
          [
            ["Smart plug far from router", "2.4 GHz"],
            ["4K streaming in same room as router", "5 GHz"],
            ["ESP32 sensor", "2.4 GHz"],
            ["Laptop video calls near the AP", "5 GHz"],
            ["Camera behind two concrete walls", "2.4 GHz"],
            ["Large file transfer at close range", "5 GHz"],
          ],
          "Range vs speed.",
        ),
      ),
      L(
        "wr-standards",
        "Wi-Fi standards and speeds",
        8,
        "Wi-Fi generations determine maximum speeds and features.",
        [
          TABLE(
            ["Generation", "Standard", "Notes"],
            ["Wi-Fi 4", "802.11n", "2.4/5 GHz, older devices"],
            ["Wi-Fi 5", "802.11ac", "5 GHz, common"],
            ["Wi-Fi 6/6E", "802.11ax", "Better with many devices, 6E adds 6 GHz"],
            ["Wi-Fi 7", "802.11be", "Very high speed, multi-link"],
          ),
        ],
        {
          about: [
            "Advertised speeds (AX3000 etc.) are totals across bands under ideal conditions; real throughput is often 40–60% of link rate.",
            "Your internet plan often limits speed more than Wi-Fi: a 20 Mbps plan won't get faster with a Wi-Fi 7 router.",
            "Wi-Fi 6 improves efficiency in busy places (hostels, offices) through OFDMA and target wake time.",
          ],
          steps: [
            "Check router and device standards.",
            "Compare to internet plan.",
            "Measure real speeds.",
            "Upgrade where it matters.",
            "Consider client count.",
          ],
          example:
            "A hostel with 60 students upgrades to Wi-Fi 6 APs; the internet plan stays the same, but latency and fairness improve.",
          mistakes: [
            "Believing box speeds.",
            "Upgrading router when plan is the bottleneck.",
            "Ignoring device capabilities.",
          ],
          practice: [
            "Identify standards of your devices.",
            "Run speed tests.",
            "Compare Wi-Fi link rate vs real throughput.",
          ],
        },
        [
          Q("Wi-Fi 6 standard?", ["802.11ax", "802.11n", "802.11ac", "802.11b"], 0, "Generation."),
          Q(
            "Real throughput is often…",
            ["40–60% of link rate", "100%", "200%", "1%"],
            0,
            "Overhead.",
          ),
          Q(
            "A 20 Mbps plan with Wi-Fi 7 router gives internet speed of…",
            ["About 20 Mbps max", "5 Gbps", "Unlimited", "1 Gbps"],
            0,
            "Plan limit.",
          ),
        ],
        calcLab(
          "Throughput estimates.",
          [
            { label: "Link rate 866 Mbps × 50% real (Mbps)", answer: 433, tol: 0, unit: "Mbps" },
            {
              label: "Time to download 2 GB at 20 Mbps (min)",
              answer: 13.33,
              tol: 0.003,
              unit: "min",
            },
            { label: "Same at 100 Mbps (min)", answer: 2.667, tol: 0.003, unit: "min" },
          ],
          "866 × 0.5; 16,000 Mb/20/60; 16,000/100/60.",
        ),
      ),
      L(
        "wr-placement",
        "Router placement and coverage",
        8,
        "Where you put the router matters as much as which router you buy.",
        [
          UL(
            "Central, elevated location.",
            "Avoid enclosed cabinets and metal.",
            "Away from microwaves and thick walls.",
            "Antennas: mix vertical and horizontal.",
            "Use signal apps to map coverage.",
            "Add APs/mesh for large or multi-floor buildings.",
          ),
        ],
        {
          about: [
            "Signal strength (RSSI): −30 to −60 dBm excellent/good, −67 dBm good for video, −70 to −80 dBm weak, below −80 dBm unusable.",
            "Each concrete wall can reduce signal by 10–15 dB.",
            "Mapping signal room by room with apps (WiFi Analyzer) guides placement.",
          ],
          steps: [
            "Choose central location.",
            "Elevate router.",
            "Map signal.",
            "Adjust antennas.",
            "Add APs where weak.",
          ],
          example:
            "Moving a router from a cupboard in the corner to a shelf in the hallway raises bedroom signal from −78 dBm to −62 dBm.",
          mistakes: ["Router in cupboard.", "Router on the floor.", "Behind TV/metal."],
          practice: [
            "Map signal in your home.",
            "Move router and remeasure.",
            "Identify dead zones.",
          ],
        },
        [
          Q(
            "Good signal for video calls?",
            ["About −67 dBm or better", "−90 dBm", "−100 dBm", "0 dBm"],
            0,
            "RSSI.",
          ),
          Q("Concrete wall loss?", ["~10–15 dB", "0 dB", "100 dB", "1 dB"], 0, "Attenuation."),
          Q(
            "Best router location?",
            ["Central and elevated", "In a metal cabinet", "On the floor", "Behind the fridge"],
            0,
            "Coverage.",
          ),
        ],
        calcLab(
          "Signal budget.",
          [
            {
              label: "−45 dBm at router, through 2 walls of 12 dB (dBm)",
              answer: -69,
              tol: 0,
              unit: "dBm",
            },
            { label: "Through 3 walls (dBm)", answer: -81, tol: 0, unit: "dBm" },
            { label: "dB improvement from −78 to −62", answer: 16, tol: 0, unit: "dB" },
          ],
          "−45 − 24; −45 − 36; 78 − 62.",
        ),
      ),
      L(
        "wr-hotspot",
        "Phone hotspots and tethering",
        7,
        "A smartphone can share mobile data as a Wi-Fi hotspot, a handy backup when the main internet fails.",
        [
          UL(
            "Enable hotspot in phone settings.",
            "Set a strong password and WPA2/WPA3.",
            "Limit connected devices.",
            "USB tethering is faster and saves battery.",
            "Watch data usage and battery heat.",
            "Turn off when not needed.",
          ),
        ],
        {
          about: [
            "Hotspots drain the battery quickly and heat the phone; keep it plugged in and ventilated for long sessions.",
            "Laptops can consume large data via updates and cloud sync; set the hotspot as a metered connection in Windows.",
            "Some data bundles restrict tethering or have separate limits; check with your operator.",
          ],
          steps: [
            "Enable hotspot.",
            "Set name/password.",
            "Connect devices.",
            "Set metered connection.",
            "Monitor data and battery.",
          ],
          example:
            "During a fiber outage, a freelancer uses USB tethering from her phone, sets Windows to metered, and completes a client call using only 600 MB.",
          mistakes: [
            "Open hotspots.",
            "Letting laptops update over hotspot.",
            "Overheating phones.",
          ],
          practice: [
            "Set up a secure hotspot.",
            "Mark a connection as metered.",
            "Measure data used in one hour.",
          ],
        },
        [
          Q(
            "Metered connection setting helps…",
            ["Stop big background downloads", "Increase speed", "Charge the phone", "Nothing"],
            0,
            "Data saving.",
          ),
          Q(
            "USB tethering compared with Wi-Fi hotspot…",
            ["Often faster and saves battery", "Always slower", "Needs no phone", "Is illegal"],
            0,
            "Wired link.",
          ),
          Q(
            "Hotspot security?",
            ["WPA2/WPA3 with strong password", "Open", "WEP", "No password"],
            0,
            "Protect data.",
          ),
        ],
        calcLab(
          "Hotspot data budget (5 GB bundle).",
          [
            { label: "Video call 1 GB/h for 2 h (GB)", answer: 2, tol: 0, unit: "GB" },
            { label: "Remaining after 2 h of calls (GB)", answer: 3, tol: 0, unit: "GB" },
            {
              label: "Hours of browsing at 150 MB/h with remainder",
              answer: 20,
              tol: 0,
              unit: "h",
            },
          ],
          "1 × 2; 5 − 2; 3000/150.",
        ),
      ),
    ]),
    chapter("Configuration and security", "intermediate", [
      L(
        "wr-dhcp",
        "DHCP and IP address management",
        9,
        "DHCP automatically gives devices IP addresses, gateway and DNS.",
        [
          UL(
            "DHCP pool range (e.g. 192.168.1.100–199).",
            "Lease time (hours/days).",
            "Reservations (static leases) by MAC address.",
            "Static IPs outside pool for printers/servers.",
            "DNS servers handed to clients.",
            "Client list shows connected devices.",
          ),
        ],
        {
          about: [
            "Reservations keep printers, cameras and NVRs on fixed IPs while still managed centrally.",
            "Pool exhaustion happens in busy places (hostels) with long leases; shorten lease time or enlarge the subnet.",
            "Two DHCP servers on one network cause conflicts; disable DHCP on secondary routers used as APs.",
          ],
          steps: [
            "Open DHCP settings.",
            "Set pool range.",
            "Set lease time.",
            "Add reservations.",
            "Review client list.",
          ],
          example:
            "An office printer keeps changing IP and PCs lose it; a DHCP reservation fixes the address permanently.",
          mistakes: [
            "Two DHCP servers.",
            "Static IP inside pool (conflicts).",
            "Too small pool for many users.",
          ],
          practice: ["Reserve an IP for a device.", "Calculate pool size.", "Check client list."],
        },
        [
          Q(
            "Reservation is based on…",
            ["MAC address", "Device colour", "SSID", "Password"],
            0,
            "Hardware ID.",
          ),
          Q(
            "Secondary router used as AP should…",
            ["Have DHCP disabled", "Run DHCP too", "Use WAN port", "Be off"],
            0,
            "Avoid conflicts.",
          ),
          Q(
            "Static IPs should be…",
            ["Outside the DHCP pool", "Inside the pool", "Random", "Same as gateway"],
            0,
            "Avoid conflicts.",
          ),
        ],
        calcLab(
          "DHCP pool sizing.",
          [
            { label: "Pool 192.168.1.100–199: number of addresses", answer: 100, tol: 0, unit: "" },
            {
              label: "Hostel: 60 students × 2 devices + 10 staff (devices)",
              answer: 130,
              tol: 0,
              unit: "",
            },
            { label: "Shortage if pool unchanged", answer: 30, tol: 0, unit: "" },
          ],
          "199 − 100 + 1; 120 + 10; 130 − 100.",
        ),
      ),
      L(
        "wr-dns",
        "DNS settings",
        8,
        "DNS turns names (google.com) into IP addresses. DNS choice affects speed, reliability and filtering.",
        [
          UL(
            "ISP DNS (default).",
            "Public DNS: 1.1.1.1 (Cloudflare), 8.8.8.8 (Google), 9.9.9.9 (Quad9).",
            "Family filtering DNS (1.1.1.3, OpenDNS FamilyShield).",
            "Set on router to apply to all devices.",
            "Local DNS names for devices on some routers.",
            "Use nslookup to test.",
          ),
        ],
        {
          about: [
            "If websites don't load but ping to 8.8.8.8 works, DNS is likely the problem.",
            "Filtering DNS blocks malware or adult sites network-wide, a simple form of parental control.",
            "DNS changes may take time due to caching; restart devices or flush cache.",
          ],
          steps: [
            "Open WAN/DHCP DNS settings.",
            "Enter primary and secondary DNS.",
            "Save.",
            "Test with nslookup.",
            "Verify browsing.",
          ],
          example:
            "A school sets DNS to a family filtering service on its router, blocking inappropriate sites on all student devices.",
          mistakes: ["Only one DNS server.", "Typos in IPs.", "Not testing."],
          practice: ["Run nslookup google.com.", "Change router DNS.", "Test filtering DNS."],
        },
        [
          Q(
            "DNS translates…",
            ["Names to IP addresses", "IP to MAC", "Wi-Fi to cable", "Passwords"],
            0,
            "Lookup.",
          ),
          Q(
            "Websites fail but ping 8.8.8.8 works → likely…",
            ["DNS problem", "Cable cut", "Power off", "Router broken"],
            0,
            "Isolation.",
          ),
          Q(
            "Cloudflare DNS?",
            ["1.1.1.1", "192.168.1.1", "10.0.0.1", "127.0.0.1"],
            0,
            "Public DNS.",
          ),
        ],
        matchLab(
          "Match DNS to purpose.",
          ["General public DNS", "Family filtering", "Local/ISP default"],
          [
            ["8.8.8.8", "General public DNS"],
            ["1.1.1.3", "Family filtering"],
            ["Automatically from ISP", "Local/ISP default"],
            ["1.1.1.1", "General public DNS"],
            ["OpenDNS FamilyShield", "Family filtering"],
            ["Router's own IP as DNS", "Local/ISP default"],
          ],
          "Filtering vs general vs default.",
        ),
      ),
      L(
        "wr-security",
        "Router security hardening",
        10,
        "Routers are prime targets. Hardening prevents takeover and spying.",
        [
          UL(
            "Change admin password; use HTTPS admin if available.",
            "Update firmware.",
            "Disable WPS (PIN vulnerabilities).",
            "Disable remote management unless needed.",
            "Disable UPnP if not needed.",
            "WPA3/WPA2-AES with strong passphrase.",
          ),
        ],
        {
          about: [
            "Compromised routers can redirect DNS to fake banking sites, join botnets or spy on traffic.",
            "WPS PIN can be brute-forced; disabling it closes an easy door.",
            "Check connected devices regularly for unknown entries.",
          ],
          steps: [
            "Update firmware.",
            "Change admin credentials.",
            "Disable WPS/remote admin/UPnP.",
            "Set strong Wi-Fi security.",
            "Review devices monthly.",
          ],
          example:
            "A small shop finds its router DNS changed to an unknown server after an attack; resetting, updating firmware and changing passwords restores safety.",
          mistakes: [
            "Old firmware.",
            "WPS enabled.",
            "Remote admin exposed with default password.",
          ],
          practice: [
            "Apply all hardening steps to your router.",
            "Check firmware version.",
            "Make a security checklist.",
          ],
        },
        [
          Q(
            "WPS should usually be…",
            ["Disabled", "Always on", "Public", "Shared"],
            0,
            "Vulnerable.",
          ),
          Q(
            "Hijacked router may change…",
            ["DNS settings", "Your phone screen", "Electricity", "Nothing"],
            0,
            "Redirect.",
          ),
          Q(
            "Remote management should be…",
            ["Disabled unless needed and secured", "Always on", "Default password", "Public"],
            0,
            "Exposure.",
          ),
        ],
        orderLab(
          "Order router hardening steps.",
          [
            "Log in and change the admin password",
            "Update the firmware",
            "Set WPA2/WPA3 with a strong passphrase",
            "Disable WPS",
            "Disable remote management and unneeded UPnP",
            "Review the connected devices list",
          ],
          "Credentials first, then patches, then settings.",
        ),
      ),
      L(
        "wr-guest",
        "Guest networks",
        7,
        "Guest networks give visitors internet access without access to your devices.",
        [
          UL(
            "Separate SSID and password.",
            "Client isolation: guests can't see each other.",
            "No access to LAN devices.",
            "Bandwidth limits for guests.",
            "Time schedules (e.g. business hours).",
            "Captive portals for businesses (vouchers).",
          ),
        ],
        {
          about: [
            "Businesses (cafés, hotels) often use voucher systems (hotspot software) to control usage and sell access.",
            "IoT devices can also go on a guest/IoT network to isolate them from computers.",
            "Rotate guest passwords regularly.",
          ],
          steps: [
            "Enable guest network.",
            "Set SSID/password.",
            "Enable isolation.",
            "Set limits/schedules.",
            "Test from a phone.",
          ],
          example:
            "A guesthouse sets a guest network limited to 5 Mbps per user with client isolation, while staff use the main network for booking systems.",
          mistakes: [
            "Giving guests main Wi-Fi.",
            "No isolation.",
            "Never changing guest password.",
          ],
          practice: ["Enable guest Wi-Fi.", "Test isolation.", "Set a bandwidth limit."],
        },
        [
          Q(
            "Client isolation means…",
            [
              "Guests can't see each other",
              "Guests get faster speeds",
              "No internet",
              "Main network shared",
            ],
            0,
            "Separation.",
          ),
          Q(
            "Guest networks protect…",
            ["Your private devices", "Electricity", "Nothing", "Only guests"],
            0,
            "Isolation.",
          ),
          Q(
            "Voucher systems are used by…",
            ["Cafés/hotels to control access", "Homes only", "Nobody", "ISPs only"],
            0,
            "Business.",
          ),
        ],
        calcLab(
          "Guest bandwidth (40 Mbps line).",
          [
            {
              label: "Reserve 40% for staff: guest share (Mbps)",
              answer: 24,
              tol: 0,
              unit: "Mbps",
            },
            { label: "Per guest limit for 8 guests (Mbps)", answer: 3, tol: 0, unit: "Mbps" },
            { label: "Guests possible at 2 Mbps each", answer: 12, tol: 0, unit: "" },
          ],
          "40 × 0.6; 24/8; 24/2.",
        ),
      ),
      L(
        "wr-port-forward",
        "Port forwarding, DMZ and UPnP",
        9,
        "Port forwarding lets outside users reach a service inside your network, such as a CCTV recorder or game server.",
        [
          UL(
            "Public IP:port → private IP:port mapping.",
            "Needs a fixed internal IP (reservation).",
            "Needs a public IP (not CGNAT).",
            "DMZ exposes one device fully (risky).",
            "UPnP lets apps open ports automatically (convenient but risky).",
            "Prefer VPN or cloud P2P for remote access.",
          ),
        ],
        {
          about: [
            "Many mobile and some fiber connections use CGNAT; the router's WAN IP is private (100.64.x.x), so port forwarding won't work. Ask ISP for a public IP or use cloud services/VPN.",
            "Expose only necessary ports and keep the device patched; exposed cameras and NVRs are frequently hacked.",
            "Test with an external port check from mobile data, not from inside the LAN.",
          ],
          steps: [
            "Reserve internal IP.",
            "Check WAN IP is public.",
            "Create forwarding rule.",
            "Secure the device.",
            "Test externally.",
          ],
          example:
            "A shop's NVR at 192.168.1.50 is forwarded on port 8000; the owner later switches to the vendor's cloud app and closes the port for better security.",
          mistakes: [
            "Forwarding to DHCP-changing IPs.",
            "Using DMZ unnecessarily.",
            "Not realising CGNAT blocks access.",
          ],
          practice: [
            "Check if your WAN IP is public.",
            "Create a test forward.",
            "List safer remote access options.",
          ],
        },
        [
          Q(
            "CGNAT address range example?",
            ["100.64.x.x", "192.168.1.x", "8.8.8.8", "1.1.1.1"],
            0,
            "Carrier NAT.",
          ),
          Q(
            "Safer remote access?",
            ["VPN or vendor cloud", "DMZ", "Open all ports", "Default passwords"],
            0,
            "Security.",
          ),
          Q(
            "Port forwards need…",
            ["Fixed internal IP", "Random IP", "No IP", "Guest network"],
            0,
            "Reservation.",
          ),
        ],
        matchLab(
          "Will port forwarding work?",
          ["Works", "Won't work"],
          [
            ["WAN IP 41.x.x.x public, rule to reserved IP", "Works"],
            ["WAN IP 100.72.5.9", "Won't work"],
            ["Rule points to IP that DHCP changed", "Won't work"],
            ["Static business IP with correct rule", "Works"],
            ["Double NAT without forwarding on first router", "Won't work"],
            ["Bridge mode ONT, router has public IP", "Works"],
          ],
          "Public IP + correct path.",
        ),
      ),
      L(
        "wr-vpn",
        "VPNs and secure remote access",
        8,
        "VPNs encrypt traffic and let you reach your home or office network securely from anywhere.",
        [
          UL(
            "Router-based VPN servers (WireGuard, OpenVPN) on some models.",
            "Mesh VPNs (Tailscale, ZeroTier) work even behind CGNAT.",
            "Commercial VPNs protect privacy on public Wi-Fi.",
            "VPNs add some latency and overhead.",
            "Use strong keys and keep software updated.",
            "Prefer VPN over port forwarding for cameras and servers.",
          ),
        ],
        {
          about: [
            "WireGuard is modern, fast and simple; many routers and Linux systems support it.",
            "Mesh VPNs create a private network across devices without opening ports, ideal when ISPs use CGNAT.",
            "On public hotspots (cafés, airports), a VPN prevents others on the network from snooping on unencrypted traffic.",
          ],
          steps: [
            "Choose VPN type.",
            "Install/enable server or mesh client.",
            "Create keys/users.",
            "Connect clients.",
            "Test access and speed.",
          ],
          example:
            "A technician uses Tailscale to manage a client's NVR behind 4G CGNAT without any port forwarding.",
          mistakes: [
            "Open ports instead of VPN.",
            "Weak shared credentials.",
            "Forgetting to update VPN software.",
          ],
          practice: [
            "Install a mesh VPN on two devices.",
            "Measure latency with and without VPN.",
            "Explain VPN vs port forwarding.",
          ],
        },
        [
          Q(
            "Works behind CGNAT without port forwarding?",
            ["Mesh VPN like Tailscale/ZeroTier", "DMZ", "UPnP", "WPS"],
            0,
            "Outbound tunnels.",
          ),
          Q("Modern fast VPN protocol?", ["WireGuard", "WEP", "Telnet", "FTP"], 0, "Modern."),
          Q(
            "VPN on public Wi-Fi…",
            ["Protects traffic from snooping", "Slows to zero", "Is illegal", "Does nothing"],
            0,
            "Encryption.",
          ),
        ],
        calcLab(
          "VPN overhead.",
          [
            {
              label: "100 Mbps line with 8% overhead: usable (Mbps)",
              answer: 92,
              tol: 0,
              unit: "Mbps",
            },
            { label: "Latency 35 ms + 20 ms VPN hop (ms)", answer: 55, tol: 0, unit: "ms" },
            { label: "Increase in latency (%)", answer: 57.14, tol: 0.003, unit: "%" },
          ],
          "100 × 0.92; 35 + 20; 20/35.",
        ),
      ),
      L(
        "wr-parental",
        "Parental controls and access schedules",
        7,
        "Routers can limit when and what devices access online.",
        [
          UL(
            "Schedules per device (e.g. no internet after 22:00).",
            "Website/category blocking.",
            "Filtering DNS.",
            "Per-device pause buttons in apps.",
            "Usage reports.",
            "Combine with device-level controls.",
          ),
        ],
        {
          about: [
            "Router controls work by device MAC; random MAC features on phones may bypass rules unless disabled for the home network.",
            "Filtering is helpful but not perfect; conversation and education matter.",
            "Businesses also use schedules to block non-work sites or limit staff Wi-Fi hours.",
          ],
          steps: [
            "Identify devices.",
            "Create profiles.",
            "Set schedules and filters.",
            "Test.",
            "Review reports.",
          ],
          example:
            "A parent sets homework hours 18:00–20:00 blocking social media and games on the children's tablets.",
          mistakes: ["Ignoring random MACs.", "Only relying on blocking.", "No review."],
          practice: ["Create a schedule.", "Block a category.", "Test with a device."],
        },
        [
          Q(
            "Router controls identify devices by…",
            ["MAC address", "Owner name", "Colour", "Battery"],
            0,
            "Hardware.",
          ),
          Q(
            "Random MAC can…",
            ["Bypass device rules", "Improve speed", "Fix DNS", "Nothing"],
            0,
            "Privacy feature.",
          ),
          Q(
            "Filtering is…",
            ["Helpful but not perfect", "Perfect", "Illegal", "Useless"],
            0,
            "Combine methods.",
          ),
        ],
        calcLab(
          "Screen time schedule.",
          [
            { label: "Allowed 16:00–21:30 daily: hours", answer: 5.5, tol: 0, unit: "h" },
            { label: "Weekly hours (7 days)", answer: 38.5, tol: 0, unit: "h" },
            { label: "If weekends add 2 h/day: weekly total", answer: 42.5, tol: 0, unit: "h" },
          ],
          "5.5; × 7; + 4.",
        ),
      ),
      L(
        "wr-qos",
        "QoS and bandwidth management",
        8,
        "Quality of Service prioritises important traffic when the line is busy.",
        [
          UL(
            "Prioritise video calls and VoIP.",
            "Limit heavy downloaders.",
            "Per-device bandwidth limits.",
            "Application-based QoS on some routers.",
            "Set QoS to ~85–90% of real line speed.",
            "Monitor usage stats.",
          ),
        ],
        {
          about: [
            "QoS works best when its limit is slightly below the actual line speed, so the router controls the queue rather than the ISP.",
            "Bufferbloat (high latency under load) ruins calls; smart queue management (SQM) fixes it on supported routers.",
            "Mobile data plans also benefit from limiting background updates.",
          ],
          steps: [
            "Measure line speed.",
            "Set QoS limits.",
            "Prioritise devices/apps.",
            "Test calls under load.",
            "Adjust.",
          ],
          example:
            "An office prioritises Zoom traffic; video calls stay clear even while staff download large files.",
          mistakes: ["QoS limit above line speed.", "No measurement.", "Prioritising everything."],
          practice: ["Measure speed.", "Set QoS at 90%.", "Test latency under load."],
        },
        [
          Q(
            "QoS limit should be…",
            ["~85–90% of real speed", "200%", "Unlimited", "10%"],
            0,
            "Control queue.",
          ),
          Q(
            "Bufferbloat causes…",
            ["High latency under load", "Low power", "Good calls", "Nothing"],
            0,
            "Queues.",
          ),
          Q(
            "Prioritise…",
            ["Calls and VoIP", "Everything equally", "Downloads first", "Nothing"],
            0,
            "Real-time.",
          ),
        ],
        calcLab(
          "QoS settings (measured 50 Mbps down, 20 up).",
          [
            { label: "Download limit at 90% (Mbps)", answer: 45, tol: 0, unit: "Mbps" },
            { label: "Upload limit at 90% (Mbps)", answer: 18, tol: 0, unit: "Mbps" },
            { label: "Reserve 3 Mbps up per video call: max calls", answer: 6, tol: 0, unit: "" },
          ],
          "× 0.9; × 0.9; 18/3.",
        ),
      ),
    ]),
    chapter("Advanced setups and troubleshooting", "advanced", [
      L(
        "wr-mesh",
        "Mesh systems, extenders and access points",
        9,
        "Large or multi-floor buildings need more than one Wi-Fi radio.",
        [
          TABLE(
            ["Option", "Pros", "Cons"],
            ["Range extender", "Cheap, easy", "Halves speed if wireless, separate SSID sometimes"],
            ["Mesh system", "Seamless roaming, app setup", "Costlier; wireless backhaul limits"],
            ["Wired access points", "Best performance", "Needs Ethernet cabling"],
            ["Powerline adapters", "Uses electrical wiring", "Variable quality"],
          ),
        ],
        {
          about: [
            "Wired backhaul (Ethernet between nodes) gives mesh systems full speed; wireless backhaul consumes airtime.",
            "Place mesh nodes where they still receive good signal (around −65 dBm) from the main node.",
            "Same SSID and password on APs allows roaming; different channels avoid interference.",
          ],
          steps: [
            "Map dead zones.",
            "Choose solution.",
            "Place nodes.",
            "Configure SSID/channels.",
            "Test roaming and speed.",
          ],
          example:
            "A two-storey house uses a 3-node mesh with Ethernet backhaul to the upstairs node; speeds are consistent in all rooms.",
          mistakes: [
            "Placing extenders in dead zones.",
            "Different SSIDs causing manual switching.",
            "Same channel on all APs.",
          ],
          practice: ["Plan node placement.", "Compare costs.", "Test roaming."],
        },
        [
          Q(
            "Best backhaul?",
            ["Wired Ethernet", "Wireless through 4 walls", "None", "Bluetooth"],
            0,
            "Full speed.",
          ),
          Q(
            "Extender placement?",
            ["Where signal is still good", "In the dead zone", "Outside", "In a drawer"],
            0,
            "Relay.",
          ),
          Q(
            "Same SSID on APs allows…",
            ["Roaming", "Hacking", "Slower Wi-Fi", "Nothing"],
            0,
            "Seamless.",
          ),
        ],
        matchLab(
          "Pick the solution.",
          ["Wired access point", "Mesh system", "Range extender"],
          [
            ["Office with Ethernet in every room", "Wired access point"],
            ["Large rented house, no cabling allowed", "Mesh system"],
            ["One weak bedroom on a tight budget", "Range extender"],
            ["School block with network cabling", "Wired access point"],
            ["Family wanting app control and seamless roaming", "Mesh system"],
            ["Quick fix for a single back room", "Range extender"],
          ],
          "Cables available? Budget? Size?",
        ),
      ),
      L(
        "wr-channels",
        "Channels and interference",
        9,
        "Choosing channels well reduces interference from neighbours.",
        [
          UL(
            "2.4 GHz: use only 1, 6 or 11 (20 MHz).",
            "5 GHz: many channels; DFS channels may pause for radar.",
            "Channel width: 20/40/80/160 MHz.",
            "Narrower width in crowded areas.",
            "Use Wi-Fi analyzer apps.",
            "Auto channel may not always choose best.",
          ),
        ],
        {
          about: [
            "Overlapping 2.4 GHz channels (e.g. 3 or 8) interfere with two neighbours instead of sharing cleanly.",
            "In apartments with many networks, 20 MHz on 2.4 GHz and 40/80 MHz on 5 GHz balance speed and reliability.",
            "Interference sources: microwaves, Bluetooth, baby monitors, cordless phones.",
          ],
          steps: [
            "Scan with analyzer.",
            "Choose least busy channel.",
            "Set width.",
            "Test stability.",
            "Re-check periodically.",
          ],
          example:
            "An apartment block analysis shows 14 networks on channel 6; switching to 11 with 20 MHz width reduces dropouts.",
          mistakes: [
            "Using channels 3, 4, 8, 9.",
            "40 MHz on 2.4 GHz in crowded areas.",
            "Never scanning.",
          ],
          practice: ["Scan your area.", "Choose channels.", "Compare speeds before/after."],
        },
        [
          Q(
            "Non-overlapping 2.4 GHz channels?",
            ["1, 6, 11", "2, 7, 12", "3, 8, 13", "All"],
            0,
            "Spacing.",
          ),
          Q(
            "DFS channels may…",
            ["Pause for radar detection", "Be faster always", "Not exist", "Use 2.4 GHz"],
            0,
            "Regulation.",
          ),
          Q(
            "Crowded area 2.4 GHz width?",
            ["20 MHz", "160 MHz", "80 MHz", "320 MHz"],
            0,
            "Reduce overlap.",
          ),
        ],
        calcLab(
          "Channel planning (2.4 GHz centre = 2407 + 5 × channel MHz).",
          [
            { label: "Channel 1 centre (MHz)", answer: 2412, tol: 0, unit: "MHz" },
            { label: "Channel 6 centre (MHz)", answer: 2437, tol: 0, unit: "MHz" },
            { label: "Spacing between 1 and 6 (MHz)", answer: 25, tol: 0, unit: "MHz" },
          ],
          "2407 + 5; 2407 + 30; 2437 − 2412.",
        ),
      ),
      L(
        "wr-mobile",
        "4G/5G routers and MiFi",
        8,
        "Mobile broadband routers are common in Tanzania for homes and businesses without fiber.",
        [
          UL(
            "Insert SIM, set APN.",
            "Check signal: RSRP, RSRQ, SINR.",
            "Place near windows/high points.",
            "External antennas for weak areas.",
            "Data bundles and usage monitoring.",
            "Band locking on advanced devices.",
          ),
        ],
        {
          about: [
            "LTE signal metrics: RSRP > −90 dBm good, −90 to −105 fair, < −105 poor. SINR > 13 dB good, < 0 dB poor.",
            "Moving the router a few metres or to a higher floor can double speeds.",
            "Monitor data usage; streaming in HD uses ~3 GB/hour.",
          ],
          steps: [
            "Insert SIM.",
            "Configure APN.",
            "Check signal metrics.",
            "Optimise placement/antennas.",
            "Monitor usage.",
          ],
          example:
            "A home in Mbeya gets 3 Mbps indoors; placing the 4G router at an upstairs window with an external antenna gives 25 Mbps.",
          mistakes: ["Ignoring signal metrics.", "Router in basement.", "No data monitoring."],
          practice: [
            "Read RSRP/SINR from your router.",
            "Test 3 locations.",
            "Estimate monthly data use.",
          ],
        },
        [
          Q(
            "Good RSRP?",
            ["Better than −90 dBm", "−120 dBm", "−150 dBm", "0 dBm"],
            0,
            "Signal power.",
          ),
          Q(
            "SINR measures…",
            ["Signal quality vs interference/noise", "Battery", "Data used", "Price"],
            0,
            "Quality.",
          ),
          Q(
            "HD streaming uses about…",
            ["3 GB/hour", "3 MB/hour", "300 GB/hour", "Nothing"],
            0,
            "Data.",
          ),
        ],
        calcLab(
          "Data usage per month.",
          [
            {
              label: "HD streaming 2 h/day × 3 GB × 30 days (GB)",
              answer: 180,
              tol: 0,
              unit: "GB",
            },
            { label: "Video calls 1 h/day × 1 GB × 22 days (GB)", answer: 22, tol: 0, unit: "GB" },
            { label: "Total with 15 GB browsing (GB)", answer: 217, tol: 0, unit: "GB" },
          ],
          "2 × 3 × 30; 22; sum.",
        ),
      ),
      L(
        "wr-fiber-ont",
        "Fiber ONT and router setups",
        8,
        "Fiber connections use an ONT (optical network terminal) that may also be a router.",
        [
          UL(
            "ONT router mode: ONT does routing and Wi-Fi.",
            "Bridge mode: your router does routing.",
            "Separate router for better Wi-Fi or features.",
            "Check PON light (green steady = good).",
            "LOS light red = fiber problem → call ISP.",
            "Never bend or pull fiber cables.",
          ),
        ],
        {
          about: [
            "LOS (Loss of Signal) red means the fiber link is broken or disconnected; only the ISP can fix it.",
            "Using your own router behind the ONT gives better Wi-Fi and control; configure bridge mode or put the ONT's LAN into your router's WAN with double NAT considerations.",
            "Fiber patch cords are fragile; keep bends gentle and connectors capped.",
          ],
          steps: [
            "Check ONT lights.",
            "Decide router mode or bridge.",
            "Connect router WAN.",
            "Configure WAN type.",
            "Test.",
          ],
          example:
            "A home's internet is down with ONT LOS red; the ISP technician finds a cut drop cable outside after construction work.",
          mistakes: [
            "Bending fiber sharply.",
            "Resetting ONT unnecessarily (losing ISP config).",
            "Ignoring LOS light.",
          ],
          practice: [
            "Identify ONT lights.",
            "Draw both setup modes.",
            "Write an ISP fault report.",
          ],
        },
        [
          Q(
            "LOS red means…",
            ["Fiber signal loss", "Wi-Fi off", "Good connection", "Router updated"],
            0,
            "Call ISP.",
          ),
          Q(
            "Bridge mode means…",
            ["Your router handles routing", "ONT does everything", "No internet", "Wi-Fi only"],
            0,
            "Pass-through.",
          ),
          Q(
            "Fiber cables should…",
            ["Not be bent sharply", "Be knotted", "Be pulled", "Be cut"],
            0,
            "Fragile.",
          ),
        ],
        orderLab(
          "Order the steps to connect your own router to a fiber ONT.",
          [
            "Check ONT PON light is steady and LOS is off",
            "Ask ISP to set bridge mode (or note router mode)",
            "Connect ONT LAN to router WAN port",
            "Set router WAN type (PPPoE or DHCP)",
            "Configure Wi-Fi on your router",
            "Run speed and connectivity tests",
          ],
          "Line first, then router.",
        ),
      ),
      L(
        "wr-troubleshoot",
        "Troubleshooting Wi-Fi and internet problems",
        10,
        "A systematic approach finds problems fast.",
        [
          UL(
            "Is it one device or all devices?",
            "Wired vs wireless test.",
            "Check router lights and WAN status.",
            "ping gateway, ping 8.8.8.8, nslookup.",
            "Restart in order: ONT/modem → router → device.",
            "Check ISP outages and data balance.",
          ),
        ],
        {
          about: [
            "Layered approach: physical (power, cables, lights), Wi-Fi (connected? signal?), IP (got address?), gateway (ping), internet (ping 8.8.8.8), DNS (nslookup), application.",
            "169.254.x.x address on a device means it didn't get DHCP from the router.",
            "Keep a simple log of outages for ISP complaints.",
          ],
          steps: [
            "Define symptom.",
            "Test other devices.",
            "Check lights/status.",
            "Run ping/nslookup.",
            "Fix and document.",
          ],
          example:
            "Only one laptop can't connect; it has a 169.254 address. Forgetting the network and reconnecting restores DHCP.",
          mistakes: [
            "Restarting everything randomly.",
            "Blaming ISP without tests.",
            "Factory resetting unnecessarily.",
          ],
          practice: [
            "Run the ping test sequence.",
            "Diagnose a 169.254 case.",
            "Create an outage log.",
          ],
        },
        [
          Q(
            "169.254.x.x means…",
            ["Device didn't get DHCP", "Perfect connection", "Public IP", "DNS working"],
            0,
            "APIPA.",
          ),
          Q(
            "Ping gateway OK, 8.8.8.8 fails →",
            ["Internet/WAN problem", "Device Wi-Fi problem", "DNS only", "Nothing"],
            0,
            "Beyond router.",
          ),
          Q(
            "Restart order?",
            ["Modem/ONT → router → device", "Device → router → ONT", "Random", "Never restart"],
            0,
            "Upstream first.",
          ),
        ],
        matchLab(
          "Match symptom to likely cause.",
          ["Wi-Fi/device issue", "ISP/WAN issue", "DNS issue"],
          [
            ["Only one phone can't connect", "Wi-Fi/device issue"],
            ["All devices offline, WAN shows disconnected", "ISP/WAN issue"],
            ["Ping 8.8.8.8 works, sites don't open", "DNS issue"],
            ["Laptop has 169.254 address", "Wi-Fi/device issue"],
            ["ONT LOS light red", "ISP/WAN issue"],
            ["nslookup times out", "DNS issue"],
          ],
          "Narrow down by layer.",
        ),
      ),
      L(
        "wr-speedtests",
        "Speed tests and performance measurement",
        7,
        "Measure properly before blaming the ISP or buying new equipment.",
        [
          UL(
            "Test wired first (true line speed).",
            "Then Wi-Fi in different rooms.",
            "Note download, upload, latency (ping), jitter.",
            "Test at different times of day.",
            "Close other apps/devices.",
            "Use multiple servers (local and international).",
          ),
        ],
        {
          about: [
            "Latency matters for calls and games: < 30 ms excellent locally, international servers higher (100–250 ms from East Africa to Europe/US).",
            "Throughput falls at peak evening times on congested networks.",
            "Record results in a table to show patterns.",
          ],
          steps: [
            "Wired test.",
            "Wi-Fi tests per room.",
            "Repeat at times.",
            "Record.",
            "Analyse.",
          ],
          example:
            "Wired tests show 50 Mbps but bedroom Wi-Fi gives 8 Mbps: the problem is coverage, not the ISP.",
          mistakes: ["Testing only on weak Wi-Fi.", "Single test.", "Ignoring latency."],
          practice: ["Run 6 tests and record.", "Compare wired vs Wi-Fi.", "Calculate averages."],
        },
        [
          Q(
            "True line speed is tested…",
            ["Wired", "In the furthest room", "Bluetooth", "Never"],
            0,
            "Baseline.",
          ),
          Q(
            "Latency important for…",
            ["Calls and games", "Downloads only", "Nothing", "Printing"],
            0,
            "Real-time.",
          ),
          Q(
            "Wired 50, Wi-Fi bedroom 8 Mbps →",
            ["Coverage problem", "ISP problem", "DNS problem", "No problem"],
            0,
            "Local.",
          ),
        ],
        calcLab(
          "Speed test analysis.",
          [
            { label: "Average of 48, 52, 45 Mbps", answer: 48.33, tol: 0.003, unit: "Mbps" },
            { label: "Wi-Fi 8 Mbps as % of wired 48.33", answer: 16.55, tol: 0.003, unit: "%" },
            {
              label: "Percent of 50 Mbps plan delivered by 48.33",
              answer: 96.67,
              tol: 0.003,
              unit: "%",
            },
          ],
          "Mean; 8/48.33; 48.33/50.",
        ),
      ),
      L(
        "wr-backup",
        "Backup, reset and firmware management",
        7,
        "Saving configuration and managing firmware prevents long outages.",
        [
          UL(
            "Export configuration backup file.",
            "Record key settings (WAN, SSIDs, reservations).",
            "Firmware updates from official sources only.",
            "Don't power off during updates.",
            "Factory reset as last resort (pinhole 10 s).",
            "Restore from backup after reset.",
          ),
        ],
        {
          about: [
            "Bricked routers often result from power cuts during updates; use a UPS or update when power is stable.",
            "ISP-provided routers may auto-update or need ISP to reconfigure after reset (PPPoE details!).",
            "Document settings in a secure place (password manager or encrypted file).",
          ],
          steps: [
            "Export backup.",
            "Document settings.",
            "Check firmware.",
            "Update with stable power.",
            "Verify settings.",
          ],
          example:
            "After a reset, a technician restores an office router from backup in 2 minutes instead of re-entering 30 reservations.",
          mistakes: [
            "No backup.",
            "Updating during unstable power.",
            "Resetting without PPPoE credentials.",
          ],
          practice: [
            "Export your router config.",
            "Document key settings.",
            "Check firmware version.",
          ],
        },
        [
          Q(
            "Before factory reset you need…",
            ["ISP credentials and backup", "Nothing", "New router", "Phone charger"],
            0,
            "Restore.",
          ),
          Q(
            "Power cut during firmware update can…",
            ["Brick the router", "Speed it up", "Do nothing", "Fix Wi-Fi"],
            0,
            "Risk.",
          ),
          Q(
            "Firmware should come from…",
            ["Official manufacturer source", "Random forums", "Unknown USB", "Email attachments"],
            0,
            "Trust.",
          ),
        ],
        writeLab(
          "Write a short router settings record (no real passwords) covering WAN type, SSIDs, admin IP, DHCP range and one reservation.",
          [
            { type: "any", words: ["wan", "pppoe", "dhcp", "static"], label: "Mentions WAN type" },
            { type: "any", words: ["ssid"], label: "Lists SSIDs" },
            {
              type: "count",
              pattern: "\\d+\\.\\d+\\.\\d+\\.\\d+",
              min: 2,
              label: "Includes IP addresses",
            },
            { type: "any", words: ["reserv", "static lease"], label: "Includes a reservation" },
          ],
          "Enough to rebuild the router quickly.",
          {
            rows: 6,
            example:
              "Router: TP-Link Archer C6, admin 192.168.0.1 (password in manager).\nWAN: PPPoE (credentials from ISP stored in manager).\nSSIDs: Office_Main (WPA2/WPA3), Office_Guest (isolated).\nDHCP: 192.168.0.100–192.168.0.199, lease 12 h.\nReservation: Printer 192.168.0.20 (MAC 3C:2A:..).",
          },
        ),
      ),
      L(
        "wr-iot",
        "Smart devices and IoT on Wi-Fi",
        7,
        "Cameras, smart plugs and sensors need special care on home networks.",
        [
          UL(
            "Most IoT is 2.4 GHz only.",
            "Use a separate IoT or guest network.",
            "Change default device passwords.",
            "Update device firmware.",
            "Disable UPnP if devices don't need it.",
            "Reserve IPs for cameras and hubs.",
          ),
        ],
        {
          about: [
            "Cheap IoT devices often have weak security; isolating them protects laptops and phones.",
            "Pairing problems usually come from band steering; temporarily separate 2.4 GHz SSID or disable 5 GHz during setup.",
            "Cameras upload video continuously; check upload bandwidth and data caps.",
          ],
          steps: [
            "Create IoT network.",
            "Pair on 2.4 GHz.",
            "Change passwords.",
            "Reserve IPs.",
            "Monitor traffic.",
          ],
          example:
            "A home's smart plugs fail to pair; enabling a separate 2.4 GHz SSID solves it instantly.",
          mistakes: ["Default camera passwords.", "IoT on main network.", "Ignoring upload usage."],
          practice: ["Create an IoT SSID.", "Pair a device.", "Estimate camera upload usage."],
        },
        [
          Q(
            "IoT pairing fails with band steering → try…",
            ["Separate 2.4 GHz SSID", "Turn off Wi-Fi", "Use 6 GHz", "Factory reset ISP"],
            0,
            "Band.",
          ),
          Q(
            "IoT devices should be…",
            [
              "Isolated on separate network",
              "On main network with defaults",
              "Public",
              "Unpatched",
            ],
            0,
            "Security.",
          ),
          Q(
            "Cameras mostly use…",
            ["Upload bandwidth", "Download only", "No data", "Bluetooth"],
            0,
            "Streaming out.",
          ),
        ],
        calcLab(
          "Camera upload usage.",
          [
            { label: "2 Mbps stream: MB per second", answer: 0.25, tol: 0, unit: "MB/s" },
            { label: "GB per day continuous (÷1000)", answer: 21.6, tol: 0, unit: "GB" },
            { label: "GB per month (30 days)", answer: 648, tol: 0, unit: "GB" },
          ],
          "2/8; 0.25 × 86,400/1000; × 30.",
        ),
      ),
      L(
        "wr-project",
        "Project: deploy Wi-Fi for a small office",
        10,
        "Plan, configure, secure and document a complete Wi-Fi deployment.",
        [
          UL(
            "Survey: rooms, users, devices, internet type.",
            "Design: router, APs, SSIDs (staff, guest, IoT).",
            "Configure: WAN, DHCP, reservations, DNS.",
            "Secure: admin, WPA3/WPA2, WPS off, firmware.",
            "Test: coverage map, speed, roaming.",
            "Document and hand over.",
          ),
        ],
        {
          about: [
            "A good handover includes a network diagram, settings record, password delivery method, and simple troubleshooting guide for staff.",
            "Budget includes router/APs, cabling, labour and support plan.",
            "Follow-up after one week catches coverage issues.",
          ],
          steps: ["Survey.", "Design.", "Configure.", "Test.", "Document and hand over."],
          example:
            "Students deploy Wi-Fi for a 12-person NGO office: one router, two ceiling APs, staff/guest/IoT SSIDs, with full documentation.",
          mistakes: ["No survey.", "No documentation.", "Leaving defaults."],
          practice: ["Survey a real space.", "Write a design.", "Prepare a handover document."],
        },
        [
          Q(
            "Handover should include…",
            [
              "Diagram, settings record and guide",
              "Nothing",
              "Only receipt",
              "Only password on wall",
            ],
            0,
            "Professional.",
          ),
          Q(
            "Typical office SSIDs?",
            ["Staff, guest, IoT", "One open network", "Ten networks", "None"],
            0,
            "Segmentation.",
          ),
          Q(
            "Follow-up after deployment…",
            ["Catches issues", "Is unnecessary", "Wastes time", "Breaks Wi-Fi"],
            0,
            "Quality.",
          ),
        ],
        calcLab(
          "Office capacity (12 staff × 2 devices, 10 guests, 6 IoT).",
          [
            { label: "Total devices", answer: 40, tol: 0, unit: "" },
            { label: "APs needed at 25 devices each (round up)", answer: 2, tol: 0, unit: "" },
            {
              label: "Per-staff bandwidth on 60 Mbps with 70% to staff (Mbps)",
              answer: 3.5,
              tol: 0,
              unit: "Mbps",
            },
          ],
          "24 + 10 + 6; ceil(40/25); 42/12.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "The ISP cable connects to…",
      ["WAN port", "LAN port", "USB port", "Power"],
      0,
      "Internet side.",
    ),
    Q("Best Wi-Fi security mode?", ["WPA3/WPA2-AES", "WEP", "Open", "WPA-TKIP"], 0, "Modern."),
    Q(
      "Non-overlapping 2.4 GHz channels?",
      ["1, 6, 11", "1, 2, 3", "4, 8, 12", "All"],
      0,
      "Spacing.",
    ),
    Q(
      "IoT devices like ESP32 need…",
      ["2.4 GHz", "5 GHz only", "6 GHz", "Ethernet only"],
      0,
      "Band.",
    ),
    Q(
      "Device shows 169.254.x.x →",
      ["No DHCP address received", "Public IP", "Perfect", "DNS fine"],
      0,
      "APIPA.",
    ),
    Q(
      "Port forwarding fails with WAN IP 100.64.x.x because of…",
      ["CGNAT", "WPA3", "DNS", "Guest network"],
      0,
      "Carrier NAT.",
    ),
    Q(
      "WPS should be…",
      ["Disabled", "Always enabled", "Shared publicly", "Required"],
      0,
      "Vulnerable.",
    ),
    Q(
      "Two DHCP servers on one LAN cause…",
      ["Address conflicts", "Faster speeds", "Better security", "Nothing"],
      0,
      "Conflicts.",
    ),
    Q(
      "ONT LOS light red means…",
      ["Fiber signal loss; call ISP", "Normal", "Wi-Fi off", "Firmware update"],
      0,
      "Fault.",
    ),
    Q(
      "Websites fail but ping 8.8.8.8 works →",
      ["DNS problem", "No power", "Cable cut", "Wi-Fi off"],
      0,
      "Name resolution.",
    ),
    Q(
      "Best mesh backhaul?",
      ["Wired Ethernet", "Wireless through many walls", "Bluetooth", "None"],
      0,
      "Performance.",
    ),
    Q(
      "Before factory resetting an ISP router, have…",
      ["PPPoE credentials and backup", "Nothing", "Coffee", "New SIM only"],
      0,
      "Restore.",
    ),
  ],
};
