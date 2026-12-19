import type { QTuple } from "@/lib/types";

const sdlc = "sdlc-models";
const agile = "agile-scrum-and-devops";
const req = "requirements-and-design";
const test = "software-testing";
const met = "metrics-estimation-and-quality";
const mnt = "maintenance-and-project-management";

export const seQuestions: QTuple[] = [
  ["Which of these is an Agile framework built around fixed-length sprints?", ["Waterfall", "Scrum", "V-model", "Spiral"], 1, "Scrum organises work into sprints (usually 1 to 4 weeks) with defined roles and ceremonies.", "e", agile, true],
  ["In Scrum, who is responsible for maximising product value and ordering the product backlog?", ["Scrum master", "Product owner", "Development team", "Project manager"], 1, "The product owner owns the backlog and its priorities; the scrum master coaches the process and removes blockers.", "e", agile, true],
  ["The short daily meeting in Scrum is called the:", ["Sprint review", "Daily stand-up (daily scrum)", "Retrospective", "Backlog grooming"], 1, "The daily scrum is a 15-minute sync on progress toward the sprint goal.", "e", agile, true],
  ["Which Agile Manifesto value is correct?", ["Processes and tools over individuals", "Comprehensive documentation over working software", "Customer collaboration over contract negotiation", "Following a plan over responding to change"], 2, "The manifesto values individuals, working software, customer collaboration and responding to change over their counterparts.", "m", agile],
  ["CI/CD in DevOps stands for:", ["Code Integration / Code Deployment", "Continuous Integration / Continuous Delivery (or Deployment)", "Central Integration / Central Delivery", "Continuous Inspection / Continuous Debugging"], 1, "Developers merge often (CI) and pipelines automatically ship tested builds (CD).", "e", agile],
  ["Which SDLC model is best suited when requirements are well understood and unlikely to change?", ["Spiral", "Waterfall", "Prototype", "Agile"], 1, "Waterfall moves through phases sequentially, so it works when requirements are stable up front.", "e", sdlc],
  ["Which model is driven by risk analysis in each loop?", ["Waterfall", "Spiral", "RAD", "Big bang"], 1, "Boehm's spiral model repeats planning, risk analysis, engineering and evaluation in each cycle.", "e", sdlc],
  ["The V-model pairs each development phase with a corresponding:", ["Deployment phase", "Testing phase", "Maintenance phase", "Design review only"], 1, "Requirements map to acceptance testing, design to integration testing, coding to unit testing, and so on.", "e", sdlc],
  ["Good software design aims for:", ["High coupling and low cohesion", "Low coupling and high cohesion", "High coupling and high cohesion", "Low coupling and low cohesion"], 1, "Modules should do one job well (high cohesion) and depend little on each other (low coupling).", "e", req],
  ["Which of these is a non-functional requirement?", ["The system shall generate a monthly statement", "The system shall respond within 2 seconds", "The user shall be able to reset a password", "The system shall calculate interest"], 1, "Response time is a quality attribute (performance). The others describe what the system does.", "e", req],
  ["Which UML diagram shows the interaction of objects in time order?", ["Class diagram", "Sequence diagram", "Use case diagram", "Deployment diagram"], 1, "Sequence diagrams show messages between lifelines ordered top to bottom in time.", "e", req],
  ["Testing a program's internal logic and code paths is called:", ["Black box testing", "White box testing", "Acceptance testing", "Beta testing"], 1, "White box (structural) testing uses knowledge of the code; black box tests only inputs and outputs.", "e", test],
  ["Re-running tests after a change to make sure existing features still work is:", ["Smoke testing", "Regression testing", "Stress testing", "Alpha testing"], 1, "Regression testing catches bugs that changes reintroduce into previously working features.", "e", test],
  ["Testing done by real users at their own site before general release is:", ["Alpha testing", "Beta testing", "Unit testing", "Integration testing"], 1, "Alpha testing happens at the developer's site; beta testing happens with real users in their environment.", "e", test],
  ["'Are we building the product right?' describes:", ["Validation", "Verification", "Certification", "Integration"], 1, "Verification checks conformance to specifications; validation asks 'are we building the right product?'.", "m", test],
  ["An input field accepts values 1 to 100. Which set of values best represents boundary value analysis?", ["50, 60, 70", "0, 1, 100, 101", "1, 50, 99", "-1, 50, 200"], 1, "BVA tests just inside and just outside each boundary: 0, 1, 100, 101.", "m", test],
  ["A control flow graph has 9 edges, 7 nodes and 1 connected component. What is its cyclomatic complexity?", ["2", "3", "4", "16"], 2, "V(G) = E - N + 2P = 9 - 7 + 2 = 4.", "m", met],
  ["COCOMO is used to estimate:", ["Network latency", "Software effort and cost", "Database size", "Test coverage"], 1, "Boehm's Constructive Cost Model estimates effort in person-months from size in KLOC.", "e", met],
  ["In the Capability Maturity Model, the highest level is:", ["Defined", "Managed", "Optimising", "Repeatable"], 2, "CMM levels: 1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimising.", "m", met],
  ["Modifying software to work in a new operating system is which type of maintenance?", ["Corrective", "Adaptive", "Perfective", "Preventive"], 1, "Adaptive maintenance responds to environment changes; corrective fixes bugs; perfective adds improvements.", "e", mnt],
  ["Which chart shows tasks as bars along a timeline?", ["PERT chart", "Gantt chart", "Pie chart", "Fishbone diagram"], 1, "Gantt charts plot task durations against a calendar; PERT shows task dependencies as a network.", "e", mnt],
];
