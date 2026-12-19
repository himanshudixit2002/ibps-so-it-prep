export const sectionStrategy = [
  {
    section: "Professional Knowledge",
    color: "#8b5cf6",
    target: "Prelims 20+/25 attempts, Mains 40+/50",
    points: [
      "Each PK question is worth 2 marks, so a wrong answer costs 0.5. Attempt anything you can narrow to two options.",
      "Read the question twice for words like NOT, default, maximum and minimum; 2026 asked many direct-fact questions.",
      "Do numericals (page faults, subnetting, scheduling) last unless they are quick for you.",
      "Revise the cheat sheets every week: ports, OSI, normal forms, sorting complexities, crypto algorithms.",
    ],
  },
  {
    section: "Reasoning",
    color: "#06b6d4",
    target: "Prelims 18+/25",
    points: [
      "Start with inequality, syllogism, coding and direction: about 8 to 10 marks in 6 to 7 minutes.",
      "Pick puzzles with the most definite clues first; skip a puzzle after 5 minutes without progress.",
      "Draw every arrangement; never solve a seating question in your head.",
    ],
  },
  {
    section: "Quantitative Aptitude",
    color: "#f59e0b",
    target: "Prelims 16+/25",
    points: [
      "Do simplification, series and quadratic equations first; they are fast and safe.",
      "Pick one DI set you can read quickly and solve it fully.",
      "Learn squares to 30, cubes to 20 and percentage-fraction equivalents (1/8 = 12.5%).",
    ],
  },
  {
    section: "English",
    color: "#10b981",
    target: "Prelims 17+/25",
    points: [
      "Fillers, vocabulary and error spotting first, then the reading comprehension.",
      "For RC, read the questions before the passage so you know what to look for.",
      "In error spotting, check subject-verb agreement, tense, articles and prepositions in that order.",
    ],
  },
  {
    section: "Descriptive",
    color: "#f43f5e",
    target: "16+/25",
    points: [
      "Split 30 minutes: letter 12 minutes, essay 15 minutes, 3 minutes to proofread.",
      "Stay within the word limit; going over or under can cost marks.",
      "Use short paragraphs and simple sentences. Clarity beats fancy words.",
    ],
  },
];

export const negativeMarkingTips = [
  "Expected value of a blind guess on a 4-option PK question: 0.25 x 2 - 0.75 x 0.5 = +0.125. With 5 options it is 0.2 x 2 - 0.8 x 0.5 = 0. So blind guessing doesn't help; educated guessing does.",
  "If you can remove two options, a guess between the remaining two is worth 0.5 x 2 - 0.5 x 0.5 = +0.75 marks on average.",
  "In 1-mark sections, a 50-50 guess is worth 0.5 - 0.125 = +0.375 on average.",
  "Accuracy above 85% is the safe zone in Prelims. Track it in the tracker after every mock.",
];

export const examDayChecklist = [
  "Admit card printout and a photo ID (original) with photocopy",
  "Two passport photos same as the one uploaded",
  "Reach the centre at the reporting time; gates close early",
  "No electronic devices, watches or papers inside",
  "Use the rough sheets: number them by section",
  "Glance at all questions of a section before you start solving",
  "Mark doubtful questions for review instead of getting stuck",
];

export const commonMistakes = [
  "Reading only theory and doing too few MCQs; the exam rewards recall under time pressure.",
  "Ignoring Reasoning, Quant and English because PK decides the rank. From 2026 they have sectional cutoffs in both stages.",
  "Not analysing mocks. A mock without analysis is only half useful.",
  "Skipping the descriptive paper until the last week. Typing speed takes time to build.",
  "Studying from too many sources. Pick one book or course per subject and revise it.",
];

export const interviewQuestions = [
  { q: "Tell us about yourself.", hint: "60 seconds: education, current work, one achievement, why this role." },
  { q: "Why do you want to join a public sector bank as an IT officer?", hint: "Scale of systems, stability, impact on financial inclusion, digital banking growth." },
  { q: "Explain one project you have built.", hint: "Problem, your part, the tech stack, one challenge, the result in numbers." },
  { q: "What is the difference between TCP and UDP? Where would a bank use each?", hint: "Reliability vs speed; transactions use TCP, streaming or DNS may use UDP." },
  { q: "How does UPI work end to end?", hint: "PSP app, NPCI switch, issuer and acquirer banks, VPA, two-factor with UPI PIN." },
  { q: "What is core banking and why do banks need it?", hint: "Centralised accounts, anywhere banking, real-time updates." },
  { q: "How would you protect a bank's internet banking from attacks?", hint: "TLS, MFA, WAF, rate limiting, monitoring, secure coding, patching." },
  { q: "What is normalisation? Why might a bank denormalise some tables?", hint: "Reduce redundancy; denormalise for reporting speed in data warehouses." },
  { q: "What is cloud computing? Can banks use public cloud?", hint: "Models, RBI outsourcing guidelines, data localisation, hybrid cloud." },
  { q: "What recent RBI initiative in digital banking do you know?", hint: "e-rupee, UPI features, digital lending rules, cyber security framework. Check the news before the interview." },
];
