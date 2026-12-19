import type { QTuple } from "@/lib/types";

const ineq = ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows", "Both I and II follow"];
const quad = ["x > y", "x < y", "x >= y", "x <= y", "x = y or no relation can be established"];
const ds = ["Statement I alone is sufficient", "Statement II alone is sufficient", "Either statement alone is sufficient", "Both statements together are needed", "Both together are not sufficient"];
const err = (a: string, b: string, c: string, d: string) => [`(A) ${a}`, `(B) ${b}`, `(C) ${c}`, `(D) ${d}`, "(E) No error"];

const pz =
  "Five people A, B, C, D and E sit in a row facing north. C sits in the middle. A sits at the extreme left end. B sits immediately right of C. E does not sit at the extreme right end.";
const rc =
  "Passage: Cyber fraud in banking has grown as more customers move online. Most frauds do not break into the bank's systems; they trick customers into sharing OTPs or passwords. Banks therefore spend as much on customer awareness as on technology.";

export const reasoningQuestions: QTuple[] = [
  ["Statement: P > Q >= R = S < T. Conclusions: I. P > S   II. T > R", ineq, 4, "P > Q >= R = S gives P > S. S < T and R = S give T > R. Both follow.", "e", "inequality"],
  ["Statement: M >= N = O <= P. Conclusions: I. M > O   II. M = O", ineq, 2, "M >= O is all we know. I and II together cover every case (M > O or M = O), so either I or II follows.", "m", "inequality"],
  ["Statement: A >= B > C <= D < E. Conclusions: I. A > C   II. E > C", ineq, 4, "A >= B > C gives A > C. C <= D < E gives E > C. Both follow.", "e", "inequality"],
  ["Statements: All pens are books. Some books are bags. Conclusions: I. Some pens are bags.   II. Some bags are books.", ineq, 1, "Pens and bags need not overlap, so I does not follow. 'Some books are bags' converts to 'some bags are books', so II follows.", "e", "syllogism"],
  ["Statements: No cat is a dog. All dogs are animals. Conclusions: I. Some animals are not cats.   II. No animal is a cat.", ineq, 0, "The animals that are dogs are not cats, so I follows. Cats may still be animals, so II does not follow.", "m", "syllogism"],
  ["Statements: Only a few apps are banks. All banks are secure. Conclusions: I. Some apps are secure.   II. All apps are banks.", ineq, 0, "'Only a few apps are banks' means some apps are banks and some are not. Those banks are secure, so I follows; II contradicts the statement.", "m", "syllogism"],
  ["If COMPUTER is coded as DPNQVUFS, how is BANKING coded?", ["CBOLJOH", "CBOMJOH", "ABOLJOH", "CBNLJOH"], 0, "Each letter moves one place forward: B to C, A to B, N to O, K to L, I to J, N to O, G to H.", "e", "coding-decoding"],
  ["In a certain code LOGIC is written as CIGOL. How is SERVER written in that code?", ["REVRES", "RESVER", "SREVER", "REVERS"], 0, "The word is simply reversed.", "e", "coding-decoding"],
  ["If A = Z, B = Y, C = X and so on, how is DATA written?", ["WZGZ", "WZHZ", "XZGZ", "WAGA"], 0, "Each letter is replaced by its opposite: D to W, A to Z, T to G, A to Z.", "e", "coding-decoding"],
  ["If CAT = 24 (sum of letter positions), what is DOG?", ["24", "26", "28", "30"], 1, "D (4) + O (15) + G (7) = 26.", "e", "coding-decoding"],
  ["Pointing to a man, Riya said, 'He is the son of my grandfather's only son.' How is the man related to Riya?", ["Cousin", "Brother", "Uncle", "Father"], 1, "Her grandfather's only son is her father, and his son is her brother.", "e", "blood-relations"],
  ["A is B's sister. C is B's mother. D is C's father. How is A related to D?", ["Daughter", "Granddaughter", "Grandmother", "Niece"], 1, "A is a daughter of C, and C is D's child, so A is D's granddaughter.", "e", "blood-relations"],
  ["Ravi walks 10 m north, turns right and walks 6 m, then turns right and walks 2 m. How far is he from his starting point?", ["8 m", "10 m", "12 m", "18 m"], 1, "He ends 6 m east and 8 m north of the start. Distance = sqrt(36 + 64) = 10 m.", "m", "direction-and-distance"],
  ["A man faces north. He turns 90 degrees clockwise and then 180 degrees anticlockwise. Which direction does he face now?", ["North", "South", "East", "West"], 3, "North, clockwise 90 gives east, anticlockwise 180 gives west.", "e", "direction-and-distance"],
  ["Ravi is 14th from the left and 18th from the right in a row. How many people are in the row?", ["30", "31", "32", "33"], 1, "Total = 14 + 18 - 1 = 31.", "e", "order-ranking-and-alphanumeric-series"],
  ["In a class of 45 students, Amit ranks 12th from the top. What is his rank from the bottom?", ["33", "34", "35", "32"], 1, "Rank from bottom = 45 - 12 + 1 = 34.", "e", "order-ranking-and-alphanumeric-series"],
  ["Which letter is 7th to the right of the 12th letter from the left in the English alphabet?", ["R", "S", "T", "Q"], 1, "12 + 7 = 19, and the 19th letter is S.", "e", "order-ranking-and-alphanumeric-series"],
  ["Find the next term: AZ, CX, EV, GT, ?", ["HS", "IR", "IS", "JR"], 1, "First letters move +2 (A, C, E, G, I) and second letters move -2 (Z, X, V, T, R).", "e", "order-ranking-and-alphanumeric-series"],
  ["Among A, B, C, D and E, A is heavier than B but lighter than C. D is heavier than C. E is the lightest. Who is the heaviest?", ["A", "C", "D", "B"], 2, "Order: E < B < A < C < D, so D is heaviest.", "e", "puzzles"],
  [`${pz} Who sits at the extreme right end?`, ["B", "D", "E", "C"], 1, "Positions: 1 A, 3 C, 4 B. E cannot be at 5, so E is at 2 and D at 5.", "m", "seating-arrangement"],
  [`${pz} Who sits between A and C?`, ["B", "D", "E", "Nobody"], 2, "The arrangement is A, E, C, B, D, so E sits between A and C.", "m", "seating-arrangement"],
  ["Who is the tallest among P, Q and R?  I. P is taller than Q.  II. R is shorter than Q.", ds, 3, "I alone does not place R, II alone does not place P. Together P > Q > R, so P is tallest.", "m", "data-sufficiency"],
  ["If 1 January 2025 was a Wednesday, what day was 1 January 2026?", ["Wednesday", "Thursday", "Friday", "Tuesday"], 1, "2025 is not a leap year, so 365 days = 52 weeks + 1 day; the day moves one ahead to Thursday.", "m", "puzzles"],
  ["What is the angle between the hands of a clock at 3:40?", ["120 degrees", "130 degrees", "140 degrees", "150 degrees"], 1, "Angle = |30 x 3 - 5.5 x 40| = |90 - 220| = 130 degrees.", "m", "puzzles"],
  ["Statement: 'Use our mobile banking app to avoid queues at the branch.' Assumptions: I. Many customers have access to a smartphone and internet.  II. All customers dislike visiting branches.", ineq, 0, "The advice only makes sense if customers can use the app, so I is implicit. 'All' customers disliking branches is not needed.", "m", "input-output-and-critical-reasoning"],
  ["Find the odd one out: 8, 27, 64, 100, 125", ["27", "64", "100", "125"], 2, "All others are perfect cubes (2^3, 3^3, 4^3, 5^3); 100 is not.", "e", "order-ranking-and-alphanumeric-series"],
];

export const quantQuestions: QTuple[] = [
  ["25% of 480 + 40% of 350 = ?", ["240", "250", "260", "280"], 2, "120 + 140 = 260.", "e", "simplification-and-approximation"],
  ["Approximate value: 39.97 x 15.02 - 199.98 = ?", ["380", "400", "420", "440"], 1, "Round to 40 x 15 - 200 = 600 - 200 = 400.", "e", "simplification-and-approximation"],
  ["What is the square root of 1764?", ["38", "42", "44", "48"], 1, "42 x 42 = 1764.", "e", "simplification-and-approximation"],
  ["Find the next number: 2, 6, 12, 20, 30, ?", ["40", "42", "44", "36"], 1, "Terms are n(n + 1): 1x2, 2x3, 3x4, 4x5, 5x6, 6x7 = 42.", "e", "number-series"],
  ["Find the next number: 5, 11, 23, 47, 95, ?", ["185", "190", "191", "193"], 2, "Each term is the previous x 2 + 1: 95 x 2 + 1 = 191.", "e", "number-series"],
  ["Find the wrong number: 3, 7, 15, 31, 64, 127", ["7", "15", "64", "127"], 2, "The pattern is x 2 + 1, so 31 should be followed by 63, not 64.", "m", "number-series"],
  ["I. x^2 - 7x + 12 = 0   II. y^2 - 9y + 20 = 0", quad, 3, "x = 3 or 4; y = 4 or 5. Every x is less than or equal to every y, so x <= y.", "m", "quadratic-equations"],
  ["I. x^2 = 16   II. y^2 - 8y + 16 = 0", quad, 3, "x = 4 or -4; y = 4. So x <= y.", "m", "quadratic-equations"],
  ["A price is increased by 20% and then decreased by 20%. What is the net change?", ["No change", "4% decrease", "4% increase", "2% decrease"], 1, "Net = 20 - 20 - (20 x 20)/100 = -4%.", "e", "percentage-profit-and-loss-discount"],
  ["An article bought for Rs 800 is sold for Rs 920. What is the profit percent?", ["12%", "15%", "18%", "20%"], 1, "Profit = 120, and 120 / 800 = 15%.", "e", "percentage-profit-and-loss-discount"],
  ["The marked price of a phone is Rs 1,200. Successive discounts of 10% and 5% are given. What is the selling price?", ["Rs 1,020", "Rs 1,026", "Rs 1,040", "Rs 1,080"], 1, "1200 x 0.9 = 1080, then 1080 x 0.95 = 1026.", "m", "percentage-profit-and-loss-discount"],
  ["What is the simple interest on Rs 5,000 at 8% per annum for 3 years?", ["Rs 1,000", "Rs 1,200", "Rs 1,250", "Rs 1,500"], 1, "SI = 5000 x 8 x 3 / 100 = 1200.", "e", "simple-and-compound-interest"],
  ["What is the compound interest on Rs 10,000 at 10% per annum for 2 years, compounded annually?", ["Rs 2,000", "Rs 2,100", "Rs 2,200", "Rs 2,010"], 1, "Amount = 10000 x 1.21 = 12100, so CI = 2100.", "e", "simple-and-compound-interest"],
  ["The difference between CI and SI on Rs 5,000 at 10% per annum for 2 years is:", ["Rs 25", "Rs 50", "Rs 100", "Rs 500"], 1, "For 2 years the difference is P(r/100)^2 = 5000 x 0.01 = 50.", "m", "simple-and-compound-interest"],
  ["A : B = 3 : 4 and B : C = 6 : 5. What is A : B : C?", ["3 : 4 : 5", "9 : 12 : 10", "18 : 24 : 25", "6 : 8 : 5"], 1, "Make B equal: 3:4 = 18:24 and 6:5 = 24:20, so 18:24:20 = 9:12:10.", "m", "ratio-proportion-ages-partnership-average"],
  ["The present ages of A and B are in the ratio 5 : 7. After 6 years the ratio becomes 3 : 4. What is A's present age?", ["25 years", "30 years", "35 years", "42 years"], 1, "(5x + 6)/(7x + 6) = 3/4 gives x = 6, so A = 30.", "m", "ratio-proportion-ages-partnership-average"],
  ["The average of 5 numbers is 24. When one number is removed, the average becomes 22. What number was removed?", ["28", "30", "32", "34"], 2, "Total 120; remaining four total 88; removed number = 32.", "e", "ratio-proportion-ages-partnership-average"],
  ["A invests Rs 20,000 for 12 months and B invests Rs 30,000 for 8 months. Of a profit of Rs 18,000, what is B's share?", ["Rs 7,200", "Rs 9,000", "Rs 10,800", "Rs 12,000"], 1, "Capital x time is 240,000 for each, so they share equally: Rs 9,000.", "m", "ratio-proportion-ages-partnership-average"],
  ["A can finish a job in 12 days and B in 18 days. Working together, how long will they take?", ["6 days", "7.2 days", "7.5 days", "8 days"], 1, "1/12 + 1/18 = 5/36 per day, so 36/5 = 7.2 days.", "m", "time-and-work-pipes-and-cisterns"],
  ["A pipe fills a tank in 10 hours. A leak empties the full tank in 15 hours. With both working, how long does it take to fill the tank?", ["20 hours", "25 hours", "30 hours", "12 hours"], 2, "1/10 - 1/15 = 1/30 per hour, so 30 hours.", "m", "time-and-work-pipes-and-cisterns"],
  ["A 180 m long train runs at 54 km/h. How long does it take to cross a pole?", ["10 s", "12 s", "15 s", "18 s"], 1, "54 km/h = 15 m/s, and 180 / 15 = 12 s.", "e", "speed-distance-time-boats-trains"],
  ["A 200 m train crosses a 300 m platform in 25 seconds. What is its speed?", ["54 km/h", "60 km/h", "72 km/h", "80 km/h"], 2, "Distance 500 m in 25 s = 20 m/s = 72 km/h.", "m", "speed-distance-time-boats-trains"],
  ["A boat goes 18 km/h downstream and 12 km/h upstream. What is the speed of the stream?", ["2 km/h", "3 km/h", "5 km/h", "6 km/h"], 1, "Stream speed = (18 - 12) / 2 = 3 km/h (boat speed is 15 km/h).", "e", "speed-distance-time-boats-trains"],
  ["A car goes from A to B at 60 km/h and returns at 40 km/h. What is its average speed for the round trip?", ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], 0, "For equal distances, average = 2 x 60 x 40 / (60 + 40) = 48 km/h.", "m", "speed-distance-time-boats-trains"],
  ["A 40 L mixture has milk and water in the ratio 3 : 1. How much water must be added to make the ratio 3 : 2?", ["5 L", "10 L", "15 L", "20 L"], 1, "Milk 30 L, water 10 L. For 3 : 2, water must be 20 L, so add 10 L.", "m", "mixture-alligation-mensuration-probability"],
  ["Two dice are thrown. What is the probability that the sum is 7?", ["1/6", "1/9", "1/12", "5/36"], 0, "Six favourable outcomes out of 36: 6/36 = 1/6.", "e", "mixture-alligation-mensuration-probability"],
  ["In how many ways can the letters of the word BANK be arranged?", ["12", "16", "24", "32"], 2, "Four distinct letters: 4! = 24.", "e", "mixture-alligation-mensuration-probability"],
  ["A branch's sales (Rs lakh) were 40 in 2021, 50 in 2022, 45 in 2023 and 60 in 2024. What was the percentage increase from 2023 to 2024?", ["25%", "30%", "33.33%", "36%"], 2, "Increase 15 on 45 = 33.33%.", "e", "data-interpretation"],
  ["Using the same data (40, 50, 45, 60 for 2021 to 2024), what is the average yearly sales?", ["47.5", "48.75", "50", "51.25"], 1, "(40 + 50 + 45 + 60) / 4 = 195 / 4 = 48.75.", "e", "data-interpretation"],
  ["What is the area of a circle of radius 7 cm? (Take pi = 22/7)", ["144 sq cm", "154 sq cm", "164 sq cm", "44 sq cm"], 1, "22/7 x 7 x 7 = 154 sq cm.", "e", "mixture-alligation-mensuration-probability"],
  ["Quantity I: 15% of 240.  Quantity II: 24% of 150.", ["Quantity I > Quantity II", "Quantity I < Quantity II", "Quantity I >= Quantity II", "Quantity I = Quantity II", "No relation"], 3, "Both equal 36.", "e", "quantity-comparison-and-data-sufficiency"],
];

export const englishQuestions: QTuple[] = [
  ["Find the part with an error: Neither the manager nor the clerks / was present / at the meeting / held yesterday.", err("Neither the manager nor the clerks", "was present", "at the meeting", "held yesterday"), 1, "With neither-nor the verb agrees with the nearer subject, 'clerks', so it should be 'were present'.", "m", "error-detection"],
  ["Find the part with an error: One of my friend / has joined / a public sector bank / as an IT officer.", err("One of my friend", "has joined", "a public sector bank", "as an IT officer"), 0, "'One of' takes a plural noun: 'One of my friends'.", "e", "error-detection"],
  ["Find the part with an error: He has been working / in this branch / since five years / and wants a transfer.", err("He has been working", "in this branch", "since five years", "and wants a transfer"), 2, "Use 'for' with a period of time: 'for five years'. 'Since' takes a point in time.", "e", "error-detection"],
  ["Find the part with an error: She is / more smarter than / her brother / in mathematics.", err("She is", "more smarter than", "her brother", "in mathematics"), 1, "Double comparative. It should be 'smarter than'.", "e", "error-detection"],
  ["Find the part with an error: If I was you, / I would apply / for the post / immediately.", err("If I was you,", "I would apply", "for the post", "immediately"), 0, "Hypothetical conditionals use the subjunctive 'were': 'If I were you'.", "m", "error-detection"],
  ["Find the part with an error: He is / an university topper / and works / as a developer.", err("He is", "an university topper", "and works", "as a developer"), 1, "'University' starts with a 'yoo' sound, so it takes 'a': 'a university topper'.", "e", "error-detection"],
  ["The bank introduced a new app to ______ digital transactions among rural customers.", ["promote", "prevent", "deny", "delay"], 0, "The purpose of a new app is to encourage, that is promote, digital transactions.", "e", "fillers-and-cloze-test"],
  ["The RBI kept the repo rate ______ for the third consecutive meeting.", ["unchanged", "unchanging", "changeless", "unchangeable"], 0, "'Kept the rate unchanged' is the standard collocation.", "e", "fillers-and-cloze-test"],
  ["The new policy is ______ to reduce fraud, but its success will ______ on how well banks implement it.", ["expected, depend", "expecting, depends", "expect, rely", "expected, relies"], 0, "'is expected to' (passive) and 'will depend on' fit grammatically and in meaning.", "m", "fillers-and-cloze-test"],
  ["Digital banking has made financial services ______ to millions of people in small towns.", ["accessible", "accessed", "excessive", "accessory"], 0, "'Accessible to' means available to.", "e", "fillers-and-cloze-test"],
  ["She is good ______ mathematics.", ["in", "at", "on", "with"], 1, "'Good at' a subject or skill is the correct preposition.", "e", "fillers-and-cloze-test"],
  ["Choose the synonym of PRUDENT.", ["Careless", "Wise", "Lazy", "Angry"], 1, "Prudent means acting with care and good judgement.", "e", "vocabulary-and-word-usage"],
  ["Choose the synonym of METICULOUS.", ["Thorough", "Hasty", "Vague", "Noisy"], 0, "Meticulous means showing great attention to detail.", "e", "vocabulary-and-word-usage"],
  ["Choose the antonym of SCARCE.", ["Rare", "Abundant", "Limited", "Insufficient"], 1, "Scarce means in short supply; abundant is its opposite.", "e", "vocabulary-and-word-usage"],
  ["Choose the antonym of TRANSPARENT.", ["Clear", "Opaque", "Honest", "Visible"], 1, "Opaque means not letting light through or not easy to understand.", "e", "vocabulary-and-word-usage"],
  ["What does the idiom 'to break the ice' mean?", ["To destroy something", "To start a conversation in an awkward situation", "To travel in winter", "To end a friendship"], 1, "It means easing initial tension, usually by starting a conversation.", "e", "vocabulary-and-word-usage"],
  ["What does 'a blessing in disguise' mean?", ["A hidden danger", "Something good that first seemed bad", "A religious ceremony", "A secret gift"], 1, "An apparent misfortune that turns out to be beneficial.", "e", "vocabulary-and-word-usage"],
  ["One word for 'a person who lends money at very high interest':", ["Philanthropist", "Usurer", "Banker", "Debtor"], 1, "A usurer charges excessive interest.", "m", "vocabulary-and-word-usage"],
  ["Choose the correctly spelt word.", ["Acommodation", "Accomodation", "Accommodation", "Acomodation"], 2, "Accommodation has double c and double m.", "e", "vocabulary-and-word-usage"],
  ["Replace the underlined part: He insisted to pay the bill.", ["insisted on paying", "insisted for paying", "insisted paying", "No improvement"], 0, "'Insist' takes 'on' followed by a gerund: 'insisted on paying'.", "m", "sentence-improvement-and-connectors"],
  ["Improve the sentence if needed: Hardly had I reached the station when the train left.", ["than the train left", "then the train left", "but the train left", "No improvement"], 3, "'Hardly ... when' is the correct pairing, so no change is needed.", "m", "sentence-improvement-and-connectors"],
  ["Arrange into a paragraph: P. It allows money to be sent instantly using a mobile phone. Q. UPI has changed the way Indians pay. R. This convenience has pushed UPI to billions of transactions every month. S. Even a street vendor can receive money with just a QR code.", ["QPSR", "PQRS", "SQPR", "QRPS"], 0, "Q introduces UPI, P explains how it works, S gives an example and R concludes with 'this convenience'.", "m", "para-jumbles"],
  [`${rc} According to the passage, most cyber frauds succeed because:`, ["Bank systems are weak", "Customers are tricked into sharing credentials", "OTPs are not used", "Awareness campaigns fail"], 1, "The passage says most frauds trick customers into sharing OTPs or passwords instead of breaking systems.", "e", "reading-comprehension"],
  [`${rc} The tone of the passage is best described as:`, ["Critical", "Informative", "Humorous", "Pessimistic"], 1, "It explains a situation and a response without strong emotion.", "e", "reading-comprehension"],
  [`${rc} Which word is closest in meaning to 'trick' as used in the passage?`, ["Teach", "Deceive", "Help", "Warn"], 1, "To trick someone is to deceive them.", "e", "reading-comprehension"],
  [`${rc} What can be inferred about banks' spending?`, ["They spend only on technology", "They treat customer education as important as technology", "They have stopped online services", "They blame customers for all frauds"], 1, "Spending 'as much on customer awareness as on technology' shows both are treated as equally important.", "m", "reading-comprehension"],
];
