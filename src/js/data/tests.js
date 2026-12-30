import { ALL_TESTS_META } from './testsMeta.js';
import { TRE1_QUESTIONS } from './tre1.js';
import { TRE2_QUESTIONS } from './tre2.js';
import { TRE3_QUESTIONS } from './tre3.js';
import { PDF_MOCK_1_QUESTIONS } from './pdfMock1.js';
import { PDF_MOCK_2_QUESTIONS } from './pdfMock2.js';
import { PDF_MOCK_3_QUESTIONS } from './pdfMock3.js';
import { PDF_MOCK_4_QUESTIONS } from './pdfMock4.js';
import { PDF_MOCK_5_QUESTIONS } from './pdfMock5.js';
import { PDF_MOCK_6_QUESTIONS } from './pdfMock6.js';
import { PDF_MOCK_7_QUESTIONS } from './pdfMock7.js';
import { PDF_MOCK_8_QUESTIONS } from './pdfMock8.js';
import { PDF_MOCK_9_QUESTIONS } from './pdfMock9.js';
import { PDF_MOCK_10_QUESTIONS } from './pdfMock10.js';
import { PDF_MOCK_11_QUESTIONS } from './pdfMock11.js';
import { PDF_MOCK_12_QUESTIONS } from './pdfMock12.js';
import { PDF_MOCK_13_QUESTIONS } from './pdfMock13.js';
import { PDF_MOCK_14_QUESTIONS } from './pdfMock14.js';
import { PDF_MOCK_15_QUESTIONS } from './pdfMock15.js';
import {
  MOCK_TRE4_1_QUESTIONS,
  MOCK_TRE4_2_QUESTIONS,
  MOCK_TRE4_3_QUESTIONS,
  PRACTICE_1_QUESTIONS,
  PRACTICE_2_QUESTIONS,
} from './customMocks.js';

export { ALL_TESTS_META };

export const ALL_PYQ_QUESTIONS = [
  ...TRE1_QUESTIONS,
  ...TRE2_QUESTIONS,
  ...TRE3_QUESTIONS,
];

const QUESTIONS_BY_TEST = {
  'PYQ-TRE-1': TRE1_QUESTIONS,
  'PYQ-TRE-2': TRE2_QUESTIONS,
  'PYQ-TRE-3': TRE3_QUESTIONS,
  'MOCK-TRE4-1': MOCK_TRE4_1_QUESTIONS,
  'MOCK-TRE4-2': MOCK_TRE4_2_QUESTIONS,
  'MOCK-TRE4-3': MOCK_TRE4_3_QUESTIONS,
  'PDF-MOCK-1': PDF_MOCK_1_QUESTIONS,
  'PDF-MOCK-2': PDF_MOCK_2_QUESTIONS,
  'PDF-MOCK-3': PDF_MOCK_3_QUESTIONS,
  'PDF-MOCK-4': PDF_MOCK_4_QUESTIONS,
  'PDF-MOCK-5': PDF_MOCK_5_QUESTIONS,
  'PDF-MOCK-6': PDF_MOCK_6_QUESTIONS,
  'PDF-MOCK-7': PDF_MOCK_7_QUESTIONS,
  'PDF-MOCK-8': PDF_MOCK_8_QUESTIONS,
  'PDF-MOCK-9': PDF_MOCK_9_QUESTIONS,
  'PDF-MOCK-10': PDF_MOCK_10_QUESTIONS,
  'PDF-MOCK-11': PDF_MOCK_11_QUESTIONS,
  'PDF-MOCK-12': PDF_MOCK_12_QUESTIONS,
  'PDF-MOCK-13': PDF_MOCK_13_QUESTIONS,
  'PDF-MOCK-14': PDF_MOCK_14_QUESTIONS,
  'PDF-MOCK-15': PDF_MOCK_15_QUESTIONS,
  'PRACTICE-1': PRACTICE_1_QUESTIONS,
  'PRACTICE-2': PRACTICE_2_QUESTIONS,
};

export function getQuestionsForTest(testId) {
  return QUESTIONS_BY_TEST[testId] || [];
}

export function getTestMeta(testId) {
  return ALL_TESTS_META.find((m) => m.id === testId) || ALL_TESTS_META[0];
}
