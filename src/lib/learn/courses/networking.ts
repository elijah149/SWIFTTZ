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
  slug: "computer-networking-fundamentals",
  app: "networking",
  title: E("Computer Networking Fundamentals"),
  tagline: E(
    "The core theory every IT professional needs: OSI and TCP/IP models, encapsulation, Ethernet and MAC, IPv4 and IPv6 addressing, subnetting, routing, NAT, DNS, DHCP, TCP vs UDP, HTTP/TLS, wireless and mobile networks, WAN and the internet in East Africa, security, packet analysis and cloud, with a lab (including Python labs) in every lesson.",
  ),
  chapters: [
    chapter("Networking concepts", "beginner", [
      L(
        "nf-intro",
        "What is computer networking?",
        8,
        "A network is a set of devices that exchange data using shared rules called protocols.",
        [
          UL(
            "Nodes: computers, phones, servers, IoT devices.",
            "Links: copper, fiber, radio.",
            "Intermediate devices: switches, routers, firewalls.",
            "Protocols: agreed rules (IP, TCP, HTTP).",
            "Services: web, email, file sharing, streaming.",
            "The internet is a network of networks.",
          ),
        ],
        {
          about: [
            "Networking began with ARPANET (1969) and TCP/IP (adopted 1983). Today billions of devices connect through ISPs, undersea cables and data centres.",
            "Networks enable mobile money (M-Pesa, Tigo Pesa), online banking, e-government services (e.g. TRA, NIDA, eGA systems), education platforms and business systems.",
            "Understanding fundamentals lets you troubleshoot, design and secure networks, and prepares you for certifications like CompTIA Network+ and Cisco CCNA.",
          ],
          steps: [
            "Identify the devices in a network.",
            "Identify the links.",
            "Identify the services used.",
            "Identify the protocols involved.",
            "Trace data from sender to receiver.",
          ],
          example:
            "Paying with mobile money at a shop: the phone sends data over 4G to the operator's network, which talks to bank and merchant systems via data centres, all using protocols.",
          mistakes: [
            "Thinking 'the internet' is one machine.",
            "Confusing Wi-Fi with internet access.",
            "Ignoring protocols.",
          ],
          practice: [
            "List 5 network services you used today.",
            "Draw how a WhatsApp message travels.",
            "Name devices between you and a website.",
          ],
        },
        [
          Q(
            "A protocol is…",
            ["A set of communication rules", "A cable", "A computer", "A password"],
            0,
            "Rules.",
          ),
          Q(
            "The internet is…",
            ["A network of networks", "One server", "Wi-Fi", "A website"],
            0,
            "Interconnected.",
          ),
          Q(
            "Wi-Fi is…",
            [
              "A local wireless link, not the internet itself",
              "The internet",
              "A protocol for email",
              "A cable",
            ],
            0,
            "Access method.",
          ),
        ],
        matchLab(
          "Classify each item.",
          ["Node", "Link", "Protocol"],
          [
            ["Laptop", "Node"],
            ["Fiber cable", "Link"],
            ["HTTP", "Protocol"],
            ["Server", "Node"],
            ["4G radio channel", "Link"],
            ["TCP", "Protocol"],
          ],
          "Devices, media, rules.",
        ),
      ),
      L(
        "nf-binary",
        "Bits, bytes and binary",
        9,
        "Networks move bits. Addresses and masks are binary numbers, so binary skills are essential.",
        [
          TABLE(
            ["Bit position", "128", "64", "32", "16", "8", "4", "2", "1"],
            ["192 =", "1", "1", "0", "0", "0", "0", "0", "0"],
            ["168 =", "1", "0", "1", "0", "1", "0", "0", "0"],
            ["255 =", "1", "1", "1", "1", "1", "1", "1", "1"],
            ["10 =", "0", "0", "0", "0", "1", "0", "1", "0"],
          ),
        ],
        {
          about: [
            "1 byte = 8 bits; an octet in an IPv4 address is one byte (0–255).",
            "Speeds are in bits per second (Mbps), file sizes in bytes (MB): divide Mbps by 8 for MB/s.",
            "Hexadecimal (base 16) is used in MAC and IPv6 addresses: one hex digit = 4 bits.",
          ],
          steps: [
            "Write place values 128…1.",
            "Subtract largest values that fit.",
            "Mark 1s and 0s.",
            "Check by adding.",
            "Practise with masks.",
          ],
          example: "Converting 255.255.255.192 shows 26 ones: that's why it's /26.",
          mistakes: ["Confusing Mb and MB.", "Wrong place values.", "Forgetting leading zeros."],
          practice: [
            "Convert 10 numbers to binary.",
            "Convert binary masks to CIDR.",
            "Convert hex digits to binary.",
          ],
        },
        [
          Q("1 byte =", ["8 bits", "4 bits", "16 bits", "1,000 bits"], 0, "Definition."),
          Q("100 Mbps ≈", ["12.5 MB/s", "100 MB/s", "800 MB/s", "1 MB/s"], 0, "÷ 8."),
          Q("One hex digit =", ["4 bits", "8 bits", "2 bits", "16 bits"], 0, "Nibble."),
        ],
        codeLab(
          "Use Python's format(n, '08b') to print 192 and 168 as 8-bit binary, then int(..., 2) to convert '11111111' and '00001010' back to decimal. Expected output, one per line: 11000000, 10101000, 255, 10",
          "# convert decimal to 8-bit binary and back\n",
          [
            {
              type: "outputLines",
              equals: ["11000000", "10101000", "255", "10"],
              label: "Prints the four results",
            },
            { type: "codeHas", words: ["format(", "int("], label: "Uses format() and int(…, 2)" },
          ],
          "print(format(192, '08b')) … print(int('11111111', 2))",
          "print(format(192, '08b'))\nprint(format(168, '08b'))\nprint(int('11111111', 2))\nprint(int('00001010', 2))",
        ),
      ),
      L(
        "nf-performance",
        "Bandwidth, latency, throughput and jitter",
        9,
        "Network performance has several dimensions.",
        [
          TABLE(
            ["Metric", "Meaning", "Unit"],
            ["Bandwidth", "Maximum capacity of a link", "Mbps/Gbps"],
            ["Throughput", "Actual data rate achieved", "Mbps"],
            ["Latency", "Delay for data to travel", "ms"],
            ["Jitter", "Variation in latency", "ms"],
            ["Packet loss", "Lost packets percentage", "%"],
          ),
        ],
        {
          about: [
            "Latency has components: propagation (distance; light in fiber ≈ 200,000 km/s), transmission, processing and queuing.",
            "Dar es Salaam to London fiber path (~9,000+ km) gives at least ~45 ms one way from propagation alone; real RTT often 150–200 ms.",
            "Voice/video need low latency (<150 ms one way), low jitter (<30 ms) and loss <1%.",
          ],
          steps: [
            "Measure throughput (speed test).",
            "Measure latency (ping).",
            "Measure jitter (multiple pings).",
            "Check loss.",
            "Compare with application needs.",
          ],
          example:
            "A team using a satellite link (600 ms RTT) struggles with calls; switching to fiber (40 ms RTT locally) solves it despite similar bandwidth.",
          mistakes: [
            "Thinking more bandwidth fixes latency.",
            "Ignoring jitter for calls.",
            "Confusing bandwidth with throughput.",
          ],
          practice: [
            "Ping a local and an international server.",
            "Calculate propagation delay.",
            "Compute jitter from ping samples.",
          ],
        },
        [
          Q("Latency measures…", ["Delay", "Capacity", "Price", "Signal colour"], 0, "Time."),
          Q(
            "Light in fiber travels about…",
            ["200,000 km/s", "300 km/s", "2,000 km/s", "3,000,000 km/s"],
            0,
            "≈ 2/3 c.",
          ),
          Q(
            "More bandwidth fixes latency?",
            ["Not necessarily", "Always", "Never matters", "Yes, completely"],
            0,
            "Different metrics.",
          ),
        ],
        calcLab(
          "Propagation delay (fiber 200,000 km/s).",
          [
            { label: "One-way for 9,000 km (ms)", answer: 45, tol: 0, unit: "ms" },
            { label: "Round trip (ms)", answer: 90, tol: 0, unit: "ms" },
            {
              label: "Geostationary satellite 2 × 36,000 km at 300,000 km/s one way (ms)",
              answer: 240,
              tol: 0,
              unit: "ms",
            },
          ],
          "9000/200000 s; × 2; 72,000/300,000 s.",
        ),
      ),
      L(
        "nf-osi",
        "The OSI model",
        10,
        "The OSI model divides networking into seven layers, helping us understand and troubleshoot.",
        [
          TABLE(
            ["#", "Layer", "Function", "Examples"],
            ["7", "Application", "Network services to apps", "HTTP, DNS, SMTP"],
            ["6", "Presentation", "Formats, encryption", "TLS, JPEG"],
            ["5", "Session", "Manage sessions", "RPC, sessions"],
            ["4", "Transport", "End-to-end delivery, ports", "TCP, UDP"],
            ["3", "Network", "Logical addressing, routing", "IP, ICMP"],
            ["2", "Data link", "Frames, MAC addresses", "Ethernet, Wi-Fi, switches"],
            ["1", "Physical", "Bits on media", "Cables, radio, hubs"],
          ),
        ],
        {
          about: [
            "Mnemonic (top-down): All People Seem To Need Data Processing.",
            "Each layer serves the one above and uses the one below. Devices are associated with layers: switches (L2), routers (L3), firewalls (L3–L7).",
            "Troubleshooting by layer: a broken cable is L1, wrong VLAN L2, wrong gateway L3, blocked port L4, DNS failure L7.",
          ],
          steps: [
            "Memorise layers.",
            "Map protocols to layers.",
            "Map devices to layers.",
            "Use for troubleshooting.",
            "Practise scenarios.",
          ],
          example:
            "A technician says 'it's a layer 1 problem' when a cable is cut, and 'layer 7' when the web server app crashed.",
          mistakes: [
            "Mixing up L2 and L3.",
            "Thinking OSI is a protocol.",
            "Ignoring the physical layer.",
          ],
          practice: [
            "Map 10 protocols to layers.",
            "Classify 6 faults by layer.",
            "Teach the mnemonic.",
          ],
        },
        [
          Q(
            "Routers operate at…",
            ["Layer 3", "Layer 1", "Layer 7", "Layer 2 only"],
            0,
            "Network.",
          ),
          Q("TCP and UDP are…", ["Layer 4", "Layer 2", "Layer 6", "Layer 1"], 0, "Transport."),
          Q(
            "Wrong default gateway is a layer…",
            ["3 problem", "1 problem", "7 problem", "5 problem"],
            0,
            "Routing.",
          ),
        ],
        orderLab(
          "Order the OSI layers from layer 1 (bottom) to layer 7 (top).",
          [
            "Physical",
            "Data link",
            "Network",
            "Transport",
            "Session",
            "Presentation",
            "Application",
          ],
          "Please Do Not Throw Sausage Pizza Away.",
        ),
      ),
      L(
        "nf-tcpip",
        "TCP/IP model and encapsulation",
        10,
        "The TCP/IP model is the practical model used on the internet.",
        [
          TABLE(
            ["TCP/IP layer", "OSI equivalent", "Data unit"],
            ["Application", "5–7", "Data/message"],
            ["Transport", "4", "Segment (TCP) / datagram (UDP)"],
            ["Internet", "3", "Packet"],
            ["Network access/Link", "1–2", "Frame / bits"],
          ),
        ],
        {
          about: [
            "Encapsulation: each layer adds a header. HTTP data → TCP segment (ports) → IP packet (IP addresses) → Ethernet frame (MAC addresses, FCS) → bits.",
            "De-encapsulation happens at the receiver: headers are removed layer by layer.",
            "Routers rewrite L2 frames at each hop, but IP addresses (without NAT) stay the same end to end.",
          ],
          steps: [
            "Start with application data.",
            "Add transport header.",
            "Add IP header.",
            "Add frame header/trailer.",
            "Transmit bits.",
          ],
          example:
            "When you open a website, your browser's HTTP request is encapsulated into TCP port 443, IP to the server address, and an Ethernet/Wi-Fi frame to your router's MAC.",
          mistakes: [
            "Thinking MAC addresses go end-to-end across the internet.",
            "Mixing segment/packet/frame.",
            "Forgetting headers add overhead.",
          ],
          practice: [
            "Draw encapsulation of a web request.",
            "Name PDUs per layer.",
            "Explain what a router changes.",
          ],
        },
        [
          Q("IP layer data unit?", ["Packet", "Frame", "Segment", "Bit"], 0, "PDU."),
          Q(
            "Across routers, what changes per hop?",
            [
              "MAC addresses (L2 frame)",
              "Destination IP always",
              "HTTP data",
              "Port numbers always",
            ],
            0,
            "Re-framing.",
          ),
          Q(
            "Encapsulation adds…",
            ["Headers at each layer", "Nothing", "Only encryption", "Only ports"],
            0,
            "Wrapping.",
          ),
        ],
        matchLab(
          "Match header field to layer.",
          ["Transport", "Internet", "Link"],
          [
            ["Source port 51515", "Transport"],
            ["Destination IP 41.59.10.2", "Internet"],
            ["Destination MAC aa:bb:cc:..", "Link"],
            ["TCP sequence number", "Transport"],
            ["TTL value", "Internet"],
            ["Frame check sequence", "Link"],
          ],
          "Ports, IPs, MACs.",
        ),
      ),
      L(
        "nf-media",
        "Transmission media",
        9,
        "Data travels over copper, fiber or radio, each with trade-offs.",
        [
          TABLE(
            ["Medium", "Distance", "Speed", "Notes"],
            ["Twisted pair (Cat6)", "100 m", "1–10 Gbps", "Cheap, LANs"],
            ["Coaxial", "Hundreds of m", "Up to ~1 Gbps (DOCSIS)", "Cable TV/internet"],
            ["Single-mode fiber", "10–100+ km", "10–400 Gbps", "Backbones, FTTH"],
            ["Multimode fiber", "300–550 m", "1–100 Gbps", "Buildings, data centres"],
            ["Wi-Fi", "Tens of m", "100 Mbps–several Gbps", "Mobile devices"],
            ["Microwave/satellite", "km to global", "Varies", "Rural, backhaul"],
          ),
        ],
        {
          about: [
            "Fiber is immune to electromagnetic interference and lightning-induced surges, important for links between buildings.",
            "Tanzania's National ICT Broadband Backbone (NICTBB) uses fiber across regions, linking to neighbouring countries and undersea cables.",
            "Wireless links (microwave towers) connect remote sites where fiber is not yet available.",
          ],
          steps: [
            "Determine distance.",
            "Determine speed need.",
            "Check environment (EMI, outdoors).",
            "Compare costs.",
            "Choose medium.",
          ],
          example:
            "A university connects two buildings 400 m apart with single-mode fiber, avoiding copper limits and lightning damage.",
          mistakes: [
            "Copper between buildings.",
            "Ignoring EMI near machines.",
            "Choosing Wi-Fi for fixed high-bandwidth links.",
          ],
          practice: [
            "Choose media for 5 scenarios.",
            "Research NICTBB routes.",
            "Compare costs per metre.",
          ],
        },
        [
          Q("Best for 10 km link?", ["Single-mode fiber", "Cat6", "Wi-Fi", "Coax"], 0, "Distance."),
          Q(
            "Fiber advantage?",
            ["Immune to EMI", "Cheapest always", "Easy to bend sharply", "Carries power"],
            0,
            "Light.",
          ),
          Q(
            "Tanzania's national backbone?",
            ["NICTBB", "TANESCO", "NHIF", "BRELA"],
            0,
            "Fiber backbone.",
          ),
        ],
        matchLab(
          "Choose the medium.",
          ["Twisted pair", "Fiber", "Wireless"],
          [
            ["Desk PC to switch 30 m away", "Twisted pair"],
            ["Link between buildings 600 m apart", "Fiber"],
            ["Phones moving around an office", "Wireless"],
            ["Office printer", "Twisted pair"],
            ["ISP backbone between cities", "Fiber"],
            ["Remote village tower link", "Wireless"],
          ],
          "Distance and mobility.",
        ),
      ),
      L(
        "nf-topologies",
        "Network types and topologies",
        8,
        "Networks are classified by size and arrangement.",
        [
          UL(
            "PAN, LAN, MAN, WAN, SAN (storage).",
            "Physical topology: star, bus, ring, mesh, hybrid.",
            "Logical topology: how data flows.",
            "Client–server vs peer-to-peer.",
            "Full mesh: every node to every other.",
            "Partial mesh in WAN/backbones for redundancy.",
          ),
        ],
        {
          about: [
            "Full mesh links needed: n(n − 1)/2. For 10 sites: 45 links, expensive; partial mesh balances cost and redundancy.",
            "Client–server centralises services (file servers, web); peer-to-peer shares directly (BitTorrent, small home sharing).",
            "Most enterprises use hierarchical (core–distribution–access) star designs.",
          ],
          steps: [
            "Identify scope.",
            "Choose topology.",
            "Plan redundancy.",
            "Choose service model.",
            "Document.",
          ],
          example:
            "A bank connects 8 branches in a partial mesh with dual links to two data centres for redundancy.",
          mistakes: [
            "Single point of failure.",
            "Full mesh where not needed.",
            "P2P for business data.",
          ],
          practice: [
            "Calculate mesh links.",
            "Draw a hierarchical design.",
            "Compare client-server vs P2P.",
          ],
        },
        [
          Q("Full mesh links for n nodes?", ["n(n − 1)/2", "n", "2n", "n²"], 0, "Combinations."),
          Q(
            "Most enterprise LANs use…",
            ["Hierarchical star", "Bus", "Ring", "Daisy chain"],
            0,
            "Design.",
          ),
          Q(
            "SAN stands for…",
            [
              "Storage area network",
              "Small area network",
              "Secure access node",
              "Satellite network",
            ],
            0,
            "Storage.",
          ),
        ],
        calcLab(
          "Mesh link counts.",
          [
            { label: "Full mesh, 5 sites", answer: 10, tol: 0, unit: "links" },
            { label: "Full mesh, 10 sites", answer: 45, tol: 0, unit: "links" },
            { label: "Hub-and-spoke, 10 sites (1 hub)", answer: 9, tol: 0, unit: "links" },
          ],
          "5 × 4/2; 10 × 9/2; n − 1.",
        ),
      ),
      L(
        "nf-standards",
        "Standards organisations and protocols",
        7,
        "Interoperability depends on open standards.",
        [
          TABLE(
            ["Body", "Responsible for"],
            ["IEEE", "Ethernet (802.3), Wi-Fi (802.11)"],
            ["IETF", "Internet protocols (RFCs: IP, TCP, HTTP)"],
            ["ITU", "Telecom standards, radio spectrum coordination"],
            ["ICANN/IANA", "Domain names, IP address allocation, port numbers"],
            ["AFRINIC", "IP addresses for Africa"],
            ["TCRA", "Tanzania communications regulation"],
          ),
        ],
        {
          about: [
            "RFCs (Requests for Comments) define internet protocols, e.g. RFC 791 (IPv4), RFC 1918 (private addresses).",
            "Regional Internet Registries allocate IP blocks; AFRINIC serves African ISPs and organisations.",
            "National regulators (TCRA in Tanzania) license operators and manage spectrum and .tz domains (via tzNIC).",
          ],
          steps: [
            "Identify the technology.",
            "Find the standard body.",
            "Read summaries of the standard.",
            "Check local regulation.",
            "Apply.",
          ],
          example:
            "A Tanzanian ISP obtains IPv4 and IPv6 blocks from AFRINIC and a licence from TCRA.",
          mistakes: [
            "Confusing IEEE and IETF roles.",
            "Ignoring regulation.",
            "Using non-standard equipment.",
          ],
          practice: ["Find RFC 1918.", "List .tz registrars.", "Match standards to bodies."],
        },
        [
          Q("Wi-Fi standards body?", ["IEEE", "IETF", "AFRINIC", "TCRA"], 0, "802.11."),
          Q(
            "Internet protocols are defined in…",
            ["RFCs (IETF)", "IEEE 802.3", "ITU-T only", "Wikipedia"],
            0,
            "IETF.",
          ),
          Q("African IP registry?", ["AFRINIC", "ARIN", "RIPE", "APNIC"], 0, "Region."),
        ],
        matchLab(
          "Match to the body.",
          ["IEEE", "IETF", "AFRINIC/IANA"],
          [
            ["802.3 Ethernet", "IEEE"],
            ["RFC 791 IPv4", "IETF"],
            ["IP block for a Tanzanian ISP", "AFRINIC/IANA"],
            ["802.11ax Wi-Fi 6", "IEEE"],
            ["HTTP/1.1 specification", "IETF"],
            ["Well-known port 443 assignment", "AFRINIC/IANA"],
          ],
          "Hardware/LAN vs internet protocols vs numbers.",
        ),
      ),
      L(
        "nf-ports",
        "TCP, UDP and port numbers",
        10,
        "Transport protocols deliver data between applications identified by ports.",
        [
          TABLE(
            ["Feature", "TCP", "UDP"],
            ["Connection", "Connection-oriented (3-way handshake)", "Connectionless"],
            ["Reliability", "Acknowledgements, retransmission", "Best effort"],
            ["Ordering", "Guaranteed", "Not guaranteed"],
            ["Overhead", "Higher", "Lower"],
            ["Uses", "Web, email, file transfer", "DNS, VoIP, video, gaming"],
          ),
        ],
        {
          about: [
            "Well-known ports: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 3389 RDP.",
            "A socket = IP address + port; connections are identified by source IP/port and destination IP/port plus protocol.",
            "TCP 3-way handshake: SYN → SYN-ACK → ACK. QUIC (HTTP/3) runs over UDP with its own reliability.",
          ],
          steps: [
            "Identify application.",
            "Choose TCP or UDP.",
            "Identify port.",
            "Check firewall rules.",
            "Verify with netstat/ss.",
          ],
          example:
            "A firewall blocking UDP 53 breaks DNS, so websites don't load even though TCP 443 is open.",
          mistakes: [
            "Assuming DNS is TCP only.",
            "Opening wrong ports.",
            "Exposing RDP 3389 to the internet.",
          ],
          practice: ["Memorise 10 ports.", "Use netstat -an.", "Draw the 3-way handshake."],
        },
        [
          Q("HTTPS port?", ["443", "80", "22", "25"], 0, "Secure web."),
          Q(
            "DNS mainly uses…",
            ["UDP 53 (and TCP 53)", "TCP 80", "UDP 443 only", "TCP 22"],
            0,
            "Lookups.",
          ),
          Q(
            "TCP handshake?",
            ["SYN, SYN-ACK, ACK", "ACK, ACK, ACK", "GET, POST", "HELLO, BYE"],
            0,
            "3-way.",
          ),
        ],
        codeLab(
          "Create a dictionary ports with http:80, https:443, ssh:22, dns:53. Then loop over the list ['https', 'dns', 'ssh'] and print the port for each. Expected output: 443, 53, 22 (one per line)",
          "ports = {}\n",
          [
            { type: "outputLines", equals: ["443", "53", "22"], label: "Prints 443, 53, 22" },
            {
              type: "codeHas",
              words: ["for ", "ports["],
              label: "Loops and looks up the dictionary",
            },
          ],
          "for s in ['https', 'dns', 'ssh']: print(ports[s])",
          "ports = {'http': 80, 'https': 443, 'ssh': 22, 'dns': 53}\nfor s in ['https', 'dns', 'ssh']:\n    print(ports[s])",
        ),
      ),
    ]),
    chapter("Addressing and routing", "intermediate", [
      L(
        "nf-ipv4",
        "IPv4 addresses and masks in depth",
        10,
        "IPv4 addresses have network and host portions defined by the subnet mask.",
        [
          UL(
            "32 bits in four octets.",
            "Mask marks network bits with 1s.",
            "Network address = IP AND mask.",
            "Broadcast = host bits all 1s.",
            "Special: 127.0.0.0/8 loopback, 169.254.0.0/16 APIPA, 224.0.0.0/4 multicast.",
            "Old classes A/B/C replaced by CIDR.",
          ),
        ],
        {
          about: [
            "Bitwise AND of IP and mask gives the network: 192.168.10.70 AND 255.255.255.192 = 192.168.10.64.",
            "Python's ipaddress module calculates networks, broadcasts and host counts reliably, useful for scripts and validation.",
            "Hosts on the same network communicate directly via ARP; different networks require a router.",
          ],
          steps: [
            "Write IP and mask.",
            "AND them.",
            "Find broadcast.",
            "List host range.",
            "Verify with a tool.",
          ],
          example:
            "A script using ipaddress validates hundreds of device IPs in a school's inventory, flagging ones outside their subnet.",
          mistakes: [
            "Assuming /24 everywhere.",
            "Using network/broadcast as host.",
            "Forgetting special ranges.",
          ],
          practice: [
            "Calculate 5 networks by hand.",
            "Verify with Python.",
            "List special ranges.",
          ],
        },
        [
          Q("Network address = IP …", ["AND mask", "OR mask", "+ mask", "XOR mask"], 0, "Bitwise."),
          Q(
            "Multicast range starts at…",
            ["224.0.0.0", "10.0.0.0", "192.168.0.0", "127.0.0.0"],
            0,
            "Class D.",
          ),
          Q("CIDR replaced…", ["Classful addressing", "IPv6", "DNS", "MAC"], 0, "Flexible masks."),
        ],
        codeLab(
          "Use the ipaddress module: create ip_network('192.168.10.70/26', strict=False) and print the network address, the broadcast address and the number of usable hosts (num_addresses - 2). Expected: 192.168.10.64, 192.168.10.127, 62",
          "import ipaddress\n",
          [
            {
              type: "outputLines",
              equals: ["192.168.10.64", "192.168.10.127", "62"],
              label: "Network, broadcast and hosts",
            },
            {
              type: "codeHas",
              words: ["ip_network", "broadcast_address"],
              label: "Uses ip_network and broadcast_address",
            },
          ],
          "n = ipaddress.ip_network('192.168.10.70/26', strict=False); print(n.network_address)…",
          "import ipaddress\nn = ipaddress.ip_network('192.168.10.70/26', strict=False)\nprint(n.network_address)\nprint(n.broadcast_address)\nprint(n.num_addresses - 2)",
        ),
      ),
      L(
        "nf-subnetting",
        "Subnetting and VLSM",
        10,
        "Subnetting splits a network into smaller ones; VLSM sizes each subnet to its needs.",
        [
          UL(
            "Borrow host bits to create subnets.",
            "Subnets = 2^borrowed bits.",
            "Hosts per subnet = 2^host bits − 2.",
            "VLSM: allocate largest subnets first.",
            "Point-to-point links: /30 (2 hosts) or /31.",
            "Avoid overlaps; document allocations.",
          ),
        ],
        {
          about: [
            "Dividing 10.0.0.0/24 into four /26 subnets gives .0, .64, .128, .192, each with 62 hosts.",
            "VLSM example for 192.168.50.0/24: Staff 100 hosts → /25 (.0–.127); Students 50 → /26 (.128–.191); Servers 20 → /27 (.192–.223); links → /30s.",
            "Good subnet plans leave room for growth.",
          ],
          steps: [
            "List subnets and host needs.",
            "Sort largest first.",
            "Choose prefix for each.",
            "Allocate sequentially.",
            "Document.",
          ],
          example:
            "A college allocates /25 for staff, /26 for labs and /27 for servers from one /24, avoiding waste.",
          mistakes: [
            "Allocating small subnets first (fragmentation).",
            "Overlapping ranges.",
            "No growth room.",
          ],
          practice: [
            "Do a VLSM plan for 4 departments.",
            "Calculate /30 link addresses.",
            "Check for overlaps.",
          ],
        },
        [
          Q(
            "Borrowing 2 bits from /24 gives…",
            ["4 subnets of /26", "2 subnets", "8 subnets", "1 subnet"],
            0,
            "2².",
          ),
          Q(
            "VLSM allocates…",
            ["Largest subnets first", "Smallest first", "Randomly", "All equal"],
            0,
            "Efficiency.",
          ),
          Q("Point-to-point link prefix?", ["/30 or /31", "/24", "/16", "/8"], 0, "2 hosts."),
        ],
        calcLab(
          "VLSM from 192.168.50.0/24.",
          [
            { label: "Prefix for 100 hosts (enter number after /)", answer: 25, tol: 0, unit: "" },
            { label: "Prefix for 50 hosts", answer: 26, tol: 0, unit: "" },
            {
              label: "Start (last octet) of the /27 after .0/25 and .128/26",
              answer: 192,
              tol: 0,
              unit: "",
            },
          ],
          "126 ≥ 100 → /25; 62 ≥ 50 → /26; 128 + 64.",
        ),
      ),
      L(
        "nf-ipv6",
        "IPv6 essentials",
        9,
        "IPv6 solves IPv4 exhaustion with 128-bit addresses.",
        [
          UL(
            "Written in 8 groups of 4 hex digits.",
            "Compress zeros: leading zeros and one '::'.",
            "Typical LAN prefix /64.",
            "Link-local fe80::/10 on every interface.",
            "Global unicast 2000::/3.",
            "SLAAC auto-configuration; no NAT needed.",
          ),
        ],
        {
          about: [
            "2001:0db8:0000:0000:0000:ff00:0042:8329 compresses to 2001:db8::ff00:42:8329.",
            "A /64 contains 2^64 addresses (~18 quintillion), so subnets never run out of host addresses.",
            "Many mobile networks and ISPs in Africa are rolling out IPv6; dual-stack runs IPv4 and IPv6 together.",
          ],
          steps: [
            "Read the address.",
            "Compress correctly.",
            "Identify prefix.",
            "Identify type.",
            "Test with ping -6.",
          ],
          example:
            "A phone on a mobile network shows a 2c0f: global IPv6 address (African allocation) plus a fe80:: link-local address.",
          mistakes: [
            "Using '::' twice.",
            "Expecting NAT like IPv4.",
            "Ignoring IPv6 firewall rules.",
          ],
          practice: [
            "Compress 3 addresses.",
            "Check your device's IPv6.",
            "Identify address types.",
          ],
        },
        [
          Q("IPv6 address length?", ["128 bits", "32 bits", "64 bits", "48 bits"], 0, "Size."),
          Q("Link-local prefix?", ["fe80::/10", "2000::/3", "ff00::/8", "::1"], 0, "Local link."),
          Q(
            "'::' may appear…",
            ["Once per address", "Twice", "Never", "Every group"],
            0,
            "Ambiguity.",
          ),
        ],
        calcLab(
          "IPv6 numbers.",
          [
            { label: "Groups in an IPv6 address", answer: 8, tol: 0, unit: "" },
            { label: "Bits per group", answer: 16, tol: 0, unit: "bits" },
            { label: "Host bits in a /64", answer: 64, tol: 0, unit: "bits" },
          ],
          "128/16; 4 hex × 4; 128 − 64.",
        ),
      ),
      L(
        "nf-arp",
        "ARP and local delivery",
        8,
        "ARP finds the MAC address for an IP on the local network.",
        [
          UL(
            "ARP request is broadcast: 'Who has 10.0.0.1?'",
            "Owner replies with its MAC (unicast).",
            "Results cached in ARP table.",
            "For remote IPs, device ARPs for the gateway.",
            "IPv6 uses Neighbor Discovery instead.",
            "ARP spoofing is an attack (MITM).",
          ),
        ],
        {
          about: [
            "When sending to a remote server, your PC never ARPs for the server; it sends frames to the gateway's MAC with the server's IP inside.",
            "ARP spoofing lets attackers impersonate the gateway; switches with Dynamic ARP Inspection can block it.",
            "arp -a shows the cache; stale entries can cause brief connectivity issues after device swaps.",
          ],
          steps: [
            "Determine if destination is local.",
            "ARP for destination or gateway.",
            "Receive reply.",
            "Cache entry.",
            "Send frame.",
          ],
          example:
            "After replacing a router, PCs can't reach the internet for a few minutes until their ARP caches update with the new gateway MAC.",
          mistakes: [
            "Thinking ARP crosses routers.",
            "Ignoring ARP spoofing risk.",
            "Confusing ARP with DNS.",
          ],
          practice: [
            "View your ARP table.",
            "Clear and observe it refill.",
            "Explain gateway ARP.",
          ],
        },
        [
          Q(
            "ARP request is sent as…",
            ["Broadcast", "Unicast to internet", "Email", "Multicast to DNS"],
            0,
            "Who-has.",
          ),
          Q(
            "For a remote server, PC ARPs for…",
            ["Gateway's MAC", "Server's MAC", "DNS MAC", "Nothing"],
            0,
            "Next hop.",
          ),
          Q("IPv6 replaces ARP with…", ["Neighbor Discovery", "DHCP", "DNS", "NAT"], 0, "NDP."),
        ],
        orderLab(
          "Order how PC A (10.0.0.5) sends to a website on the internet.",
          [
            "Check destination is not in the local subnet",
            "Look up the gateway's MAC in the ARP cache",
            "If missing, broadcast an ARP request for the gateway IP",
            "Receive the gateway's ARP reply",
            "Send the frame to the gateway MAC with the website's IP inside",
            "Gateway routes the packet onward",
          ],
          "Local or remote → gateway.",
        ),
      ),
      L(
        "nf-routing",
        "Routing basics and routing tables",
        10,
        "Routers forward packets based on routing tables.",
        [
          UL(
            "Routing table: destination network, next hop, interface, metric.",
            "Longest prefix match wins.",
            "Default route 0.0.0.0/0 for unknown destinations.",
            "Directly connected routes are automatic.",
            "TTL decreases at each hop (prevents loops).",
            "traceroute shows hops.",
          ),
        ],
        {
          about: [
            "Longest prefix match: for destination 10.1.2.5, a route to 10.1.2.0/24 beats 10.1.0.0/16, which beats 0.0.0.0/0.",
            "Home routers have one default route to the ISP; ISPs and enterprises have thousands of routes.",
            "Commands: Windows route print; Linux ip route; Cisco show ip route.",
          ],
          steps: [
            "Read routing table.",
            "Find matching routes.",
            "Apply longest prefix match.",
            "Forward to next hop.",
            "Verify with traceroute.",
          ],
          example:
            "A branch router sends 10.20.0.0/16 to head office via VPN and everything else (0.0.0.0/0) to the local ISP.",
          mistakes: ["Missing return routes.", "Wrong default route.", "Ignoring longest prefix."],
          practice: [
            "Run route print / ip route.",
            "Solve 5 longest-prefix questions.",
            "Trace route to a website.",
          ],
        },
        [
          Q(
            "Routing decision rule?",
            ["Longest prefix match", "Shortest prefix", "Random", "Alphabetical"],
            0,
            "Specific wins.",
          ),
          Q(
            "Default route?",
            ["0.0.0.0/0", "255.255.255.255/32", "127.0.0.1/8", "10.0.0.0/8"],
            0,
            "Catch-all.",
          ),
          Q(
            "TTL prevents…",
            ["Infinite loops", "Encryption", "DNS", "Wi-Fi drops"],
            0,
            "Hop limit.",
          ),
        ],
        matchLab(
          "Which route matches destination 10.1.2.5 best? Classify routes.",
          ["Best match", "Matches but less specific", "Does not match"],
          [
            ["10.1.2.0/24", "Best match"],
            ["10.1.0.0/16", "Matches but less specific"],
            ["10.2.0.0/16", "Does not match"],
            ["0.0.0.0/0", "Matches but less specific"],
            ["192.168.1.0/24", "Does not match"],
            ["10.0.0.0/8", "Matches but less specific"],
          ],
          "Longest matching prefix wins.",
        ),
      ),
      L(
        "nf-protocols-routing",
        "Static and dynamic routing protocols",
        9,
        "Routes can be configured manually or learned automatically.",
        [
          TABLE(
            ["Protocol", "Type", "Use"],
            ["Static", "Manual", "Small/simple networks"],
            ["RIP", "Distance vector (hop count)", "Legacy/small"],
            ["OSPF", "Link state", "Enterprise internal"],
            ["EIGRP", "Advanced distance vector (Cisco)", "Cisco enterprises"],
            ["BGP", "Path vector", "Internet between ISPs (AS)"],
          ),
        ],
        {
          about: [
            "BGP connects Autonomous Systems (ISPs, large organisations). Internet exchange points such as TIX (Tanzania Internet eXchange) let local ISPs exchange traffic locally, reducing latency and cost.",
            "OSPF calculates shortest paths with Dijkstra's algorithm using link costs (often based on bandwidth).",
            "Static routes are simple and secure but don't adapt to failures without extra configuration.",
          ],
          steps: [
            "Assess network size.",
            "Choose static vs dynamic.",
            "Configure protocol.",
            "Verify neighbours/routes.",
            "Monitor.",
          ],
          example:
            "Local traffic between two Tanzanian ISPs stays in-country via TIX rather than travelling to Europe and back.",
          mistakes: [
            "Static routes in large changing networks.",
            "Misconfigured BGP leaking routes.",
            "No documentation.",
          ],
          practice: [
            "Research TIX members.",
            "Compare OSPF and RIP.",
            "Configure a static route in a simulator.",
          ],
        },
        [
          Q(
            "Internet routing between ISPs uses…",
            ["BGP", "RIP", "ARP", "DHCP"],
            0,
            "Path vector.",
          ),
          Q("OSPF is…", ["Link state", "Distance vector", "Static", "Layer 2"], 0, "Dijkstra."),
          Q(
            "TIX helps…",
            ["Keep local traffic local", "Block internet", "Assign MACs", "Sell phones"],
            0,
            "Exchange point.",
          ),
        ],
        matchLab(
          "Choose routing approach.",
          ["Static", "OSPF", "BGP"],
          [
            ["Home office with one ISP", "Static"],
            ["University with 30 internal routers", "OSPF"],
            ["ISP peering at an internet exchange", "BGP"],
            ["Single branch to HQ link", "Static"],
            ["Enterprise needing fast internal convergence", "OSPF"],
            ["Company with two ISPs and its own AS", "BGP"],
          ],
          "Scale and boundary.",
        ),
      ),
      L(
        "nf-nat",
        "NAT and PAT",
        8,
        "NAT translates private addresses to public ones.",
        [
          UL(
            "Static NAT: one private ↔ one public.",
            "Dynamic NAT: pool of public addresses.",
            "PAT (NAT overload): many devices share one IP using ports.",
            "CGNAT: ISP-level NAT (100.64.0.0/10).",
            "Port forwarding: inbound mapping.",
            "IPv6 largely removes NAT need.",
          ),
        ],
        {
          about: [
            "PAT tracks connections: 192.168.1.10:51000 → 41.x.x.x:62001. Up to ~64,000 ports per public IP per protocol.",
            "CGNAT conserves scarce IPv4 but blocks inbound connections and complicates some apps.",
            "NAT is not a firewall by design, but it hides internal addresses; real firewalls are still needed.",
          ],
          steps: [
            "Identify inside/outside.",
            "Choose NAT type.",
            "Configure.",
            "Verify translations.",
            "Add port forwards as needed.",
          ],
          example:
            "A hotel with 200 guests shares one public IP using PAT; each guest connection is distinguished by port.",
          mistakes: [
            "Thinking NAT is complete security.",
            "Not understanding CGNAT limits.",
            "Port exhaustion in large networks.",
          ],
          practice: [
            "Explain PAT with a table.",
            "Check if you're behind CGNAT.",
            "Calculate ports per user.",
          ],
        },
        [
          Q(
            "Many devices share one IP using…",
            ["PAT", "Static NAT", "ARP", "DNS"],
            0,
            "Overload.",
          ),
          Q(
            "CGNAT range?",
            ["100.64.0.0/10", "10.0.0.0/8", "224.0.0.0/4", "169.254.0.0/16"],
            0,
            "Shared space.",
          ),
          Q(
            "NAT is…",
            ["Not a full firewall", "A full firewall", "Encryption", "Routing protocol"],
            0,
            "Translation.",
          ),
        ],
        calcLab(
          "PAT capacity.",
          [
            { label: "Usable ports ~64,000 ÷ 200 guests", answer: 320, tol: 0, unit: "ports" },
            { label: "Guests possible at 500 ports each", answer: 128, tol: 0, unit: "" },
            {
              label: "Public IPs needed for 1,000 users at 500 ports each (round up)",
              answer: 8,
              tol: 0,
              unit: "IPs",
            },
          ],
          "64000/200; 64000/500; ceil(1000/128).",
        ),
      ),
      L(
        "nf-dns",
        "DNS in depth",
        10,
        "DNS is the internet's phone book, resolving names to addresses.",
        [
          TABLE(
            ["Record", "Purpose"],
            ["A", "Name → IPv4"],
            ["AAAA", "Name → IPv6"],
            ["CNAME", "Alias to another name"],
            ["MX", "Mail servers for a domain"],
            ["TXT", "Verification, SPF/DKIM"],
            ["NS", "Authoritative name servers"],
          ),
        ],
        {
          about: [
            "Resolution: client → recursive resolver → root servers → TLD servers (.tz, .com) → authoritative servers → answer cached with TTL.",
            ".tz domains are managed by tzNIC; e.g. co.tz, ac.tz, go.tz second-level domains.",
            "DNS problems look like 'internet down' even when connectivity is fine; always test with nslookup/dig.",
          ],
          steps: [
            "Client queries resolver.",
            "Resolver queries root.",
            "Then TLD.",
            "Then authoritative.",
            "Answer cached and returned.",
          ],
          example:
            "A company moves its website to a new host; it updates the A record and lowers TTL in advance so the change propagates quickly.",
          mistakes: [
            "Forgetting TTL delays.",
            "Wrong MX records breaking email.",
            "No SPF/DKIM (mail marked spam).",
          ],
          practice: [
            "Use nslookup -type=MX on a domain.",
            "Trace resolution with dig +trace.",
            "List records for a site.",
          ],
        },
        [
          Q("Record for mail servers?", ["MX", "A", "CNAME", "PTR"], 0, "Mail."),
          Q("IPv6 address record?", ["AAAA", "A", "MX", "TXT"], 0, "Quad-A."),
          Q(
            ".tz domains are managed by…",
            ["tzNIC", "ICANN directly", "TANESCO", "AFRINIC"],
            0,
            "ccTLD.",
          ),
        ],
        orderLab(
          "Order DNS resolution for www.example.co.tz (uncached).",
          [
            "Client asks its recursive resolver",
            "Resolver asks a root server",
            "Root refers to the .tz TLD servers",
            "TLD servers refer to example.co.tz's authoritative servers",
            "Authoritative server returns the A record",
            "Resolver caches and returns the answer to the client",
          ],
          "Root → TLD → authoritative.",
        ),
      ),
      L(
        "nf-dhcp",
        "DHCP: DORA process",
        8,
        "DHCP automatically configures hosts using four messages.",
        [
          UL(
            "Discover (client broadcast).",
            "Offer (server proposes address).",
            "Request (client asks for it).",
            "Acknowledge (server confirms).",
            "Lease renewal at 50% of lease time.",
            "DHCP relay for other subnets (ip helper-address).",
          ),
        ],
        {
          about: [
            "Because Discover is a broadcast, DHCP servers on other subnets need relays on routers.",
            "Options delivered: subnet mask, gateway (option 3), DNS (option 6), domain name, lease time, and more.",
            "DHCP starvation and rogue DHCP are attacks; DHCP snooping mitigates them.",
          ],
          steps: [
            "Client sends Discover.",
            "Server Offers.",
            "Client Requests.",
            "Server ACKs.",
            "Client configures and renews later.",
          ],
          example:
            "A campus runs one central DHCP server; routers relay requests from 20 VLANs to it.",
          mistakes: [
            "No relay across VLANs.",
            "Overlapping scopes on two servers.",
            "Too long leases in busy networks.",
          ],
          practice: ["Memorise DORA.", "Capture DHCP in Wireshark.", "Calculate renewal time."],
        },
        [
          Q(
            "DORA stands for…",
            [
              "Discover, Offer, Request, Acknowledge",
              "Data, Order, Route, Accept",
              "DNS, OSPF, RIP, ARP",
              "Download, Open, Run, Apply",
            ],
            0,
            "Sequence.",
          ),
          Q(
            "Discover is sent as…",
            ["Broadcast", "Unicast to internet", "Email", "Multicast to router only"],
            0,
            "No IP yet.",
          ),
          Q("Renewal attempted at…", ["50% of lease", "99%", "1%", "Never"], 0, "T1."),
        ],
        orderLab(
          "Order the DHCP messages.",
          ["DHCPDISCOVER", "DHCPOFFER", "DHCPREQUEST", "DHCPACK"],
          "D-O-R-A.",
        ),
      ),
    ]),
    chapter("Services, security and the wider internet", "advanced", [
      L(
        "nf-http",
        "HTTP, HTTPS and TLS",
        9,
        "The web runs on HTTP; HTTPS adds encryption and authentication with TLS.",
        [
          UL(
            "HTTP methods: GET, POST, PUT, DELETE.",
            "Status codes: 200 OK, 301 redirect, 404 not found, 500 server error.",
            "HTTPS = HTTP over TLS (port 443).",
            "Certificates prove server identity (CA-signed).",
            "HTTP/2 multiplexes; HTTP/3 uses QUIC over UDP.",
            "HSTS forces HTTPS.",
          ),
        ],
        {
          about: [
            "TLS handshake negotiates keys; afterwards data is encrypted. Let's Encrypt offers free certificates widely used by Tanzanian sites.",
            "Browsers warn on invalid/expired certificates; never ignore warnings on banking or login sites.",
            "Developer tools (Network tab) show requests, status codes and timings.",
          ],
          steps: [
            "Open a site.",
            "Inspect certificate.",
            "View requests in DevTools.",
            "Note status codes.",
            "Check HTTP version.",
          ],
          example:
            "A company site shows 'Not secure'; installing a Let's Encrypt certificate and redirecting HTTP to HTTPS fixes it.",
          mistakes: [
            "Ignoring certificate warnings.",
            "Mixed content (HTTP resources on HTTPS pages).",
            "Expired certificates.",
          ],
          practice: [
            "Inspect 3 certificates.",
            "Find status codes in DevTools.",
            "Explain 301 vs 404.",
          ],
        },
        [
          Q("404 means…", ["Not found", "OK", "Server error", "Redirect"], 0, "Status."),
          Q("HTTP/3 uses…", ["QUIC over UDP", "TCP only", "FTP", "SMTP"], 0, "Modern."),
          Q(
            "Free certificates widely from…",
            ["Let's Encrypt", "TRA", "TCRA", "WhatsApp"],
            0,
            "CA.",
          ),
        ],
        matchLab(
          "Match status code to meaning.",
          ["Success", "Redirect", "Error"],
          [
            ["200", "Success"],
            ["301", "Redirect"],
            ["404", "Error"],
            ["204", "Success"],
            ["302", "Redirect"],
            ["500", "Error"],
          ],
          "2xx, 3xx, 4xx/5xx.",
        ),
      ),
      L(
        "nf-apps",
        "Email and other application protocols",
        8,
        "Many services rely on standard application protocols.",
        [
          TABLE(
            ["Protocol", "Port", "Use"],
            ["SMTP", "25/587", "Sending mail"],
            ["IMAP", "143/993", "Reading mail (sync)"],
            ["POP3", "110/995", "Downloading mail"],
            ["SSH", "22", "Secure remote shell"],
            ["RDP", "3389", "Remote desktop"],
            ["SNMP", "161", "Device monitoring"],
            ["NTP", "123", "Time sync"],
          ),
        ],
        {
          about: [
            "IMAP keeps mail on the server and syncs across devices; POP3 downloads and often deletes from server.",
            "Secure variants (SMTPS/submission with TLS, IMAPS 993, POP3S 995) should always be used.",
            "NTP keeps clocks accurate, essential for logs, certificates and authentication.",
          ],
          steps: [
            "Identify service.",
            "Know protocol and port.",
            "Use secure variant.",
            "Configure firewall.",
            "Test.",
          ],
          example:
            "An office sets up phones and laptops with IMAP so emails sync everywhere instead of POP3 downloading to one PC.",
          mistakes: [
            "Unencrypted mail protocols.",
            "Exposing SSH/RDP with weak passwords.",
            "Ignoring time sync.",
          ],
          practice: [
            "Configure email client with IMAP.",
            "Connect via SSH.",
            "Check system time sync.",
          ],
        },
        [
          Q("Sync mail across devices?", ["IMAP", "POP3", "SMTP", "FTP"], 0, "Server-based."),
          Q(
            "Secure remote shell?",
            ["SSH (22)", "Telnet (23)", "FTP (21)", "HTTP (80)"],
            0,
            "Encrypted.",
          ),
          Q("Time sync protocol?", ["NTP", "SNMP", "SMTP", "DNS"], 0, "Clocks."),
        ],
        matchLab(
          "Match protocol to task.",
          ["SMTP", "IMAP", "SSH"],
          [
            ["Send an email", "SMTP"],
            ["Read inbox on phone and laptop", "IMAP"],
            ["Administer a Linux server", "SSH"],
            ["Port 587 submission", "SMTP"],
            ["Port 993", "IMAP"],
            ["Port 22", "SSH"],
          ],
          "Send, read, administer.",
        ),
      ),
      L(
        "nf-wireless",
        "Wireless and mobile networks",
        9,
        "Wireless technologies connect most users in East Africa.",
        [
          TABLE(
            ["Generation", "Key tech", "Typical use"],
            ["2G", "GSM/EDGE", "Voice, SMS, USSD (mobile money)"],
            ["3G", "UMTS/HSPA", "Basic data"],
            ["4G", "LTE", "Broadband mobile data"],
            ["5G", "NR", "High speed, low latency, fixed wireless"],
            ["Wi-Fi", "802.11", "Local wireless LAN"],
            ["LPWAN", "LoRaWAN, NB-IoT", "IoT sensors"],
          ),
        ],
        {
          about: [
            "USSD menus over 2G still power much mobile money activity because they work on basic phones.",
            "Cell towers connect to the core network via fiber or microwave backhaul.",
            "Wireless shares airtime; more users and interference reduce per-user throughput.",
          ],
          steps: [
            "Identify technology.",
            "Consider coverage.",
            "Consider capacity.",
            "Consider device support.",
            "Choose.",
          ],
          example:
            "A farming cooperative uses NB-IoT soil sensors, 4G for the office router and USSD for farmer payments.",
          mistakes: [
            "Assuming 5G everywhere.",
            "Ignoring backhaul limits.",
            "Wrong tech for IoT battery life.",
          ],
          practice: [
            "Check network generations on your phone.",
            "Map operator coverage.",
            "Choose tech for 4 scenarios.",
          ],
        },
        [
          Q(
            "USSD mobile money works over…",
            ["2G/GSM signalling", "Fiber only", "Wi-Fi only", "Satellite only"],
            0,
            "Basic phones.",
          ),
          Q("LPWAN examples?", ["LoRaWAN, NB-IoT", "Wi-Fi 6", "Ethernet", "HDMI"], 0, "Low power."),
          Q(
            "Tower backhaul uses…",
            ["Fiber or microwave", "USB", "Bluetooth", "Nothing"],
            0,
            "Transport.",
          ),
        ],
        matchLab(
          "Pick the technology.",
          ["4G/5G", "Wi-Fi", "LoRaWAN/NB-IoT"],
          [
            ["Router for a rural shop without fiber", "4G/5G"],
            ["Laptops inside an office", "Wi-Fi"],
            ["Battery water-level sensors over 5 km", "LoRaWAN/NB-IoT"],
            ["Phones on the move between towns", "4G/5G"],
            ["Classroom tablets", "Wi-Fi"],
            ["Smart meters reporting daily", "LoRaWAN/NB-IoT"],
          ],
          "Mobility, local, low power.",
        ),
      ),
      L(
        "nf-internet-ea",
        "The internet in East Africa: cables, ISPs and IXPs",
        8,
        "International connectivity reaches Tanzania via undersea cables landing on the coast.",
        [
          UL(
            "Undersea cables: SEACOM, EASSy, and newer systems like 2Africa.",
            "Landing stations in Dar es Salaam and the region.",
            "National backbone (NICTBB) distributes capacity.",
            "ISPs and mobile operators buy transit.",
            "IXPs (TIX, Arusha IXP) keep local traffic local.",
            "Content caches (CDNs) bring popular content closer.",
          ),
        ],
        {
          about: [
            "Cable cuts (e.g. undersea damage) can slow international traffic regionally; redundancy across multiple cables reduces impact.",
            "CDN caches hosted locally (video platforms, software updates) reduce international bandwidth needs and latency.",
            "Neighbouring landlocked countries (Rwanda, Burundi, Zambia, Uganda, DRC) often reach the sea via Tanzanian fiber.",
          ],
          steps: [
            "Identify your ISP.",
            "Trace route to international sites.",
            "Identify local vs international hops.",
            "Compare latency.",
            "Understand redundancy.",
          ],
          example:
            "During an undersea cable outage, traffic reroutes via other cables; users notice slower international sites while local services stay fast thanks to TIX and local caches.",
          mistakes: [
            "Assuming all slowness is local ISP.",
            "Ignoring CDNs.",
            "Single upstream for critical businesses.",
          ],
          practice: [
            "Traceroute to a local and a European site.",
            "Research cable landing in Dar.",
            "Explain IXP benefits.",
          ],
        },
        [
          Q(
            "Undersea cable serving East Africa?",
            ["SEACOM", "TANESCO", "NHIF", "BRELA"],
            0,
            "Submarine.",
          ),
          Q(
            "IXPs keep…",
            ["Local traffic local", "Traffic international", "Prices higher", "Electricity stable"],
            0,
            "Peering.",
          ),
          Q(
            "CDNs reduce…",
            ["Latency and international bandwidth", "Security", "Local speed", "DNS"],
            0,
            "Caching.",
          ),
        ],
        calcLab(
          "Bandwidth savings with a local cache.",
          [
            {
              label: "ISP traffic 10 Gbps, 40% served by local caches: international (Gbps)",
              answer: 6,
              tol: 0,
              unit: "Gbps",
            },
            {
              label: "Monthly transit cost at USD 2/Mbps for international traffic (USD)",
              answer: 12000,
              tol: 0,
              unit: "USD",
            },
            { label: "Savings vs no cache (USD)", answer: 8000, tol: 0, unit: "USD" },
          ],
          "10 × 0.6; 6000 Mbps × 2; 10,000 × 2 − 12,000.",
        ),
      ),
      L(
        "nf-security",
        "Network security fundamentals",
        10,
        "Security protects confidentiality, integrity and availability (CIA).",
        [
          UL(
            "Firewalls: stateful filtering, NGFW app awareness.",
            "IDS/IPS detect/prevent attacks.",
            "VPNs encrypt traffic over untrusted networks.",
            "Segmentation and least privilege.",
            "Patch management and strong authentication (MFA).",
            "Monitoring and logging (SIEM).",
          ),
        ],
        {
          about: [
            "Common attacks: phishing, malware/ransomware, DDoS, MITM (ARP spoofing, rogue Wi-Fi), brute force on exposed services.",
            "Defence in depth: multiple layers (perimeter firewall, internal segmentation, endpoint protection, user training, backups).",
            "Tanzania's Cybercrimes Act (2015) and Personal Data Protection Act (2022) set legal obligations for organisations.",
          ],
          steps: [
            "Identify assets.",
            "Assess threats.",
            "Apply controls in layers.",
            "Monitor.",
            "Respond and improve.",
          ],
          example:
            "An SME blocks inbound RDP, enables MFA on email, segments its POS network and runs offline backups; a later ransomware attempt fails to spread.",
          mistakes: ["Single layer of defence.", "Exposed management services.", "No logging."],
          practice: [
            "List CIA examples.",
            "Audit open ports with a scanner (on your own network).",
            "Write a basic firewall policy.",
          ],
        },
        [
          Q(
            "CIA stands for…",
            [
              "Confidentiality, Integrity, Availability",
              "Computer, Internet, Access",
              "Cyber Intelligence Agency",
              "Code, Install, Admin",
            ],
            0,
            "Triad.",
          ),
          Q(
            "DDoS attacks…",
            ["Availability", "Confidentiality only", "Integrity only", "Nothing"],
            0,
            "Overload.",
          ),
          Q(
            "Defence in depth means…",
            ["Multiple security layers", "One strong firewall only", "No users", "Open networks"],
            0,
            "Layers.",
          ),
        ],
        matchLab(
          "Match threat to CIA impact.",
          ["Confidentiality", "Integrity", "Availability"],
          [
            ["Stolen customer database", "Confidentiality"],
            ["Altered bank transfer amount", "Integrity"],
            ["Website down from DDoS", "Availability"],
            ["Eavesdropping on unencrypted Wi-Fi", "Confidentiality"],
            ["Tampered software update", "Integrity"],
            ["Ransomware encrypting servers", "Availability"],
          ],
          "Secrecy, correctness, uptime.",
        ),
      ),
      L(
        "nf-wireshark",
        "Packet analysis with Wireshark",
        9,
        "Packet capture shows exactly what happens on the network.",
        [
          UL(
            "Capture on an interface.",
            "Display filters: ip.addr==10.0.0.5, dns, tcp.port==443, http.",
            "Follow TCP stream.",
            "Statistics: protocol hierarchy, conversations.",
            "Look for retransmissions, resets, errors.",
            "Only capture on networks you're authorised to monitor.",
          ),
        ],
        {
          about: [
            "Wireshark reveals DNS queries, TCP handshakes, TLS negotiations and DHCP DORA, making theory visible.",
            "Retransmissions and duplicate ACKs point to loss or congestion; RSTs show refused connections.",
            "Capturing others' traffic without permission may violate law and policy; practise on your own lab.",
          ],
          steps: [
            "Start capture.",
            "Generate traffic.",
            "Stop capture.",
            "Apply filters.",
            "Analyse and summarise.",
          ],
          example:
            "A student captures traffic while opening a website and identifies the DNS query, TCP handshake and TLS Client Hello.",
          mistakes: [
            "Capturing without permission.",
            "No filters (overwhelming).",
            "Misreading encrypted traffic expectations.",
          ],
          practice: [
            "Capture a DNS lookup.",
            "Find a TCP handshake.",
            "Use protocol hierarchy statistics.",
          ],
        },
        [
          Q("Filter for DNS?", ["dns", "http.port", "mac==dns", "port80"], 0, "Display filter."),
          Q(
            "Many retransmissions suggest…",
            ["Packet loss/congestion", "Perfect network", "DNS working", "Nothing"],
            0,
            "Problems.",
          ),
          Q(
            "Capturing on others' networks requires…",
            ["Authorisation", "Nothing", "A faster PC", "Wi-Fi 6"],
            0,
            "Legal/ethical.",
          ),
        ],
        codeLab(
          "Simulate protocol statistics. Count how many lines in log start with 'TCP' and 'UDP', then print 'TCP 4' and 'UDP 2'.",
          "log = ['TCP 443', 'UDP 53', 'TCP 443', 'TCP 80', 'UDP 53', 'TCP 443']\n",
          [
            { type: "outputLines", equals: ["TCP 4", "UDP 2"], label: "Prints the counts" },
            { type: "codeHas", words: ["for ", "split"], label: "Loops and splits each line" },
          ],
          "counts = {}; for line in log: p = line.split()[0]; counts[p] = counts.get(p, 0) + 1",
          "log = ['TCP 443', 'UDP 53', 'TCP 443', 'TCP 80', 'UDP 53', 'TCP 443']\ncounts = {}\nfor line in log:\n    p = line.split()[0]\n    counts[p] = counts.get(p, 0) + 1\nprint('TCP', counts['TCP'])\nprint('UDP', counts['UDP'])",
        ),
      ),
      L(
        "nf-cloud",
        "Virtualisation, data centres and cloud networking",
        8,
        "Modern services run in virtualised data centres and clouds.",
        [
          UL(
            "Virtual machines and containers share physical servers.",
            "Virtual switches and networks (VPC).",
            "IaaS, PaaS, SaaS models.",
            "Load balancers distribute traffic.",
            "Local data centres growing in Tanzania and East Africa.",
            "Hybrid: on-premises + cloud via VPN/direct links.",
          ),
        ],
        {
          about: [
            "A cloud VPC has subnets, route tables, security groups and gateways, the same fundamentals as physical networks.",
            "Latency to cloud regions matters: Johannesburg/Cape Town or Nairobi-area facilities are closer than Europe for many workloads.",
            "SaaS (email, office suites) shifts more business traffic to the internet, making reliable connectivity vital.",
          ],
          steps: [
            "Choose service model.",
            "Design VPC subnets.",
            "Set security groups.",
            "Connect via VPN.",
            "Monitor costs and latency.",
          ],
          example:
            "A fintech hosts its API in a regional cloud with a VPC: public subnet for load balancers, private subnets for app servers and databases.",
          mistakes: [
            "Open security groups (0.0.0.0/0 on SSH).",
            "Ignoring latency.",
            "Uncontrolled cloud costs.",
          ],
          practice: [
            "Draw a VPC design.",
            "Compare IaaS/PaaS/SaaS examples.",
            "Ping regional endpoints.",
          ],
        },
        [
          Q(
            "Email service like Gmail is…",
            ["SaaS", "IaaS", "PaaS", "On-prem only"],
            0,
            "Software.",
          ),
          Q(
            "Security groups act as…",
            ["Virtual firewalls", "Switches", "DNS", "Routers only"],
            0,
            "Filtering.",
          ),
          Q(
            "Load balancers…",
            ["Distribute traffic across servers", "Store files", "Assign MACs", "Charge batteries"],
            0,
            "Scaling.",
          ),
        ],
        matchLab(
          "Match to cloud model.",
          ["IaaS", "PaaS", "SaaS"],
          [
            ["Renting virtual machines", "IaaS"],
            ["Deploying code to a managed app platform", "PaaS"],
            ["Using Google Workspace", "SaaS"],
            ["Creating your own VPC and VMs", "IaaS"],
            ["Managed database service", "PaaS"],
            ["Microsoft 365 email", "SaaS"],
          ],
          "Who manages what.",
        ),
      ),
      L(
        "nf-careers",
        "Capstone: networking careers and design report",
        10,
        "Apply fundamentals in a design report and plan your career path.",
        [
          UL(
            "Certifications: CompTIA Network+, Cisco CCNA, MikroTik MTCNA, Fortinet NSE.",
            "Roles: network technician, NOC engineer, network/security engineer, cloud engineer.",
            "Labs: Packet Tracer, GNS3, EVE-NG, home labs.",
            "Soft skills: documentation, communication.",
            "Portfolio: diagrams, configs, write-ups.",
            "Continuous learning.",
          ),
        ],
        {
          about: [
            "MikroTik routers are very common with ISPs and WISPs in East Africa, making MTCNA valuable locally; CCNA is globally recognised.",
            "Employers value hands-on experience: building networks for schools, cafés and SMEs is great portfolio material.",
            "A capstone design shows addressing, routing, security and services for a realistic organisation.",
          ],
          steps: [
            "Choose a scenario.",
            "Design addressing and topology.",
            "Specify routing, services, security.",
            "Document.",
            "Plan certification.",
          ],
          example:
            "A graduate presents a network design for a regional hospital (VLANs, OSPF, DHCP relay, firewall policies) in an interview and gets a NOC role.",
          mistakes: ["Only theory, no labs.", "No portfolio.", "Ignoring documentation skills."],
          practice: [
            "Install Packet Tracer and build a lab.",
            "Write a design summary.",
            "Plan a certification timeline.",
          ],
        },
        [
          Q(
            "Common in East African ISPs?",
            ["MikroTik (MTCNA)", "Only mainframes", "Fax machines", "Token ring"],
            0,
            "Local relevance.",
          ),
          Q(
            "Free Cisco simulator?",
            ["Packet Tracer", "Photoshop", "Excel", "Audacity"],
            0,
            "Labs.",
          ),
          Q(
            "Employers value…",
            [
              "Hands-on experience and documentation",
              "Only certificates",
              "Nothing",
              "Only theory",
            ],
            0,
            "Portfolio.",
          ),
        ],
        writeLab(
          "Write a short network design summary (60–150 words) for a small organisation: addressing (subnets/VLANs), routing/internet, key services (DNS/DHCP) and security measures.",
          [
            {
              type: "any",
              words: ["vlan", "subnet", "/24", "/25", "/26"],
              label: "Describes addressing",
            },
            { type: "any", words: ["dhcp", "dns"], label: "Mentions DHCP or DNS" },
            {
              type: "any",
              words: ["firewall", "vpn", "mfa", "segment", "backup"],
              label: "Includes security measures",
            },
            {
              type: "any",
              words: ["router", "isp", "internet", "default route", "nat"],
              label: "Explains internet/routing",
            },
            { type: "minWords", n: 60, label: "At least 60 words" },
            { type: "maxWords", n: 150, label: "At most 150 words" },
          ],
          "Addressing + routing + services + security.",
          {
            rows: 8,
            example:
              "The clinic network uses three VLANs: Staff (10.30.10.0/24), Medical devices (10.30.20.0/25) and Guests (10.30.30.0/24). A MikroTik router provides inter-VLAN routing, NAT and a default route to the fiber ISP, with 4G failover. DHCP runs on the router with reservations for printers and the records server; DNS forwards to 1.1.1.1 and 8.8.8.8. Security: firewall rules block guests from internal VLANs, remote access only via WireGuard VPN, MFA on email, monthly firmware updates and nightly backups to a NAS plus a weekly offline copy.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q("Routers operate at OSI layer…", ["3", "1", "2", "7"], 0, "Network."),
    Q("Usable hosts in a /26?", ["62", "64", "30", "126"], 0, "2⁶ − 2."),
    Q(
      "Network address of 192.168.10.70/26?",
      ["192.168.10.64", "192.168.10.0", "192.168.10.70", "192.168.10.127"],
      0,
      "AND mask.",
    ),
    Q("DNS record for IPv6?", ["AAAA", "A", "MX", "CNAME"], 0, "Quad-A."),
    Q(
      "DHCP process order?",
      [
        "Discover, Offer, Request, Acknowledge",
        "Offer, Discover, Ack, Request",
        "Request, Offer",
        "None",
      ],
      0,
      "DORA.",
    ),
    Q("HTTPS port?", ["443", "80", "22", "53"], 0, "TLS."),
    Q("Many hosts sharing one public IP use…", ["PAT", "ARP", "OSPF", "STP"], 0, "Overload."),
    Q(
      "Routing chooses…",
      ["Longest prefix match", "First route listed", "Shortest prefix", "Random"],
      0,
      "Specific.",
    ),
    Q("Protocol between ISPs on the internet?", ["BGP", "RIP", "DHCP", "ARP"], 0, "Path vector."),
    Q("IPv6 address length?", ["128 bits", "32 bits", "64 bits", "48 bits"], 0, "Size."),
    Q("Reliable, ordered transport?", ["TCP", "UDP", "IP", "ICMP"], 0, "Connection-oriented."),
    Q(
      "CIA triad stands for…",
      [
        "Confidentiality, Integrity, Availability",
        "Cyber, Internet, Access",
        "Control, Identity, Audit",
        "None",
      ],
      0,
      "Security.",
    ),
  ],
};
