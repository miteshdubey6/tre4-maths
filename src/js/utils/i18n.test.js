import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextMedium, resolveQuestionDisplay } from './i18n.js';

const bilingualQuestion = {
  id: 'PDF-MOCK-1-Q1',
  paperId: 'PDF-MOCK-1',
  qNo: 1,
  section: 'GS',
  subject: 'Elementary Maths',
  topic: 'Arithmetic',
  subtopic: 'Square Root',
  ncertRef: 'Class 8',
  qType: 'numerical',
  difficulty: 'Easy',
  biharSpecific: false,
  currentAffairs: false,
  textEn: 'The square root of 0.04 is',
  textHi: '0.04 का वर्गमूल है',
  optionsEn: { A: '0.02', B: '0.2', C: '0.002', D: '2', E: 'Not attempted (skip · 0 marks)' },
  optionsHi: { A: '0.02', B: '0.2', C: '0.002', D: '2', E: 'प्रयास नहीं (छोड़ें · 0 अंक)' },
  answer: 'B',
  explanation: '0.2 × 0.2 = 0.04',
  explanationHi: '0.2 × 0.2 = 0.04',
};

const legacyEnglishOnly = {
  ...bilingualQuestion,
  id: 'TRE1-Q1',
  textHi: undefined,
  optionsHi: undefined,
  explanationHi: undefined,
  optionsEn: {
    A: '2 : 5',
    B: '3 : 5',
    C: '1 : 2',
    D: 'More than one of the above',
    E: 'None of the above',
  },
};

const englishPassageQuestion = {
  ...legacyEnglishOnly,
  id: 'TRE3-E-1',
  section: 'Language',
  subject: 'English',
  textEn: 'Which city is the birth place of Amitabh?',
  optionsEn: { A: 'Bombay', B: 'Delhi', C: 'Bangalore', D: 'More than one of the above', E: 'None of the above' },
};

test('getNextMedium flips between EN and HI', () => {
  assert.equal(getNextMedium('EN'), 'HI');
  assert.equal(getNextMedium('HI'), 'EN');
});

test('resolveQuestionDisplay returns Hindi fields when HI is selected on bilingual question', () => {
  const hi = resolveQuestionDisplay(bilingualQuestion, 'HI');
  assert.equal(hi.text, '0.04 का वर्गमूल है');
  assert.equal(hi.options.E, 'प्रयास नहीं (छोड़ें · 0 अंक)');
  assert.equal(hi.isTextFallback, false);
  assert.equal(hi.isExplanationFallback, false);

  const en = resolveQuestionDisplay(bilingualQuestion, 'EN');
  assert.equal(en.text, 'The square root of 0.04 is');
  assert.equal(en.options.E, 'Not attempted (skip · 0 marks)');
});

test('resolveQuestionDisplay flags fallback and translates standard D/E on legacy PYQ', () => {
  const hi = resolveQuestionDisplay(legacyEnglishOnly, 'HI');
  assert.equal(hi.text, legacyEnglishOnly.textEn);
  assert.equal(hi.isTextFallback, true);
  assert.equal(hi.isExplanationFallback, true);
  assert.equal(hi.options.D, 'उपर्युक्त में से एक से अधिक');
  assert.equal(hi.options.E, 'उपर्युक्त में से कोई नहीं');
});

test('resolveQuestionDisplay leaves English Language section options untranslated except E', () => {
  const hi = resolveQuestionDisplay(englishPassageQuestion, 'HI');
  assert.equal(hi.isTextFallback, false);
  assert.equal(hi.options.D, 'More than one of the above');
  assert.equal(hi.options.E, 'उपर्युक्त में से कोई नहीं');
});
