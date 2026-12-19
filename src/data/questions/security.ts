import type { QTuple } from "@/lib/types";

const goals = "security-goals-and-basics";
const crypto = "cryptography";
const mal = "malware-and-attacks";
const net = "network-security";
const auth = "authentication-and-access-control";
const law = "cyber-law-and-banking-security";

export const securityQuestions: QTuple[] = [
  ["In symmetric-key cryptography:", ["Two different keys are used for encryption and decryption", "The same secret key is used for encryption and decryption", "No key is needed", "Only hashing is used"], 1, "Symmetric ciphers like AES share one secret key between sender and receiver. Asymmetric ciphers use a public and private key pair.", "e", crypto, true],
  ["Which of the following is a symmetric encryption algorithm?", ["RSA", "AES", "Diffie-Hellman", "ECC"], 1, "AES (and DES, 3DES, Blowfish) are symmetric. RSA and ECC are asymmetric; Diffie-Hellman is a key exchange.", "e", crypto, true],
  ["What is the block size of AES?", ["56 bits", "64 bits", "128 bits", "256 bits"], 2, "AES always uses 128-bit blocks, with 128, 192 or 256-bit keys.", "m", crypto],
  ["DES uses an effective key length of:", ["40 bits", "56 bits", "64 bits", "128 bits"], 1, "DES has a 64-bit key of which 8 bits are parity, leaving 56 effective bits; that is why it is now considered weak.", "m", crypto],
  ["To create a digital signature, the sender encrypts the message hash with:", ["The receiver's public key", "The sender's private key", "The sender's public key", "A shared secret key"], 1, "Signing uses the sender's private key; anyone can verify with the sender's public key.", "m", crypto],
  ["Which of these is a cryptographic hash function?", ["AES", "SHA-256", "RSA", "Blowfish"], 1, "SHA-256 produces a fixed 256-bit digest and is one-way. The others are ciphers.", "e", crypto],
  ["The CIA triad in information security stands for:", ["Control, Integrity, Access", "Confidentiality, Integrity, Availability", "Cryptography, Identity, Authentication", "Confidentiality, Identity, Accountability"], 1, "The three core goals are confidentiality, integrity and availability.", "e", goals],
  ["Non-repudiation means:", ["Data cannot be read by outsiders", "A sender cannot later deny having sent a message", "Systems are always available", "Data cannot be changed"], 1, "Digital signatures provide non-repudiation by binding a message to the signer's private key.", "e", goals],
  ["Malware that spreads across networks by itself without attaching to a host file is a:", ["Virus", "Worm", "Trojan", "Logic bomb"], 1, "Worms self-replicate over networks; viruses need a host program; trojans pose as legitimate software.", "e", mal],
  ["Ransomware typically:", ["Shows unwanted ads", "Encrypts the victim's files and demands payment", "Records keystrokes", "Speeds up the system"], 1, "Ransomware such as WannaCry encrypts files and demands payment for the key.", "e", mal],
  ["A phishing attack carried out through SMS is called:", ["Vishing", "Smishing", "Pharming", "Spoofing"], 1, "Smishing uses SMS; vishing uses voice calls; pharming redirects DNS to fake sites.", "e", mal],
  ["Entering ' OR '1'='1 in a login form tries which attack?", ["Cross-site scripting", "SQL injection", "CSRF", "Buffer overflow"], 1, "The input alters the SQL WHERE clause so it is always true. Parameterised queries prevent it.", "e", mal],
  ["Overwhelming a server with traffic from many compromised machines is a:", ["Man-in-the-middle attack", "DDoS attack", "Replay attack", "Brute force attack"], 1, "Distributed denial of service uses botnets to exhaust a target's resources.", "e", mal],
  ["Which device or system detects intrusions and also blocks them in real time?", ["IDS", "IPS", "Honeypot", "Proxy"], 1, "An intrusion prevention system sits inline and can drop malicious traffic; an IDS only alerts.", "m", net],
  ["A firewall that tracks the state of active connections is a:", ["Packet filtering firewall", "Stateful inspection firewall", "Circuit gateway only", "Bastion host"], 1, "Stateful firewalls remember connection state and allow return traffic for established sessions.", "m", net],
  ["A DMZ in network security is:", ["A zone between the internal network and the internet that hosts public servers", "An encrypted tunnel", "A type of malware", "A password policy"], 0, "Public-facing servers (web, mail) sit in the DMZ so a breach there does not expose the internal LAN.", "m", net],
  ["TLS (the successor of SSL) mainly provides:", ["Faster routing", "Encryption and server authentication for data in transit", "Virus scanning", "IP address assignment"], 1, "TLS secures HTTPS, email and other protocols using certificates and session keys.", "e", net],
  ["Using a password and an OTP sent to your phone is an example of:", ["Single sign-on", "Multi-factor authentication", "Role-based access control", "Biometrics"], 1, "Something you know (password) plus something you have (phone) is two-factor authentication.", "e", auth],
  ["Access control where permissions are assigned to job roles rather than individuals is:", ["DAC", "MAC", "RBAC", "ABAC"], 2, "Role-based access control maps users to roles and roles to permissions, which suits banks with many staff.", "e", auth],
  ["Which Indian law gives legal recognition to electronic records and digital signatures?", ["Banking Regulation Act 1949", "Information Technology Act 2000", "Companies Act 2013", "RBI Act 1934"], 1, "The IT Act 2000 recognises e-records and digital signatures and defines cyber offences.", "e", law],
  ["CERT-In is:", ["A private antivirus company", "India's national agency for responding to cyber security incidents", "A certificate authority for banks only", "An RBI department"], 1, "CERT-In under MeitY handles incident response; organisations must report certain incidents to it within 6 hours.", "m", law],
  ["PCI DSS is a security standard for:", ["Cloud storage", "Organisations that handle payment card data", "Mobile apps only", "Government websites"], 1, "The Payment Card Industry Data Security Standard governs storing, processing and transmitting cardholder data.", "e", law],
];
