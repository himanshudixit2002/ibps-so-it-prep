export const examMeta = {
  name: "IBPS SO IT Officer (Scale I)",
  conductingBody: "Institute of Banking Personnel Selection (IBPS)",
  process: "Common Recruitment Process for Specialist Officers (CRP SPL)",
  lastCycle: "CRP SPL-XVI (2026)",
  nextCycle: "CRP SPL-XVII (2027, expected)",
  post: "IT Officer, Scale I (Assistant Manager level) in a public sector bank's IT department",
  officialSite: "https://www.ibps.in",
  expectedPrelims: "2027-08-28",
  expectedPrelimsLabel: "Late August 2027 (estimate)",
  expectedMains: "2027-11-07",
};

export const participatingBanks = [
  "Bank of Baroda",
  "Bank of India",
  "Bank of Maharashtra",
  "Canara Bank",
  "Central Bank of India",
  "Indian Bank",
  "Indian Overseas Bank",
  "Punjab National Bank",
  "Punjab & Sind Bank",
  "UCO Bank",
  "Union Bank of India",
];

export interface PatternRow {
  test: string;
  section: string;
  questions: number;
  marks: number;
  minutes: number;
  note?: string;
}

export const prelimsPattern: PatternRow[] = [
  { test: "English Language", section: "english", questions: 25, marks: 25, minutes: 20 },
  { test: "Reasoning", section: "reasoning", questions: 25, marks: 25, minutes: 20 },
  { test: "Quantitative Aptitude", section: "quant", questions: 25, marks: 25, minutes: 20 },
  { test: "Professional Knowledge (IT)", section: "pk", questions: 25, marks: 50, minutes: 20, note: "2 marks each" },
];

export const mainsPattern: PatternRow[] = [
  { test: "English Language", section: "english", questions: 30, marks: 30, minutes: 25 },
  { test: "Reasoning", section: "reasoning", questions: 40, marks: 40, minutes: 35 },
  { test: "Quantitative Aptitude", section: "quant", questions: 30, marks: 30, minutes: 25 },
  { test: "Professional Knowledge (IT)", section: "pk", questions: 50, marks: 100, minutes: 40, note: "2 marks each, decides rank" },
  { test: "Descriptive English (letter + essay)", section: "descriptive", questions: 2, marks: 25, minutes: 30, note: "typed on screen" },
];

export const oldPattern = {
  prelims: [
    { test: "English Language", questions: 50, marks: 25, minutes: 40 },
    { test: "Reasoning", questions: 50, marks: 50, minutes: 40 },
    { test: "Quantitative Aptitude", questions: 50, marks: 50, minutes: 40 },
  ],
  mains: [{ test: "Professional Knowledge", questions: 60, marks: 60, minutes: 45 }],
  note: "Used up to the 2025 cycle. Cutoffs before 2026 refer to this pattern.",
};

export const stages = [
  {
    id: "prelims",
    name: "Preliminary exam",
    kind: "Online, qualifying",
    detail:
      "Clear the sectional cutoff in each of the four tests and the overall cutoff. Prelims marks do not count in the final merit list.",
    weight: "Qualifying only",
  },
  {
    id: "mains",
    name: "Main exam",
    kind: "Online, objective + descriptive",
    detail:
      "Shortlisting for interview is on Mains marks. You need a minimum in every test, and Professional Knowledge carries 100 of the 200 objective marks.",
    weight: "80% of final merit",
  },
  {
    id: "interview",
    name: "Interview",
    kind: "Conducted by nodal banks",
    detail: "100 marks. Minimum 40% (35% for SC, ST, OBC and PwBD). Expect questions on your projects, core IT, banking technology and current affairs.",
    weight: "20% of final merit",
  },
  {
    id: "allotment",
    name: "Provisional allotment",
    kind: "Merit + preference",
    detail: "Banks are allotted by final merit and the preference order you give during the interview stage.",
    weight: "Final",
  },
];

export const markingRules = [
  { k: "Negative marking", v: "0.25 of the marks for that question, in both Prelims and Mains" },
  { k: "Unanswered", v: "No penalty" },
  { k: "PK question value", v: "2 marks right, minus 0.5 wrong" },
  { k: "Other sections", v: "1 mark right, minus 0.25 wrong" },
  { k: "Final merit", v: "Mains 80 : Interview 20" },
  { k: "Interview minimum", v: "40% (35% reserved categories)" },
];

export const eligibility = {
  degree: [
    "4-year B.E. / B.Tech in Computer Science, Computer Applications, IT, Electronics, Electronics & Telecommunication, Electronics & Communication, or Electronics & Instrumentation",
    "Or a postgraduate degree in any of these disciplines",
    "Or a graduate with DOEACC 'B' level",
    "The final result must be declared by the last date of application",
  ],
  age: "20 to 30 years on 1 July of the cycle year (2026 cycle: born between 2 July 1996 and 1 July 2006, both days included)",
  relaxation: [
    { cat: "SC / ST", years: 5 },
    { cat: "OBC (non-creamy layer)", years: 3 },
    { cat: "PwBD", years: 10 },
    { cat: "Ex-servicemen", years: 5 },
  ],
  experience: "Not required. There is no limit on the number of attempts.",
};

export const dates = [
  { event: "Notification", y2026: "30 Jun 2026", y2027: "Late Jun or early Jul 2027" },
  { event: "Online applications", y2026: "1 to 26 Jul 2026 (extended from 21 Jul)", y2027: "July 2027" },
  { event: "Prelims", y2026: "29 Aug 2026", y2027: "Late Aug 2027" },
  { event: "Mains", y2026: "1 Nov 2026", y2027: "Nov 2027" },
  { event: "Interview", y2026: "Dec 2026", y2027: "Dec 2027 to Jan 2028" },
  { event: "Provisional allotment", y2026: "Jan 2027", y2027: "Early 2028" },
];

export const vacancies = [
  { year: 2019, it: 76 },
  { year: 2020, it: 57 },
  { year: 2021, it: 220 },
  { year: 2022, it: 44 },
  { year: 2023, it: 120 },
  { year: 2024, it: 724 },
  { year: 2025, it: 278 },
  { year: 2026, it: 376 },
];
export const vacancyNote =
  "2026: 301 IT Officer posts in the first notice, raised to 376 when Indian Bank added 75 (all SO posts went from 745 to 1,035). Earlier years are Oliveboard's year-wise figures; other coaching sites label some years differently, so check each official notice if you need an exact number.";

export const pay = {
  basic: 48480,
  scale: "48,480 - 2,000/7 - 62,480 - 2,340/2 - 67,160 - 2,680/7 - 85,920",
  inHand: "About Rs 65,000 to 70,000 a month in a metro (coaching-site estimate)",
  perks: [
    "Dearness allowance (DA) revised every quarter",
    "House rent allowance or leased accommodation",
    "City compensatory allowance",
    "Medical aid and hospitalisation cover",
    "Leave fare concession",
    "New Pension Scheme (NPS)",
    "Concessional staff loans (housing, vehicle, personal)",
  ],
  growth: [
    "Scale I (Assistant Manager) to Scale II (Manager) after about 3 years with promotion exams",
    "Further scales up to General Manager through bank promotion processes",
    "IT officers can move into core banking, cyber security, digital banking, data and audit roles",
  ],
};

export const fee = { general: 850, reserved: 175 };

export const prelimsCutoffs = [
  { year: 2020, UR: 75.88, OBC: 71.75, EWS: null, SC: 67.25, ST: 61.13 },
  { year: 2021, UR: 66.38, OBC: 66.38, EWS: 64.5, SC: 66.25, ST: 54.63 },
  { year: 2022, UR: 65.0, OBC: 65.0, EWS: 65.0, SC: 61.88, ST: 55.88 },
  { year: 2023, UR: 54.38, OBC: 54.38, EWS: 49.75, SC: 52.75, ST: 42.25 },
  { year: 2024, UR: 36.0, OBC: 36.0, EWS: 16.75, SC: 36.0, ST: 32.63 },
  { year: 2025, UR: 58.25, OBC: 58.25, EWS: 55.0, SC: 58.25, ST: 48.63 },
] as const;

export const mainsCutoffs = [
  { year: 2021, UR: 10.5, OBC: 10.25, EWS: 9.5, SC: 6.25, ST: 6.25 },
  { year: 2022, UR: 13.75, OBC: 13.25, EWS: 13.75, SC: 10.25, ST: 11.0 },
  { year: 2023, UR: 14.75, OBC: 13.5, EWS: 14.0, SC: 9.5, ST: 7.75 },
  { year: 2024, UR: 16.5, OBC: 15.5, EWS: 14.75, SC: 13.0, ST: 10.25 },
  { year: 2025, UR: 23.25, OBC: 21.5, EWS: 21.0, SC: 14.75, ST: 15.25 },
] as const;

export const cutoffNotes = [
  "Prelims cutoffs from 2020 to 2025 are out of 125 under the old pattern (English, Reasoning, Quant).",
  "Mains cutoffs are for the old 60-mark Professional Knowledge paper, after normalisation.",
  "The 2026 pattern changed both stages, so treat these as a sense of difficulty, not as targets.",
  "Mains PK cutoffs rose every year from 2021 to 2025, so the IT paper is getting more competitive.",
  "Source: Oliveboard's compiled IBPS SO IT Officer cutoffs (checked Dec 2026).",
];

export const analysis2026 = {
  prelims: {
    overall: "Easy to moderate",
    sections: [
      { name: "English", level: "Easy to moderate", note: "Reading comprehension, fillers and error spotting" },
      { name: "Reasoning", level: "Easy to moderate", note: "Puzzles and seating, inequalities, syllogism" },
      { name: "Quant", level: "Easy to moderate", note: "Arithmetic and data interpretation sets" },
      { name: "Professional Knowledge", level: "Easy to moderate", note: "Direct concept questions across 10+ subjects" },
    ],
  },
  mains: {
    overall: "Moderate",
    descriptive: ["Essay: pros and cons of landlocked countries", "Essay: physical well-being", "Comprehension: robbery rising in Europe"],
  },
  reportedPkTopics: [
    "ARP maps an IP address to a MAC address",
    "Default port of DNS",
    "Maximum addressable memory on a 32-bit system",
    "Symmetric-key encryption and a symmetric algorithm",
    "FIFO, LRU and NRU page replacement, plus a FIFO page-fault count",
    "Python generators",
    "C++ default access specifier for class members",
    "Java final keyword",
    "SQL UNION",
    "Inorder traversal of a BST gives sorted order",
    "B+ tree for database indexing",
    "SaaS cloud model",
    "Overfitting in machine learning",
    "Scrum as an Agile framework",
    "Qubit as the unit of quantum information",
    "Purpose of KYC",
    "A Linux command-line concept",
  ],
  source:
    "Candidate-recalled topics compiled by Bankersadda, Adda247, Career Power and PracticeMock after the 29 Aug 2026 Prelims and 1 Nov 2026 Mains. These are not official papers.",
};

export const sources = [
  { label: "IBPS official site", url: "https://www.ibps.in" },
  { label: "Oliveboard: IBPS SO IT Officer cutoff", url: "https://www.oliveboard.in/blog/ibps-so-it-officer-cut-off/" },
  {
    label: "Bankersadda: PK questions asked in IBPS SO Prelims 2026",
    url: "https://www.bankersadda.com/professional-knowledge-questions-asked-in-ibps-so-prelims-exam-2026/",
  },
  { label: "Adda247: IBPS SO Mains analysis 2026", url: "https://www.adda247.com/exams/bank/ibps-so-mains-exam-analysis-2026/" },
  { label: "Career Power: IBPS SO Prelims analysis 2026", url: "https://www.careerpower.in/blog/ibps-so-prelims-exam-analysis-2026" },
];
