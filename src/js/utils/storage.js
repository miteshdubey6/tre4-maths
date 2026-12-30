// Pure JavaScript localStorage persistence helper.

const STORAGE_KEY = 'ganittre_bpsc_tre4_progress_v1';

export const DEFAULT_PROGRESS = {
  completedDays: [],
  dayNotes: {},
  weakTopics: ['Mensuration (2D & 3D)', 'Geometry', 'Arithmetic & Commercial Maths'],
  masteredTopics: [],
  attempts: [],
  errorLog: [],
  daysLeft: 90,
  medium: 'EN',
  targetScore: 88,
  checklistDone: [],
};

function sanitize(parsed) {
  return {
    ...DEFAULT_PROGRESS,
    ...parsed,
    completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
    dayNotes: parsed.dayNotes && typeof parsed.dayNotes === 'object' ? parsed.dayNotes : {},
    weakTopics: Array.isArray(parsed.weakTopics) ? parsed.weakTopics : DEFAULT_PROGRESS.weakTopics,
    masteredTopics: Array.isArray(parsed.masteredTopics) ? parsed.masteredTopics : [],
    attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
    errorLog: Array.isArray(parsed.errorLog) ? parsed.errorLog : [],
    checklistDone: Array.isArray(parsed.checklistDone) ? parsed.checklistDone : [],
    medium: parsed.medium === 'HI' ? 'HI' : 'EN',
  };
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_PROGRESS };
    return sanitize(parsed);
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function exportProgressJson(progress) {
  return JSON.stringify(progress, null, 2);
}

export function parseProgressJson(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      ...sanitize(parsed),
      weakTopics: Array.isArray(parsed.weakTopics) ? parsed.weakTopics : [],
    };
  } catch {
    return null;
  }
}
