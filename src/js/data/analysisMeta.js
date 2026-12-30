// Auto-converted to pure ES module JavaScript — zero TypeScript.

export const PAPER_INVENTORIES = [
  {
    "id": "TRE-1",
    "title": "BPSC TRE 1.0 (Class 9–10 Maths)",
    "bookletCode": "17/MV/M-2023-09",
    "series": "Series A",
    "examDate": "26 Aug 2023",
    "dateSource": "Official Schedule",
    "shift": "1st Shift (Morning)",
    "status": "Conducted (Final)",
    "durationMin": 120,
    "maxMarks": 120,
    "totalQuestions": 120,
    "readableQuestions": 120,
    "gaps": "None in attached GS+Maths booklet (Part I Language was conducted as a separate qualifying paper not attached here).",
    "negativeMarking": "−1/4 per wrong answer (0 for blank as printed)",
    "parts": [
      {
        "name": "GS",
        "range": "Q1–Q40",
        "count": 40,
        "percent": 33.3,
        "remarks": "8 Elementary Maths, 8 Science, 7 Current Affairs/GK, 9 Geography, 8 History"
      },
      {
        "name": "Mathematics",
        "range": "Q41–Q120",
        "count": 80,
        "percent": 66.7,
        "remarks": "Pure NCERT Class 9–10 heavy (Algebra, Quadratic, Linear, AP, Coordinate, Mensuration, Trig, Stats/Prob)"
      }
    ],
    "notes": "52-page PDF (48 printed booklet pages + promotional wrapper pages). All 120 questions legible in both English & Hindi. 10 flagged items involving typos, dual solutions, or omitted options."
  },
  {
    "id": "TRE-2",
    "title": "BPSC TRE 2.0 (Class 9–10 Maths)",
    "bookletCode": "23/MAV/M-2023-09",
    "series": "Series A",
    "examDate": "8 Dec 2023",
    "dateSource": "Official Schedule",
    "shift": "Single Shift (Afternoon)",
    "status": "Conducted (Final)",
    "durationMin": 150,
    "maxMarks": 150,
    "totalQuestions": 150,
    "readableQuestions": 150,
    "gaps": "None. All 150 questions legible. Part I (Q1–Q30) printed English (Q1–Q8) + Hindi (Q9–Q30) only; Part II–III bilingual.",
    "negativeMarking": "No negative marking",
    "parts": [
      {
        "name": "Language",
        "range": "Q1–Q30",
        "count": 30,
        "percent": 20,
        "remarks": "Qualifying (min 30%). English 8 + Hindi 22. Urdu/Bangla omitted from this booklet."
      },
      {
        "name": "GS",
        "range": "Q31–Q70",
        "count": 40,
        "percent": 26.7,
        "remarks": "8 Elem Maths/Reasoning, 7 Science, 6 Current Affairs/GK, 9 Geography, 10 Modern History"
      },
      {
        "name": "Mathematics",
        "range": "Q71–Q150",
        "count": 80,
        "percent": 53.3,
        "remarks": "Sharp shift toward Commercial Arithmetic (23.8%) & Mensuration (22.5%)."
      }
    ],
    "notes": "52-page PDF. Major structural shift: TRE-2 merged Language into the 150-Q booklet and shifted Maths sharply away from pure Class 10 algebra/coordinate toward fast commercial arithmetic."
  },
  {
    "id": "TRE-3",
    "title": "BPSC TRE 3.0 Re-exam (Class 9–10 Maths)",
    "bookletCode": "12/MAV/M-2024-09",
    "series": "Series E",
    "examDate": "21 Jul 2024 (Re-exam)",
    "dateSource": "Internal Evidence (Undated Cover)",
    "shift": "Single Shift",
    "status": "Re-exam — NOT the cancelled March 2024 paper",
    "durationMin": 150,
    "maxMarks": 150,
    "totalQuestions": 150,
    "readableQuestions": 150,
    "gaps": "Urdu (U-9 to U-30) and Bangla (B-9 to B-30) optional sections are printed in the PDF but excluded from counts to avoid double-counting against Hindi (H-9 to H-30).",
    "negativeMarking": "No negative marking",
    "parts": [
      {
        "name": "Language",
        "range": "E-1–E-8, H-9–H-30",
        "count": 30,
        "percent": 20,
        "remarks": "Qualifying (min 30%). English 8 (incl. reading passage) + Hindi 22 (incl. 2 passages)."
      },
      {
        "name": "GS",
        "range": "Q31–Q70",
        "count": 40,
        "percent": 26.7,
        "remarks": "8 Elem Maths, 8 Science, 8 Current Affairs/GK, 8 Geography, 8 History (exact 20% each)."
      },
      {
        "name": "Mathematics",
        "range": "Q71–Q150",
        "count": 80,
        "percent": 53.3,
        "remarks": "Arithmetic peaked at 30.0% (24 Qs), Mensuration 22.5% (18 Qs), Coordinate Geometry dropped to 0%."
      }
    ],
    "notes": "NOT the cancelled 15/16 March 2024 TRE-3 exam. Internal proof: Q E-8 references \"First May 2024 is Wednesday\", Q50 cites Oscars 2024 (10 Mar 2024), Q52 cites Miss World 2024 (9 Mar 2024), and Q53 cites IPEF forum June 2024 in future tense. Highest anomaly rate: 20 flagged Qs."
  }
];

export const REPEATED_QUESTIONS = [
  {
    "id": "REP-1",
    "patternType": "Exact Repeat",
    "topic": "Trigonometry",
    "refs": "TRE-1 Q77 & TRE-3 Q89",
    "summary": "If sin A + sin²A = 1, then find the value of cos²A + cos⁴A.",
    "answerHint": "Answer: 1 (since sin A = cos²A ⇒ cos²A + cos⁴A = sin A + sin²A = 1)."
  },
  {
    "id": "REP-2",
    "patternType": "Exact Repeat",
    "topic": "Modern History & National Movement",
    "refs": "TRE-1 Q35 & TRE-2 Q63",
    "summary": "Who first described the Revolt of 1857 as the \"First Indian War of Independence\"?",
    "answerHint": "Answer: V. D. Savarkar (Option A in both papers)."
  },
  {
    "id": "REP-3",
    "patternType": "Exact Repeat",
    "topic": "Geometry",
    "refs": "TRE-2 Q93 & TRE-3 Q145",
    "summary": "Areas of two similar triangles are 81 cm² and 49 cm². Find the ratio of their corresponding heights.",
    "answerHint": "Answer: 9 : 7 (square root of area ratio)."
  },
  {
    "id": "REP-4",
    "patternType": "Exact Repeat",
    "topic": "Arithmetic & Commercial Maths",
    "refs": "TRE-2 Q97 & TRE-3 Q139",
    "summary": "In a 200 L mixture with 15% water and rest milk, how much milk must be added to make milk 87.5%?",
    "answerHint": "Answer: 40 litres (water stays constant at 30 L = 12.5% of new 240 L mixture)."
  },
  {
    "id": "REP-5",
    "patternType": "Near Repeat",
    "topic": "Algebra & Polynomials",
    "refs": "TRE-1 Q106 & TRE-3 Q73",
    "summary": "Remainder when (x³¹ + 31) vs (x²⁵ + 1) is divided by (x + 1).",
    "answerHint": "Put x = −1: TRE-1 gives 30; TRE-3 gives 0."
  },
  {
    "id": "REP-6",
    "patternType": "Near Repeat",
    "topic": "Algebra & Polynomials",
    "refs": "TRE-1 Q47 & TRE-2 Q118",
    "summary": "Cubic polynomial Vieta relations for αβ + βγ + γα and 1/(αβ) + 1/(βγ) + 1/(γα).",
    "answerHint": "Use sum/product of roots directly: c/a and −b/d."
  },
  {
    "id": "REP-7",
    "patternType": "Near Repeat",
    "topic": "Algebra & Polynomials",
    "refs": "TRE-2 Q72 & TRE-3 Q36",
    "summary": "Given x − 1/x = 2 (TRE-2) or x + 1/x = 5 (TRE-3), find x⁴ + 1/x⁴.",
    "answerHint": "TRE-2 yields 34 (omitted ⇒ E!); TRE-3 yields 527 (Option B)."
  },
  {
    "id": "REP-8",
    "patternType": "Recurring Formula",
    "topic": "Statistics & Probability",
    "refs": "TRE-1 Q103, TRE-2 Q78, TRE-2 Q146, TRE-3 Q91",
    "summary": "Empirical relationship Mode = 3 Median − 2 Mean asked four times across all three papers.",
    "answerHint": "Also memorize: Mode − Median = 2(Median − Mean)."
  },
  {
    "id": "REP-9",
    "patternType": "Recurring Formula",
    "topic": "Mensuration (2D & 3D)",
    "refs": "TRE-1 Q41, Q80, Q87, Q93 · TRE-2 Q88, Q91 · TRE-3 Q131, Q140, Q143",
    "summary": "Melting/recasting solids (volume invariant) and wire rebending (perimeter invariant) appear in every single exam.",
    "answerHint": "Always match units (cm vs m vs dm) and radius vs diameter before computing."
  },
  {
    "id": "REP-10",
    "patternType": "Recurring Formula",
    "topic": "Trigonometry",
    "refs": "TRE-1 Q72, Q79, Q81 · TRE-2 Q76 · TRE-3 Q83",
    "summary": "Single-triangle Heights & Distances (tower/shadow angle of elevation/depression).",
    "answerHint": "Memorize ratios for 30°-60°-90° (1 : √3 : 2) and h = √(ab) for complementary angles."
  },
  {
    "id": "REP-11",
    "patternType": "Recurring Formula",
    "topic": "Arithmetic & Commercial Maths",
    "refs": "TRE-1 Q104 · TRE-2 Q149 · TRE-3 Q119, Q138",
    "summary": "2-year Simple Interest vs Compound Interest difference and rate extraction.",
    "answerHint": "Use CI − SI = P(r/100)² = (SI / 2) × (r/100)."
  }
];

export const UNASKED_SYLLABUS_UNITS = [
  {
    "unit": "Calculus (Limits, Derivatives, Integrals, DE)",
    "level": "Class 11–12 Higher Secondary",
    "subtopics": "Limits, continuity, maxima/minima, definite/indefinite integrals, differential equations",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Keep only basic differentiation/integration formulas handy as low-effort insurance; do not spend weeks here."
  },
  {
    "unit": "Matrices & Determinants",
    "level": "Class 11–12 Higher Secondary",
    "subtopics": "Matrix operations, adjoint, inverse, determinant properties, Cramer’s rule",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Learn 2×2 and 3×3 determinant/inverse shortcuts in 1 study session in case TRE-4 adds 1–2 higher-sec Qs."
  },
  {
    "unit": "Vectors & 3D Geometry",
    "level": "Class 11–12 Higher Secondary",
    "subtopics": "Dot/cross/triple product, direction cosines, lines & planes, shortest distance",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Skim dot product angle formula and distance between parallel planes (C-tier)."
  },
  {
    "unit": "Complex Numbers & Binomial Theorem",
    "level": "Class 11–12 Higher Secondary",
    "subtopics": "Modulus, argument, cube roots of unity, general & middle term",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Revise ω³ = 1, 1 + ω + ω² = 0, and general term T(r+1) only in final 2 weeks."
  },
  {
    "unit": "Linear Programming (LPP)",
    "level": "Class 11–12 Higher Secondary",
    "subtopics": "Graphical feasible region, corner-point optimization",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Very low yield; skip unless all Tier A and B topics exceed 85% accuracy."
  },
  {
    "unit": "Abstract Algebra (Groups, Rings, Fields)",
    "level": "Graduation Level",
    "subtopics": "Cyclic groups, Lagrange’s theorem, homomorphisms, integral domains",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Listed in unofficial study guides because notification mentions \"graduation standard\", but zero proof in TRE 1–3."
  },
  {
    "unit": "Linear Algebra & Real Analysis",
    "level": "Graduation Level",
    "subtopics": "Vector spaces, rank-nullity, eigenvalues, Cayley-Hamilton, convergence tests, Riemann integral",
    "pyqPresence": "0 questions across 240 Maths PYQs",
    "advice": "Only read Cayley-Hamilton & eigenvalue trace/det property if aiming for top 1% buffer."
  },
  {
    "unit": "Geometric Constructions & Ogive Curves",
    "level": "Class 9–10 Core",
    "subtopics": "Compass constructions, drawing cumulative frequency ogives",
    "pyqPresence": "0 questions (cannot easily be tested via MCQ)",
    "advice": "Know only the fact that intersection of less-than & more-than ogives gives the Median."
  },
  {
    "unit": "Frustum of a Cone",
    "level": "Class 9–10 Core",
    "subtopics": "Volume & curved surface area of frustum (bucket problems)",
    "pyqPresence": "0 direct questions in TRE 1–3",
    "advice": "Medium probability addition for TRE-4! Memorize V = (1/3)πh(R²+r²+Rr) and CSA = π(R+r)l."
  }
];

export const EXAMINER_TRAPS = [
  {
    "id": "TRAP-1",
    "trapName": "Option E Omissions & Print Typos",
    "frequency": "Very High (12+ instances)",
    "mechanism": "Examiner copies textbook problem, alters one digit, or omits the true numerical answer from A–C so Option E (\"None of the above\") becomes genuinely correct.",
    "examples": "TRE-1 Q48 (missing square), Q97 (n=25 omitted), Q114 (+8 typo), TRE-2 Q72 (34 omitted), Q113 (4√3 omitted), Q149 (11% omitted), TRE-3 Q37 (300 omitted), Q114 (14 s omitted).",
    "counterMeasure": "NEVER force-match a \"close\" number in A–C. Trust exact arithmetic; if your verified value is absent, confidently mark E!"
  },
  {
    "id": "TRAP-2",
    "trapName": "Option D Dual-Correct (\"More than one\")",
    "frequency": "Medium-High (6+ instances)",
    "mechanism": "Two roots, two true properties, or bimodal data both appear separately in A/B/C; hasty solvers pick the first correct option and miss D.",
    "examples": "TRE-1 Q61 (dual pairs), TRE-3 Q77 (m = +12 and −12 both listed), TRE-3 Q98 (bimodal 13 & 17), TRE-3 Q122 (both A & B true in parallelogram).",
    "counterMeasure": "Before bubbling A, B, or C, always scan the remaining two options—especially on quadratic roots, geometry properties, and statistics."
  },
  {
    "id": "TRAP-3",
    "trapName": "Diameter vs Radius & Final Quantity Swap",
    "frequency": "High (every paper)",
    "mechanism": "Question gives diameter and asks radius (or vice versa), or asks \"age after 6 years\" / \"cost of 1 pencil\" while placing intermediate value in Option A/B.",
    "examples": "TRE-1 Q80 (internal diameter 36 cm), TRE-2 Q133 (tangent 24, dist 25 → asks diameter 14, puts radius 7 as distractor C!), TRE-3 Q150 (father present 45 vs after 6 yrs 51).",
    "counterMeasure": "Underline the final noun asked in the last sentence before selecting an option."
  },
  {
    "id": "TRAP-4",
    "trapName": "Unit Conversion Trap (cm / m / dm / km/h)",
    "frequency": "High",
    "mechanism": "Mixes cm with m, dm² with cm², or km/h with m/s so a forgotten factor of 10 or 100 maps directly to a distractor.",
    "examples": "TRE-1 Q91 (cm vs ₹0.05/dm² → ₹2,250 vs ₹22,500), TRE-3 Q114 (90 km/h → 25 m/s), TRE-3 Q131 (10 m vs 7 cm).",
    "counterMeasure": "Convert all quantities to a single unit on line 1 of rough work."
  },
  {
    "id": "TRAP-5",
    "trapName": "SP vs CP Profit Base & \"At Least\" vs \"At Most\"",
    "frequency": "Medium-High",
    "mechanism": "Defines profit as a fraction of Selling Price instead of Cost Price, or flips \"at most one head\" vs \"at least one head\" (even mistranslating EN/HI!).",
    "examples": "TRE-3 Q96 (EN says \"at best one head\", HI says \"कम से कम एक सिर\" — both happen to equal 3/4!), TRE-3 Q136 (profit = SP of 5 chairs → 5/15 = 33⅓%, not 25%).",
    "counterMeasure": "Verify whether English standard version differs from Hindi (booklet rule: English version is standard on mismatch)."
  },
  {
    "id": "TRAP-6",
    "trapName": "Order-Sensitive Ratio & Collinear Degeneracy",
    "frequency": "Medium",
    "mechanism": "Reverses ratio order (e.g., 7:9 vs 9:7 or 11:14 vs 14:11) or supplies 3 points that form a degenerate straight line instead of a triangle.",
    "examples": "TRE-1 Q42 (collinear points trap ⇒ E), TRE-3 Q109 (circle:square 14:11 vs 11:14), TRE-3 Q145 (81:49 → 9:7 vs 7:9).",
    "counterMeasure": "Check ratio order explicitly and quickly verify triangle inequality / slope equality on coordinate geometry."
  }
];

export const TOP_20_PROBABLE_TOPICS = [
  {
    "rank": 1,
    "topic": "Profit, Loss, Discount & Mixtures",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "5–7 Qs",
    "evidence": "Surged TRE-1 (1) → TRE-2 (6) → TRE-3 (7); TRE-2 Q97 verbatim repeated as TRE-3 Q139.",
    "focusChapters": "Class 8 Ch 7 · Ratio/SP-CP/Successive Discount"
  },
  {
    "rank": 2,
    "topic": "3D Solids: Melting, Recasting & Capacity",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "5–7 Qs",
    "evidence": "Every paper asks sphere/cone/cylinder/hemisphere conversion (TRE-1 Q41/Q80/Q93, TRE-2 Q91/Q114/Q143, TRE-3 Q126/Q131/Q140/Q146).",
    "focusChapters": "Class 9 Ch 11 · Class 10 Ch 12"
  },
  {
    "rank": 3,
    "topic": "2D Mensuration: Circles, Paths & Wire Rebending",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "4–6 Qs",
    "evidence": "TRE-2 (8 Qs) & TRE-3 (8 Qs): wheel revolutions, circular paths, shaded circle squares, rhombus diagonals.",
    "focusChapters": "Class 9 Ch 10 · Class 10 Ch 11"
  },
  {
    "rank": 4,
    "topic": "Percentage, Ratio & Ages Word Problems",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "4–6 Qs",
    "evidence": "Strong upward slope in TRE-3 (Q107, Q111, Q123, Q142, Q147, Q148, Q150) plus GS Q1–Q7.",
    "focusChapters": "Class 8 Comparing Quantities · Basic Ratios"
  },
  {
    "rank": 5,
    "topic": "Time-Work, Pipes & Cisterns",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "3–5 Qs",
    "evidence": "Absent in TRE-1 Maths, jumped to 4 Qs in TRE-2 (Q104/Q106/Q108) and 4 Qs in TRE-3 (Q102/Q120/Q125/Q141/Q149).",
    "focusChapters": "LCM Method + Man-Day Efficiency"
  },
  {
    "rank": 6,
    "topic": "Simple & Compound Interest (2-Year Diff)",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "3–4 Qs",
    "evidence": "Present in every paper: TRE-1 Q100/Q104, TRE-2 Q101–Q103/Q149, TRE-3 Q119/Q124/Q127/Q138.",
    "focusChapters": "Class 8 Ch 7 · CI−SI = P(r/100)²"
  },
  {
    "rank": 7,
    "topic": "Trigonometric Identities & Standard Values",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "4–6 Qs",
    "evidence": "TRE-1 Q77 exact repeat in TRE-3 Q89; complementary angles tested in every paper (TRE-2 Q137/Q141, TRE-3 Q81/Q87/Q88).",
    "focusChapters": "Class 10 Ch 8 (all identities)"
  },
  {
    "rank": 8,
    "topic": "Probability (Coins, Dice, Independent Events)",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "3–5 Qs",
    "evidence": "Consistent presence: TRE-1 (4 Qs), TRE-2 (3 Qs), TRE-3 (5 Qs including independent A∪B & 6-dice).",
    "focusChapters": "Class 10 Ch 14 + Class 11 Basic Multiplication Rule"
  },
  {
    "rank": 9,
    "topic": "Mean, Median, Mode & Empirical Relation",
    "section": "Mathematics",
    "probability": "High",
    "expectedRange": "3–4 Qs",
    "evidence": "Mode = 3 Median − 2 Mean asked 4 times across 3 papers; AM-GM-HM appeared in TRE-3 Q93.",
    "focusChapters": "Class 9 Ch 12 · Class 10 Ch 13"
  },
  {
    "rank": 10,
    "topic": "Heights & Distances (Single-Triangle)",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "2–3 Qs",
    "evidence": "TRE-1 (Q72, Q79, Q81, Q118), TRE-2 Q76, TRE-3 Q83.",
    "focusChapters": "Class 10 Ch 9"
  },
  {
    "rank": 11,
    "topic": "Algebraic Identities, Remainder & HCF/LCM",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "3–4 Qs",
    "evidence": "x±1/x→x⁴+1/x⁴, Remainder Theorem (TRE-1 Q106, TRE-3 Q73), Polynomial HCF/LCM (TRE-2 Q74, TRE-3 Q79).",
    "focusChapters": "Class 9 Ch 2 · Class 10 Ch 2"
  },
  {
    "rank": 12,
    "topic": "Similarity, Polygons & Circle Tangents",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "3–4 Qs",
    "evidence": "TRE-2 Q93 exact repeat in TRE-3 Q145; Regular Polygon interior/exterior angle rose to 2 Qs in TRE-3 (Q38, Q128).",
    "focusChapters": "Class 10 Ch 6 & Ch 10 + Polygon Formulas"
  },
  {
    "rank": 13,
    "topic": "Quadratic Equations (Discriminant & Roots)",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "2–3 Qs",
    "evidence": "Equal roots / reciprocal roots / sum-product rules in TRE-1 Q110, TRE-2 Q117/Q119, TRE-3 Q72/Q77/Q134.",
    "focusChapters": "Class 10 Ch 4"
  },
  {
    "rank": 14,
    "topic": "Speed, Distance, Trains & Boats",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "2–3 Qs",
    "evidence": "TRE-1 Q2/Q51/Q58, TRE-3 Q104/Q114/Q121.",
    "focusChapters": "Relative Speed · Downstream/Upstream"
  },
  {
    "rank": 15,
    "topic": "Number Systems, Exponents & Indices",
    "section": "Mathematics",
    "probability": "Medium",
    "expectedRange": "2–3 Qs",
    "evidence": "Exponents/surds in GS & Maths every paper (TRE-1 Q8/Q43/Q46, TRE-2 Q71/Q73/Q116, TRE-3 Q35/Q71/Q75/Q78).",
    "focusChapters": "Class 9 Ch 1 · Class 10 Ch 1"
  },
  {
    "rank": 16,
    "topic": "Arithmetic Progression & Special Sums",
    "section": "Mathematics",
    "probability": "Low",
    "expectedRange": "1–2 Qs",
    "evidence": "Declining from 7 Qs (TRE-1) → 2 (TRE-2) → 1 (TRE-3 Q74), though Σn, Σn², Σn³ still recur.",
    "focusChapters": "Class 10 Ch 5 + Σn²/Σn³"
  },
  {
    "rank": 17,
    "topic": "Indian National Movement & Bihar Role",
    "section": "GS",
    "probability": "High",
    "expectedRange": "6–8 Qs",
    "evidence": "1857, INC sessions, Kisan Sabha, Champaran, Non-Cooperation appear in all 3 papers (8–10 Qs each).",
    "focusChapters": "Class 8–10 History · Modern Bihar Notes"
  },
  {
    "rank": 18,
    "topic": "Indian & Bihar Geography / Rivers",
    "section": "GS",
    "probability": "High",
    "expectedRange": "6–8 Qs",
    "evidence": "Consistent 8–9 Qs every paper: Ganga plains, Kosi, soils, ports, IST 82.5°E, biodiversity.",
    "focusChapters": "Class 9–10 NCERT Geography"
  },
  {
    "rank": 19,
    "topic": "General Science (Optics, Sound, Human Bio)",
    "section": "GS",
    "probability": "High",
    "expectedRange": "7–8 Qs",
    "evidence": "Always 7–8 Qs in GS: refraction, sound speed, hemoglobin/glycogen, cell wall, acid reactions.",
    "focusChapters": "Class 9–10 NCERT Science"
  },
  {
    "rank": 20,
    "topic": "2025–2026 Current Affairs & Class 11–12 Bridge",
    "section": "GS",
    "probability": "Medium",
    "expectedRange": "6–9 Qs",
    "evidence": "Repeatable slots: Republic Day Guest, Oscars, Miss World, Booker, ISRO, Bihar GI tags + light 11–12 bridge (AP/GP/AM-GM/Frustum).",
    "focusChapters": "2025–26 Digest + Basic 11–12 Formulas"
  }
];

export const CURRENT_AFFAIRS_DIGEST = [
  {
    "id": "CA-1",
    "date": "Jan 2026",
    "category": "National & Summits",
    "headline": "77th Republic Day (2026) Chief Guests",
    "keyFact": "Ursula von der Leyen (European Commission President) and António Costa (European Council President) attended India’s 77th Republic Day Parade on 26 Jan 2026.",
    "whyLikely": "Direct slot repeat of TRE-1 Q22 (74th Republic Day Chief Guest Abdel Fattah El-Sisi). Also recall 76th (2025): Prabowo Subianto (Indonesia)."
  },
  {
    "id": "CA-2",
    "date": "Mar 2026",
    "category": "Awards & Culture",
    "headline": "98th Academy Awards (Oscars 2026) — Best Actor",
    "keyFact": "Michael B. Jordan won Best Actor at the 98th Oscars (2026) for \"Sinners\". Prior year (97th, Mar 2025): Adrien Brody won for \"The Brutalist\".",
    "whyLikely": "Direct slot repeat of TRE-3 Q50 (Oscars 2024 Best Actor Cillian Murphy)."
  },
  {
    "id": "CA-3",
    "date": "2026",
    "category": "Awards & Culture",
    "headline": "Miss World 2026 & 2025 Titleholders",
    "keyFact": "2026 winner: Joheirry Mola Dominguez (Dominican Republic), crowned in Nha Trang, Vietnam. 2025 winner: Opal Suchata Chuangsri (Thailand), crowned in Hyderabad, India.",
    "whyLikely": "Direct slot repeat of TRE-3 Q52 (Miss World 2024 Krystyna Pyszková in Mumbai)."
  },
  {
    "id": "CA-4",
    "date": "May 2026",
    "category": "Awards & Culture",
    "headline": "International Booker Prize 2026 & 2025",
    "keyFact": "2026 winners: Yáng Shuāng-zǐ (author) & Lin King (translator) for \"Taiwan Travelogue\" (Mandarin). 2025 winners: Banu Mushtaq & Deepa Bhasthi for \"Heart Lamp\" (Kannada).",
    "whyLikely": "Direct slot repeat of TRE-1 Q21 (International Booker 2022 Tomb of Sand)."
  },
  {
    "id": "CA-5",
    "date": "2025–2026",
    "category": "Bihar GK",
    "headline": "New GI Tags for Bihar (2025–26 Wave)",
    "keyFact": "Bathua Mango (Samastipur), Malbhog Rice (Bhagalpur/Banka), Nalanda Bawan Buti, Gaya Pattharkatti stone craft, and Bhojpur Pidiya Painting.",
    "whyLikely": "Direct slot repeat of TRE-1 Q24 (Maghai Paan GI Tag in Bihar)."
  },
  {
    "id": "CA-6",
    "date": "2026",
    "category": "Economy & Schemes",
    "headline": "Bihar State Budget 2026–27 & Key Schemes",
    "keyFact": "Total outlay ~₹3.47 lakh crore. Key schemes: Bihar Laghu Udyami Yojana (₹2 lakh grant), Mukhyamantri Gau Dhan Vikas Rin Yojana (₹1,000 Cr), Project Dhenu Dhara.",
    "whyLikely": "BPSC regularly tests flagship Bihar welfare schemes and state budget priorities."
  },
  {
    "id": "CA-7",
    "date": "Oct 2026",
    "category": "Bihar GK",
    "headline": "JEEViKA 20th Anniversary Milestone",
    "keyFact": "Bihar Rural Livelihoods Project (JEEViKA), a globally studied SHG model, marked its 20th anniversary on 2 October 2026.",
    "whyLikely": "High-probability Bihar institutional milestone for late-2026 / 2027 exams."
  },
  {
    "id": "CA-8",
    "date": "Jul 2025",
    "category": "Space & Science",
    "headline": "ISRO-NASA NISAR Mission Launched",
    "keyFact": "Launched aboard GSLV-F16 on 30 July 2025 — dual-frequency synthetic aperture radar Earth observation satellite built jointly by ISRO and NASA.",
    "whyLikely": "Direct slot repeat of TRE-2 Q39 (Aditya-L1 L1 observation point)."
  },
  {
    "id": "CA-9",
    "date": "2025",
    "category": "Space & Science",
    "headline": "SPADEX Docking, CMS-03 & Shubhanshu Shukla",
    "keyFact": "ISRO achieved space docking via SPADEX (2025), launched CMS-03 via LVM3-M5 (Nov 2025), and Group Captain Shubhanshu Shukla flew to the ISS on Axiom-4 (2025).",
    "whyLikely": "Major Indian space milestones across 2025–2026."
  },
  {
    "id": "CA-10",
    "date": "Sep–Oct 2026",
    "category": "Space & Science",
    "headline": "ISRO EOS-05 & NVS-03 Launches",
    "keyFact": "EOS-05 launched via GSLV-F17 (4 Sep 2026) and navigation satellite NVS-03 launched via GSLV-F18 (30 Oct 2026).",
    "whyLikely": "Recent satellite launch vehicle + payload pairing, classic BPSC Science/CA question."
  },
  {
    "id": "CA-11",
    "date": "Jan 2025",
    "category": "Sports",
    "headline": "ICC Women’s Cricketer of the Year 2024",
    "keyFact": "Amelia Kerr (New Zealand) won ICC Women’s Cricketer of the Year (Rachael Heyhoe Flint Trophy); Smriti Mandhana (India) won ICC Women’s ODI Cricketer of the Year 2024.",
    "whyLikely": "Direct slot repeat of TRE-3 Q51 (ICC Women’s T20I Cricketer of the Year 2023)."
  }
];

export const STRATEGY_CHECKLIST = [
  {
    "id": "STRAT-1",
    "title": "TRE-4 Attempt Rule: Eliminate 1 → Answer, Eliminate 0 → Mark E",
    "detail": "With +1 correct, −1/3 wrong, −1/3 blank, and 0 for E: ruling out even 1 of A/B/C/D raises expected value to +0.11 (> 0). Never leave any OMR row blank."
  },
  {
    "id": "STRAT-2",
    "title": "Never Leave an OMR Row Blank (−1/3 Guaranteed Loss)",
    "detail": "Leaving just 9 questions blank automatically burns 3.0 net marks — equivalent to answering 9 questions wrong."
  },
  {
    "id": "STRAT-3",
    "title": "Secure Language Qualifying Floor First (20 min, 12+ Safe Qs)",
    "detail": "Target 15–18 confident answers out of 30 in Part I (need ≥9/30 = 30%), mark E on uncertain items. Do not over-invest time since Language is excluded from merit."
  },
  {
    "id": "STRAT-4",
    "title": "Two-Pass Time Split (20 / 30 / 85 / 15 min)",
    "detail": "20 min Language → 30 min GS → 85 min Maths (Pass 1 fast arithmetic/formulas, Pass 2 mensuration/algebra) → 15 min final OMR check ensuring zero blanks."
  },
  {
    "id": "STRAT-5",
    "title": "Pre-Bubble Audit for Option D & Option E Traps",
    "detail": "Whenever you compute an answer NOT in A–C, verify arithmetic once and pick E. Whenever solving quadratic/geometry/stats, scan ALL 3 options A–C to catch dual-correct D."
  },
  {
    "id": "STRAT-6",
    "title": "English Standard Rule on Bilingual Mismatches",
    "detail": "Per booklet instruction #9 (TRE-3), whenever Hindi & English wording disagree, the English version is official (always cross-check critical words like \"at least\" / \"at most\")."
  },
  {
    "id": "STRAT-7",
    "title": "Unit & Final-Noun Check Before Selecting",
    "detail": "Verify diameter vs radius, cm vs m/dm², km/h vs m/s, and CP vs SP base before bubbling."
  }
];

export const STUDY_PLAN_90_DAYS = [
  {
    "day": 1,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Diagnostic Baseline (TRE-1 Full)",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus Baseline"
    ],
    "targetHours": 4,
    "task": "Take PYQ TRE-1 in TRE-4 mode (-1/3 rule). Record initial accuracy and mark weak chapters.",
    "isMockDay": true
  },
  {
    "day": 2,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Percentages & Fraction Equivalents",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Master 1/2 to 1/20 fraction table, successive % change, and TRE-3 Q107/Q142 drills."
  },
  {
    "day": 3,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Ratio, Proportion & Ages",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Practice income-expenditure-savings (TRE-1 Q90, TRE-2 Q99) and age ratios (TRE-3 Q150)."
  },
  {
    "day": 4,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Profit, Loss & SP-Base Traps",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4.5,
    "task": "Drill CP vs SP profit base (TRE-3 Q136), successive discounts (TRE-2 Q150), false weight."
  },
  {
    "day": 5,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Mixtures & Alligation",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Master constant-component method (TRE-2 Q97 / TRE-3 Q139 exact repeat) + 25 MCQs."
  },
  {
    "day": 6,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Modern History: 1857 to 1919",
    "primarySection": "GS",
    "topics": [
      "Modern History & National Movement"
    ],
    "targetHours": 3.5,
    "task": "1857 Revolt (Bihar: Kunwar Singh), Partition of Bengal, Swadeshi, Champaran Satyagraha."
  },
  {
    "day": 7,
    "week": 1,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Week 1 Revision & Error Review",
    "primarySection": "Mock & Revision",
    "topics": [
      "Arithmetic & Commercial Maths",
      "Modern History & National Movement"
    ],
    "targetHours": 4,
    "task": "Re-solve every Week 1 mistake, revise formula sheet, and take 30-Q Arithmetic mini-drill."
  },
  {
    "day": 8,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Simple Interest & Installments",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "SI ratio/days problems (TRE-2 Q101, Q102, Q148; TRE-3 Q124) + 30 timed MCQs."
  },
  {
    "day": 9,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Compound Interest & 2-Year CI−SI",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4.5,
    "task": "Memorize CI−SI = P(r/100)², effective rates (4%, 5%, 10%, 12%), TRE-1 Q104, TRE-2 Q149, TRE-3 Q119/138."
  },
  {
    "day": 10,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Time & Work (LCM Method)",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Practice paired work, leaving early, man-woman-boy efficiency (TRE-2 Q106, TRE-3 Q125/141/149)."
  },
  {
    "day": 11,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Pipes & Cisterns",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 3.5,
    "task": "Inlet + outlet tanks, closing pipe midway (TRE-2 Q104/Q108, TRE-3 Q120)."
  },
  {
    "day": 12,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Speed, Time, Trains & Boats",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4.5,
    "task": "Convert km/h↔m/s, train-platform crossing (TRE-3 Q114/Q121), upstream/downstream (TRE-1 Q58, TRE-3 Q104)."
  },
  {
    "day": 13,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Geography: Rivers & Plains of India/Bihar",
    "primarySection": "GS",
    "topics": [
      "Geography & Environment"
    ],
    "targetHours": 3.5,
    "task": "Brahmaputra tributaries, Ganga middle plain (Magadha/Anga), Kosi, soils, ports north→south."
  },
  {
    "day": 14,
    "week": 2,
    "phase": "Phase 1: Foundation & Tier A Arithmetic",
    "title": "Week 2 Mock: TRE-2 Full PYQ",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Attempt PYQ TRE-2 (150 Qs) in TRE-4 mode. Audit Language qualifying score & Option E skips.",
    "isMockDay": true
  },
  {
    "day": 15,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Triangles, Heron’s Formula & Polygons",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Equilateral area/height, regular hexagon (TRE-3 Q132), 3:4:5 scaling (TRE-2 Q86)."
  },
  {
    "day": 16,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Quadrilaterals, Rhombus & Carpet Area",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Rhombus diagonals & perimeter (TRE-1 Q73, TRE-2 Q89, TRE-3 Q112), room carpeting unit traps."
  },
  {
    "day": 17,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Circles: Sectors, Segments & Shaded Regions",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4.5,
    "task": "Four-circle shaded square (TRE-3 Q101), inscribed circle, concentric ring area (TRE-3 Q115)."
  },
  {
    "day": 18,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Wire Rebending & Wheel Revolutions",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Perimeter invariance (TRE-1 Q87, TRE-2 Q88, TRE-3 Q143), wheel revolutions (TRE-2 Q95, TRE-3 Q31/135)."
  },
  {
    "day": 19,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "General Science: Optics & Sound",
    "primarySection": "GS",
    "topics": [
      "General Science (Physics/Chem/Bio)"
    ],
    "targetHours": 3.5,
    "task": "Refraction, lenses in water, scattering, sound speed independence of pressure (TRE-2 Q41–43, TRE-3 Q44)."
  },
  {
    "day": 20,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Language Drill: Hindi Sandhi/Samas & English Articles",
    "primarySection": "Language",
    "topics": [
      "Hindi Grammar & Comprehension",
      "English Grammar & Comprehension"
    ],
    "targetHours": 3,
    "task": "Solve TRE-2 & TRE-3 Part I; memorize Hindi varn-vichhed, samas, vilom, paryayvachi lists."
  },
  {
    "day": 21,
    "week": 3,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Week 3 Revision & 2D Mensuration Test",
    "primarySection": "Mock & Revision",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "25-Q Mensuration speed drill targeting < 1.1 min/Q with 100% unit-check compliance."
  },
  {
    "day": 22,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Cube, Cuboid & Surface Area Cutting",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Cube cutting ratio (TRE-1 Q68), cuboid TSA (TRE-2 Q83), ice-cream bar volume."
  },
  {
    "day": 23,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Cylinders & Hollow Pipes",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Circumference→volume, digging wells/tubes (TRE-3 Q146), pipe weight (TRE-3 Q133)."
  },
  {
    "day": 24,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Cones, Spheres & Hemispheres",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4.5,
    "task": "Cone-hemisphere-cylinder ratio (TRE-3 Q126), bisecting sphere TSA (TRE-2 Q143), tent cloth (TRE-3 Q137)."
  },
  {
    "day": 25,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Melting, Recasting & Frustum Bridge",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4.5,
    "task": "Volume invariance (TRE-2 Q91, TRE-3 Q131/Q140) + frustum volume & CSA formulas (syllabus gap)."
  },
  {
    "day": 26,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Modern History: 1920 to 1947 & Bihar Kisan Sabha",
    "primarySection": "GS",
    "topics": [
      "Modern History & National Movement"
    ],
    "targetHours": 3.5,
    "task": "INC sessions (Gaya 1922, Lahore 1929), Swami Vidyanand, Karyanand Sharma, INA, Interim Govt 1946."
  },
  {
    "day": 27,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Geography: Soils, Climate & Biodiversity",
    "primarySection": "GS",
    "topics": [
      "Geography & Environment"
    ],
    "targetHours": 3.5,
    "task": "Black soil, sedimentary rocks, R. L. Singh Bihar climate, IST 82.5°E, mangroves, NGT."
  },
  {
    "day": 28,
    "week": 4,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Week 4 Mock: TRE-3 Full PYQ",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Take PYQ TRE-3 (150 Qs) in TRE-4 mode. Watch closely for Option D & Option E traps!",
    "isMockDay": true
  },
  {
    "day": 29,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Trig Ratios, Identities & Standard Angles",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry"
    ],
    "targetHours": 4,
    "task": "Master sin²+cos²=1, tan²/sec², sin A+sin²A=1 (exact repeat!), cot/cosec forms."
  },
  {
    "day": 30,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Complementary Angles & High-Angle Reduction",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry"
    ],
    "targetHours": 4,
    "task": "Drill sin(3000°), cos 50°=sin 40°, trig product series (TRE-3 Q82 trap: n+1 factors!)."
  },
  {
    "day": 31,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Heights & Distances",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry"
    ],
    "targetHours": 4,
    "task": "Tower/shadow angles, kite string, flagstaff formula h·tanα/(tanβ−tanα), h=√(ab)."
  },
  {
    "day": 32,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Mean, Median, Mode & Empirical Formula",
    "primarySection": "Mathematics",
    "topics": [
      "Statistics & Probability"
    ],
    "targetHours": 4.5,
    "task": "Mode = 3 Median − 2 Mean, bimodal traps (TRE-3 Q98), AM ≥ GM ≥ HM, shifted mean (TRE-2 Q35)."
  },
  {
    "day": 33,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Probability: Classical, At-Least & Independent",
    "primarySection": "Mathematics",
    "topics": [
      "Statistics & Probability"
    ],
    "targetHours": 4.5,
    "task": "2 dice, 3 coins, P(A∪B), P(at least one solves), 6 different faces (6!/6⁶)."
  },
  {
    "day": 34,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "General Science: Chemistry & Biology Core",
    "primarySection": "GS",
    "topics": [
      "General Science (Physics/Chem/Bio)"
    ],
    "targetHours": 3.5,
    "task": "Glycogen, sickle cell anaemia, cell wall, zinc oxide, ethyl alcohol, Lenz’s law."
  },
  {
    "day": 35,
    "week": 5,
    "phase": "Phase 2: Tier A Mensuration & Trig",
    "title": "Week 5 Revision & Practice Set 1",
    "primarySection": "Mock & Revision",
    "topics": [
      "Trigonometry",
      "Statistics & Probability"
    ],
    "targetHours": 4,
    "task": "Attempt 25-Q Practice Set 1 inside Probable & Practice tab; log every error."
  },
  {
    "day": 36,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Number Systems, HCF/LCM & Decimals",
    "primarySection": "Mathematics",
    "topics": [
      "Number Systems"
    ],
    "targetHours": 4,
    "task": "Euclid division, remainder HCF (TRE-1 Q46), terminating vs repeating decimals (TRE-2 Q116)."
  },
  {
    "day": 37,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Surds, Rationalisation & Indices",
    "primarySection": "Mathematics",
    "topics": [
      "Number Systems"
    ],
    "targetHours": 3.5,
    "task": "Laws of exponents (TRE-1 Q8, TRE-2 Q71/73, TRE-3 Q35/71/75) + quick rational checks."
  },
  {
    "day": 38,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Polynomials: Remainder, Factor & Identities",
    "primarySection": "Mathematics",
    "topics": [
      "Algebra & Polynomials"
    ],
    "targetHours": 4,
    "task": "x^n±a^n remainders, a³±b³ identities, x±1/x→x⁴+1/x⁴, polynomial HCF/LCM."
  },
  {
    "day": 39,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Vieta Cubic & Quadratic Discriminant",
    "primarySection": "Mathematics",
    "topics": [
      "Quadratic Equations"
    ],
    "targetHours": 4.5,
    "task": "Equal/real/distinct roots, sign of roots, reciprocal roots, dual-root Option D traps."
  },
  {
    "day": 40,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Quadratic Word Problems",
    "primarySection": "Mathematics",
    "topics": [
      "Quadratic Equations"
    ],
    "targetHours": 4,
    "task": "Tour daily expense, boat upstream/downstream, two taps, fraction + reciprocal."
  },
  {
    "day": 41,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "GS Elementary Maths & Reasoning Sprint",
    "primarySection": "GS",
    "topics": [
      "Elementary Maths & Reasoning"
    ],
    "targetHours": 3.5,
    "task": "Calendar day logic, basic counting/PIN permutations (TRE-2 Q33), quick ratios."
  },
  {
    "day": 42,
    "week": 6,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Week 6 Mock: TRE 4.0 Mock 1 (Full)",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Take Full TRE 4.0 Mock Test 1 (with 2025–26 Current Affairs). Compare vs baseline!",
    "isMockDay": true
  },
  {
    "day": 43,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Lines, Angles & Regular Polygons",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry"
    ],
    "targetHours": 3.5,
    "task": "Interior = (n−2)×180°/n, exterior = 360°/n (TRE-3 Q38 & Q128), parallel lines."
  },
  {
    "day": 44,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Congruence, BPT & Similarity",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry"
    ],
    "targetHours": 4.5,
    "task": "Angle bisector theorem (TRE-1 Q69), area ratio = side² (TRE-2 Q93/TRE-3 Q145), altitude on hypotenuse."
  },
  {
    "day": 45,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Quadrilaterals & Parallelogram Properties",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry"
    ],
    "targetHours": 3.5,
    "task": "Scan for Option D multi-property statements (TRE-3 Q122), cyclic quadrilaterals, rectangle interior point."
  },
  {
    "day": 46,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Circles: Chords, Tangents & Secants",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry"
    ],
    "targetHours": 4.5,
    "task": "Tangent⊥radius, PA·PB = PT² (TRE-2 Q134), equal chords equidistant, cyclic angles."
  },
  {
    "day": 47,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Incentre, Circumcentre & Special Ratios",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry"
    ],
    "targetHours": 4,
    "task": "∠BOC = 90° + ∠A/2 (TRE-3 Q118), equilateral circumradius a/√3 (TRE-2 Q113)."
  },
  {
    "day": 48,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Bihar GK & GI Tags Deep Dive",
    "primarySection": "GS",
    "topics": [
      "Current Affairs & GK"
    ],
    "targetHours": 3.5,
    "task": "Revise Bihar GI tags (old + 2025–26 new), Budget ~₹3.47L Cr, Laghu Udyami, JEEViKA 20 yrs."
  },
  {
    "day": 49,
    "week": 7,
    "phase": "Phase 3: Tier B Algebra & Geometry",
    "title": "Week 7 Revision & Practice Set 2",
    "primarySection": "Mock & Revision",
    "topics": [
      "Geometry",
      "Current Affairs & GK"
    ],
    "targetHours": 4,
    "task": "Attempt 25-Q Practice Set 2; rebuild error log with Trap (D/E) tags."
  },
  {
    "day": 50,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Linear Equations & Consistency Conditions",
    "primarySection": "Mathematics",
    "topics": [
      "Linear Equations"
    ],
    "targetHours": 3.5,
    "task": "a1/a2 = b1/b2 = c1/c2 rules (TRE-1 Q66, TRE-2 Q120), parallel lines, taxi fare word problems."
  },
  {
    "day": 51,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Arithmetic Progression & Special Sums",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic Progression"
    ],
    "targetHours": 3.5,
    "task": "nth term, sum of n terms, Σn, Σn², Σn³, integers 21 to 100 sum (TRE-3 Q74)."
  },
  {
    "day": 52,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Coordinate Geometry Essentials",
    "primarySection": "Mathematics",
    "topics": [
      "Coordinate Geometry"
    ],
    "targetHours": 3.5,
    "task": "Distance, section, centroid (TRE-2 Q127), collinearity slope check (TRE-1 Q42/TRE-2 Q128)."
  },
  {
    "day": 53,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Class 11–12 Bridge: GP, AM-GM & Sets/Functions",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic Progression",
      "Algebra & Polynomials"
    ],
    "targetHours": 4,
    "task": "Infinite GP sum, AM≥GM≥HM applications, basic sets, one-one/onto definitions."
  },
  {
    "day": 54,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Class 11–12 Bridge: Permutations, Matrices & Calculus Basics",
    "primarySection": "Mathematics",
    "topics": [
      "Statistics & Probability",
      "Algebra & Polynomials"
    ],
    "targetHours": 4,
    "task": "Basic nPr/nCr, 2×2 & 3×3 determinant/inverse, derivative & integral power rules only."
  },
  {
    "day": 55,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "2025–2026 Current Affairs: Awards, Sports & ISRO",
    "primarySection": "GS",
    "topics": [
      "Current Affairs & GK"
    ],
    "targetHours": 3.5,
    "task": "Republic Day 2025/26, Oscars 2025/26, Miss World, Booker, NISAR, SPADEX, EOS-05, NVS-03, ICC."
  },
  {
    "day": 56,
    "week": 8,
    "phase": "Phase 3: Tier B & C Complete Coverage",
    "title": "Week 8 Mock: Maths Speed Drill (MOCK-TRE4-2)",
    "primarySection": "Mock & Revision",
    "topics": [
      "Mathematics"
    ],
    "targetHours": 4,
    "task": "Attempt High-Yield Maths Speed Drill strictly timed. Target > 85% accuracy on solved items.",
    "isMockDay": true
  },
  {
    "day": 57,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Error-Log Surgery: Commercial Maths",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Re-solve all wrong Arithmetic Qs from TRE 1–3 and mocks without peeking at solutions."
  },
  {
    "day": 58,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Error-Log Surgery: Mensuration Unit Traps",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Write out every formula from memory + solve 20 mixed volume/TSA/unit-trap problems."
  },
  {
    "day": 59,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "GS + CA + Reasoning Sprint (MOCK-TRE4-3)",
    "primarySection": "Mock & Revision",
    "topics": [
      "GS"
    ],
    "targetHours": 3.5,
    "task": "Take 40-Q GS + 2025–26 CA Sprint under 30 min exam cap.",
    "isMockDay": true
  },
  {
    "day": 60,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Language Safety Check (Hindi + English)",
    "primarySection": "Language",
    "topics": [
      "Hindi Grammar & Comprehension",
      "English Grammar & Comprehension"
    ],
    "targetHours": 3,
    "task": "Target 20+/30 in 18 min. Practice Hindi muhavare, vakyansh, upsarg/pratyay."
  },
  {
    "day": 61,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Algebra, Trig & Stats Formula Marathon",
    "primarySection": "Mathematics",
    "topics": [
      "Algebra & Polynomials",
      "Trigonometry",
      "Statistics & Probability"
    ],
    "targetHours": 4.5,
    "task": "Condense all identities into a 2-page cheat sheet; practice 40 rapid 45-second drills."
  },
  {
    "day": 62,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Light Graduation Bridge (Number Theory & Eigenvalues)",
    "primarySection": "Mathematics",
    "topics": [
      "Number Systems"
    ],
    "targetHours": 3,
    "task": "Fermat/Euler/Wilson theorem statements + matrix trace/det = sum/product of eigenvalues (safety net)."
  },
  {
    "day": 63,
    "week": 9,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Week 9 Re-Attempt: Weakest PYQ Paper",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Re-take whichever of TRE-1/2/3 scored lowest; measure delta in blanks & Option D/E traps.",
    "isMockDay": true
  },
  {
    "day": 64,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Timed Drill: Profit/Loss, CI/SI & Time-Work",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "40 mixed arithmetic questions in 40 minutes. Enforce Attempt Rule: rule out 1 → answer."
  },
  {
    "day": 65,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Timed Drill: Geometry + Mensuration + Trig",
    "primarySection": "Mathematics",
    "topics": [
      "Geometry",
      "Mensuration (2D & 3D)",
      "Trigonometry"
    ],
    "targetHours": 4,
    "task": "40 questions in 45 minutes. Underline target noun (radius vs diameter, curved vs total)."
  },
  {
    "day": 66,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "History & Bihar Freedom Fighters Flash Review",
    "primarySection": "GS",
    "topics": [
      "Modern History & National Movement"
    ],
    "targetHours": 3.5,
    "task": "Chronology drill: Santhal (1855), 1857, Indigo, Munda (1899), Partition (1905), Tana Bhagat (1914), Champaran (1917)."
  },
  {
    "day": 67,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Geography & Science High-Yield Recall",
    "primarySection": "GS",
    "topics": [
      "Geography & Environment",
      "General Science (Physics/Chem/Bio)"
    ],
    "targetHours": 3.5,
    "task": "Waterfalls, glaciers, ports, lakes, physical units, acid formulas, plant vs animal cell."
  },
  {
    "day": 68,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Option D/E Forensic Drill (40 Flagged PYQs)",
    "primarySection": "Mathematics",
    "topics": [
      "Algebra & Polynomials",
      "Statistics & Probability",
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Filter Tagging Table by \"Flagged only\" and re-verify all 39 flagged items across TRE 1–3."
  },
  {
    "day": 69,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Mock Debrief & Weak-Area Rebalancing",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 3.5,
    "task": "Update your Weak Area toggles in Priority Matrix based on latest mock topic errors."
  },
  {
    "day": 70,
    "week": 10,
    "phase": "Phase 4: Speed, Accuracy & Trap Mastery",
    "title": "Week 10 Full Mock (2.5 hr Exam Hall Mode)",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Full 150-min uninterrupted simulation (exact exam time slot). Zero blanks allowed!",
    "isMockDay": true
  },
  {
    "day": 71,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Tier A Revision: Commercial Arithmetic",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 4,
    "task": "Revise short tricks, percentage tables, mixture/alligation, CI-SI shortcut sheet."
  },
  {
    "day": 72,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Tier A Revision: 2D & 3D Mensuration",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 4,
    "task": "Write all 20 volume/area formulas blind; verify frustum, hollow pipe, sector."
  },
  {
    "day": 73,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Tier A Revision: Trigonometry & Stats/Prob",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry",
      "Statistics & Probability"
    ],
    "targetHours": 4,
    "task": "Review complementary angles, trig values, Mode=3Med−2Mean, P(A∪B), binomial basics."
  },
  {
    "day": 74,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "2025–2026 Current Affairs Final Pass",
    "primarySection": "GS",
    "topics": [
      "Current Affairs & GK"
    ],
    "targetHours": 3.5,
    "task": "Lock dates & names for all 11 CA items + latest state/national appointments."
  },
  {
    "day": 75,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Bihar Special History + Geography Pass",
    "primarySection": "GS",
    "topics": [
      "Modern History & National Movement",
      "Geography & Environment"
    ],
    "targetHours": 3.5,
    "task": "Champaran, Gaya 1922, Kunwar Singh, Kosi, Magadha/Anga plains, Bihar GI tags."
  },
  {
    "day": 76,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Hindi & English Qualifying Safety Mock",
    "primarySection": "Language",
    "topics": [
      "Hindi Grammar & Comprehension",
      "English Grammar & Comprehension"
    ],
    "targetHours": 2.5,
    "task": "Quick 30-Q language run confirming effortless > 18/30 score."
  },
  {
    "day": 77,
    "week": 11,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Week 11 Mock Analysis & Trap Check",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4,
    "task": "Audit your last 3 mocks: ensure blank count = 0 and Option E skip accuracy stays sharp."
  },
  {
    "day": 78,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Re-Solve Top 11 Repeated PYQ Patterns",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry",
      "Geometry",
      "Arithmetic & Commercial Maths"
    ],
    "targetHours": 3.5,
    "task": "Ensure 100% instant recall on every repeat pattern from Phase 3."
  },
  {
    "day": 79,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Tier B Rapid Sweep: Algebra, Quadratic, Geometry",
    "primarySection": "Mathematics",
    "topics": [
      "Algebra & Polynomials",
      "Quadratic Equations",
      "Geometry"
    ],
    "targetHours": 4,
    "task": "Vieta formulas, discriminant, BPT, tangent-secant, incentre angle."
  },
  {
    "day": 80,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "GS One-Liner Rapid Fire",
    "primarySection": "GS",
    "topics": [
      "General Science (Physics/Chem/Bio)",
      "Modern History & National Movement",
      "Geography & Environment"
    ],
    "targetHours": 3.5,
    "task": "Flash-review NCERT bold facts from Class 9–10 Science, Geography & History."
  },
  {
    "day": 81,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Final Full-Length Dress Rehearsal",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 4.5,
    "task": "Simulate exact 2.5-hr exam with 20/30/85/15 split and strict E-marking.",
    "isMockDay": true
  },
  {
    "day": 82,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Dress Rehearsal Error Audit",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 3,
    "task": "Classify every error: concept gap vs trap vs slip. Stop learning new topics after today."
  },
  {
    "day": 83,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "2-Page Master Formula Sheet Rewrite",
    "primarySection": "Mathematics",
    "topics": [
      "Mensuration (2D & 3D)",
      "Trigonometry",
      "Statistics & Probability"
    ],
    "targetHours": 3,
    "task": "Calm handwritten rewrite of core formulas, squares up to 35, cubes up to 20, √2/√3 values."
  },
  {
    "day": 84,
    "week": 12,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Light Current Affairs + Bihar GK Scan",
    "primarySection": "GS",
    "topics": [
      "Current Affairs & GK"
    ],
    "targetHours": 2.5,
    "task": "Read CA digest headlines and key dates once; avoid overloading."
  },
  {
    "day": 85,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Formula & Mistake Notebook Skim",
    "primarySection": "Mathematics",
    "topics": [
      "Arithmetic & Commercial Maths",
      "Mensuration (2D & 3D)"
    ],
    "targetHours": 2.5,
    "task": "Review only previously solved mistakes and high-yield formulas."
  },
  {
    "day": 86,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "GS High-Yield Timeline & Science Units",
    "primarySection": "GS",
    "topics": [
      "Modern History & National Movement",
      "General Science (Physics/Chem/Bio)"
    ],
    "targetHours": 2.5,
    "task": "Calm scan of 1857–1947 timeline and Bihar freedom fighters."
  },
  {
    "day": 87,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Trigonometry & Geometry Visual Recall",
    "primarySection": "Mathematics",
    "topics": [
      "Trigonometry",
      "Geometry"
    ],
    "targetHours": 2,
    "task": "Mental walkthrough of standard identities, circle theorems, and heights ratios."
  },
  {
    "day": 88,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Attempt Strategy Rehearsal (Zero Blanks)",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 2,
    "task": "Walk through the EV simulator & strategy checklist. Pack black/blue pens & admit card."
  },
  {
    "day": 89,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Light Revision & Early Rest",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 1.5,
    "task": "Glance at 1-page formula sheet in the morning only. Rest well and sleep 8 hours."
  },
  {
    "day": 90,
    "week": 13,
    "phase": "Phase 5: Final Revision & Peak Readiness",
    "title": "Exam Day: Execute the Plan",
    "primarySection": "Mock & Revision",
    "topics": [
      "Full Syllabus"
    ],
    "targetHours": 2.5,
    "task": "20m Lang (secure 15+) → 30m GS → 85m Maths → 15m OMR check. Mark E on pure guesses. Zero blanks!"
  }
];
