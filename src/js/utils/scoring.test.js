import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTestScore,
  computeAttemptEV,
  TRE4_SCORING_RULES,
  getScoringRules,
  formatTimeMMSS,
} from './scoring.js';

const sampleQuestions = [
  {
    id: 'L1', paperId: 'MOCK', qNo: 1, section: 'Language', subject: 'English',
    topic: 'Grammar', subtopic: 'Articles', ncertRef: 'Class 9', qType: 'fact',
    difficulty: 'Easy', biharSpecific: false, currentAffairs: false,
    textEn: 'He is ___ honest man.',
    optionsEn: { A: 'a', B: 'an', C: 'the', D: 'More', E: 'Not attempted' },
    answer: 'B', explanation: 'Silent h.',
  },
  {
    id: 'M1', paperId: 'MOCK', qNo: 2, section: 'Mathematics', subject: 'Mathematics',
    topic: 'Arithmetic', subtopic: 'Ratio', ncertRef: 'Class 8', qType: 'numerical',
    difficulty: 'Easy', biharSpecific: false, currentAffairs: false,
    textEn: '2 + 2 = ?',
    optionsEn: { A: '4', B: '5', C: '6', D: 'More', E: 'Not attempted' },
    answer: 'A', explanation: '4',
  },
  {
    id: 'M2', paperId: 'MOCK', qNo: 3, section: 'Mathematics', subject: 'Mathematics',
    topic: 'Geometry', subtopic: 'Circles', ncertRef: 'Class 10', qType: 'concept',
    difficulty: 'Medium', biharSpecific: false, currentAffairs: false,
    textEn: 'Angle in semicircle?',
    optionsEn: { A: '90', B: '60', C: '45', D: 'More', E: 'Not attempted' },
    answer: 'A', explanation: '90',
  },
  {
    id: 'M3', paperId: 'MOCK', qNo: 4, section: 'Mathematics', subject: 'Mathematics',
    topic: 'Algebra', subtopic: 'Roots', ncertRef: 'Class 10', qType: 'numerical',
    difficulty: 'Hard', biharSpecific: false, currentAffairs: false,
    textEn: 'Root test',
    optionsEn: { A: '1', B: '2', C: '3', D: 'More', E: 'None of the above' },
    answer: 'E', explanation: 'None',
  },
];

test('TRE-4 scoring applies -1/3 wrong, -1/3 blank, 0 safe-skip E, +1 when E is answer', () => {
  const answers = { L1: 'B', M1: 'B', M2: 'E', M3: 'E' };
  const s = calculateTestScore(sampleQuestions, answers, TRE4_SCORING_RULES);
  assert.equal(s.correct, 2);
  assert.equal(s.wrong, 1);
  assert.equal(s.optionE, 1);
  assert.equal(s.blank, 0);
  assert.equal(s.languageQualified, true);
  assert.equal(s.meritScore, 0.67);
});

test('Blank answers incur -1/3 penalty under TRE-4 rules', () => {
  const s = calculateTestScore(sampleQuestions, { M1: 'A' }, TRE4_SCORING_RULES);
  assert.equal(s.blank, 3);
  assert.equal(s.netScore, 0);
  assert.equal(s.languageQualified, false);
});

test('Original PYQ mode applies booklet wrong penalty with 0 blank penalty', () => {
  const rules = getScoringRules('ORIGINAL', 0.25, 0);
  const s = calculateTestScore(sampleQuestions, { M1: 'A', M2: 'B' }, rules);
  assert.equal(s.correct, 1);
  assert.equal(s.wrong, 1);
  assert.equal(s.blank, 2);
  assert.equal(s.netScore, 0.75);
});

test('computeAttemptEV validates TRE-4 attempt rule threshold', () => {
  const pureGuess = computeAttemptEV(4, 0);
  assert.equal(pureGuess.evAttempt, 0);
  assert.equal(pureGuess.recommendation, 'MARK_E');

  const oneElim = computeAttemptEV(4, 1);
  assert.equal(oneElim.evAttempt, 0.11);
  assert.equal(oneElim.recommendation, 'ATTEMPT');

  const twoElim = computeAttemptEV(4, 2);
  assert.equal(twoElim.evAttempt, 0.33);
  assert.equal(twoElim.recommendation, 'ATTEMPT');
});

test('formatTimeMMSS formats minutes and hours cleanly', () => {
  assert.equal(formatTimeMMSS(90), '01:30');
  assert.equal(formatTimeMMSS(3661), '01:01:01');
  assert.equal(formatTimeMMSS(-5), '00:00');
});
