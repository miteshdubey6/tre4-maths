// Pure ES module helper for compact, schema-accurate PDF mock test definitions.

const SKIP_EN = 'Not attempted (skip · 0 penalty)';
const SKIP_HI = 'प्रयास नहीं (छोड़ें · 0 अंक)';

const TOPIC_MAP = {
  EM: { subject: 'Elementary Maths', topic: 'Elementary Maths & Reasoning', ncertRef: 'NCERT Class 6–10', qType: 'numerical' },
  HI: { subject: 'History', topic: 'Modern History & National Movement', ncertRef: 'NCERT / Bihar Board', qType: 'fact' },
  SC: { subject: 'General Science', topic: 'General Science (Physics/Chem/Bio)', ncertRef: 'NCERT / Bihar Board', qType: 'fact' },
  GE: { subject: 'Geography', topic: 'Geography & Environment', ncertRef: 'NCERT / Bihar Board', qType: 'fact' },
  CA: { subject: 'Current Affairs', topic: 'Current Affairs & GK', ncertRef: 'NCERT / Bihar Board', qType: 'fact' },
  PO: { subject: 'Polity', topic: 'Current Affairs & GK', ncertRef: 'NCERT / Bihar Board', qType: 'fact' },
  AR: { subject: 'Mathematics', topic: 'Arithmetic & Commercial Maths', ncertRef: 'NCERT Class 8–10', qType: 'numerical' },
  MN: { subject: 'Mathematics', topic: 'Mensuration (2D & 3D)', ncertRef: 'NCERT Class 8–10', qType: 'numerical' },
  AL: { subject: 'Mathematics', topic: 'Algebra & Polynomials', ncertRef: 'NCERT Class 8–10', qType: 'numerical' },
  QE: { subject: 'Mathematics', topic: 'Quadratic Equations', ncertRef: 'NCERT Class 10', qType: 'numerical' },
  LE: { subject: 'Mathematics', topic: 'Linear Equations', ncertRef: 'NCERT Class 9–10', qType: 'numerical' },
  NS: { subject: 'Mathematics', topic: 'Number Systems', ncertRef: 'NCERT Class 9–10', qType: 'numerical' },
  TR: { subject: 'Mathematics', topic: 'Trigonometry', ncertRef: 'NCERT Class 10', qType: 'numerical' },
  GM: { subject: 'Mathematics', topic: 'Geometry', ncertRef: 'NCERT Class 9–10', qType: 'numerical' },
  SP: { subject: 'Mathematics', topic: 'Statistics & Probability', ncertRef: 'NCERT Class 9–10', qType: 'numerical' },
  AP: { subject: 'Mathematics', topic: 'Arithmetic Progression', ncertRef: 'NCERT Class 10', qType: 'numerical' },
  CG: { subject: 'Mathematics', topic: 'Coordinate Geometry', ncertRef: 'NCERT Class 10', qType: 'numerical' },
};

/**
 * Expands compact question tuples into full GanitTRE question objects.
 * Tuple: [qNo, textEn, textHi, [A,B,C,D], [Ah,Bh,Ch,Dh], code, extra?]
 * Answer keys are passed separately as a 120-char string (index = qNo - 1) transcribed directly from PDF pp. 37-38.
 */
export function buildPdfMockQuestions(paperId, keyString, sourceLabelEn, sourceLabelHi, rows) {
  if (rows.length !== 120 || keyString.length !== 120) {
    throw new Error(`${paperId}: expected 120 rows and 120 keys, got ${rows.length} rows and ${keyString.length} keys`);
  }
  return rows.map((row) => {
    const [qNo, textEn, textHi, optEn, optHi, code, extra = {}] = row;
    const answer = keyString[qNo - 1];
    if (!'ABCD'.includes(answer)) {
      throw new Error(`${paperId} Q${qNo}: invalid answer key '${answer}'`);
    }
    const meta = TOPIC_MAP[code];
    if (!meta) {
      throw new Error(`${paperId} Q${qNo}: unknown topic code '${code}'`);
    }
    const section = qNo <= 40 ? 'GS' : 'Mathematics';
    const q = {
      id: `${paperId}-Q${qNo}`,
      paperId,
      qNo,
      section,
      subject: meta.subject,
      topic: meta.topic,
      subtopic: extra.sub || 'TRE-4 Mock Drill',
      ncertRef: meta.ncertRef,
      qType: extra.qType || meta.qType,
      difficulty: extra.diff || (section === 'GS' ? 'Easy' : 'Medium'),
      biharSpecific: Boolean(extra.b),
      currentAffairs: Boolean(extra.ca || code === 'CA'),
      textEn,
      textHi,
      optionsEn: { A: optEn[0], B: optEn[1], C: optEn[2], D: optEn[3], E: SKIP_EN },
      optionsHi: { A: optHi[0], B: optHi[1], C: optHi[2], D: optHi[3], E: SKIP_HI },
      answer,
      explanation:
        extra.noteEn ||
        `Official answer key from attached ${sourceLabelEn} (${paperId} Q${qNo}): Option (${answer}).`,
      explanationHi:
        extra.noteHi ||
        `संलग्न ${sourceLabelHi} (${paperId} प्रश्न ${qNo}) की आधिकारिक उत्तर कुंजी: विकल्प (${answer})।`,
    };
    if (extra.flag) q.flag = extra.flag;
    return q;
  });
}
