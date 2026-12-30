// Pure JavaScript scoring engine for BPSC TRE-4 & original PYQ booklet schemes.

export const TRE4_SCORING_RULES = {
  id: 'TRE4',
  label: 'TRE-4 Official (+1, −1/3 wrong, −1/3 blank, 0 for E)',
  correctMarks: 1,
  wrongPenalty: 1 / 3,
  blankPenalty: 1 / 3,
  optionEPenalty: 0,
  languageQualifyingRatio: 0.3,
  meritExcludesLanguage: true,
};

export function formatPenalty(val) {
  if (Math.abs(val - 1 / 3) < 0.001) return '1/3';
  if (Math.abs(val - 0.25) < 0.001) return '1/4';
  if (val === 0) return '0';
  return val.toFixed(2);
}

export function roundScore(val) {
  return Math.round(val * 100) / 100;
}

export function getScoringRules(mode, originalWrongPenalty = 0, originalBlankPenalty = 0) {
  if (mode === 'TRE4') return TRE4_SCORING_RULES;
  return {
    id: 'ORIGINAL',
    label:
      originalWrongPenalty > 0
        ? `Original Booklet (+1, −${formatPenalty(originalWrongPenalty)} wrong, ${originalBlankPenalty > 0 ? `−${formatPenalty(originalBlankPenalty)} blank` : '0 blank'})`
        : 'Original Booklet (+1, no negative marking)',
    correctMarks: 1,
    wrongPenalty: originalWrongPenalty,
    blankPenalty: originalBlankPenalty,
    optionEPenalty: 0,
    languageQualifyingRatio: 0.3,
    meritExcludesLanguage: true,
  };
}

export function calculateTestScore(questions, answers, rules) {
  let correct = 0;
  let wrong = 0;
  let optionE = 0;
  let blank = 0;

  const sectionMap = new Map();
  const topicMap = new Map();

  for (const q of questions) {
    const chosen = answers[q.id];
    let sec = sectionMap.get(q.section);
    if (!sec) {
      sec = {
        section: q.section,
        total: 0,
        correct: 0,
        wrong: 0,
        optionE: 0,
        blank: 0,
        score: 0,
        maxScore: 0,
        accuracyPct: 0,
      };
      sectionMap.set(q.section, sec);
    }

    const topicKey = `${q.section}::${q.topic}`;
    let tStat = topicMap.get(topicKey);
    if (!tStat) {
      tStat = {
        topic: q.topic,
        section: q.section,
        total: 0,
        wrong: 0,
        blank: 0,
        optionE: 0,
        correct: 0,
      };
      topicMap.set(topicKey, tStat);
    }

    sec.total += 1;
    sec.maxScore += rules.correctMarks;
    tStat.total += 1;

    if (!chosen) {
      blank += 1;
      sec.blank += 1;
      tStat.blank += 1;
      sec.score -= rules.blankPenalty;
    } else if (chosen === 'E' && q.answer !== 'E') {
      if (rules.id === 'TRE4') {
        optionE += 1;
        sec.optionE += 1;
        tStat.optionE += 1;
        sec.score -= rules.optionEPenalty;
      } else {
        wrong += 1;
        sec.wrong += 1;
        tStat.wrong += 1;
        sec.score -= rules.wrongPenalty;
      }
    } else if (chosen === q.answer) {
      correct += 1;
      sec.correct += 1;
      tStat.correct += 1;
      sec.score += rules.correctMarks;
    } else {
      wrong += 1;
      sec.wrong += 1;
      tStat.wrong += 1;
      sec.score -= rules.wrongPenalty;
    }
  }

  const bySection = Array.from(sectionMap.values()).map((s) => {
    const attempted = s.correct + s.wrong;
    const rounded = roundScore(s.score);
    const qualified =
      s.section === 'Language'
        ? rounded >= s.maxScore * rules.languageQualifyingRatio - 1e-6
        : undefined;
    return {
      ...s,
      score: rounded,
      accuracyPct: attempted > 0 ? roundScore((s.correct / attempted) * 100) : 0,
      qualified,
    };
  });

  const grossScore = roundScore(correct * rules.correctMarks);
  const netScore = roundScore(
    correct * rules.correctMarks -
      wrong * rules.wrongPenalty -
      blank * rules.blankPenalty -
      optionE * rules.optionEPenalty,
  );
  const maxScore = roundScore(questions.length * rules.correctMarks);

  const langSection = bySection.find((s) => s.section === 'Language');
  const meritSections = rules.meritExcludesLanguage
    ? bySection.filter((s) => s.section !== 'Language')
    : bySection;

  const meritScore = roundScore(meritSections.reduce((sum, s) => sum + s.score, 0));
  const meritMaxScore = roundScore(meritSections.reduce((sum, s) => sum + s.maxScore, 0));

  const attemptedTotal = correct + wrong;
  const accuracyPct = attemptedTotal > 0 ? roundScore((correct / attemptedTotal) * 100) : 0;
  const attemptRatePct =
    questions.length > 0 ? roundScore(((questions.length - blank - optionE) / questions.length) * 100) : 0;

  return {
    totalQuestions: questions.length,
    correct,
    wrong,
    optionE,
    blank,
    grossScore,
    netScore,
    maxScore,
    meritScore,
    meritMaxScore,
    accuracyPct,
    attemptRatePct,
    languageQualified: langSection ? Boolean(langSection.qualified) : null,
    bySection,
    byTopic: Array.from(topicMap.values()).sort(
      (a, b) => b.wrong + b.blank - (a.wrong + a.blank),
    ),
  };
}

export function computeAttemptEV(totalChoices, eliminated) {
  const safeTotal = Math.max(2, totalChoices);
  const safeElim = Math.min(Math.max(0, eliminated), safeTotal - 1);
  const remaining = safeTotal - safeElim;
  const pCorrect = 1 / remaining;
  const pWrong = 1 - pCorrect;
  const evAttempt = roundScore(pCorrect * 1 - pWrong * (1 / 3));
  const evOptionE = 0;
  const evBlank = roundScore(-1 / 3);
  return {
    remaining,
    pCorrect: roundScore(pCorrect * 100),
    evAttempt,
    evOptionE,
    evBlank,
    recommendation: evAttempt > evOptionE ? 'ATTEMPT' : 'MARK_E',
  };
}

export function formatTimeMMSS(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}
