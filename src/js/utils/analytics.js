// Pure JavaScript PYQ distribution and 3:2:1 weighted priority analytics.

export function pct(part, whole) {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

export function classifyTrend(tre1Pct, tre2Pct, tre3Pct) {
  const delta = tre3Pct - tre1Pct;
  if (delta >= 2.0 || (tre3Pct > tre2Pct + 1.5 && tre3Pct >= tre1Pct)) {
    return 'Rising';
  }
  if (delta <= -2.0 || (tre3Pct < tre2Pct - 1.5 && tre3Pct <= tre1Pct)) {
    return 'Falling';
  }
  return 'Stable';
}

export function computeWeightedPct(tre1Pct, tre2Pct, tre3Pct) {
  return Math.round(((tre3Pct * 3 + tre2Pct * 2 + tre1Pct * 1) / 6) * 100) / 100;
}

export function buildDistributionByField(allQuestions, selector, sectionFilter) {
  const filtered = sectionFilter
    ? allQuestions.filter((q) => q.section === sectionFilter)
    : allQuestions;

  const totals = {
    'TRE-1': filtered.filter((q) => q.paperId === 'TRE-1').length,
    'TRE-2': filtered.filter((q) => q.paperId === 'TRE-2').length,
    'TRE-3': filtered.filter((q) => q.paperId === 'TRE-3').length,
  };

  const buckets = new Map();

  for (const q of filtered) {
    const key = selector(q);
    let b = buckets.get(key);
    if (!b) {
      b = { t1: 0, t2: 0, t3: 0 };
      buckets.set(key, b);
    }
    if (q.paperId === 'TRE-1') b.t1 += 1;
    else if (q.paperId === 'TRE-2') b.t2 += 1;
    else if (q.paperId === 'TRE-3') b.t3 += 1;
  }

  return Array.from(buckets.entries())
    .map(([key, b]) => ({
      key,
      tre1Count: b.t1,
      tre2Count: b.t2,
      tre3Count: b.t3,
      tre1Pct: pct(b.t1, totals['TRE-1']),
      tre2Pct: pct(b.t2, totals['TRE-2']),
      tre3Pct: pct(b.t3, totals['TRE-3']),
      totalCount: b.t1 + b.t2 + b.t3,
    }))
    .sort((a, b) => b.tre3Pct - a.tre3Pct || b.totalCount - a.totalCount);
}

const TOPIC_EFFORT_MAP = {
  'Arithmetic & Commercial Maths': {
    effort: 'Medium',
    chapters: 'Class 8 Ch 7–8 · Ratios, %, Profit/Loss, SI/CI, Time-Work, Speed-Distance',
  },
  'Mensuration (2D & 3D)': {
    effort: 'Medium',
    chapters: 'Class 9 Ch 10–11 · Class 10 Ch 11–12 (Area, Circles, Surface Area & Volume)',
  },
  Trigonometry: {
    effort: 'Medium',
    chapters: 'Class 10 Ch 8–9 · Identities, Complementary Angles, Heights & Distances',
  },
  'Algebra & Polynomials': {
    effort: 'Low',
    chapters: 'Class 9 Ch 2 · Class 10 Ch 2 (Remainder, Factor, Identities, Vieta)',
  },
  'Quadratic Equations': {
    effort: 'Low',
    chapters: 'Class 10 Ch 4 · Discriminant, Roots, Word Problems',
  },
  'Linear Equations': {
    effort: 'Low',
    chapters: 'Class 9 Ch 4 · Class 10 Ch 3 (Consistency, Solutions, Word Problems)',
  },
  Geometry: {
    effort: 'High',
    chapters: 'Class 9 Ch 6–9 · Class 10 Ch 6 & 10 (Similarity, BPT, Circles, Tangents)',
  },
  'Number Systems': {
    effort: 'Low',
    chapters: 'Class 9 Ch 1 · Class 10 Ch 1 (HCF/LCM, Surds, Decimals, Exponents)',
  },
  'Statistics & Probability': {
    effort: 'Low',
    chapters: 'Class 9 Ch 12 · Class 10 Ch 13–14 (Mean/Median/Mode, Empirical Rule, Probability)',
  },
  'Coordinate Geometry': {
    effort: 'Low',
    chapters: 'Class 9 Ch 3 · Class 10 Ch 7 (Distance, Section, Centroid, Collinearity)',
  },
  'Arithmetic Progression': {
    effort: 'Low',
    chapters: 'Class 10 Ch 5 (nth term, Sum, Special Series)',
  },
  'Modern History & National Movement': {
    effort: 'Medium',
    chapters: 'Class 8–10 History · 1857, INC Sessions, Peasant/Tribal, Bihar Role',
  },
  'Geography & Environment': {
    effort: 'Medium',
    chapters: 'Class 9–10 Geography · Rivers, Soil, Climate, Bihar Physical Features',
  },
  'General Science (Physics/Chem/Bio)': {
    effort: 'Medium',
    chapters: 'Class 9–10 Science · Optics, Sound, Acids, Cell, Human Body',
  },
  'Elementary Maths & Reasoning': {
    effort: 'Low',
    chapters: 'Class 8–10 Quantitative Aptitude & Basic Counting',
  },
  'Current Affairs & GK': {
    effort: 'Medium',
    chapters: 'Bihar Schemes/GI Tags, Oscars, Miss World, Booker, ISRO, Summits',
  },
  'Hindi Grammar & Comprehension': {
    effort: 'Low',
    chapters: 'Sandhi, Samas, Varn-Vichhed, Vilom, Paryayvachi, Muhavare, Passage',
  },
  'English Grammar & Comprehension': {
    effort: 'Low',
    chapters: 'Articles, Passage, Everyday Vocabulary & Calendar Logic',
  },
};

export function buildPriorityMatrix(allQuestions, weakTopics = [], includeLanguage = false) {
  const relevant = includeLanguage
    ? allQuestions
    : allQuestions.filter((q) => q.section !== 'Language');

  const sectionTotals = {
    Language: { 'TRE-1': 0, 'TRE-2': 0, 'TRE-3': 0 },
    GS: { 'TRE-1': 0, 'TRE-2': 0, 'TRE-3': 0 },
    Mathematics: { 'TRE-1': 0, 'TRE-2': 0, 'TRE-3': 0 },
  };

  for (const q of allQuestions) {
    if (q.paperId === 'TRE-1' || q.paperId === 'TRE-2' || q.paperId === 'TRE-3') {
      sectionTotals[q.section][q.paperId] += 1;
    }
  }

  const buckets = new Map();

  for (const q of relevant) {
    const key = `${q.section}::${q.topic}`;
    let b = buckets.get(key);
    if (!b) {
      b = { section: q.section, t1: 0, t2: 0, t3: 0 };
      buckets.set(key, b);
    }
    if (q.paperId === 'TRE-1') b.t1 += 1;
    else if (q.paperId === 'TRE-2') b.t2 += 1;
    else if (q.paperId === 'TRE-3') b.t3 += 1;
  }

  const rows = Array.from(buckets.entries()).map(([key, b]) => {
    const topic = key.split('::')[1];
    const t1Pct = pct(b.t1, sectionTotals[b.section]['TRE-1']);
    const t2Pct = pct(b.t2, sectionTotals[b.section]['TRE-2']);
    const t3Pct = pct(b.t3, sectionTotals[b.section]['TRE-3']);
    const weightedPct = computeWeightedPct(t1Pct, t2Pct, t3Pct);
    const trend = classifyTrend(t1Pct, t2Pct, t3Pct);
    const meta = TOPIC_EFFORT_MAP[topic] || {
      effort: 'Medium',
      chapters: 'NCERT / SCERT Class 9–10',
    };
    const isWeakArea = weakTopics.includes(topic);

    const sectionMarks = b.section === 'Mathematics' ? 80 : b.section === 'GS' ? 40 : 30;
    const expectedMarks = Math.round(((weightedPct / 100) * sectionMarks) * 10) / 10;

    const effortMult = meta.effort === 'Low' ? 1.15 : meta.effort === 'High' ? 0.9 : 1.0;
    const weakBoost = isWeakArea ? 1.25 : 1.0;
    const adjustedScore = Math.round(expectedMarks * effortMult * weakBoost * 100) / 100;

    return {
      topic,
      section: b.section,
      tre1Count: b.t1,
      tre2Count: b.t2,
      tre3Count: b.t3,
      tre1Pct: t1Pct,
      tre2Pct: t2Pct,
      tre3Pct: t3Pct,
      weightedPct,
      trend,
      effort: meta.effort,
      expectedMarks,
      chapters: meta.chapters,
      adjustedScore,
      tier: 'C',
      isWeakArea,
    };
  });

  rows.sort((a, b) => b.adjustedScore - a.adjustedScore);
  return rows.map((row, idx) => {
    let tier = 'C';
    if (idx < Math.ceil(rows.length * 0.35) || row.expectedMarks >= 7.5 || (row.isWeakArea && row.expectedMarks >= 4)) {
      tier = 'A';
    } else if (idx < Math.ceil(rows.length * 0.72) || row.expectedMarks >= 3.5) {
      tier = 'B';
    }
    return { ...row, tier };
  });
}
