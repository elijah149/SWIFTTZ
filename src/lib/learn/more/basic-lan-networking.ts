import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ln-what": M(
    "LANs provide fast, private communication within a site: sharing internet, files, printers, cameras and business applications. Wired LANs give reliable gigabit speeds and low latency; wireless LANs add mobility. A well-designed LAN is documented, secure, expandable and easy to troubleshoot.",
    "Build and test small LANs in SwiftTech's Network Lab: add PCs and a switch, assign IPs and ping between them.",
    [
      ["LAN", "Local area network"],
      ["Latency", "Delay in communication"],
      ["Scalability", "Ability to grow"],
    ],
    "Plan for at least 20–30% growth in devices.",
  ),
  "ln-devices": M(
    "Switches forward frames within a LAN using MAC addresses; routers connect different networks using IP; access points provide Wi-Fi; firewalls filter traffic. Modern designs use star or hierarchical star topologies with switches at the centre, avoiding single points of failure where uptime matters.",
    "A school places a core switch in the server room with access switches in each block, connected by fibre uplinks.",
    [
      ["Core switch", "Central high-capacity switch"],
      ["Access switch", "Switch connecting end devices"],
      ["Uplink", "Connection to a higher-level switch"],
    ],
    "Draw the topology before buying equipment.",
  ),
  "ln-cables": M(
    "Twisted-pair cables reduce interference through twisting and come in categories with different speed ratings. Use pure copper, respect 100 m limits, keep away from power cables and use shielded cable in electrically noisy environments. Fibre handles long distances and building-to-building links.",
    "Replacing CCA cable with pure copper Cat6 fixes intermittent PoE camera failures.",
    [
      ["Twisted pair", "Pairs of wires twisted to reduce noise"],
      ["Category", "Cable performance class"],
      ["CCA", "Copper-clad aluminium (avoid)"],
    ],
    "Buy cable from reputable suppliers and test it before installation.",
  ),
  "ln-crimp": M(
    "Correct crimping follows T568B (or A) consistently, keeps pairs twisted close to the connector, inserts wires fully and secures the jacket under the strain relief. Pass-through connectors simplify alignment. Always test each cable. Poor crimps cause slow speeds and intermittent drops.",
    "A lab of 30 PCs works perfectly after every cable is tested; two faulty crimps are found and fixed.",
    [
      ["T568B", "Common wiring standard"],
      ["Strain relief", "Jacket held by connector"],
      ["Crimping tool", "Tool fixing connectors"],
    ],
    "Practise on short cables until every crimp passes testing.",
  ),
  "ln-testing": M(
    "Cable testers check continuity, wiring order and shorts; advanced testers detect split pairs, measure length and certify performance. Link speed on devices reveals partial failures (100 Mbps instead of 1 Gbps). Document test results for each cable.",
    "A PC linked at 100 Mbps has a broken brown pair; recrimping restores gigabit speed.",
    [
      ["Wiremap", "Check of pin-to-pin wiring"],
      ["Split pair", "Wires from different pairs mixed"],
      ["Certification", "Formal performance testing"],
    ],
    "Check link speed in the OS after connecting new cables.",
  ),
  "ln-mac-switch": M(
    "Switches learn MAC addresses on each port and forward frames only where needed, flooding unknown or broadcast frames. ARP maps IPs to MACs. Loops create broadcast storms; STP blocks redundant paths. Managed switches show MAC tables, helpful for finding devices.",
    "A technician finds a rogue device by searching the switch MAC table and tracing the port.",
    [
      ["MAC table", "List of learned MAC addresses per port"],
      ["Broadcast", "Frame sent to all devices"],
      ["STP", "Spanning Tree Protocol"],
    ],
    "Enable loop protection on managed switches in public labs.",
  ),
  "ln-ip": M(
    "IPv4 addresses identify devices; subnet masks define the local network. Devices in the same subnet communicate directly; others go through the default gateway. Each device needs IP, mask, gateway and DNS, usually provided by DHCP. Practise these settings in the Network Lab's LAN and router scenarios.",
    "Fixing a printer with an address from the wrong subnet makes it reachable for all PCs.",
    [
      ["IPv4", "32-bit addressing"],
      ["Default gateway", "Router address for other networks"],
      ["DNS server", "Name resolution server"],
    ],
    "Always check all four IP settings when a device can't connect.",
  ),
  "ln-subnet": M(
    "Subnetting divides address space: CIDR prefixes indicate network bits. Usable hosts = 2^(32−prefix) − 2. Block sizes determine network and broadcast addresses. Choose subnet sizes for current needs plus growth, and consider multiple subnets/VLANs for large sites instead of one huge network.",
    "A hostel moves from one /24 to separate /24 subnets per floor, reducing broadcast traffic and easing management.",
    [
      ["CIDR", "Classless inter-domain routing notation"],
      ["Block size", "Address increment between subnets"],
      ["Broadcast address", "Last address in a subnet"],
    ],
    "Memorise /24 to /30 host counts; they cover most small networks.",
  ),
  "ln-private": M(
    "Private ranges (10/8, 172.16/12, 192.168/16) are reused in every organisation and translated by NAT. Choose uncommon ranges for offices to avoid VPN conflicts. CGNAT uses 100.64.0.0/10 at ISPs. Loopback and APIPA ranges have special meanings.",
    "An office using 10.20.0.0/24 avoids conflicts with staff home networks on 192.168.1.0/24 when they connect by VPN.",
    [
      ["RFC 1918", "Standard defining private ranges"],
      ["NAT", "Network address translation"],
      ["APIPA", "Self-assigned 169.254.x.x address"],
    ],
    "Document your address plan in a shared spreadsheet.",
  ),
  "ln-dhcp-static": M(
    "Use DHCP for user devices and reservations or static addresses for infrastructure. An IP plan allocates ranges for network gear, servers, printers and DHCP clients. Avoid duplicate addresses by keeping statics outside the pool and documenting them.",
    "A clear IP plan helps a new technician add cameras without causing conflicts.",
    [
      ["IP plan", "Allocation of address ranges"],
      ["Static IP", "Manually configured address"],
      ["IP conflict", "Two devices with the same address"],
    ],
    "Use DHCP reservations instead of manual statics where possible.",
  ),
  "ln-planning": M(
    "LAN planning covers user and device counts, cable routes and lengths, port requirements, PoE needs, Wi-Fi coverage, equipment choice, power and UPS, cabinet location, budget and timeline. Good plans prevent costly rework and downtime.",
    "Planning extra cable runs during renovation costs little compared with adding them later through finished walls.",
    [
      ["Port count", "Number of switch ports needed"],
      ["Cabinet", "Rack enclosure for network gear"],
      ["UPS", "Uninterruptible power supply"],
    ],
    "Pull spare cables to important rooms while walls are open.",
  ),
  "ln-structured": M(
    "Structured cabling uses wall outlets, horizontal cables, patch panels and patch cords, making changes simple. Cables should be supported in trays or trunking, separated from power, properly terminated and labelled. Standards (TIA/ISO) define practices and distances.",
    "Moving a desk requires only repatching a port at the panel instead of running new cable.",
    [
      ["Patch panel", "Termination point for horizontal cables"],
      ["Keystone jack", "Modular outlet connector"],
      ["Cable tray", "Support for cable runs"],
    ],
    "Leave service loops of extra cable at both ends.",
  ),
  "ln-switches": M(
    "Unmanaged switches are plug-and-play; smart/managed switches add VLANs, QoS, monitoring, loop protection and security features. SFP ports accept fibre modules. Choose based on network size, required features and growth. Secure management access with strong passwords.",
    "Upgrading to managed switches lets a college separate staff, student and CCTV traffic.",
    [
      ["Managed switch", "Configurable switch"],
      ["SFP", "Module slot for fibre or copper"],
      ["Port mirroring", "Copying traffic for analysis"],
    ],
    "Change default switch passwords during installation.",
  ),
  "ln-poe": M(
    "PoE delivers power and data over Ethernet to cameras, APs and phones. Standards (802.3af/at/bt) define power levels. Switch PoE budgets limit total power. Passive PoE differs and can damage standard devices. Cable quality affects voltage drop and heat.",
    "A 120 W PoE switch powers eight cameras and two APs with margin for expansion.",
    [
      ["PoE budget", "Total power available"],
      ["802.3at", "PoE+ standard"],
      ["PSE / PD", "Power sourcing / powered device"],
    ],
    "Keep 20–25% PoE budget spare for startup and growth.",
  ),
  "ln-sharing": M(
    "File and printer sharing centralises resources. Use NAS or file servers with user accounts and permissions rather than open shares. Network printers with reserved IPs are more reliable than USB sharing. Keep SMBv1 disabled and systems updated.",
    "An accounting office moves files to a NAS with department permissions and nightly backups.",
    [
      ["NAS", "Network attached storage"],
      ["Permissions", "Access rights for users"],
      ["SMB", "Windows file sharing protocol"],
    ],
    "Give users the least access they need.",
  ),
  "ln-vlan": M(
    "VLANs logically separate networks on shared switches. Each VLAN maps to a subnet; trunk ports carry multiple tagged VLANs; access ports carry one. Routers or Layer 3 switches route between VLANs with firewall rules. VLANs improve security and reduce broadcast domains.",
    "Placing CCTV on its own VLAN stops students from accessing cameras.",
    [
      ["VLAN", "Virtual LAN"],
      ["Trunk", "Link carrying multiple VLANs"],
      ["Inter-VLAN routing", "Routing between VLANs"],
    ],
    "Document VLAN IDs, names and subnets in one table.",
  ),
  "ln-wireless": M(
    "Access points extend LANs wirelessly. Use AP mode, disable DHCP on secondary devices, map SSIDs to VLANs, plan channels and use controllers for multiple APs. Ceiling mounting and wired backhaul give best coverage and performance.",
    "Converting a spare router into an AP by connecting a LAN port and disabling DHCP extends coverage without double NAT.",
    [
      ["AP mode", "Device acting only as access point"],
      ["Controller", "Central management for APs"],
      ["SSID mapping", "Linking SSIDs to VLANs"],
    ],
    "Mount APs high and central for even coverage.",
  ),
  "ln-labels": M(
    "Documentation includes labelled cables and ports, port maps, IP plans, network diagrams, equipment lists and credentials stored securely. Update documentation after every change. Good records make troubleshooting and handovers efficient.",
    "A clear port map lets a technician fix a bank branch fault in minutes.",
    [
      ["Port map", "Table linking panel ports to locations"],
      ["Network diagram", "Visual representation of network"],
      ["Asset list", "Inventory of equipment"],
    ],
    "Use consistent labelling schemes across all sites.",
  ),
  "ln-commands": M(
    "Network commands reveal configuration and connectivity: ipconfig/ip a (settings), ping (reachability), tracert/traceroute (path), nslookup/dig (DNS), arp -a (MAC mapping), netstat/ss (connections). The Network Lab's Command Prompt supports ipconfig, ping, tracert, nslookup and arp for practice.",
    "ipconfig showing a wrong gateway explains why a PC reaches local devices but not the internet.",
    [
      ["ping", "Tests reachability"],
      ["tracert", "Shows route hops"],
      ["nslookup", "Queries DNS"],
    ],
    "Start troubleshooting with ipconfig; it answers many questions at once.",
  ),
  "ln-troubleshoot": M(
    "Structured troubleshooting moves from physical through data link and network to applications, changing one variable at a time. Gather information, form hypotheses, test, fix and document. Swapping known-good components quickly isolates faults.",
    "A room of PCs offline traces to a failed switch power adapter, not to each PC.",
    [
      ["Bottom-up approach", "Starting at physical layer"],
      ["Known-good swap", "Replacing with working part"],
      ["Root cause", "Underlying reason for a fault"],
    ],
    "Look for what affected devices have in common.",
  ),
  "ln-conflicts": M(
    "Common LAN issues: duplicate IPs (intermittent connectivity), DHCP failures (169.254 addresses), rogue DHCP servers (wrong subnets) and loops (broadcast storms). Managed switch features like DHCP snooping and STP prevent many issues. The Network Lab's broken-network challenge practises finding such faults.",
    "Students receiving 192.168.0.x addresses lead a technician to a home router plugged into the school network.",
    [
      ["Rogue DHCP", "Unauthorised DHCP server"],
      ["Broadcast storm", "Flood of broadcast traffic"],
      ["DHCP snooping", "Blocks unauthorised DHCP"],
    ],
    "Check the IP range devices receive; wrong ranges signal rogue DHCP.",
  ),
  "ln-performance": M(
    "Slow LANs often result from old switches, duplex mismatches, bad cables, uplink bottlenecks or broadcast-heavy flat networks. iperf3 measures throughput between hosts. Upgrading uplinks or using link aggregation removes bottlenecks.",
    "Replacing an old 100 Mbps switch between floors speeds up file transfers tenfold.",
    [
      ["iperf3", "Network throughput testing tool"],
      ["Duplex", "One-way or two-way simultaneous communication"],
      ["Link aggregation", "Combining links for more bandwidth"],
    ],
    "Measure before upgrading; find the real bottleneck first.",
  ),
  "ln-security": M(
    "LAN security includes changing defaults, disabling unused ports, segmenting with VLANs, port security or 802.1X, updates, endpoint protection, physical security and monitoring. Insider threats and unauthorised devices are real risks.",
    "Disabling unused meeting room ports stops visitors from accessing internal systems.",
    [
      ["Port security", "Limits devices per switch port"],
      ["802.1X", "Port-based authentication"],
      ["Endpoint protection", "Security software on devices"],
    ],
    "Lock network cabinets and record who has keys.",
  ),
  "ln-backup": M(
    "Backups protect against hardware failure, theft and ransomware. Follow 3-2-1, use NAS with RAID for redundancy (not backup), schedule backups, keep offline or immutable copies and test restores. Document backup procedures.",
    "A clinic restores patient records from an offline backup after ransomware encrypts its server.",
    [
      ["RAID", "Redundant disk array"],
      ["Immutable backup", "Backup that cannot be altered"],
      ["Restore test", "Verifying backups work"],
    ],
    "Test restoring a file every month.",
  ),
  "ln-cafe": M(
    "Cyber cafés and labs need reliable cabling, central switching, managed IPs, content filtering, session management, restore software, printer sharing, bandwidth control and power protection. Daily routines keep systems clean and available.",
    "Restore software returns lab PCs to a clean state at each reboot, eliminating malware complaints.",
    [
      ["Restore software", "Resets PCs on reboot"],
      ["Session management", "Controlling user time and billing"],
      ["Bandwidth control", "Limiting usage per user"],
    ],
    "Keep a UPS for the switch and router so short outages don't disrupt sessions.",
  ),
  "ln-capstone": M(
    "An office LAN capstone delivers a complete design and build: survey, requirements, floor plan, IP and VLAN plan, equipment list and budget, installation, testing, documentation and handover. Test evidence and clear diagrams demonstrate professionalism.",
    "A team designs and documents a 25-user SACCO office LAN with VLANs, PoE cameras and NAS backups.",
    [
      ["Handover pack", "Documentation given to the client"],
      ["Test evidence", "Records proving correct installation"],
      ["Budget", "Cost estimate"],
    ],
    "Simulate your design in the Network Lab before installing hardware.",
  ),
};
