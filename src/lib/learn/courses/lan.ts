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
  slug: "basic-lan-networking",
  app: "lan",
  title: E("Basic LAN Networking"),
  tagline: E(
    "Plan, cable, configure and troubleshoot local area networks for homes, offices, schools and cyber cafés: Ethernet cables and RJ45 crimping, switches, IP addressing and subnets, DHCP, structured cabling, PoE, sharing, VLAN basics, diagnostics and a full LAN project, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("LAN foundations", "beginner", [
      L(
        "ln-what",
        "What is a LAN?",
        8,
        "A Local Area Network connects devices in one building or site so they can share internet, files, printers and services.",
        [
          TABLE(
            ["Network type", "Scope", "Example"],
            ["PAN", "Personal (metres)", "Bluetooth earbuds"],
            ["LAN", "Building/site", "Office or school computer lab"],
            ["WLAN", "Wireless LAN", "Office Wi-Fi"],
            ["MAN", "City", "Metro fiber ring in Dar es Salaam"],
            ["WAN", "Country/world", "Internet, bank branch links"],
          ),
        ],
        {
          about: [
            "LANs are owned and managed by the organisation; speeds are high (1 Gbps typical) and latency very low compared with internet links.",
            "LAN services include internet sharing, file servers/NAS, printers, CCTV recorders, point-of-sale systems and local apps.",
            "A well-built LAN is reliable for years; a messy one causes daily problems. Planning and documentation make the difference.",
          ],
          steps: [
            "List devices to connect.",
            "Identify services to share.",
            "Map rooms and distances.",
            "Choose wired vs wireless for each.",
            "Sketch the network.",
          ],
          example:
            "A secondary school computer lab with 30 PCs, a printer and a server is a LAN; its link to the internet via fiber is the WAN connection.",
          mistakes: [
            "Relying only on Wi-Fi for fixed desktops.",
            "No plan or diagram.",
            "Mixing many cheap unmanaged devices randomly.",
          ],
          practice: [
            "List LANs you use daily.",
            "Draw your home LAN.",
            "Classify 5 networks by type.",
          ],
        },
        [
          Q(
            "LAN covers…",
            ["A building or site", "A whole country", "Only Bluetooth", "Only satellites"],
            0,
            "Local.",
          ),
          Q(
            "Typical wired LAN speed today?",
            ["1 Gbps", "1 Kbps", "56 Kbps", "10 Tbps"],
            0,
            "Gigabit.",
          ),
          Q("The internet is an example of a…", ["WAN", "PAN", "LAN", "Bus"], 0, "Wide area."),
        ],
        matchLab(
          "Match example to network type.",
          ["PAN", "LAN", "WAN"],
          [
            ["Smartwatch to phone via Bluetooth", "PAN"],
            ["Office computers and printer", "LAN"],
            ["Bank linking branches in Arusha and Dar", "WAN"],
            ["Earbuds", "PAN"],
            ["School computer lab", "LAN"],
            ["The internet", "WAN"],
          ],
          "Think about distance.",
        ),
      ),
      L(
        "ln-devices",
        "Network devices and topologies",
        9,
        "LANs are built from a few device types arranged in a topology.",
        [
          TABLE(
            ["Device", "Role"],
            ["Switch", "Connects wired devices within the LAN"],
            ["Router", "Connects LAN to other networks (internet)"],
            ["Access point", "Connects wireless devices to the LAN"],
            ["Patch panel", "Terminates building cables neatly"],
            ["NIC", "Network interface card in each device"],
            ["Firewall", "Filters traffic between networks"],
          ),
        ],
        {
          about: [
            "Modern LANs use a star topology: each device connects to a central switch. Larger sites use hierarchical stars (core switch → floor switches → devices).",
            "Old bus and ring topologies (coax, token ring) are obsolete; hubs have been replaced by switches.",
            "Switches forward frames only to the correct port (learning MAC addresses); hubs repeated to all ports, causing collisions.",
          ],
          steps: [
            "Identify central location for main switch.",
            "Plan star connections.",
            "Add access points.",
            "Connect router uplink.",
            "Label everything.",
          ],
          example:
            "A cyber café uses a 24-port switch in a back room; each PC cable runs back to it in a star, and the router connects to the switch's uplink.",
          mistakes: ["Daisy-chaining many small switches.", "Using hubs.", "No central location."],
          practice: [
            "Draw a star LAN for 10 PCs.",
            "Identify devices in a network cabinet.",
            "Explain switch vs hub.",
          ],
        },
        [
          Q(
            "Modern LAN topology?",
            ["Star (hierarchical)", "Bus", "Ring", "Mesh only"],
            0,
            "Central switch.",
          ),
          Q(
            "Switch forwards frames…",
            ["To the correct port by MAC", "To all ports always", "Nowhere", "To the internet"],
            0,
            "Learning.",
          ),
          Q(
            "Router connects…",
            ["LAN to other networks", "Only printers", "Only Wi-Fi", "Power"],
            0,
            "Routing.",
          ),
        ],
        matchLab(
          "Match device to function.",
          ["Switch", "Router", "Access point"],
          [
            ["Connects 24 office PCs by cable", "Switch"],
            ["Links the office to the ISP", "Router"],
            ["Lets laptops join without cables", "Access point"],
            ["Learns MAC addresses", "Switch"],
            ["Performs NAT", "Router"],
            ["Broadcasts an SSID", "Access point"],
          ],
          "Wired, internet, wireless.",
        ),
      ),
      L(
        "ln-cables",
        "Ethernet cables and categories",
        9,
        "Twisted-pair copper cables carry most LAN traffic.",
        [
          TABLE(
            ["Category", "Max speed", "Typical use"],
            ["Cat5e", "1 Gbps (100 m)", "Most homes/offices"],
            ["Cat6", "1 Gbps (100 m), 10 Gbps (~55 m)", "New installations"],
            ["Cat6A", "10 Gbps (100 m)", "Servers, future-proofing"],
            ["Cat7/8", "Higher, shielded", "Data centres"],
            ["Fiber", "1–100+ Gbps, km", "Between buildings"],
          ),
        ],
        {
          about: [
            "Maximum channel length for copper Ethernet is 100 m (90 m permanent link + 10 m patch cords).",
            "UTP (unshielded) suits most offices; STP/FTP (shielded) helps near heavy electrical interference but must be grounded.",
            "CCA (copper-clad aluminium) cable is cheaper but breaks easily, heats with PoE and fails standards. Use pure copper.",
          ],
          steps: [
            "Choose category.",
            "Choose UTP/STP.",
            "Check pure copper.",
            "Measure runs ≤ 100 m.",
            "Buy quality connectors.",
          ],
          example:
            "A contractor buys cheap CCA cable for an office; PoE cameras keep rebooting. Replacing with pure copper Cat6 fixes it.",
          mistakes: [
            "CCA cable.",
            "Runs over 100 m.",
            "Cables next to power cables without separation.",
          ],
          practice: [
            "Read the printing on a cable jacket.",
            "Test a cable with a magnet (aluminium core non-magnetic but scratch shows silver).",
            "Measure a run length.",
          ],
        },
        [
          Q(
            "Max copper Ethernet channel length?",
            ["100 m", "1 km", "10 m", "500 m"],
            0,
            "Standard.",
          ),
          Q("Cat6A supports 10 Gbps up to…", ["100 m", "10 m", "1 km", "5 m"], 0, "Category."),
          Q(
            "CCA cable is…",
            ["Cheap but unreliable and non-standard", "Best quality", "Fiber", "Required for PoE"],
            0,
            "Avoid.",
          ),
        ],
        calcLab(
          "Cable planning.",
          [
            { label: "Permanent link max (m)", answer: 90, tol: 0, unit: "m" },
            { label: "12 runs averaging 35 m + 10% waste (m)", answer: 462, tol: 0, unit: "m" },
            { label: "Boxes of 305 m needed (round up)", answer: 2, tol: 0, unit: "boxes" },
          ],
          "100 − 10; 12 × 35 × 1.1; ceil(462/305).",
        ),
      ),
      L(
        "ln-crimp",
        "Making RJ45 cables (T568B)",
        10,
        "Crimping your own patch cables is a core LAN skill.",
        [
          TABLE(
            ["Pin", "T568B colour"],
            ["1", "White/orange"],
            ["2", "Orange"],
            ["3", "White/green"],
            ["4", "Blue"],
            ["5", "White/blue"],
            ["6", "Green"],
            ["7", "White/brown"],
            ["8", "Brown"],
          ),
        ],
        {
          about: [
            "Use the same standard (T568B in most installations) on both ends for a straight-through cable. T568A on one end and T568B on the other makes a crossover (rarely needed today thanks to Auto-MDIX).",
            "Strip just enough jacket, untwist pairs minimally (≤13 mm), arrange colours, trim evenly, insert fully so copper reaches the pins and jacket is under the strain clip, then crimp firmly.",
            "Pass-through connectors and good crimpers make the job easier and more reliable.",
          ],
          steps: [
            "Strip jacket ~2.5 cm.",
            "Untwist and arrange in T568B order.",
            "Trim evenly.",
            "Insert into connector fully.",
            "Crimp and test.",
          ],
          example:
            "A student crimps 20 cables for a lab; using a tester she finds 2 with pins 3 and 6 swapped and re-crimps them.",
          mistakes: ["Wrong colour order.", "Too much untwisting.", "Jacket not inside connector."],
          practice: ["Crimp 3 cables.", "Test with a cable tester.", "Make one crossover cable."],
        },
        [
          Q("T568B pin 1?", ["White/orange", "Orange", "White/green", "Brown"], 0, "Standard."),
          Q(
            "Straight-through cable uses…",
            ["Same standard on both ends", "Different standards", "Only 4 wires", "Fiber"],
            0,
            "B–B.",
          ),
          Q("Max untwist length?", ["About 13 mm", "10 cm", "1 m", "No limit"], 0, "Crosstalk."),
        ],
        orderLab(
          "Arrange the T568B colour order from pin 1 to pin 8.",
          [
            "White/orange",
            "Orange",
            "White/green",
            "Blue",
            "White/blue",
            "Green",
            "White/brown",
            "Brown",
          ],
          "Orange pair, green-white, blue pair, green, brown pair.",
        ),
      ),
      L(
        "ln-testing",
        "Testing cables",
        8,
        "Testing proves cables work before you rely on them.",
        [
          UL(
            "Basic continuity tester (lights 1–8).",
            "Detects opens, shorts, miswires, split pairs (advanced).",
            "Cable length and fault distance (TDR testers).",
            "Certification testers for professional installs.",
            "Link lights on switches.",
            "Speed negotiation check (1 Gbps vs 100 Mbps).",
          ),
        ],
        {
          about: [
            "A link showing 100 Mbps instead of 1 Gbps often means one pair (pins 4/5 or 7/8) is broken; Gigabit needs all four pairs.",
            "Split pairs pass simple continuity tests but cause errors; better testers detect them.",
            "Label each tested cable and record results.",
          ],
          steps: [
            "Connect tester ends.",
            "Watch light sequence.",
            "Identify faults.",
            "Re-crimp if needed.",
            "Check link speed on device.",
          ],
          example:
            "A PC shows 100 Mbps; the tester shows pin 7 open. Re-crimping restores Gigabit.",
          mistakes: ["Skipping testing.", "Ignoring 100 Mbps links.", "Not labelling."],
          practice: ["Test 5 cables.", "Check link speed in OS.", "Record results."],
        },
        [
          Q(
            "Link at 100 Mbps instead of 1 Gbps suggests…",
            ["Broken pair", "Perfect cable", "Wi-Fi problem", "DNS"],
            0,
            "Gigabit needs 4 pairs.",
          ),
          Q(
            "Split pairs…",
            [
              "May pass basic tests but cause errors",
              "Are always detected by any tester",
              "Improve speed",
              "Don't exist",
            ],
            0,
            "Advanced testers.",
          ),
          Q(
            "TDR testers find…",
            ["Fault distance", "Passwords", "IP addresses", "Colours"],
            0,
            "Reflectometry.",
          ),
        ],
        matchLab(
          "Match tester result to fault.",
          ["Open", "Miswire", "Good"],
          [
            ["Light 3 never lights", "Open"],
            ["Lights 1–8 in order on both ends", "Good"],
            ["Remote shows 3 when 6 is sent", "Miswire"],
            ["Pin 8 missing", "Open"],
            ["Orange and green pairs swapped on one end", "Miswire"],
            ["All lights sequential, link 1 Gbps", "Good"],
          ],
          "Missing = open; wrong order = miswire.",
        ),
      ),
      L(
        "ln-mac-switch",
        "MAC addresses and how switches work",
        9,
        "Every network interface has a MAC address used for delivery within the LAN.",
        [
          UL(
            "MAC: 48-bit hardware address, e.g. 3C:52:82:1A:BC:09.",
            "First half (OUI) identifies the manufacturer.",
            "Switch learns which MAC is on which port (MAC table).",
            "Unknown/broadcast frames are flooded to all ports.",
            "ARP maps IP addresses to MACs.",
            "Loops cause broadcast storms (use STP).",
          ),
        ],
        {
          about: [
            "When PC A sends to PC B on the same LAN, it uses ARP to find B's MAC, then the switch forwards the frame only to B's port.",
            "A network loop (cable connecting two ports of the same switch network) can multiply broadcasts and freeze a LAN in seconds; managed switches use Spanning Tree Protocol to block loops.",
            "Commands: Windows getmac / arp -a; Linux ip link / ip neigh.",
          ],
          steps: [
            "Find your MAC.",
            "View ARP table.",
            "Understand switch learning.",
            "Avoid loops.",
            "Enable STP/loop detection where available.",
          ],
          example:
            "A cyber café's network freezes when a cleaner plugs both ends of a loose cable into the switch; enabling loop prevention stops it recurring.",
          mistakes: ["Creating loops.", "Confusing MAC with IP.", "Ignoring broadcast storms."],
          practice: [
            "Run getmac and arp -a.",
            "Look up an OUI vendor.",
            "Explain ARP to a friend.",
          ],
        },
        [
          Q("MAC address length?", ["48 bits", "32 bits", "128 bits", "8 bits"], 0, "Hardware."),
          Q(
            "ARP maps…",
            ["IP to MAC", "Name to IP", "MAC to port speed", "Wi-Fi to cable"],
            0,
            "Resolution.",
          ),
          Q("Loop protection protocol?", ["STP", "DNS", "DHCP", "HTTP"], 0, "Spanning Tree."),
        ],
        calcLab(
          "MAC addressing facts.",
          [
            { label: "Bits in a MAC", answer: 48, tol: 0, unit: "bits" },
            { label: "Bytes in a MAC", answer: 6, tol: 0, unit: "bytes" },
            { label: "Bits in the OUI (first half)", answer: 24, tol: 0, unit: "bits" },
          ],
          "48; 48/8; 48/2.",
        ),
      ),
      L(
        "ln-ip",
        "IPv4 addressing basics",
        10,
        "IP addresses identify devices across networks; every LAN device needs one.",
        [
          UL(
            "IPv4: four octets, e.g. 192.168.1.25.",
            "Network part + host part (defined by subnet mask).",
            "Default gateway: router's LAN IP.",
            "DNS server for name resolution.",
            "Each device unique on the LAN.",
            "IPv6 (128-bit) is growing; know it exists.",
          ),
        ],
        {
          about: [
            "With mask 255.255.255.0 (/24), 192.168.1.25 is on network 192.168.1.0 and can talk directly to 192.168.1.1–254.",
            "Devices on different subnets need a router to communicate.",
            "A device needs four settings: IP, mask, gateway, DNS. DHCP provides all four automatically.",
          ],
          steps: [
            "Read device IP settings.",
            "Identify network and host parts.",
            "Check gateway is in same subnet.",
            "Check DNS.",
            "Ensure uniqueness.",
          ],
          example:
            "A printer set to 192.168.0.50 doesn't work on a 192.168.1.0/24 network; changing it to 192.168.1.50 fixes it.",
          mistakes: ["Gateway in a different subnet.", "Duplicate IPs.", "Wrong subnet."],
          practice: [
            "Run ipconfig and identify 4 settings.",
            "Find network address for 3 IPs.",
            "Fix a wrong printer IP scenario.",
          ],
        },
        [
          Q("Octets in IPv4?", ["4", "6", "8", "16"], 0, "32 bits."),
          Q(
            "Default gateway is…",
            ["Router's LAN IP", "DNS server always", "Switch MAC", "Printer"],
            0,
            "Exit point.",
          ),
          Q(
            "192.168.0.50 on a 192.168.1.0/24 LAN…",
            ["Is in the wrong subnet", "Works fine", "Is public", "Is a MAC"],
            0,
            "Mismatch.",
          ),
        ],
        calcLab(
          "IPv4 basics.",
          [
            { label: "Bits in IPv4", answer: 32, tol: 0, unit: "bits" },
            { label: "Usable hosts in /24", answer: 254, tol: 0, unit: "" },
            { label: "Bits in IPv6", answer: 128, tol: 0, unit: "bits" },
          ],
          "4 × 8; 2⁸ − 2; IPv6.",
        ),
      ),
      L(
        "ln-subnet",
        "Subnet masks and CIDR",
        10,
        "Subnet masks divide address space into networks.",
        [
          TABLE(
            ["CIDR", "Mask", "Usable hosts"],
            ["/24", "255.255.255.0", "254"],
            ["/25", "255.255.255.128", "126"],
            ["/26", "255.255.255.192", "62"],
            ["/27", "255.255.255.224", "30"],
            ["/23", "255.255.254.0", "510"],
            ["/22", "255.255.252.0", "1,022"],
          ),
        ],
        {
          about: [
            "Usable hosts = 2^(32 − prefix) − 2 (network and broadcast addresses reserved).",
            "Network address: all host bits 0; broadcast: all host bits 1. For 192.168.10.70/26: block size 64 → network .64, broadcast .127, hosts .65–.126.",
            "Larger LANs (hostels, campuses) may need /23 or /22, or better, multiple subnets/VLANs.",
          ],
          steps: [
            "Count required hosts.",
            "Choose prefix.",
            "Compute block size.",
            "Find network/broadcast.",
            "Assign ranges.",
          ],
          example:
            "A hostel with 400 devices uses 10.10.0.0/23 (510 hosts) instead of a /24 that would run out.",
          mistakes: ["Forgetting the −2.", "Wrong block boundaries.", "Too small subnet."],
          practice: [
            "Calculate hosts for /26, /27.",
            "Find network/broadcast for 3 addresses.",
            "Pick a prefix for 300 devices.",
          ],
        },
        [
          Q("Usable hosts in /26?", ["62", "64", "126", "30"], 0, "2⁶ − 2."),
          Q(
            "Mask for /25?",
            ["255.255.255.128", "255.255.255.0", "255.255.0.0", "255.255.255.192"],
            0,
            "One bit.",
          ),
          Q("400 devices fit in…", ["/23", "/24", "/25", "/27"], 0, "510 hosts."),
        ],
        calcLab(
          "Subnetting 192.168.10.70/26.",
          [
            { label: "Block size", answer: 64, tol: 0, unit: "" },
            { label: "Network address last octet", answer: 64, tol: 0, unit: "" },
            { label: "Broadcast address last octet", answer: 127, tol: 0, unit: "" },
          ],
          "256 − 192; 70 rounds down to 64; 64 + 63.",
        ),
      ),
      L(
        "ln-private",
        "Private ranges, NAT and gateways",
        8,
        "LANs use private IP ranges; routers translate them to public addresses.",
        [
          TABLE(
            ["Private range", "CIDR", "Typical use"],
            ["10.0.0.0–10.255.255.255", "10.0.0.0/8", "Large organisations"],
            ["172.16.0.0–172.31.255.255", "172.16.0.0/12", "Medium networks"],
            ["192.168.0.0–192.168.255.255", "192.168.0.0/16", "Homes and small offices"],
            ["169.254.0.0/16", "APIPA", "No DHCP received"],
            ["127.0.0.1", "Loopback", "Local machine"],
          ),
        ],
        {
          about: [
            "Private addresses aren't routable on the internet; NAT on the router maps them to a public IP.",
            "Choose less common ranges (e.g. 10.20.30.0/24) for offices to avoid conflicts when staff connect via VPN from home networks using 192.168.1.0/24.",
            "100.64.0.0/10 is shared address space used by ISPs for CGNAT.",
          ],
          steps: [
            "Choose a private range.",
            "Assign gateway (often .1).",
            "Plan DHCP pool.",
            "Reserve static addresses.",
            "Document.",
          ],
          example:
            "An NGO chooses 10.50.1.0/24 for its office LAN, avoiding conflicts with staff home routers on 192.168.1.0/24 when using VPN.",
          mistakes: [
            "Public IPs used internally.",
            "Same range as common home routers for VPN users.",
            "No documentation.",
          ],
          practice: [
            "Classify 6 addresses as private/public.",
            "Choose a range for an office.",
            "Explain NAT.",
          ],
        },
        [
          Q(
            "Private range?",
            ["192.168.0.0/16", "8.8.8.0/24", "41.0.0.0/8", "1.1.1.0/24"],
            0,
            "RFC1918.",
          ),
          Q("127.0.0.1 is…", ["Loopback (this machine)", "Router", "DNS", "Public"], 0, "Local."),
          Q(
            "Why avoid 192.168.1.0/24 for offices with VPN users?",
            ["Conflicts with home networks", "It's illegal", "Too large", "Slower"],
            0,
            "Overlap.",
          ),
        ],
        matchLab(
          "Private or public?",
          ["Private", "Public"],
          [
            ["10.0.5.20", "Private"],
            ["8.8.8.8", "Public"],
            ["172.20.1.5", "Private"],
            ["41.222.10.3", "Public"],
            ["192.168.100.1", "Private"],
            ["1.1.1.1", "Public"],
          ],
          "10/8, 172.16/12, 192.168/16 are private.",
        ),
      ),
    ]),
    chapter("Building the LAN", "intermediate", [
      L(
        "ln-dhcp-static",
        "DHCP vs static addressing",
        8,
        "Use DHCP for most devices and static/reserved addresses for infrastructure.",
        [
          UL(
            "DHCP: PCs, phones, laptops.",
            "Reservations: printers, NVRs, servers.",
            "Static outside pool: switches, APs, firewalls.",
            "Document every static address.",
            "Avoid duplicates.",
            "Lease times suited to environment.",
          ),
        ],
        {
          about: [
            "An IP plan might be: .1 gateway, .2–.19 network gear, .20–.49 servers/printers (reserved), .100–.250 DHCP clients.",
            "IP conflicts show warnings on Windows and intermittent connectivity; arp -a and switch MAC tables help find the culprit.",
            "Hostels and public Wi-Fi benefit from short leases (1–4 h).",
          ],
          steps: [
            "Create IP plan.",
            "Configure DHCP pool.",
            "Set reservations.",
            "Set statics on gear.",
            "Document.",
          ],
          example:
            "A school's IP plan reserves .20–.29 for printers; when a new printer arrives, the technician knows exactly which address to assign.",
          mistakes: ["No IP plan.", "Static IPs inside DHCP pool.", "Undocumented devices."],
          practice: [
            "Write an IP plan for a /24.",
            "Configure a reservation.",
            "Find a conflict using arp -a.",
          ],
        },
        [
          Q(
            "Printers should use…",
            ["Reserved or static IPs", "Random DHCP", "Public IPs", "No IP"],
            0,
            "Stable.",
          ),
          Q("Hostel lease time?", ["Short (1–4 h)", "1 year", "Infinite", "None"], 0, "Turnover."),
          Q(
            "IP conflict symptom?",
            [
              "Intermittent connectivity and warnings",
              "Faster speed",
              "No change",
              "Brighter screen",
            ],
            0,
            "Duplicate.",
          ),
        ],
        calcLab(
          "IP plan for 10.50.1.0/24.",
          [
            { label: "Addresses .2–.19 (count)", answer: 18, tol: 0, unit: "" },
            { label: "DHCP .100–.250 (count)", answer: 151, tol: 0, unit: "" },
            { label: "Reserved .20–.49 (count)", answer: 30, tol: 0, unit: "" },
          ],
          "19 − 2 + 1; 250 − 100 + 1; 49 − 20 + 1.",
        ),
      ),
      L(
        "ln-planning",
        "Planning a small LAN",
        10,
        "Good planning prevents expensive rework.",
        [
          UL(
            "Count users, devices and future growth (+20–30%).",
            "Map room layout and cable routes.",
            "Choose switch port count (with PoE needs).",
            "Plan Wi-Fi coverage.",
            "Budget: cable, connectors, switch, cabinet, labour.",
            "Plan power and UPS for network gear.",
          ),
        ],
        {
          about: [
            "Port counting: PCs + printers + APs + cameras + spare (20%) + uplinks.",
            "Place the network cabinet centrally to keep runs under 90 m and close to power.",
            "UPS for router/switch keeps internet and LAN alive during short outages, common in many areas.",
          ],
          steps: [
            "Survey site.",
            "Count ports.",
            "Draw floor plan with drops.",
            "Select equipment.",
            "Prepare budget and timeline.",
          ],
          example:
            "An office of 14 staff plans 20 data points, 2 APs and 4 cameras: a 28-port need → a 24-port PoE switch + 8-port switch, or a 48-port for growth.",
          mistakes: [
            "No growth margin.",
            "Cabinet in a hot corner without power.",
            "Forgetting UPS.",
          ],
          practice: ["Plan ports for a real office.", "Draw cable routes.", "Make a budget."],
        },
        [
          Q("Growth margin?", ["20–30%", "0%", "500%", "1%"], 0, "Future."),
          Q(
            "Network cabinet should be…",
            [
              "Central with power and ventilation",
              "In the toilet",
              "Outside",
              "On the floor in sun",
            ],
            0,
            "Placement.",
          ),
          Q(
            "UPS protects…",
            ["Network uptime during outages", "Cables from cutting", "Passwords", "Nothing"],
            0,
            "Power.",
          ),
        ],
        calcLab(
          "Port planning.",
          [
            {
              label: "PCs 14 + printers 2 + APs 2 + cameras 4 (ports)",
              answer: 22,
              tol: 0,
              unit: "",
            },
            { label: "With 20% spare (round up)", answer: 27, tol: 0, unit: "" },
            { label: "Plus 1 uplink: total", answer: 28, tol: 0, unit: "" },
          ],
          "Sum; ceil(22 × 1.2) = 27; + 1.",
        ),
      ),
      L(
        "ln-structured",
        "Structured cabling and patch panels",
        9,
        "Structured cabling organises cables from wall outlets to a central patch panel.",
        [
          UL(
            "Wall outlet (keystone jack) in each room.",
            "Horizontal cable to patch panel (punch-down).",
            "Patch cords from panel to switch.",
            "Cable trays, trunking, conduit.",
            "Separation from power cables.",
            "Labels on both ends.",
          ),
        ],
        {
          about: [
            "Punch-down tools seat wires into IDC terminals on patch panels and keystones using T568B colour codes printed on them.",
            "Structured cabling means moves and changes are done with short patch cords, not new cable runs.",
            "Keep data cables ≥ 20–30 cm from power cables or cross at 90° to reduce interference.",
          ],
          steps: [
            "Install outlets.",
            "Pull cables.",
            "Punch down at panel and outlet.",
            "Label and test.",
            "Patch to switch.",
          ],
          example:
            "An office moves a desk; the technician simply repatches port 14 at the panel instead of running a new cable.",
          mistakes: [
            "Cables run directly into switches with no panel.",
            "No labels.",
            "Data alongside power in same trunking.",
          ],
          practice: ["Punch down a keystone jack.", "Label a panel.", "Plan trunking routes."],
        },
        [
          Q(
            "Punch-down tool is used on…",
            ["Patch panels and keystones", "RJ45 plugs only", "Fiber", "Power sockets"],
            0,
            "IDC.",
          ),
          Q(
            "Data and power cables should…",
            [
              "Be separated or cross at 90°",
              "Share trunking tightly",
              "Be twisted together",
              "Touch",
            ],
            0,
            "Interference.",
          ),
          Q(
            "Structured cabling makes moves…",
            ["Simple via patching", "Impossible", "Require new cables", "Expensive"],
            0,
            "Flexibility.",
          ),
        ],
        orderLab(
          "Order the structured cabling installation.",
          [
            "Mount wall outlets and patch panel",
            "Pull cables along trays/trunking",
            "Punch down cables at the patch panel",
            "Punch down keystones at outlets",
            "Test and label each link",
            "Patch panel ports to the switch",
          ],
          "Install, pull, terminate, test, patch.",
        ),
      ),
      L(
        "ln-switches",
        "Unmanaged vs managed switches",
        9,
        "Switches range from plug-and-play to fully configurable.",
        [
          TABLE(
            ["Type", "Features", "Best for"],
            ["Unmanaged", "Plug and play", "Homes, tiny offices"],
            ["Smart/web-managed", "VLANs, QoS, basic monitoring", "Small businesses, labs"],
            ["Fully managed (L2/L3)", "CLI, STP, SNMP, routing (L3)", "Campuses, enterprises"],
            ["PoE switches", "Power devices via cable", "Cameras, APs, phones"],
          ),
        ],
        {
          about: [
            "Managed switches allow VLANs, port mirroring, loop protection and monitoring that help in schools and businesses.",
            "Uplinks: SFP ports accept fiber modules for long runs between buildings.",
            "Fanless switches suit quiet offices; ensure ventilation in hot cabinets.",
          ],
          steps: [
            "Assess needs.",
            "Choose switch type.",
            "Plan uplinks.",
            "Configure management IP and password.",
            "Back up config.",
          ],
          example:
            "A college upgrades to smart switches to separate staff and student VLANs and stop student loops from bringing down the staff network.",
          mistakes: [
            "Default switch passwords.",
            "Unmanaged switches where VLANs are needed.",
            "No ventilation.",
          ],
          practice: ["Log in to a smart switch.", "Identify SFP ports.", "Compare costs."],
        },
        [
          Q(
            "VLANs need…",
            ["Managed/smart switches", "Unmanaged switches", "Hubs", "Cables only"],
            0,
            "Configuration.",
          ),
          Q(
            "SFP ports accept…",
            ["Fiber or copper modules", "Power plugs", "USB", "HDMI"],
            0,
            "Transceivers.",
          ),
          Q(
            "Unmanaged switches are…",
            ["Plug and play", "Configurable via CLI", "Routers", "Firewalls"],
            0,
            "Simple.",
          ),
        ],
        matchLab(
          "Choose the switch type.",
          ["Unmanaged", "Smart/managed", "PoE"],
          [
            ["Home with 4 wired devices", "Unmanaged"],
            ["School needing staff/student separation", "Smart/managed"],
            ["8 IP cameras without power sockets", "PoE"],
            ["Small shop with PC and printer", "Unmanaged"],
            ["Office wanting port monitoring", "Smart/managed"],
            ["Ceiling access points", "PoE"],
          ],
          "Simplicity, control, power.",
        ),
      ),
      L(
        "ln-poe",
        "Power over Ethernet (PoE)",
        8,
        "PoE delivers power and data on one cable to cameras, APs and phones.",
        [
          TABLE(
            ["Standard", "Power at device", "Typical devices"],
            ["802.3af (PoE)", "~12.95 W", "Phones, basic cameras"],
            ["802.3at (PoE+)", "~25.5 W", "APs, PTZ-lite cameras"],
            ["802.3bt Type 3", "~51 W", "Larger APs, PTZ"],
            ["802.3bt Type 4", "~71 W", "Displays, heavy devices"],
            ["Passive PoE", "Fixed voltage, non-standard", "Some outdoor radios"],
          ),
        ],
        {
          about: [
            "Switch PoE budget limits the total power for all ports; e.g. a 120 W budget with 8 cameras at 7 W uses 56 W.",
            "Passive PoE (24 V) can damage non-compatible devices; check before connecting.",
            "Pure copper cable is essential; CCA heats and drops voltage.",
          ],
          steps: [
            "List PoE devices and class.",
            "Sum power.",
            "Choose switch budget with margin.",
            "Check standards match.",
            "Monitor PoE usage.",
          ],
          example:
            "A shop installs 6 cameras (6 W each) and 2 APs (13 W each) on a 65 W PoE switch: 62 W total is too close; a 120 W model is chosen.",
          mistakes: ["Exceeding PoE budget.", "Passive PoE into standard devices.", "CCA cable."],
          practice: [
            "Calculate a PoE budget.",
            "Identify device PoE classes.",
            "Compare switch budgets.",
          ],
        },
        [
          Q("PoE+ standard?", ["802.3at", "802.3af", "802.11ac", "802.3u"], 0, "~25.5 W."),
          Q(
            "PoE budget is…",
            ["Total power available for all ports", "Per-cable length", "Data speed", "Price"],
            0,
            "Sum.",
          ),
          Q(
            "Passive PoE…",
            ["Can damage incompatible devices", "Always safe", "Is 802.3bt", "Has no voltage"],
            0,
            "Non-standard.",
          ),
        ],
        calcLab(
          "PoE budget.",
          [
            { label: "6 cameras × 6 W + 2 APs × 13 W (W)", answer: 62, tol: 0, unit: "W" },
            { label: "With 25% margin (W)", answer: 77.5, tol: 0, unit: "W" },
            { label: "Remaining on a 120 W switch (W)", answer: 58, tol: 0, unit: "W" },
          ],
          "36 + 26; × 1.25; 120 − 62.",
        ),
      ),
      L(
        "ln-sharing",
        "File and printer sharing",
        8,
        "Sharing resources is a main purpose of a LAN.",
        [
          UL(
            "Windows file sharing (SMB) with user permissions.",
            "Network printers with fixed IPs.",
            "NAS devices for central storage and backup.",
            "Map network drives (\\\\server\\share).",
            "Use accounts, not 'Everyone full control'.",
            "Back up shared data.",
          ),
        ],
        {
          about: [
            "Network printers connected by Ethernet with reserved IPs are more reliable than USB printers shared from a PC.",
            "SMBv1 is insecure (exploited by WannaCry); keep systems updated and use SMBv2/3.",
            "NAS devices (Synology, QNAP, or a Linux server with Samba) give central storage, user permissions and backups.",
          ],
          steps: [
            "Create shared folders.",
            "Set permissions.",
            "Map drives.",
            "Add network printer by IP.",
            "Test from client PCs.",
          ],
          example:
            "An accounting office moves files from individual PCs to a NAS with per-department folders and nightly backups.",
          mistakes: ["Everyone full control.", "SMBv1 enabled.", "Printer on changing IP."],
          practice: [
            "Share a folder with permissions.",
            "Add a printer by IP.",
            "Map a network drive.",
          ],
        },
        [
          Q("Insecure SMB version?", ["SMBv1", "SMBv3", "SMBv2", "None"], 0, "WannaCry."),
          Q(
            "Network printers should use…",
            ["Reserved IPs", "Changing IPs", "No IP", "Public IP"],
            0,
            "Reliability.",
          ),
          Q(
            "Map a share path format?",
            ["\\\\server\\share", "http://share", "C:share", "//share:80"],
            0,
            "UNC.",
          ),
        ],
        matchLab(
          "Match task to tool.",
          ["NAS", "Network printer", "Mapped drive"],
          [
            ["Central storage with backups", "NAS"],
            ["Printing from all PCs reliably", "Network printer"],
            ["Show a share as drive S: on a PC", "Mapped drive"],
            ["Per-department folders with permissions", "NAS"],
            ["Device added by IP 10.50.1.20", "Network printer"],
            ["\\\\fileserver\\accounts appears in This PC", "Mapped drive"],
          ],
          "Storage, printing, access.",
        ),
      ),
      L(
        "ln-vlan",
        "VLAN basics",
        9,
        "VLANs split one physical network into separate logical networks.",
        [
          UL(
            "Separate staff, students, guests, cameras, VoIP.",
            "Each VLAN = its own subnet.",
            "Access ports: one VLAN (untagged).",
            "Trunk ports: multiple VLANs (tagged, 802.1Q).",
            "Router/L3 switch routes between VLANs with rules.",
            "Improves security and reduces broadcast traffic.",
          ),
        ],
        {
          about: [
            "Example: VLAN 10 Staff 10.10.10.0/24, VLAN 20 Students 10.10.20.0/24, VLAN 30 CCTV 10.10.30.0/24, VLAN 99 Management.",
            "APs can broadcast multiple SSIDs mapped to VLANs (staff SSID → VLAN 10, guest SSID → VLAN 40).",
            "Inter-VLAN firewall rules decide which VLANs may talk (e.g. students can't reach CCTV).",
          ],
          steps: [
            "Define groups.",
            "Assign VLAN IDs and subnets.",
            "Configure access/trunk ports.",
            "Configure routing/firewall rules.",
            "Test isolation.",
          ],
          example:
            "A school puts cameras on VLAN 30; students on VLAN 20 can no longer access the NVR login page.",
          mistakes: [
            "Untagged trunks mismatched.",
            "No inter-VLAN rules.",
            "Management on user VLAN.",
          ],
          practice: [
            "Design VLANs for a school.",
            "Configure one VLAN on a smart switch.",
            "Test isolation.",
          ],
        },
        [
          Q(
            "Trunk ports carry…",
            ["Multiple tagged VLANs", "One untagged VLAN only", "Power only", "No traffic"],
            0,
            "802.1Q.",
          ),
          Q(
            "Each VLAN typically has…",
            ["Its own subnet", "Same subnet as others", "No IP", "Public IP"],
            0,
            "Separation.",
          ),
          Q(
            "VLAN tagging standard?",
            ["802.1Q", "802.11n", "802.3af", "802.1X only"],
            0,
            "Tagging.",
          ),
        ],
        matchLab(
          "Assign to VLAN.",
          ["Staff VLAN 10", "Student VLAN 20", "CCTV VLAN 30"],
          [
            ["Teacher laptops", "Staff VLAN 10"],
            ["Computer lab PCs", "Student VLAN 20"],
            ["NVR and IP cameras", "CCTV VLAN 30"],
            ["Bursar's PC", "Staff VLAN 10"],
            ["Student Wi-Fi SSID", "Student VLAN 20"],
            ["Gate camera", "CCTV VLAN 30"],
          ],
          "Group by role and security.",
        ),
      ),
      L(
        "ln-wireless",
        "Integrating Wi-Fi into the LAN",
        8,
        "Access points extend the wired LAN wirelessly.",
        [
          UL(
            "Wired APs connected to switches (often PoE).",
            "Disable DHCP/routing on APs (AP mode).",
            "Same SSID across APs for roaming.",
            "Map SSIDs to VLANs.",
            "Controller or cloud management for many APs.",
            "Plan channels to avoid overlap.",
          ),
        ],
        {
          about: [
            "Using an extra home router as an AP: set a LAN IP in the main subnet, disable its DHCP, connect via LAN port (not WAN).",
            "Controllers (Omada, UniFi, Aruba Instant On) let you manage dozens of APs centrally.",
            "Ceiling-mounted APs give better coverage than desk placement.",
          ],
          steps: [
            "Mount APs.",
            "Connect to PoE switch.",
            "Set AP mode/static IP.",
            "Configure SSIDs/VLANs.",
            "Survey coverage.",
          ],
          example:
            "A hotel deploys 8 ceiling APs managed by a cloud controller; guests roam seamlessly across floors.",
          mistakes: [
            "Router-as-AP via WAN port (double NAT).",
            "DHCP left on.",
            "All APs on same channel.",
          ],
          practice: [
            "Configure a spare router as an AP.",
            "Map SSIDs to VLANs.",
            "Plan channels for 3 APs.",
          ],
        },
        [
          Q(
            "Spare router used as AP should connect via…",
            ["LAN port with DHCP disabled", "WAN port with DHCP on", "USB", "Power only"],
            0,
            "Bridge.",
          ),
          Q(
            "Roaming needs…",
            ["Same SSID and password across APs", "Different SSIDs", "Hidden SSID", "WEP"],
            0,
            "Seamless.",
          ),
          Q(
            "Controllers allow…",
            ["Central management of many APs", "Faster cables", "Free internet", "Nothing"],
            0,
            "Scale.",
          ),
        ],
        orderLab(
          "Order the steps to add an access point to a LAN.",
          [
            "Mount the AP in a central/ceiling position",
            "Connect it to a PoE switch port",
            "Set it to AP mode with a static or reserved IP",
            "Disable its DHCP server",
            "Configure SSIDs and security (and VLANs)",
            "Walk-test coverage and roaming",
          ],
          "Physical, IP, wireless, test.",
        ),
      ),
      L(
        "ln-labels",
        "Labelling, documentation and diagrams",
        8,
        "Documentation turns a working network into a maintainable one.",
        [
          UL(
            "Label both ends of every cable.",
            "Patch panel port map.",
            "Switch port descriptions.",
            "IP address plan spreadsheet.",
            "Network diagram (logical and physical).",
            "Passwords stored securely.",
          ),
        ],
        {
          about: [
            "Use consistent schemes: e.g. 'R2-P14' (Room 2, Point 14) on outlet, panel port 14 labelled the same.",
            "Tools: draw.io/diagrams.net, spreadsheets for IP plans, password managers for credentials.",
            "Good documentation shortens troubleshooting from hours to minutes and helps new technicians.",
          ],
          steps: [
            "Choose a labelling scheme.",
            "Label cables and ports.",
            "Create port and IP maps.",
            "Draw diagrams.",
            "Update after every change.",
          ],
          example:
            "A technician called to a bank branch finds a perfect port map and fixes a faulty patch in 10 minutes.",
          mistakes: ["No labels.", "Outdated diagrams.", "Passwords on sticky notes."],
          practice: [
            "Label a small network.",
            "Draw a logical diagram.",
            "Create an IP plan table.",
          ],
        },
        [
          Q(
            "Label cables at…",
            ["Both ends", "One end", "Never", "Middle only"],
            0,
            "Traceability.",
          ),
          Q(
            "Diagram tool example?",
            ["draw.io", "Calculator", "Paint only", "Notepad only"],
            0,
            "Diagrams.",
          ),
          Q(
            "Passwords should be stored…",
            ["In a password manager", "On sticky notes", "On the switch", "In email"],
            0,
            "Security.",
          ),
        ],
        writeLab(
          "Write a short port map (4–6 lines) for a small office patch panel: panel port, outlet label, room/device, switch port.",
          [
            { type: "count", pattern: "\\d+", min: 8, label: "Includes port/outlet numbers" },
            { type: "any", words: ["switch", "sw"], label: "Mentions switch ports" },
            {
              type: "any",
              words: ["room", "office", "reception", "desk", "printer", "ap"],
              label: "Names locations/devices",
            },
            { type: "minWords", n: 20, label: "At least 20 words" },
          ],
          "Panel port → outlet → device → switch port.",
          {
            rows: 6,
            example:
              "Panel 01 → Outlet R1-P01 → Reception PC → Switch port 1\nPanel 02 → Outlet R1-P02 → Reception printer (10.50.1.20) → Switch port 2\nPanel 03 → Outlet R2-P01 → Manager desk → Switch port 3\nPanel 04 → Outlet C1-AP → Ceiling AP corridor → Switch port 24 (PoE)",
          },
        ),
      ),
    ]),
    chapter("Operating and troubleshooting", "advanced", [
      L(
        "ln-commands",
        "Essential network commands",
        10,
        "Command-line tools reveal what's happening on the network.",
        [
          TABLE(
            ["Command (Windows / Linux)", "Purpose"],
            ["ipconfig /all · ip a", "Show IP settings"],
            ["ping 10.50.1.1", "Test reachability and latency"],
            ["tracert · traceroute", "Show path hops"],
            ["nslookup · dig", "Test DNS"],
            ["arp -a · ip neigh", "Show IP-to-MAC table"],
            ["netstat -an · ss -tulpn", "Show connections/ports"],
          ),
        ],
        {
          about: [
            "ping results: replies with time in ms mean reachable; 'Request timed out' or 'Destination host unreachable' indicate problems (or ICMP blocked by firewalls).",
            "tracert shows where along the path delays or failures occur.",
            "ipconfig /release and /renew request a new DHCP lease; ipconfig /flushdns clears DNS cache.",
          ],
          steps: [
            "Check IP settings.",
            "Ping gateway.",
            "Ping external IP.",
            "nslookup a name.",
            "Trace route if needed.",
          ],
          example:
            "A user can't reach the internet; ipconfig shows 169.254.x.x, revealing a DHCP problem rather than ISP failure.",
          mistakes: [
            "Assuming ping failure always means down (firewall may block).",
            "Not checking ipconfig first.",
            "Ignoring DNS.",
          ],
          practice: ["Run each command.", "Interpret ping output.", "Trace route to google.com."],
        },
        [
          Q(
            "Show full IP settings on Windows?",
            ["ipconfig /all", "ping", "dir", "cls"],
            0,
            "Details.",
          ),
          Q("Test DNS?", ["nslookup", "arp", "netstat", "format"], 0, "Lookup."),
          Q(
            "Get new DHCP lease?",
            ["ipconfig /release then /renew", "ping -t", "tracert", "shutdown"],
            0,
            "Lease.",
          ),
        ],
        matchLab(
          "Match command to question.",
          ["ipconfig", "ping", "tracert"],
          [
            ["What is my IP and gateway?", "ipconfig"],
            ["Is the gateway reachable?", "ping"],
            ["Where along the path is the delay?", "tracert"],
            ["Did I get a DHCP address?", "ipconfig"],
            ["What is the latency to 8.8.8.8?", "ping"],
            ["Which hops lead to the server?", "tracert"],
          ],
          "Settings, reachability, path.",
        ),
      ),
      L(
        "ln-troubleshoot",
        "Troubleshooting methodology",
        10,
        "A structured approach (bottom-up through the layers) solves most LAN problems.",
        [
          UL(
            "Physical: power, cable, link lights, port.",
            "Data link: switch port, VLAN, MAC table, loops.",
            "Network: IP, mask, gateway, conflicts.",
            "Transport/app: firewall, services, DNS.",
            "Change one thing at a time.",
            "Document fixes.",
          ),
        ],
        {
          about: [
            "Start with questions: who is affected, since when, what changed?",
            "Swap known-good cables/ports to isolate faults quickly.",
            "Common LAN issues: bad patch cords, loops, IP conflicts, DHCP failure, wrong VLAN, overloaded PoE, switch overheating.",
          ],
          steps: [
            "Gather information.",
            "Check physical layer.",
            "Check IP layer.",
            "Test services.",
            "Fix, verify, document.",
          ],
          example:
            "Ten PCs in one room lose network; all connect to one small switch whose power adapter failed. Replacing it restores service.",
          mistakes: ["Random changes.", "Ignoring physical layer.", "No documentation."],
          practice: [
            "Troubleshoot a simulated fault.",
            "Write a fault log.",
            "Create a checklist.",
          ],
        },
        [
          Q(
            "Troubleshooting usually starts at…",
            ["Physical layer", "Application only", "DNS only", "Internet"],
            0,
            "Bottom-up.",
          ),
          Q(
            "Many PCs in one room offline →",
            ["Check their shared switch/uplink", "Reinstall Windows", "Change DNS", "Buy new PCs"],
            0,
            "Common point.",
          ),
          Q(
            "Best practice?",
            ["Change one thing at a time", "Change everything", "Never test", "Ignore users"],
            0,
            "Isolation.",
          ),
        ],
        orderLab(
          "Order the troubleshooting steps for 'PC can't access the server'.",
          [
            "Ask what changed and who is affected",
            "Check cable, link light and switch port",
            "Check IP, mask and gateway with ipconfig",
            "Ping the gateway and the server IP",
            "Check firewall/service on the server",
            "Fix, verify and record the solution",
          ],
          "Information, physical, IP, connectivity, service, document.",
        ),
      ),
      L(
        "ln-conflicts",
        "IP conflicts, DHCP failures and loops",
        9,
        "Three classic LAN problems and how to find them.",
        [
          UL(
            "IP conflict: two devices with same IP.",
            "DHCP failure: clients get 169.254.x.x.",
            "Rogue DHCP: second router hands wrong addresses.",
            "Loop: broadcast storm, all lights flashing, network frozen.",
            "Tools: arp -a, switch MAC tables, DHCP logs.",
            "Prevention: IP plan, DHCP snooping, STP.",
          ),
        ],
        {
          about: [
            "Rogue DHCP often comes from someone plugging a home router's LAN port into the network; clients get 192.168.0.x instead of the correct range.",
            "To find a loop: disconnect uplinks/cables one at a time until traffic normalises; managed switches show loop alerts.",
            "DHCP snooping on managed switches blocks unauthorised DHCP servers.",
          ],
          steps: [
            "Identify symptom pattern.",
            "Check client IPs.",
            "Find culprit via MAC tables.",
            "Remove/fix device.",
            "Enable prevention features.",
          ],
          example:
            "Students get 192.168.0.x addresses in a 10.10.20.0/24 lab; a technician finds a rogue router under a desk.",
          mistakes: [
            "Ignoring wrong IP ranges.",
            "Not enabling STP.",
            "No DHCP snooping on managed networks.",
          ],
          practice: [
            "Diagnose 3 scenarios.",
            "Find a device by MAC on a switch.",
            "Explain rogue DHCP.",
          ],
        },
        [
          Q(
            "Clients receive wrong IP range →",
            ["Rogue DHCP server", "Perfect network", "DNS issue", "Cable length"],
            0,
            "Unauthorised router.",
          ),
          Q(
            "All lights flashing, network frozen →",
            ["Loop/broadcast storm", "Normal", "Fast network", "Printer jam"],
            0,
            "Loop.",
          ),
          Q(
            "Feature blocking rogue DHCP?",
            ["DHCP snooping", "WPS", "UPnP", "QoS"],
            0,
            "Managed switches.",
          ),
        ],
        matchLab(
          "Match symptom to problem.",
          ["IP conflict", "Rogue DHCP", "Loop"],
          [
            ["Windows warns of duplicate address", "IP conflict"],
            ["PCs get 192.168.0.x instead of 10.10.20.x", "Rogue DHCP"],
            ["Whole LAN freezes after a cable was plugged in", "Loop"],
            ["Printer and PC both set to .20", "IP conflict"],
            ["Home router plugged in via LAN port", "Rogue DHCP"],
            ["Switch shows broadcast storm alert", "Loop"],
          ],
          "Duplicate, wrong range, storm.",
        ),
      ),
      L(
        "ln-performance",
        "Speed, duplex and performance",
        8,
        "Slow LANs are often caused by mismatched links or bottlenecks.",
        [
          UL(
            "Check link speed on device and switch.",
            "Duplex mismatch causes errors and slowness.",
            "Uplink bottlenecks between switches.",
            "Use iperf3 to test LAN throughput.",
            "Old switches (100 Mbps) limit speed.",
            "Heavy broadcast traffic slows big flat networks.",
          ),
        ],
        {
          about: [
            "iperf3 tests throughput between two devices (server: iperf3 -s; client: iperf3 -c server_ip). Gigabit LAN should achieve ~940 Mbps.",
            "A single 1 Gbps uplink shared by 40 users from a remote switch can bottleneck backups and file transfers.",
            "Link aggregation (LACP) or 10 Gbps uplinks solve uplink bottlenecks.",
          ],
          steps: [
            "Measure with iperf3.",
            "Check link speeds.",
            "Check errors on switch.",
            "Identify bottlenecks.",
            "Upgrade or reconfigure.",
          ],
          example:
            "Backups between floors run slowly because the inter-switch link is an old 100 Mbps switch; replacing it increases speed tenfold.",
          mistakes: [
            "Old 100 Mbps devices in the path.",
            "Forced duplex settings.",
            "Ignoring uplinks.",
          ],
          practice: [
            "Run iperf3 between two PCs.",
            "Check NIC link speed.",
            "Identify uplinks in a diagram.",
          ],
        },
        [
          Q(
            "Good Gigabit iperf3 result?",
            ["~940 Mbps", "~94 Mbps", "~9 Mbps", "~9,400 Mbps"],
            0,
            "Overhead.",
          ),
          Q(
            "Duplex mismatch causes…",
            ["Errors and slowness", "Faster speed", "Nothing", "Wi-Fi drop only"],
            0,
            "Collisions.",
          ),
          Q(
            "Uplink bottlenecks solved by…",
            ["Faster uplinks or LACP", "Longer cables", "Hubs", "Smaller switches"],
            0,
            "Capacity.",
          ),
        ],
        calcLab(
          "Transfer times.",
          [
            { label: "10 GB at 940 Mbps (s)", answer: 85.11, tol: 0.003, unit: "s" },
            { label: "10 GB at 94 Mbps (s)", answer: 851.1, tol: 0.003, unit: "s" },
            { label: "Speed-up factor", answer: 10, tol: 0, unit: "×" },
          ],
          "80,000 Mb/940; 80,000/94; ratio.",
        ),
      ),
      L(
        "ln-security",
        "LAN security basics",
        9,
        "Many attacks start inside the network. Basic controls reduce risk.",
        [
          UL(
            "Change default passwords on switches, APs, NVRs.",
            "Disable unused switch ports.",
            "Separate networks with VLANs.",
            "Keep firmware and OS updated.",
            "Use antivirus and firewalls on PCs.",
            "Physical security: lock cabinets.",
          ),
        ],
        {
          about: [
            "802.1X port authentication (enterprise) allows only authorised devices to connect.",
            "Shared Wi-Fi passwords in offices leak over time; use WPA2/3-Enterprise or rotate passwords.",
            "Ransomware spreads across file shares; least-privilege permissions and offline backups limit damage.",
          ],
          steps: [
            "Change defaults.",
            "Disable unused ports.",
            "Segment networks.",
            "Update.",
            "Back up and monitor.",
          ],
          example:
            "A visitor plugs a laptop into an empty meeting room port and accesses the finance share; disabling unused ports and adding VLANs prevents it.",
          mistakes: ["Open unused ports.", "Flat networks.", "No backups."],
          practice: [
            "Audit default passwords.",
            "Disable unused ports on a smart switch.",
            "Plan backups.",
          ],
        },
        [
          Q(
            "Unused switch ports should be…",
            ["Disabled", "Left open", "Mirrored", "Powered"],
            0,
            "Reduce access.",
          ),
          Q(
            "Port-based authentication standard?",
            ["802.1X", "802.3af", "802.11ac", "802.1Q"],
            0,
            "NAC.",
          ),
          Q(
            "Limit ransomware spread with…",
            [
              "Least privilege and offline backups",
              "Everyone full control",
              "No updates",
              "Open shares",
            ],
            0,
            "Defence.",
          ),
        ],
        matchLab(
          "Good practice or risk?",
          ["Good practice", "Risk"],
          [
            ["Locked network cabinet", "Good practice"],
            ["Switch admin password 'admin'", "Risk"],
            ["Guests on separate VLAN", "Good practice"],
            ["Active ports in empty meeting rooms", "Risk"],
            ["Regular offline backups", "Good practice"],
            ["Everyone has full access to all shares", "Risk"],
          ],
          "Would an attacker benefit?",
        ),
      ),
      L(
        "ln-backup",
        "Backups and NAS on the LAN",
        8,
        "Centralised storage and backups protect against disk failure, theft and ransomware.",
        [
          UL(
            "3-2-1 rule: 3 copies, 2 media, 1 offsite.",
            "NAS with RAID 1/5/6 for redundancy.",
            "RAID is not backup.",
            "Scheduled backups (nightly).",
            "Offline or immutable copies for ransomware.",
            "Test restores regularly.",
          ),
        ],
        {
          about: [
            "RAID 1 mirrors two disks; RAID 5 needs 3+ disks with one disk tolerance; capacity calculations differ.",
            "Cloud backups need upload bandwidth; initial backups may take days on slow uplinks.",
            "Restore tests prove backups work; many organisations discover failed backups only after disasters.",
          ],
          steps: [
            "Choose NAS/RAID.",
            "Set backup schedule.",
            "Create offsite copy.",
            "Protect from ransomware.",
            "Test restore.",
          ],
          example:
            "A clinic NAS with RAID 1 survives a disk failure; a weekly USB backup stored offsite saves data after a ransomware attack.",
          mistakes: [
            "Thinking RAID is backup.",
            "Never testing restores.",
            "Backups always connected.",
          ],
          practice: [
            "Calculate RAID capacities.",
            "Plan a 3-2-1 strategy.",
            "Perform a test restore.",
          ],
        },
        [
          Q(
            "3-2-1 rule?",
            ["3 copies, 2 media, 1 offsite", "3 disks, 2 PCs, 1 user", "321 GB", "None"],
            0,
            "Backup.",
          ),
          Q("RAID is…", ["Not a backup", "A backup", "Cloud", "Antivirus"], 0, "Redundancy only."),
          Q(
            "Ransomware protection?",
            ["Offline/immutable backups", "Always-connected drives", "No backups", "SMBv1"],
            0,
            "Isolation.",
          ),
        ],
        calcLab(
          "RAID capacity with 4 TB disks.",
          [
            { label: "RAID 1 with 2 disks (TB)", answer: 4, tol: 0, unit: "TB" },
            { label: "RAID 5 with 4 disks (TB)", answer: 12, tol: 0, unit: "TB" },
            { label: "RAID 6 with 5 disks (TB)", answer: 12, tol: 0, unit: "TB" },
          ],
          "Mirror; (n − 1) × 4; (n − 2) × 4.",
        ),
      ),
      L(
        "ln-cafe",
        "Setting up a cyber café or computer lab",
        9,
        "Cyber cafés and school labs are common LAN deployments in Tanzania.",
        [
          UL(
            "Star topology to a central switch.",
            "Fixed IPs or reservations per PC.",
            "Content filtering and time management software.",
            "Printer and scanner sharing.",
            "UPS and surge protection.",
            "Imaging/restore tools to reset PCs quickly.",
          ),
        ],
        {
          about: [
            "Deep-freeze/restore tools return PCs to a clean state at reboot, protecting against malware and misconfiguration.",
            "Café management software controls sessions, billing and printing.",
            "Bandwidth per user drops as users increase; QoS and limits keep service fair.",
          ],
          steps: [
            "Plan seats and ports.",
            "Cable and label.",
            "Configure IPs and sharing.",
            "Install management/restore tools.",
            "Test and open.",
          ],
          example:
            "A café in Mwanza with 20 PCs uses PC restore software, a 24-port switch, and 40 Mbps fiber with per-PC limits of 2 Mbps.",
          mistakes: ["No restore tool (malware spreads).", "No UPS.", "No bandwidth control."],
          practice: [
            "Design a 20-seat café LAN.",
            "Calculate bandwidth per seat.",
            "Write a daily checklist.",
          ],
        },
        [
          Q(
            "Restore tools…",
            [
              "Reset PCs to clean state at reboot",
              "Increase internet speed",
              "Replace switches",
              "Print files",
            ],
            0,
            "Protection.",
          ),
          Q(
            "Café software handles…",
            ["Sessions and billing", "Electricity", "Cables", "Antennas"],
            0,
            "Management.",
          ),
          Q(
            "Bandwidth fairness via…",
            ["QoS/per-user limits", "More cables", "Bigger monitors", "Nothing"],
            0,
            "Control.",
          ),
        ],
        calcLab(
          "Café bandwidth (40 Mbps line, 20 PCs).",
          [
            { label: "Equal share per PC (Mbps)", answer: 2, tol: 0, unit: "Mbps" },
            {
              label: "With 25% reserved for admin/printing: per PC (Mbps)",
              answer: 1.5,
              tol: 0,
              unit: "Mbps",
            },
            {
              label: "Daily revenue: 20 PCs × 10 h × 60% × TSh 1,000/h (TSh)",
              answer: 120000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "40/20; 30/20; 20 × 10 × 0.6 × 1000.",
        ),
      ),
      L(
        "ln-capstone",
        "Capstone: design and build an office LAN",
        10,
        "Bring everything together in a professional LAN project.",
        [
          UL(
            "Requirements and site survey.",
            "Floor plan with outlet locations.",
            "IP plan and VLANs.",
            "Equipment list and budget.",
            "Installation, labelling and testing.",
            "Documentation and handover.",
          ),
        ],
        {
          about: [
            "A capstone report should include diagrams (physical and logical), IP plan, port map, test results and a maintenance plan.",
            "Include a bill of materials with real local prices and labour.",
            "Present the project as you would to a client: clear, visual and justified.",
          ],
          steps: ["Survey.", "Design.", "Budget.", "Build and test.", "Document and present."],
          example:
            "A team designs a 25-user LAN for a SACCO office with VLANs, PoE cameras and NAS backups, delivering a complete documentation pack.",
          mistakes: ["No diagrams.", "No testing evidence.", "Unrealistic budgets."],
          practice: ["Choose a real site.", "Produce all documents.", "Present to classmates."],
        },
        [
          Q(
            "Capstone documentation includes…",
            ["Diagrams, IP plan, port map, tests", "Only photos", "Only invoice", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "Budget should use…",
            ["Real local prices", "Guesses", "Foreign prices only", "No numbers"],
            0,
            "Realistic.",
          ),
          Q(
            "Testing evidence shows…",
            ["Each link works to standard", "Nothing", "Colours", "Brand"],
            0,
            "Quality.",
          ),
        ],
        calcLab(
          "Project budget (TSh).",
          [
            { label: "Cable 2 boxes × 280,000", answer: 560000, tol: 0, unit: "TSh" },
            {
              label: "Plus switch 650,000 + panel 120,000 + 30 keystones × 6,000",
              answer: 1510000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Plus 30% labour", answer: 1963000, tol: 0, unit: "TSh" },
          ],
          "2 × 280k; + 650k + 120k + 180k; × 1.3.",
        ),
      ),
    ]),
  ],
  exam: [
    Q("Max copper Ethernet channel length?", ["100 m", "1,000 m", "10 m", "500 m"], 0, "Standard."),
    Q("T568B pin 2?", ["Orange", "White/orange", "Green", "Blue"], 0, "Colour code."),
    Q(
      "Gigabit link showing 100 Mbps suggests…",
      ["Broken pair in cable", "Perfect cable", "DNS issue", "Wi-Fi"],
      0,
      "4 pairs.",
    ),
    Q("Usable hosts in /24?", ["254", "256", "128", "62"], 0, "2⁸ − 2."),
    Q(
      "Broadcast address of 192.168.10.70/26?",
      ["192.168.10.127", "192.168.10.63", "192.168.10.255", "192.168.10.64"],
      0,
      "Block 64.",
    ),
    Q(
      "Which is a private address?",
      ["172.20.5.1", "8.8.4.4", "41.59.1.1", "1.0.0.1"],
      0,
      "RFC1918.",
    ),
    Q(
      "Switches learn…",
      ["MAC addresses per port", "Passwords", "DNS names", "Prices"],
      0,
      "MAC table.",
    ),
    Q("VLAN tagging standard?", ["802.1Q", "802.3at", "802.11ax", "802.1X"], 0, "Tags."),
    Q(
      "Rogue DHCP symptom?",
      ["Clients get the wrong IP range", "Faster speeds", "Cable breaks", "No power"],
      0,
      "Unauthorised server.",
    ),
    Q(
      "PoE budget of 120 W with 62 W used leaves…",
      ["58 W", "182 W", "62 W", "0 W"],
      0,
      "Subtract.",
    ),
    Q("RAID is…", ["Redundancy, not backup", "A backup", "A firewall", "A VLAN"], 0, "Different."),
    Q("First troubleshooting layer?", ["Physical", "Application", "DNS", "Cloud"], 0, "Bottom-up."),
  ],
};
