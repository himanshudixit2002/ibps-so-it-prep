export interface NoteTable {
  id: string;
  title: string;
  subject: string;
  intro?: string;
  columns: string[];
  rows: string[][];
}

export interface NoteList {
  id: string;
  title: string;
  subject: string;
  intro?: string;
  points: string[];
}

export type Note = ({ kind: "table" } & NoteTable) | ({ kind: "list" } & NoteList);

const table = (id: string, title: string, subject: string, columns: string[], rows: string[][], intro?: string): Note => ({ kind: "table", id, title, subject, columns, rows, intro });
const list = (id: string, title: string, subject: string, points: string[], intro?: string): Note => ({ kind: "list", id, title, subject, points, intro });

export const notes: Note[] = [
  table("ports", "Port numbers you must know", "networks", ["Protocol", "Port", "Transport", "Use"], [
    ["FTP", "20 (data), 21 (control)", "TCP", "File transfer"],
    ["SSH / SFTP", "22", "TCP", "Secure remote login"],
    ["Telnet", "23", "TCP", "Unencrypted remote login"],
    ["SMTP", "25 (587 submission)", "TCP", "Send email"],
    ["DNS", "53", "UDP and TCP", "Name resolution"],
    ["DHCP", "67 server, 68 client", "UDP", "Assign IP addresses"],
    ["TFTP", "69", "UDP", "Trivial file transfer"],
    ["HTTP", "80", "TCP", "Web"],
    ["POP3", "110", "TCP", "Download email"],
    ["NTP", "123", "UDP", "Time sync"],
    ["IMAP", "143", "TCP", "Sync email"],
    ["SNMP", "161, 162 (trap)", "UDP", "Network management"],
    ["LDAP", "389", "TCP", "Directory services"],
    ["HTTPS", "443", "TCP", "Secure web"],
    ["RDP", "3389", "TCP", "Remote desktop"],
    ["MySQL", "3306", "TCP", "Database"],
  ], "2026 Prelims asked the DNS port directly. Ports are the cheapest marks in the paper."),
  table("osi", "OSI layers at a glance", "networks", ["#", "Layer", "Job", "Protocols", "Device", "PDU"], [
    ["7", "Application", "Services to the user", "HTTP, FTP, SMTP, DNS", "Gateway", "Data"],
    ["6", "Presentation", "Format, encryption, compression", "SSL/TLS, JPEG, ASCII", "-", "Data"],
    ["5", "Session", "Open, manage and close sessions", "NetBIOS, RPC", "-", "Data"],
    ["4", "Transport", "Process-to-process delivery, flow control", "TCP, UDP", "-", "Segment"],
    ["3", "Network", "Logical addressing, routing", "IP, ICMP, OSPF, ARP*", "Router", "Packet"],
    ["2", "Data link", "Framing, MAC addressing, error detection", "Ethernet, PPP, 802.11", "Switch, bridge", "Frame"],
    ["1", "Physical", "Bits over the medium", "RS-232, DSL", "Hub, repeater", "Bit"],
  ], "ARP is usually placed between layers 2 and 3; most exams accept it as a network-layer protocol."),
  table("ipclasses", "IPv4 classes", "networks", ["Class", "First octet", "Default mask", "Private range", "Use"], [
    ["A", "1 to 126", "/8", "10.0.0.0 to 10.255.255.255", "Very large networks"],
    ["B", "128 to 191", "/16", "172.16.0.0 to 172.31.255.255", "Medium networks"],
    ["C", "192 to 223", "/24", "192.168.0.0 to 192.168.255.255", "Small networks"],
    ["D", "224 to 239", "-", "-", "Multicast"],
    ["E", "240 to 255", "-", "-", "Experimental"],
  ], "127.x.x.x is loopback. Usable hosts in a subnet = 2^(host bits) - 2."),
  table("nf", "Normal forms in one table", "dbms", ["Form", "Rule"], [
    ["1NF", "Atomic values only; no repeating groups"],
    ["2NF", "1NF + no partial dependency of a non-prime attribute on part of a candidate key"],
    ["3NF", "2NF + no transitive dependency (for X -> A, X is a super key or A is prime)"],
    ["BCNF", "For every non-trivial X -> Y, X is a super key"],
    ["4NF", "BCNF + no non-trivial multivalued dependency"],
    ["5NF", "4NF + no join dependency that is not implied by candidate keys"],
  ]),
  table("sqlcats", "SQL command families", "dbms", ["Family", "Commands", "Rollback?"], [
    ["DDL", "CREATE, ALTER, DROP, TRUNCATE, RENAME", "Auto-commits (no)"],
    ["DML", "INSERT, UPDATE, DELETE, MERGE", "Yes"],
    ["DQL", "SELECT", "-"],
    ["DCL", "GRANT, REVOKE", "Auto-commits (no)"],
    ["TCL", "COMMIT, ROLLBACK, SAVEPOINT", "-"],
  ]),
  table("joins", "Joins and set operations", "dbms", ["Operation", "Returns"], [
    ["INNER JOIN", "Only matching rows from both tables"],
    ["LEFT JOIN", "All left rows + matches (NULL if none)"],
    ["RIGHT JOIN", "All right rows + matches"],
    ["FULL OUTER JOIN", "All rows from both sides"],
    ["CROSS JOIN", "Cartesian product (m x n rows)"],
    ["SELF JOIN", "A table joined with itself"],
    ["UNION", "Rows from both queries, duplicates removed"],
    ["UNION ALL", "Rows from both queries, duplicates kept"],
    ["INTERSECT", "Rows common to both"],
    ["EXCEPT / MINUS", "Rows in the first query not in the second"],
  ], "UNION came up three times in the 2026 Prelims recall."),
  table("sched", "CPU scheduling cheat sheet", "os", ["Algorithm", "Preemptive?", "Key point"], [
    ["FCFS", "No", "Simple; convoy effect"],
    ["SJF", "No", "Minimum average waiting time; may starve long jobs"],
    ["SRTF", "Yes", "Preemptive SJF"],
    ["Priority", "Either", "Starvation fixed by aging"],
    ["Round robin", "Yes", "Time quantum; good response time"],
    ["Multilevel feedback queue", "Yes", "Jobs move between queues"],
  ], "Turnaround = Completion - Arrival. Waiting = Turnaround - Burst. Response = First run - Arrival."),
  table("pagerepl", "Page replacement algorithms", "os", ["Algorithm", "Evicts", "Note"], [
    ["FIFO", "Oldest loaded page", "Suffers Belady's anomaly"],
    ["Optimal (OPT)", "Page used farthest in future", "Lowest faults; benchmark only"],
    ["LRU", "Least recently used page", "Stack algorithm; no Belady"],
    ["NRU", "Page from lowest class of (R, M) bits", "Class 0 = not referenced, not modified"],
    ["LFU", "Least frequently used page", "Counts references"],
    ["Clock / second chance", "First page with R = 0 in circular order", "Approximation of LRU"],
  ], "2026 Prelims asked FIFO, LRU and NRU plus a FIFO page-fault count."),
  table("sorting", "Sorting complexities", "dsa", ["Algorithm", "Best", "Average", "Worst", "Space", "Stable"], [
    ["Bubble", "n", "n^2", "n^2", "1", "Yes"],
    ["Selection", "n^2", "n^2", "n^2", "1", "No"],
    ["Insertion", "n", "n^2", "n^2", "1", "Yes"],
    ["Merge", "n log n", "n log n", "n log n", "n", "Yes"],
    ["Quick", "n log n", "n log n", "n^2", "log n", "No"],
    ["Heap", "n log n", "n log n", "n log n", "1", "No"],
    ["Counting", "n + k", "n + k", "n + k", "k", "Yes"],
    ["Radix", "nk", "nk", "nk", "n + k", "Yes"],
  ]),
  table("ds-ops", "Data structure operations (average)", "dsa", ["Structure", "Search", "Insert", "Delete"], [
    ["Array", "O(n)", "O(n)", "O(n)"],
    ["Sorted array", "O(log n)", "O(n)", "O(n)"],
    ["Linked list", "O(n)", "O(1) at head", "O(1) with pointer"],
    ["Stack / queue", "O(n)", "O(1)", "O(1)"],
    ["Hash table", "O(1)", "O(1)", "O(1)"],
    ["BST (balanced)", "O(log n)", "O(log n)", "O(log n)"],
    ["Binary heap", "O(n)", "O(log n)", "O(log n) for root"],
  ]),
  table("traversal", "Tree traversals", "dsa", ["Traversal", "Order", "Use"], [
    ["Inorder", "Left, Root, Right", "Sorted keys of a BST"],
    ["Preorder", "Root, Left, Right", "Copy a tree, prefix expression"],
    ["Postorder", "Left, Right, Root", "Delete a tree, postfix expression"],
    ["Level order", "Level by level (queue)", "BFS on trees"],
  ]),
  table("cloud", "Cloud service models", "cloud", ["Model", "You manage", "Examples"], [
    ["IaaS", "OS, runtime, apps, data", "AWS EC2, Azure VMs, Google Compute Engine"],
    ["PaaS", "Apps and data", "Google App Engine, Heroku, Azure App Service"],
    ["SaaS", "Only your data and settings", "Gmail, Microsoft 365, Salesforce"],
    ["FaaS / serverless", "Functions", "AWS Lambda, Azure Functions"],
  ]),
  table("crypto", "Cryptography quick reference", "security", ["Algorithm", "Type", "Key / output size"], [
    ["DES", "Symmetric block", "56-bit key, 64-bit block"],
    ["3DES", "Symmetric block", "112 or 168-bit key"],
    ["AES", "Symmetric block", "128/192/256-bit key, 128-bit block"],
    ["Blowfish", "Symmetric block", "32 to 448-bit key"],
    ["RC4", "Symmetric stream", "Variable key"],
    ["RSA", "Asymmetric", "Based on factoring large primes"],
    ["ECC", "Asymmetric", "Elliptic curves; short keys"],
    ["Diffie-Hellman", "Key exchange", "Shared secret over open channel"],
    ["MD5", "Hash", "128-bit (broken)"],
    ["SHA-1", "Hash", "160-bit (deprecated)"],
    ["SHA-256", "Hash", "256-bit"],
  ]),
  table("malware", "Malware and attacks", "security", ["Name", "What it does"], [
    ["Virus", "Attaches to files and spreads when run"],
    ["Worm", "Self-replicates over networks"],
    ["Trojan", "Looks legitimate, hides malicious code"],
    ["Ransomware", "Encrypts files and demands payment"],
    ["Spyware / keylogger", "Records activity or keystrokes"],
    ["Rootkit", "Hides deep in the OS to keep access"],
    ["Phishing / vishing / smishing", "Fake email / voice call / SMS"],
    ["SQL injection", "Malicious SQL in user input"],
    ["XSS", "Injected script runs in other users' browsers"],
    ["MITM", "Intercepts communication between two parties"],
    ["DDoS", "Floods a target from many machines"],
  ]),
  table("sdlc", "SDLC models", "se", ["Model", "Best when"], [
    ["Waterfall", "Requirements are fixed and clear"],
    ["V-model", "Testing must be planned alongside each phase"],
    ["Spiral", "Large, high-risk projects"],
    ["Prototype", "Requirements are unclear"],
    ["Incremental", "Deliver core features early"],
    ["RAD", "Short timelines with reusable components"],
    ["Agile / Scrum", "Requirements change often; frequent delivery"],
  ]),
  table("payments", "Indian payment systems", "banking-it", ["System", "Run by", "Key facts"], [
    ["NEFT", "RBI", "24x7, settles in half-hourly batches, no minimum"],
    ["RTGS", "RBI", "Real-time gross settlement, minimum Rs 2 lakh, 24x7"],
    ["IMPS", "NPCI", "Instant, 24x7, up to Rs 5 lakh"],
    ["UPI", "NPCI", "Instant using VPA or QR; UPI Lite for small payments"],
    ["NACH", "NPCI", "Bulk recurring credits and debits"],
    ["AePS", "NPCI", "Aadhaar + biometrics at micro-ATMs"],
    ["BBPS", "NPCI", "Bill payments"],
    ["e-Rupee", "RBI", "India's CBDC, retail and wholesale"],
  ]),
  list("formulas", "Formulas worth memorising", "coa", [
    "Addressable memory = 2^(address lines) x word size",
    "Average memory access (hierarchical) = h x Tc + (1 - h) x (Tc + Tm)",
    "Effective access with TLB = h(t + m) + (1 - h)(t + 2m)",
    "Number of pages = virtual address space / page size",
    "Cyclomatic complexity = E - N + 2P",
    "Mesh links = n(n - 1) / 2",
    "Usable hosts = 2^h - 2",
    "Nodes in full binary tree of height h (root at 0) = 2^(h + 1) - 1",
    "Edges in a spanning tree = V - 1",
  ]),
  list("gates", "Logic gates in one look", "coa", [
    "AND: 1 only if all inputs are 1",
    "OR: 1 if any input is 1",
    "NAND and NOR are universal gates",
    "XOR: 1 when inputs differ; XNOR: 1 when they match",
    "De Morgan: (AB)' = A' + B' and (A + B)' = A'B'",
    "Half adder: Sum = A XOR B, Carry = AB",
    "Full adder: Sum = A XOR B XOR C, Carry = AB + C(A XOR B)",
  ]),
  list("java-cpp-python", "Language facts asked in 2026", "programming", [
    "C++ class members are private by default; struct members are public",
    "Java final: variable cannot be reassigned, method cannot be overridden, class cannot be extended",
    "Python generator: function with yield, returns values lazily",
    "Java String is immutable; StringBuilder is mutable and not synchronised; StringBuffer is synchronised",
    "Java supports single class inheritance and multiple interface inheritance",
    "C++ virtual functions give run-time polymorphism; a pure virtual function makes a class abstract",
    "Python tuples are immutable; lists, dicts and sets are mutable",
  ]),
  list("ml", "AI and ML in a nutshell", "cloud", [
    "Supervised: labelled data (classification, regression)",
    "Unsupervised: unlabelled data (clustering, association)",
    "Reinforcement: agent learns from rewards",
    "Overfitting: great on training data, poor on new data; fix with regularisation, more data, early stopping",
    "Underfitting: model too simple to capture the pattern",
    "Precision = TP / (TP + FP); Recall = TP / (TP + FN)",
    "LLMs use the transformer architecture with self-attention",
  ]),
  list("linux", "Linux commands that show up", "os", [
    "ls (list), cd (change dir), pwd (current dir), mkdir, rm, cp, mv",
    "cat, head, tail, less: view files",
    "grep: search text; find: search files",
    "chmod: permissions (r = 4, w = 2, x = 1); chown: owner",
    "ps, top: processes; kill PID: stop a process",
    "| pipes output; > redirects (overwrite); >> appends",
    "df: disk usage of file systems; du: size of directories",
    "sudo: run as superuser; man: manual pages",
  ]),
];
