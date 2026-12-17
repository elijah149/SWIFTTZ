import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "wr-what": M(
    "Home routers combine routing (moving packets between your LAN and the internet), NAT (sharing one public address), a switch (LAN ports), a Wi-Fi access point, DHCP, DNS forwarding and a firewall. ISP devices like fibre ONTs or 4G CPEs may include some or all of these. Knowing which box does what is the first step in configuring or troubleshooting.",
    "Practise in SwiftTech's Network Lab: a router connects two LANs, and you can see exactly how gateways and DHCP make devices reach other networks.",
    [
      ["Router", "Forwards traffic between networks"],
      ["NAT", "Translates private to public addresses"],
      ["CPE", "Customer premises equipment from an ISP"],
    ],
    "Label your router, ONT and switch so others know which device is which.",
  ),
  "wr-login": M(
    "Routers are configured through a web interface at the gateway address or via a mobile app. Default admin credentials are printed on labels and are widely known, so change them immediately. Some ISPs restrict settings on their devices. Access the admin page from a wired connection when changing Wi-Fi settings to avoid getting disconnected.",
    "Changing Wi-Fi settings over Wi-Fi disconnects a technician mid-change; using a cable keeps access throughout.",
    [
      ["Gateway address", "Router's LAN IP"],
      ["Admin credentials", "Login for router settings"],
      ["Web interface", "Browser-based configuration page"],
    ],
    "Save the new admin password in a password manager.",
  ),
  "wr-wan": M(
    "WAN settings define how the router reaches the ISP: DHCP, PPPoE, static IP or mobile data (APN). Some ISPs require VLAN tags on fibre connections. WAN status pages show public IP, DNS and connection state. Double NAT occurs when routers are chained, affecting port forwarding and some applications.",
    "An office router shows a private 100.x WAN address, revealing CGNAT; the ISP provides a public IP for remote CCTV access.",
    [
      ["PPPoE", "Login-based connection protocol"],
      ["Double NAT", "Two layers of address translation"],
      ["VLAN tag", "Identifier required by some ISPs"],
    ],
    "Write down WAN settings before changing or resetting anything.",
  ),
  "wr-ssid": M(
    "SSIDs identify networks; passphrases protect them. Use WPA2-AES or WPA3, long passphrases and non-identifying names. Change passwords when people who shouldn't have access leave. WPA3 offers stronger protection against password guessing, but older devices may need WPA2/WPA3 mixed mode.",
    "A café changes its guest password weekly and keeps staff devices on a separate WPA3 network.",
    [
      ["SSID", "Wi-Fi network name"],
      ["WPA3", "Latest Wi-Fi security standard"],
      ["Passphrase", "Long Wi-Fi password"],
    ],
    "Avoid using your phone number or business name alone as a password.",
  ),
  "wr-bands": M(
    "2.4 GHz travels farther and penetrates walls better but is crowded and slower; 5 GHz is faster with more channels but shorter range; 6 GHz (Wi-Fi 6E/7) offers clean spectrum for new devices at short range. Many IoT devices support only 2.4 GHz. Band steering moves capable devices automatically.",
    "Concrete walls block 5 GHz in a back bedroom; an access point there provides strong coverage.",
    [
      ["Band", "Frequency range used by Wi-Fi"],
      ["Band steering", "Automatic band selection"],
      ["Interference", "Signals disrupting Wi-Fi"],
    ],
    "Keep 2.4 GHz enabled for smart devices and older phones.",
  ),
  "wr-standards": M(
    "Wi-Fi generations (4, 5, 6, 6E, 7) increase speeds and efficiency. Wi-Fi 6 improves performance in busy networks with many devices. Advertised speeds are theoretical totals; real throughput depends on distance, interference, device capability and internet plan speed.",
    "A hostel upgrades to Wi-Fi 6 access points, reducing lag for 80 students even though the internet plan stays the same.",
    [
      ["802.11ax", "Wi-Fi 6 standard"],
      ["OFDMA", "Wi-Fi 6 feature sharing channels efficiently"],
      ["Throughput", "Actual data rate achieved"],
    ],
    "Upgrade Wi-Fi only if it, not the internet plan, is the bottleneck.",
  ),
  "wr-placement": M(
    "Router placement greatly affects coverage. Place routers centrally and elevated, away from metal, mirrors, water tanks and microwaves. Each wall reduces signal. Map signal strength with apps and add access points or mesh nodes for dead zones rather than just raising transmit power.",
    "Moving a router from a cabinet to a central shelf improves signal in every room.",
    [
      ["Dead zone", "Area with poor signal"],
      ["Signal mapping", "Measuring coverage across a space"],
      ["Attenuation", "Signal loss through materials"],
    ],
    "Do not hide routers in cabinets or behind TVs.",
  ),
  "wr-hotspot": M(
    "Phone hotspots share mobile data via Wi-Fi, USB or Bluetooth. They are useful backups but drain battery, heat phones and use data quickly. Mark hotspot connections as metered on laptops to prevent large background downloads, and secure them with strong passwords.",
    "A freelancer's laptop downloads a 4 GB update over her hotspot until she sets the connection as metered.",
    [
      ["Tethering", "Sharing phone internet with another device"],
      ["Metered connection", "Setting limiting background data"],
      ["Hotspot", "Phone acting as Wi-Fi router"],
    ],
    "USB tethering is often more stable and saves phone battery compared with Wi-Fi hotspot.",
  ),
  "wr-dhcp": M(
    "DHCP hands out IP address, mask, gateway and DNS automatically. Configure pool range, lease time and reservations. Reservations keep printers and cameras on fixed addresses. Disable DHCP on secondary routers used as access points to avoid conflicts. Practise DHCP configuration in the Network Lab's office scenario.",
    "Reserving the printer's IP stops it from 'disappearing' every few days.",
    [
      ["DHCP pool", "Range of addresses to assign"],
      ["Lease", "Time an address is assigned"],
      ["Reservation", "Fixed address for a MAC"],
    ],
    "Keep static addresses outside the DHCP pool.",
  ),
  "wr-dns": M(
    "DNS translates names to IP addresses. Routers forward DNS queries to ISP or public servers (1.1.1.1, 8.8.8.8). Filtering DNS blocks malicious or adult sites network-wide. DNS problems make websites fail even when internet connectivity exists.",
    "A school switches router DNS to a family filtering service, protecting all student devices without installing software.",
    [
      ["DNS resolver", "Server answering DNS queries"],
      ["DNS filtering", "Blocking sites via DNS"],
      ["DNS cache", "Stored DNS answers"],
    ],
    "Test DNS with nslookup when websites fail to load.",
  ),
  "wr-security": M(
    "Harden routers by changing admin passwords, updating firmware, disabling WPS, remote management and unnecessary UPnP, using strong Wi-Fi encryption and reviewing connected devices. Compromised routers can redirect traffic to fake websites or join botnets.",
    "Firmware updates fix a router vulnerability that attackers were actively exploiting.",
    [
      ["Firmware", "Router software"],
      ["WPS", "Wi-Fi Protected Setup, often vulnerable"],
      ["Remote management", "Admin access from the internet"],
    ],
    "Check for firmware updates every few months.",
  ),
  "wr-guest": M(
    "Guest networks isolate visitors from internal devices, often with client isolation, bandwidth limits and schedules. Businesses may use captive portals or voucher systems. Placing IoT devices on a guest or separate network also improves security.",
    "A guesthouse gives guests a separate network with 5 Mbps per device, protecting the booking computer on the main network.",
    [
      ["Client isolation", "Devices can't see each other"],
      ["Captive portal", "Login page for network access"],
      ["Voucher", "Code granting time-limited access"],
    ],
    "Change guest passwords regularly.",
  ),
  "wr-port-forward": M(
    "Port forwarding maps external ports to internal devices, enabling remote access to cameras or servers, but requires a public IP and exposes devices to attacks. CGNAT prevents inbound connections. DMZ exposes a whole device; UPnP opens ports automatically. VPNs and vendor cloud services are safer alternatives.",
    "A shop replaces open CCTV port forwarding with the vendor's secure app, removing an exposed attack surface.",
    [
      ["Port forwarding", "Mapping external port to internal device"],
      ["CGNAT", "Carrier-grade NAT preventing inbound access"],
      ["DMZ", "Fully exposed host"],
    ],
    "Forward only necessary ports and keep exposed devices updated.",
  ),
  "wr-vpn": M(
    "VPNs encrypt traffic and allow secure remote access. Router-based servers (WireGuard, OpenVPN) need public IPs or port forwarding; mesh VPNs (Tailscale, ZeroTier) work behind CGNAT. Commercial VPNs protect traffic on public Wi-Fi but should be chosen carefully for privacy.",
    "An IT technician manages client routers remotely through Tailscale without exposing admin pages to the internet.",
    [
      ["WireGuard", "Modern VPN protocol"],
      ["Mesh VPN", "Peer-to-peer private network"],
      ["Tunnel", "Encrypted connection between endpoints"],
    ],
    "Use VPNs instead of opening admin ports to the internet.",
  ),
  "wr-parental": M(
    "Parental and access controls schedule internet access, block categories and limit devices. They identify devices by MAC address, so random MAC features may bypass rules unless disabled for the home network. Combine router controls with device controls and open conversations.",
    "A parent schedules homework hours on the router, blocking games and social media from 18:00 to 20:00 on school days.",
    [
      ["Access schedule", "Times internet is allowed"],
      ["Category blocking", "Blocking site types"],
      ["Random MAC", "Privacy feature changing device MAC"],
    ],
    "Explain rules to children; trust works better than secret blocking.",
  ),
  "wr-qos": M(
    "QoS prioritises important traffic like voice and video calls and limits heavy downloads. Set QoS limits slightly below actual line speed so the router controls queues. Smart queue management reduces bufferbloat and latency under load. Per-device limits share bandwidth fairly.",
    "An office prioritises video calls; meetings remain clear while large files download.",
    [
      ["QoS", "Quality of service"],
      ["Bufferbloat", "Excess latency from large queues"],
      ["Bandwidth limit", "Cap on device speed"],
    ],
    "Measure speed first, then set QoS at 85–90% of it.",
  ),
  "wr-mesh": M(
    "Mesh systems use multiple nodes to cover large areas with seamless roaming. Wired backhaul gives best performance; wireless backhaul consumes airtime. Extenders are cheaper but often halve speed. Wired access points provide the best results where cabling exists.",
    "A two-storey house uses a mesh with an Ethernet link to the upstairs node, providing consistent speeds everywhere.",
    [
      ["Backhaul", "Link between mesh nodes"],
      ["Roaming", "Moving between access points seamlessly"],
      ["Extender", "Repeats Wi-Fi signal"],
    ],
    "Place nodes where they still get good signal from the main router.",
  ),
  "wr-channels": M(
    "Channel selection reduces interference. On 2.4 GHz use channels 1, 6 or 11 with 20 MHz width. 5 GHz has more channels; DFS channels may pause for radar. Wider channels give higher speed but more interference in crowded areas. Scan with analyser apps before choosing.",
    "Switching from crowded channel 6 to channel 11 reduces dropouts in an apartment block.",
    [
      ["Channel width", "Bandwidth of a Wi-Fi channel"],
      ["DFS", "Dynamic frequency selection"],
      ["Co-channel interference", "Networks sharing the same channel"],
    ],
    "Rescan channels after neighbours install new networks.",
  ),
  "wr-mobile": M(
    "4G/5G routers and MiFi devices use SIM cards and need correct APN settings. Signal quality metrics (RSRP, RSRQ, SINR) guide placement; external antennas help in weak areas. Data bundles and fair usage policies affect cost, so monitor usage.",
    "Placing a 4G router at an upstairs window raises speeds from 3 to 25 Mbps in a rural home.",
    [
      ["RSRP", "LTE signal strength"],
      ["SINR", "Signal quality versus noise"],
      ["APN", "Access point name"],
    ],
    "Test several locations in the house before fixing a router's position.",
  ),
  "wr-fiber-ont": M(
    "Fibre connections terminate on an ONT, which may act as a router or bridge. PON and LOS lights indicate fibre status; red LOS requires ISP support. Using your own router behind the ONT gives more control, ideally with bridge mode to avoid double NAT.",
    "An LOS alarm after road works signals a cut drop cable; the ISP repairs it the same day.",
    [
      ["ONT", "Optical network terminal"],
      ["LOS", "Loss of signal indicator"],
      ["Bridge mode", "Pass-through mode"],
    ],
    "Do not bend or pull fibre patch cords at the ONT.",
  ),
  "wr-troubleshoot": M(
    "Troubleshoot by layers: physical (power, cables, lights), Wi-Fi association and signal, IP address (DHCP), gateway reachability, internet reachability, DNS and the application. Tools: ipconfig, ping, tracert and nslookup. Restart devices in order from modem to router to client.",
    "A laptop with 169.254.x.x reveals a DHCP issue rather than an ISP outage.",
    [
      ["APIPA", "169.254.x.x self-assigned address"],
      ["Layered troubleshooting", "Checking each layer in turn"],
      ["Gateway", "Router address for leaving the LAN"],
    ],
    "Test with a wired device to separate Wi-Fi problems from internet problems.",
  ),
  "wr-speedtests": M(
    "Accurate testing compares wired and wireless speeds, local and international servers, and different times of day. Record download, upload, latency and jitter. Patterns reveal whether issues come from Wi-Fi coverage, network congestion or the ISP.",
    "Evening speed tests show large drops, which the ISP confirms is congestion on a shared link.",
    [
      ["Latency", "Delay in ms"],
      ["Jitter", "Variation in latency"],
      ["Congestion", "Too much traffic for capacity"],
    ],
    "Run several tests and average them; single tests mislead.",
  ),
  "wr-backup": M(
    "Back up router configurations, document settings and manage firmware carefully. Factory reset is a last resort and erases ISP credentials and custom settings. Firmware updates should be done with stable power from official sources.",
    "A configuration backup lets a technician restore an office router in minutes after a failed update.",
    [
      ["Config backup", "Saved router settings file"],
      ["Factory reset", "Restoring default settings"],
      ["Bricked", "Device made unusable"],
    ],
    "Keep backups and passwords in a secure shared location for the business.",
  ),
  "wr-iot": M(
    "Smart devices often have weak security and support only 2.4 GHz. Place them on a separate IoT network, change default passwords, update firmware and reserve IPs. Cameras use significant upload bandwidth, which can affect other users.",
    "Moving smart plugs and cameras to an IoT network protects office laptops from potentially vulnerable devices.",
    [
      ["IoT network", "Separate network for smart devices"],
      ["Upload bandwidth", "Capacity for sending data"],
      ["Default password", "Factory login credentials"],
    ],
    "Disable features you don't use on smart devices.",
  ),
  "wr-project": M(
    "A Wi-Fi deployment project includes a site survey, capacity planning, equipment selection, configuration (WAN, SSIDs, DHCP, security), testing coverage and speed, documentation and handover with user guides. Follow-up after deployment addresses real-world issues.",
    "Students deploy Wi-Fi in a small NGO office with staff, guest and IoT networks, handing over a diagram and settings record.",
    [
      ["Site survey", "Assessment of space and needs"],
      ["Capacity planning", "Estimating devices and bandwidth"],
      ["Handover", "Delivering system and documentation"],
    ],
    "Test coverage in every room with a phone before declaring the job finished.",
  ),
};
