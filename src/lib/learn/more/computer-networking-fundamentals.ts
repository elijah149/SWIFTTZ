import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "nf-intro": M(
    "Networks share resources and enable communication through layered protocols. Each device has interfaces with addresses, connects through media, and follows rules for delivery, error handling and naming. Understanding fundamentals lets you reason about any network, from a home Wi-Fi to an ISP backbone.",
    "Try SwiftTech's Network Lab: build a network, configure a router with real Cisco commands and watch packets travel.",
    [
      ["Interface", "Network connection point on a device"],
      ["Protocol stack", "Layered set of protocols"],
      ["Host", "Device that sends or receives data"],
    ],
    "Learn concepts with hands-on practice; theory sticks better when you see it work.",
  ),
  "nf-binary": M(
    "Binary underpins IP addressing and subnetting. Each octet is 8 bits with values 128, 64, 32, 16, 8, 4, 2, 1. Masks are runs of 1s followed by 0s. Hexadecimal shortens binary for MAC and IPv6 addresses. Fast mental conversion makes subnetting quick.",
    "Seeing 255.255.255.224 as 27 ones tells you instantly that each subnet has 32 addresses.",
    [
      ["Bit", "Binary digit"],
      ["Octet", "8 bits"],
      ["Hexadecimal", "Base-16 numbering"],
    ],
    "Practise converting 0–255 until common values are automatic.",
  ),
  "nf-performance": M(
    "Bandwidth is capacity; throughput is achieved rate; latency includes propagation, transmission, processing and queuing delays; jitter is latency variation; packet loss causes retransmissions. Different applications care about different metrics: downloads need throughput, calls need low latency and jitter.",
    "A video call over satellite suffers despite good bandwidth because round-trip latency exceeds 600 ms.",
    [
      ["Propagation delay", "Time for signal to travel distance"],
      ["Queuing delay", "Time waiting in buffers"],
      ["Packet loss", "Packets that never arrive"],
    ],
    "Measure all metrics, not just speed test megabits.",
  ),
  "nf-osi": M(
    "The OSI model provides a shared language: physical, data link, network, transport, session, presentation, application. Real protocols don't map perfectly, but the model organises troubleshooting and design. Devices and protocols are often described by layer (Layer 2 switch, Layer 7 firewall).",
    "A technician says the issue is Layer 1 (a cut cable) rather than Layer 3 (routing), saving time in a team discussion.",
    [
      ["Layer", "Level of network functionality"],
      ["PDU", "Protocol data unit"],
      ["Layer 2 / Layer 3", "Data link / network layers"],
    ],
    "Map every protocol you learn to its OSI layer.",
  ),
  "nf-tcpip": M(
    "The TCP/IP model has four layers: application, transport, internet and link. Encapsulation adds headers at each layer; routers change Layer 2 headers at each hop while IP addresses stay the same (unless NAT). Understanding encapsulation explains packet captures and device behaviour.",
    "Wireshark shows an HTTP request inside TCP inside IP inside an Ethernet frame, matching the model exactly.",
    [
      ["Encapsulation", "Wrapping data with headers"],
      ["Header", "Control information added to data"],
      ["Frame / packet / segment", "Layer 2 / 3 / 4 PDUs"],
    ],
    "Remember: MAC addresses change per hop, IP addresses travel end to end.",
  ),
  "nf-media": M(
    "Media choices balance distance, speed, interference and cost: copper for short runs, fibre for long distances and immunity to interference, wireless for mobility and remote links. Media properties affect latency, reliability and installation requirements.",
    "Tanzania's backbone uses fibre for capacity, while microwave links connect remote towers.",
    [
      ["Attenuation", "Signal weakening over distance"],
      ["EMI", "Electromagnetic interference"],
      ["Microwave link", "Point-to-point radio connection"],
    ],
    "Use fibre between buildings to avoid lightning and ground potential problems.",
  ),
  "nf-topologies": M(
    "Topologies describe physical and logical arrangements: star, bus, ring, mesh and hybrid. Redundancy (multiple paths) improves reliability but increases cost and complexity. Client-server and peer-to-peer models describe service relationships.",
    "A bank's dual connections to two data centres keep services running if one link fails.",
    [
      ["Redundancy", "Backup paths or devices"],
      ["Single point of failure", "Component whose failure stops the network"],
      ["Hybrid topology", "Combination of topologies"],
    ],
    "Identify single points of failure in any design.",
  ),
  "nf-standards": M(
    "Open standards ensure interoperability: IEEE (Ethernet, Wi-Fi), IETF (RFCs for internet protocols), ITU (telecom), IANA/ICANN (numbers and names), AFRINIC (African IP addresses) and national regulators like TCRA. Following standards lets equipment from different vendors work together.",
    "Equipment from different brands interoperates in an office because all follow IEEE 802.3 and IETF standards.",
    [
      ["RFC", "Internet standards document"],
      ["Interoperability", "Different systems working together"],
      ["Regulator", "Authority overseeing communications"],
    ],
    "Reading RFC summaries deepens protocol understanding.",
  ),
  "nf-ports": M(
    "Ports identify applications on hosts. Well-known ports (0–1023) are assigned to common services; registered and dynamic ports are used by applications and client connections. TCP offers reliable ordered delivery with handshakes and retransmissions; UDP offers low-overhead delivery for real-time traffic.",
    "Firewalls allowing TCP 443 but blocking UDP 53 break DNS, showing how both protocols matter.",
    [
      ["Well-known port", "Standard port for a service"],
      ["Ephemeral port", "Temporary client port"],
      ["Handshake", "Connection setup exchange"],
    ],
    "Learn the 15 most common ports; they appear constantly in practice.",
  ),
  "nf-ipv4": M(
    "IPv4 addresses combine network and host parts defined by masks. Bitwise AND finds the network address. Special ranges include private, loopback, link-local, multicast and broadcast. Hosts use masks to decide whether to deliver locally or via a gateway, exactly as modelled in the Network Lab engine.",
    "A PC with mask 255.255.255.252 instead of /24 cannot reach most local devices because it thinks they are in another network, one of the faults in the Lab's challenge scenario.",
    [
      ["Bitwise AND", "Operation finding network address"],
      ["Link-local", "Address valid only on local link"],
      ["Multicast", "One-to-many addressing"],
    ],
    "Wrong masks cause confusing partial connectivity; always verify them.",
  ),
  "nf-subnetting": M(
    "Subnetting creates smaller networks for organisation, security and efficiency. VLSM allocates variable sizes, largest first, without overlaps. Summarisation combines subnets into larger routes, simplifying routing tables. Careful planning leaves room for growth.",
    "A campus allocates /24s per building and summarises them as one /20 route towards the core.",
    [
      ["VLSM", "Variable-length subnet masking"],
      ["Summarisation", "Combining routes"],
      ["Overlap", "Subnets sharing addresses (error)"],
    ],
    "Keep an allocation table to avoid overlapping subnets.",
  ),
  "nf-ipv6": M(
    "IPv6 uses 128-bit addresses written in hexadecimal, with /64 subnets for LANs. Features include SLAAC autoconfiguration, link-local addresses, neighbour discovery instead of ARP and no need for NAT. Dual-stack networks run IPv4 and IPv6 together during transition.",
    "Mobile operators assign IPv6 addresses to phones, reducing dependence on scarce IPv4 addresses.",
    [
      ["SLAAC", "Stateless address autoconfiguration"],
      ["Dual stack", "Running IPv4 and IPv6 together"],
      ["Neighbour discovery", "IPv6 replacement for ARP"],
    ],
    "Firewalls must protect IPv6 too; it often bypasses IPv4-only rules.",
  ),
  "nf-arp": M(
    "ARP resolves IP addresses to MAC addresses on local networks. Hosts ARP for local destinations or for the gateway when sending off-net. ARP caches speed delivery; ARP spoofing attacks redirect traffic. The first ping often loses a packet while ARP resolves, as you can see in the Network Lab.",
    "After replacing a router, PCs briefly fail to reach the internet until ARP caches update.",
    [
      ["ARP cache", "Stored IP-to-MAC mappings"],
      ["ARP spoofing", "Faking ARP replies to intercept traffic"],
      ["Gratuitous ARP", "Unsolicited ARP announcement"],
    ],
    "Clear ARP caches when devices are replaced and connectivity is odd.",
  ),
  "nf-routing": M(
    "Routers forward packets using routing tables with connected, static and dynamic routes, selecting the longest prefix match. Default routes handle unknown destinations. Return routes are just as important as forward routes, a common source of one-way failures.",
    "In the Lab's two-router scenario, adding a route only on R1 still fails because R2 has no route back.",
    [
      ["Routing table", "List of known networks and next hops"],
      ["Next hop", "Next router towards a destination"],
      ["Return path", "Route for replies"],
    ],
    "When ping fails, check routes in both directions.",
  ),
  "nf-protocols-routing": M(
    "Static routes are simple but don't adapt; dynamic protocols (RIP, OSPF, EIGRP, BGP) exchange routing information. OSPF uses link-state and Dijkstra's algorithm; BGP connects autonomous systems on the internet using path attributes and policies. Internet exchange points enable local peering.",
    "Local ISPs peer at the Tanzania Internet eXchange, keeping domestic traffic in-country.",
    [
      ["Link-state", "Routing using complete network map"],
      ["Autonomous system", "Network under one administration"],
      ["Peering", "Exchanging traffic between networks"],
    ],
    "Use static routes for small, stable networks; dynamic routing for larger ones.",
  ),
  "nf-nat": M(
    "NAT translates private addresses to public ones; PAT uses ports so many hosts share one IP. Static NAT and port forwarding allow inbound access. CGNAT at ISPs adds another layer, limiting inbound connections. NAT conserves IPv4 but complicates some applications.",
    "A home behind CGNAT cannot host a game server until using a VPN service or obtaining a public IP.",
    [
      ["PAT", "Port address translation"],
      ["Static NAT", "One-to-one mapping"],
      ["Translation table", "Record of active NAT mappings"],
    ],
    "NAT is not a firewall; still use proper filtering.",
  ),
  "nf-dns": M(
    "DNS resolution uses recursive resolvers and the hierarchy of root, TLD and authoritative servers. Record types include A, AAAA, CNAME, MX, TXT, NS and PTR. TTLs control caching. DNS security extensions (DNSSEC) and encrypted DNS (DoH/DoT) improve integrity and privacy.",
    "In the Network Lab, ping www.swifttech.tz works only after the PC has a DNS server and the server has the record.",
    [
      ["Recursive resolver", "Server finding answers for clients"],
      ["TTL", "Time a DNS answer can be cached"],
      ["DNSSEC", "DNS security extensions"],
    ],
    "Lower TTLs before planned DNS changes.",
  ),
  "nf-dhcp": M(
    "DHCP uses Discover, Offer, Request and Acknowledge to configure hosts. Relays forward requests across subnets. Options deliver gateway, DNS and other settings. Leases expire and renew. DHCP snooping and monitoring protect against rogue servers and exhaustion.",
    "Configuring 'ip dhcp pool' on the Lab router lets PCs obtain addresses with ipconfig /renew.",
    [
      ["DORA", "Discover, Offer, Request, Acknowledge"],
      ["DHCP relay", "Forwards DHCP across subnets"],
      ["Lease renewal", "Extending address assignment"],
    ],
    "Exclude router and server addresses from DHCP pools.",
  ),
  "nf-http": M(
    "HTTP is a request-response protocol with methods, headers and status codes. HTTPS adds TLS encryption and certificate-based authentication. HTTP/2 multiplexes streams; HTTP/3 runs over QUIC (UDP) for faster connections. Browser developer tools reveal requests, timing and errors.",
    "A site loads slowly; DevTools shows dozens of large images, guiding optimisation.",
    [
      ["TLS", "Transport Layer Security"],
      ["Certificate", "Digital identity for websites"],
      ["QUIC", "UDP-based transport for HTTP/3"],
    ],
    "Check certificate expiry dates; expired certificates break websites.",
  ),
  "nf-apps": M(
    "Application protocols include SMTP (sending email), IMAP/POP3 (retrieving email), SSH (secure remote access), RDP (remote desktop), SNMP (monitoring), NTP (time) and FTP/SFTP (file transfer). Secure versions should replace legacy unencrypted protocols like Telnet and FTP.",
    "Network administrators use SSH to configure routers securely instead of Telnet, which sends passwords in clear text.",
    [
      ["SSH", "Secure Shell"],
      ["SNMP", "Simple Network Management Protocol"],
      ["SFTP", "Secure file transfer over SSH"],
    ],
    "Disable unused services on servers and network devices.",
  ),
  "nf-wireless": M(
    "Wireless networks include Wi-Fi (IEEE 802.11), cellular (2G–5G), LPWAN (LoRaWAN, NB-IoT) and point-to-point links. They share spectrum, so interference and capacity planning matter. Mobile networks rely on fibre or microwave backhaul from towers to core networks.",
    "Mobile money depends on cellular networks reaching rural areas through towers linked by microwave backhaul.",
    [
      ["Spectrum", "Radio frequencies used for communication"],
      ["Backhaul", "Link from towers to core"],
      ["Cell", "Coverage area of a base station"],
    ],
    "Choose wireless technology based on range, data rate and power needs.",
  ),
  "nf-internet-ea": M(
    "East Africa connects to the global internet through submarine cables landing on the coast, national backbones, ISPs, IXPs and content caches. Redundancy across cables reduces outage impact. Local hosting and CDNs lower latency and international bandwidth costs.",
    "Local caching of popular video content reduces international traffic and improves streaming quality for Tanzanian users.",
    [
      ["Submarine cable", "Undersea fibre cable"],
      ["IXP", "Internet exchange point"],
      ["CDN", "Content delivery network"],
    ],
    "Traceroute to international and local sites to see how traffic travels.",
  ),
  "nf-security": M(
    "Network security applies defence in depth: firewalls, segmentation, IDS/IPS, VPNs, strong authentication, patching, monitoring and user awareness. Threats include phishing, malware, DDoS, MITM and misconfiguration. Laws such as Tanzania's Cybercrimes Act and data protection regulations create legal duties.",
    "Segmenting payment systems from guest Wi-Fi limits damage if a guest device is compromised.",
    [
      ["Firewall", "Filters network traffic"],
      ["IDS/IPS", "Intrusion detection/prevention"],
      ["Segmentation", "Dividing networks to limit access"],
    ],
    "Log and review security events regularly.",
  ),
  "nf-wireshark": M(
    "Wireshark captures and decodes packets, letting you see protocols in action: ARP, DHCP DORA, DNS queries, TCP handshakes, TLS negotiation and retransmissions. Display filters narrow results. Always capture only on networks you are authorised to monitor.",
    "Capturing a website visit shows DNS, the TCP handshake and TLS Client Hello in sequence.",
    [
      ["Display filter", "Expression filtering shown packets"],
      ["Capture filter", "Filter applied while capturing"],
      ["Follow stream", "View a full conversation"],
    ],
    "Practise on your own lab network or sample capture files.",
  ),
  "nf-cloud": M(
    "Cloud and data centres use virtualisation, software-defined networking and virtual private clouds with subnets, route tables and security groups. Load balancers distribute traffic; hybrid connections link on-premises networks to cloud. Network fundamentals apply directly in cloud design.",
    "A fintech's cloud VPC uses public subnets for load balancers and private subnets for databases, mirroring classic network design.",
    [
      ["VPC", "Virtual private cloud"],
      ["Security group", "Virtual firewall rules"],
      ["SDN", "Software-defined networking"],
    ],
    "Never expose management ports to 0.0.0.0/0 in cloud security groups.",
  ),
  "nf-careers": M(
    "Networking careers range from technician to network engineer, NOC analyst, security engineer and cloud architect. Certifications (CompTIA Network+, CCNA, MikroTik MTCNA) and hands-on labs build credibility. A design report demonstrates the ability to apply fundamentals to real organisations.",
    "A candidate shows a Network Lab design and documented static routing exercise in an interview, demonstrating practical skill.",
    [
      ["NOC", "Network operations centre"],
      ["CCNA", "Cisco Certified Network Associate"],
      ["MTCNA", "MikroTik Certified Network Associate"],
    ],
    "Keep a lab journal of configurations and lessons learned.",
  ),
};
