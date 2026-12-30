// Pure JavaScript bilingual (EN / HI) resolution helpers for CBT questions.

const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E'];

export function getNextMedium(current) {
  return current === 'EN' ? 'HI' : 'EN';
}

function translateStandardOptionToHi(text, key) {
  const lower = String(text || '').trim().toLowerCase();
  if (key === 'E' && lower.includes('not attempted')) {
    return 'प्रयास नहीं (छोड़ें · 0 अंक)';
  }
  if (lower === 'none of the above') {
    return 'उपर्युक्त में से कोई नहीं';
  }
  if (lower === 'more than one of the above') {
    return 'उपर्युक्त में से एक से अधिक';
  }
  return text;
}

export function resolveQuestionDisplay(question, medium) {
  const isHindi = medium === 'HI';
  const hasHindiText = Boolean(question.textHi && question.textHi.trim().length > 0);
  const hasHindiExplanation = Boolean(
    question.explanationHi && question.explanationHi.trim().length > 0,
  );
  const isLanguageSection = question.section === 'Language';

  const text = isHindi && hasHindiText ? question.textHi : question.textEn;
  const isTextFallback = isHindi && !hasHindiText && !isLanguageSection;

  const options = {};
  for (const key of OPTION_KEYS) {
    const hiOpt = question.optionsHi && question.optionsHi[key];
    if (isHindi && hiOpt && hiOpt.trim().length > 0) {
      options[key] = hiOpt;
    } else if (isHindi && (!isLanguageSection || key === 'E')) {
      options[key] = translateStandardOptionToHi(question.optionsEn[key], key);
    } else {
      options[key] = question.optionsEn[key];
    }
  }

  const explanation =
    isHindi && hasHindiExplanation ? question.explanationHi : question.explanation;
  const isExplanationFallback = isHindi && !hasHindiExplanation;

  return {
    text,
    isTextFallback,
    options,
    explanation,
    isExplanationFallback,
  };
}
