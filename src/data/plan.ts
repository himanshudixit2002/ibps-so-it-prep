export interface PlanPhase {
  id: string;
  name: string;
  window: string;
  focus: string;
  color: string;
  goals: string[];
  weeks: { id: string; title: string; tasks: { id: string; text: string }[] }[];
}

function weeks(phase: string, list: [string, string[]][]) {
  return list.map(([title, tasks], wi) => ({
    id: `${phase}-w${wi + 1}`,
    title,
    tasks: tasks.map((text, ti) => ({ id: `${phase}-w${wi + 1}-t${ti + 1}`, text })),
  }));
}

export const planPhases: PlanPhase[] = [
  {
    id: "p1",
    name: "Foundation",
    window: "Dec 2026 to Feb 2027",
    focus: "Core IT theory, one subject at a time, plus 30 minutes of aptitude daily",
    color: "#8b5cf6",
    goals: ["Finish DBMS, Networks, OS and DSA theory", "Make short notes for every topic", "Build a daily reasoning and quant habit"],
    weeks: weeks("p1", [
      ["DBMS part 1", ["ER model, keys and constraints", "SQL commands and joins with 20 practice queries", "UNION, INTERSECT, EXCEPT, subqueries", "20 DBMS MCQs"]],
      ["DBMS part 2", ["Functional dependencies, closure, candidate keys", "1NF to BCNF with examples", "Transactions, ACID and serialisability", "Indexing, B and B+ trees, hashing"]],
      ["Networks part 1", ["OSI and TCP/IP layer by layer", "Port numbers table by heart", "ARP, RARP, DHCP, DNS", "20 networking MCQs"]],
      ["Networks part 2", ["IPv4 classes, subnetting and CIDR practice", "TCP vs UDP, handshake, congestion control", "Routing protocols and devices", "Revise ports and OSI from memory"]],
      ["Operating systems part 1", ["Processes, threads and PCB", "Scheduling numericals (FCFS, SJF, RR)", "Synchronisation and semaphores", "Deadlocks and Banker's algorithm"]],
      ["Operating systems part 2", ["Paging, segmentation, TLB", "Page replacement numericals (FIFO, LRU, OPT, NRU)", "Disk scheduling and file systems", "Linux commands and permissions"]],
      ["Data structures", ["Stacks, queues, infix to postfix", "Trees, BST, traversals, heaps", "Graphs, BFS, DFS, MST, shortest paths", "Sorting and complexity table"]],
      ["Review week", ["Full revision of DBMS and Networks notes", "Full revision of OS and DSA notes", "Two 25-question PK tests", "Fix every wrong answer in the mistake book"]],
    ]),
  },
  {
    id: "p2",
    name: "Coverage",
    window: "Mar to Apr 2027",
    focus: "Remaining IT subjects and the 2026 newer topics",
    color: "#06b6d4",
    goals: ["Finish every PK subject at least once", "Start subject-wise timed tests", "Reasoning puzzles daily"],
    weeks: weeks("p2", [
      ["Programming and OOP", ["OOP pillars with examples", "C pointers, storage classes, unions", "C++ access, virtual functions, constructors", "Java final, static, exceptions, collections", "Python data types, generators, decorators"]],
      ["Software engineering", ["SDLC models comparison", "Agile, Scrum, DevOps, CI/CD", "Testing types and BVA", "Metrics: COCOMO, cyclomatic complexity, CMM"]],
      ["Computer organisation", ["Number systems and complements", "Gates, Boolean algebra, K-maps", "Memory hierarchy and cache mapping", "CPU registers, addressing modes, RISC vs CISC"]],
      ["Security", ["Symmetric and asymmetric algorithms", "Hashing and digital signatures", "Malware and attack types", "Firewalls, IDS, IPS, VPN, TLS", "IT Act, CERT-In, PCI DSS"]],
      ["Cloud, AI and emerging tech", ["IaaS, PaaS, SaaS with examples", "Virtualisation and containers", "ML types, overfitting, LLM basics", "Blockchain, IoT, quantum computing basics"]],
      ["Web, data warehousing, banking IT", ["HTTP methods, status codes, REST", "OLAP, star and snowflake schemas, ETL", "Data mining: Apriori, k-means", "Payment systems, KYC, core banking"]],
      ["Review and tests", ["Two full PK tests of 50 questions in 40 minutes", "Weak-topic revision from the tracker", "Flashcards for every subject"]],
    ]),
  },
  {
    id: "p3",
    name: "Aptitude build-up",
    window: "May to Jun 2027",
    focus: "Raise speed in Reasoning, Quant and English while keeping IT warm",
    color: "#f59e0b",
    goals: ["Sectional tests in 20 minutes each", "Two puzzles and one DI set daily", "Read one editorial daily for English and the essay"],
    weeks: weeks("p3", [
      ["Reasoning focus", ["Linear and circular seating daily", "Floor and box puzzles", "Syllogism with only a few", "Inequality and coding sets"]],
      ["Quant focus", ["Simplification and approximation speed drills", "Number series daily", "Quadratic equations", "Two DI sets a day"]],
      ["English focus", ["One RC a day with timing", "Error spotting rules: agreement, tenses, articles", "Fillers and cloze", "Para jumbles"]],
      ["Arithmetic", ["Percentages, profit and loss, SI/CI", "Ratio, ages, partnership, average", "Time and work, pipes", "Speed, trains, boats; mixtures; probability"]],
      ["Notification watch", ["Check ibps.in for the CRP SPL-XVII notice", "Collect documents: degree, category certificate, photo, signature", "Note the exam dates and update your countdown", "Two Prelims-style mocks"]],
    ]),
  },
  {
    id: "p4",
    name: "Prelims mocks",
    window: "Jul to Aug 2027",
    focus: "Full 4-section, 80-minute mocks and analysis",
    color: "#10b981",
    goals: ["At least 15 full Prelims mocks", "Clear every sectional cutoff in mocks", "Analyse each mock for 30 minutes"],
    weeks: weeks("p4", [
      ["Mock rhythm 1", ["Three full mocks this week", "Log every score in the tracker", "Revise wrong questions the same day"]],
      ["Mock rhythm 2", ["Three full mocks", "Target the weakest section daily", "Revise ports, OSI, SQL and OS tables"]],
      ["Mock rhythm 3", ["Four full mocks", "Practise attempt order and time splits", "PK quick revision with flashcards"]],
      ["Final week", ["Two light mocks only", "Revise mistake book", "Sleep and exam-day checklist"]],
    ]),
  },
  {
    id: "p5",
    name: "Mains",
    window: "Sep to Oct 2027",
    focus: "50-question PK paper and the descriptive section",
    color: "#ec4899",
    goals: ["PK 50 questions in 40 minutes with 85%+ accuracy", "One letter and one essay typed every two days", "Mains-level reasoning and DI"],
    weeks: weeks("p5", [
      ["PK depth", ["Numericals: scheduling, paging, subnetting, cache", "SQL output questions", "Normalisation and candidate key problems"]],
      ["Descriptive", ["Type one formal letter in 12 minutes", "Type one essay of 250 words in 15 minutes", "Build a phrase bank for banking and tech topics"]],
      ["Mains mocks", ["Two full Mains mocks a week", "Log PK accuracy by subject", "Rework every wrong PK question"]],
      ["Final revision", ["All notes and cheat sheets", "Flashcards daily", "Light mock and rest before the exam"]],
    ]),
  },
  {
    id: "p6",
    name: "Interview",
    window: "Nov 2027 to Jan 2028",
    focus: "Projects, core IT, banking technology and current affairs",
    color: "#3b82f6",
    goals: ["Explain your own projects in 2 minutes", "Answer core IT questions clearly", "Know current banking tech news"],
    weeks: weeks("p6", [
      ["Profile and projects", ["Write a 60-second introduction", "Prepare 3 project stories: problem, your role, result", "Why banking? Why IT officer?"]],
      ["Technical", ["OOP, DBMS, networks, OS one-liners", "Cyber security in banks", "Cloud, APIs and microservices in banking"]],
      ["Banking awareness", ["RBI, NPCI and payment systems", "Recent digital banking initiatives", "Mock interview with a friend"]],
    ]),
  },
];

export const dailyRoutine = [
  { time: "06:30", block: "PK theory (new topic)", minutes: 90 },
  { time: "08:00", block: "PK MCQs on the same topic", minutes: 30 },
  { time: "Evening", block: "Reasoning: 2 puzzles + 1 mixed set", minutes: 45 },
  { time: "Evening", block: "Quant: 1 DI + arithmetic drill", minutes: 45 },
  { time: "Night", block: "English: 1 RC + grammar set, or editorial reading", minutes: 30 },
  { time: "Night", block: "Flashcards and mistake book", minutes: 15 },
];
