import type { QTuple } from "@/lib/types";

const basics = "network-basics-and-topologies";
const osi = "osi-and-tcp-ip-models";
const phy = "physical-layer-and-transmission-media";
const dl = "data-link-layer";
const ip = "ip-addressing-and-subnetting";
const nl = "network-layer-and-routing";
const arp = "arp-rarp-dhcp";
const tl = "transport-layer-tcp-and-udp";
const app = "application-layer-protocols-and-ports";
const dev = "network-devices";
const wl = "wireless-and-mobile-networks";

export const networkQuestions: QTuple[] = [
  ["Which protocol finds the MAC address of a host when its IP address is known?", ["RARP", "ARP", "DHCP", "ICMP"], 1, "ARP (Address Resolution Protocol) broadcasts 'who has this IP?' and the owner replies with its MAC address. RARP does the reverse.", "e", arp, true],
  ["What is the default port number used by DNS?", ["25", "53", "67", "110"], 1, "DNS listens on port 53, using UDP for normal queries and TCP for zone transfers and large responses.", "e", app, true],
  ["ARP requests are sent as:", ["Unicast", "Broadcast", "Multicast", "Anycast"], 1, "The sender does not know the target MAC yet, so the request goes to the broadcast MAC FF:FF:FF:FF:FF:FF; the reply is unicast.", "m", arp, true],
  ["Which OSI layer is responsible for end-to-end delivery, segmentation and flow control between processes?", ["Network", "Transport", "Session", "Data link"], 1, "The transport layer (TCP, UDP) provides process-to-process delivery, segmentation and flow control.", "e", osi],
  ["The PDU at the data link layer is called a:", ["Segment", "Packet", "Frame", "Bit"], 2, "Transport: segment; network: packet; data link: frame; physical: bits.", "e", osi],
  ["Which layer of the OSI model handles encryption, compression and data format translation?", ["Application", "Presentation", "Session", "Transport"], 1, "The presentation layer deals with syntax: encoding, encryption and compression.", "e", osi],
  ["How many usable host addresses are there in a /26 subnet?", ["62", "64", "30", "126"], 0, "A /26 leaves 6 host bits: 2^6 = 64 addresses, minus network and broadcast = 62 usable hosts.", "m", ip],
  ["Which of these is a private IPv4 address?", ["172.32.10.5", "192.168.1.20", "11.0.0.1", "200.10.10.10"], 1, "Private ranges: 10.0.0.0/8, 172.16.0.0/12 (172.16 to 172.31) and 192.168.0.0/16. 172.32.x.x is public.", "m", ip],
  ["What is the default subnet mask of a Class B network?", ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"], 1, "Class A /8, Class B /16 (255.255.0.0), Class C /24.", "e", ip],
  ["An IPv6 address is how many bits long?", ["32", "64", "128", "256"], 2, "IPv6 uses 128-bit addresses written as eight groups of four hex digits.", "e", ip],
  ["Which address range belongs to Class D?", ["128 to 191", "192 to 223", "224 to 239", "240 to 255"], 2, "Class D (224.0.0.0 to 239.255.255.255) is reserved for multicast.", "m", ip],
  ["Which routing protocol is a link-state protocol?", ["RIP", "OSPF", "BGP", "IGRP"], 1, "OSPF floods link-state advertisements and runs Dijkstra's algorithm. RIP is distance vector; BGP is path vector.", "m", nl],
  ["RIP uses which metric and maximum value?", ["Bandwidth, 100", "Hop count, 15", "Delay, 255", "Cost, 65535"], 1, "RIP counts hops and treats 16 as unreachable, so the maximum usable hop count is 15.", "m", nl],
  ["The ping command uses which protocol?", ["TCP", "UDP", "ICMP", "ARP"], 2, "Ping sends ICMP Echo Request messages and waits for Echo Replies.", "e", nl],
  ["Which TCP flags are exchanged in the three-way handshake?", ["SYN, SYN-ACK, ACK", "SYN, ACK, FIN", "ACK, FIN, RST", "SYN, FIN, ACK"], 0, "The client sends SYN, the server answers SYN-ACK and the client finishes with ACK.", "e", tl],
  ["Which statement about UDP is true?", ["It is connection-oriented", "It guarantees in-order delivery", "It has lower overhead and suits streaming and DNS queries", "It uses a three-way handshake"], 2, "UDP is connectionless with an 8-byte header and no delivery guarantee, which suits real-time traffic and short queries.", "e", tl],
  ["HTTPS uses which default port?", ["80", "8080", "443", "21"], 2, "HTTP uses 80 and HTTPS (HTTP over TLS) uses 443.", "e", app],
  ["Which protocol is used to send email from a client to a mail server?", ["POP3", "IMAP", "SMTP", "SNMP"], 2, "SMTP (port 25, or 587 for submission) sends mail; POP3 and IMAP retrieve it.", "e", app],
  ["DHCP clients and servers use which ports?", ["20 and 21", "67 and 68", "161 and 162", "53 and 54"], 1, "DHCP server listens on UDP 67 and the client uses UDP 68.", "m", arp],
  ["The correct order of DHCP messages is:", ["Request, Offer, Discover, Acknowledge", "Discover, Offer, Request, Acknowledge", "Offer, Discover, Acknowledge, Request", "Discover, Request, Offer, Acknowledge"], 1, "DORA: Discover, Offer, Request, Acknowledge.", "e", arp],
  ["Which device operates at the network layer and forwards packets based on IP addresses?", ["Hub", "Switch", "Router", "Repeater"], 2, "Routers work at layer 3 using IP addresses; switches use MAC addresses at layer 2.", "e", dev],
  ["A switch separates which domains?", ["Broadcast domains", "Collision domains", "Both collision and broadcast domains", "Neither"], 1, "Each switch port is its own collision domain, but all ports share one broadcast domain unless VLANs are used. Routers split broadcast domains.", "m", dev],
  ["Which topology connects every device to every other device?", ["Star", "Ring", "Mesh", "Bus"], 2, "A full mesh of n devices needs n(n-1)/2 links and gives the most redundancy.", "e", basics],
  ["How many links does a full mesh of 6 devices need?", ["12", "15", "30", "36"], 1, "n(n-1)/2 = 6 x 5 / 2 = 15 links.", "m", basics],
  ["Walkie-talkie communication is an example of:", ["Simplex", "Half duplex", "Full duplex", "Multiplex"], 1, "Both sides can transmit but not at the same time, which is half duplex.", "e", basics],
  ["CSMA/CD is used in:", ["Wireless LANs", "Classic wired Ethernet", "Token ring", "Bluetooth"], 1, "Wired Ethernet detected collisions with CSMA/CD. Wi-Fi uses CSMA/CA because it cannot detect collisions while transmitting.", "m", dl],
  ["CRC is used for:", ["Encryption", "Error detection", "Routing", "Flow control"], 1, "A cyclic redundancy check appends a remainder computed by polynomial division to detect transmission errors.", "e", dl],
  ["A MAC address is how many bits long?", ["32", "48", "64", "128"], 1, "MAC addresses are 48 bits, usually written as six pairs of hex digits.", "e", dl],
  ["Which transmission medium is immune to electromagnetic interference?", ["Twisted pair", "Coaxial cable", "Optical fibre", "Microwave"], 2, "Optical fibre carries light, so electrical interference does not affect it.", "e", phy],
  ["NAT is mainly used to:", ["Encrypt traffic", "Let many private hosts share a public IP address", "Assign MAC addresses", "Resolve domain names"], 1, "Network Address Translation rewrites private source addresses to a public one, saving IPv4 addresses.", "e", ip],
  ["Which IEEE standard defines Wi-Fi?", ["802.3", "802.11", "802.15", "802.16"], 1, "802.3 is Ethernet, 802.11 is Wi-Fi, 802.15 covers Bluetooth/PAN and 802.16 is WiMAX.", "e", wl],
  ["TCP congestion control's slow start phase increases the window:", ["Linearly", "Exponentially until the threshold", "Randomly", "Never"], 1, "During slow start, the congestion window doubles every RTT until it reaches ssthresh, then grows linearly.", "h", tl],
  ["Which DNS record type maps a hostname to an IPv4 address?", ["MX", "CNAME", "A", "AAAA"], 2, "A records map to IPv4, AAAA to IPv6, MX names mail servers and CNAME is an alias.", "m", app],
  ["SSH runs on which default port?", ["21", "22", "23", "25"], 1, "FTP 21, SSH 22, Telnet 23, SMTP 25.", "e", app],
];
