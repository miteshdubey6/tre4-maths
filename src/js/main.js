// GanitTRE — Pure Vanilla JavaScript Application Controller (Zero React, Zero TS)

import { ALL_PYQ_QUESTIONS, getQuestionsForTest, getTestMeta } from './data/tests.js';
import { buildPriorityMatrix } from './utils/analytics.js';
import {
  loadProgress,
  saveProgress,
} from './utils/storage.js';
import { calculateTestScore, formatTimeMMSS, getScoringRules } from './utils/scoring.js';
import { getNextMedium } from './utils/i18n.js';
import { renderHeader } from './views/header.js';
import { renderOverviewView } from './views/overview.js';
import { renderAnalysisView } from './views/analysis.js';
import { renderProbableView } from './views/probable.js';
import { renderStudyPlanView } from './views/studyPlan.js';
import { renderTestsView } from './views/tests.js';
import { renderCbtRunner } from './views/cbtRunner.js';

const rootEl = document.getElementById('root');

const appState = {
  progress: loadProgress(),
  activeTab: 'overview',
  mobileMenuOpen: false,
  pyqScoringMode: 'TRE4',
  analysis: {
    phase: 'inventory',
    search: '',
    paperFilter: 'ALL',
    sectionFilter: 'ALL',
    diffFilter: 'ALL',
    flaggedOnly: false,
    biharOnly: false,
    caOnly: false,
    expandedQ: null,
    visibleLimit: 60,
    patternSection: 'Mathematics',
  },
  probable: {
    confFilter: 'ALL',
    caFilter: 'ALL',
  },
  plan: {
    selectedWeek: 1,
    eliminated: 1,
    editingNoteDay: null,
    errSource: 'Manual Study',
    errTopic: 'Arithmetic & Commercial Maths',
    errType: 'Concept Gap',
    errNote: '',
  },
  cbt: null,
};

let timerHandle = null;

function stopTimer() {
  if (timerHandle !== null) {
    window.clearInterval(timerHandle);
    timerHandle = null;
  }
}

function startTimer() {
  stopTimer();
  timerHandle = window.setInterval(() => {
    const s = appState.cbt;
    if (!s || s.submittedAttempt) {
      stopTimer();
      return;
    }
    if (s.remainingSec <= 1) {
      s.remainingSec = 0;
      finishActiveTest();
      return;
    }
    s.remainingSec -= 1;
    // Update timer node directly so active test UI stays rock-steady with zero flicker
    const textNode = document.getElementById('cbt-timer-text');
    const boxNode = document.getElementById('cbt-timer');
    if (textNode) textNode.textContent = formatTimeMMSS(s.remainingSec);
    if (boxNode) boxNode.classList.toggle('low', s.remainingSec < 300);
  }, 1000);
}

function persistAndRender(scrollTop = false) {
  saveProgress(appState.progress);
  render();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'auto' });
}

function launchTest(testId, mode = 'TRE4') {
  const meta = getTestMeta(testId);
  const questions = getQuestionsForTest(testId);
  const rules = getScoringRules(mode, meta.originalWrongPenalty, meta.originalBlankPenalty);
  appState.cbt = {
    meta,
    questions,
    rules,
    medium: appState.progress.medium,
    answers: {},
    marked: new Set(),
    currentIdx: 0,
    activeSection: questions[0] ? questions[0].section : 'Mathematics',
    remainingSec: meta.durationMin * 60,
    submittedAttempt: null,
    showConfirmModal: false,
    showMobilePalette: false,
    reviewFilter: 'ALL',
  };
  startTimer();
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function openReviewAttempt(attemptId) {
  const attempt = appState.progress.attempts.find((a) => a.id === attemptId);
  if (!attempt) return;
  const meta = getTestMeta(attempt.testId);
  const questions = getQuestionsForTest(attempt.testId);
  const rules = getScoringRules(attempt.scoringMode, meta.originalWrongPenalty, meta.originalBlankPenalty);
  stopTimer();
  appState.cbt = {
    meta,
    questions,
    rules,
    medium: appState.progress.medium,
    answers: { ...attempt.answers },
    marked: new Set(attempt.markedForReview || []),
    currentIdx: 0,
    activeSection: questions[0] ? questions[0].section : 'Mathematics',
    remainingSec: 0,
    submittedAttempt: attempt,
    showConfirmModal: false,
    showMobilePalette: false,
    reviewFilter: 'ALL',
  };
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function finishActiveTest() {
  const s = appState.cbt;
  if (!s) return;
  stopTimer();
  const usedSec = Math.max(1, s.meta.durationMin * 60 - s.remainingSec);
  const summary = calculateTestScore(s.questions, s.answers, s.rules);
  const attempt = {
    id: `ATT-${Date.now()}`,
    testId: s.meta.id,
    testTitle: s.meta.title,
    completedAt: new Date().toISOString(),
    scoringMode: s.rules.id,
    durationUsedSec: usedSec,
    answers: { ...s.answers },
    markedForReview: Array.from(s.marked),
    summary,
  };
  s.showConfirmModal = false;
  s.submittedAttempt = attempt;

  const today = new Date().toISOString().slice(0, 10);
  const autoErrors = summary.byTopic
    .filter((t) => t.wrong + t.blank > 0)
    .slice(0, 3)
    .map((t, idx) => ({
      id: `AUTO-${Date.now()}-${idx}`,
      date: today,
      sourceTest: attempt.testId,
      topic: t.topic,
      errorType: t.blank > t.wrong ? 'Blank Penalty' : 'Concept Gap',
      note: `${t.wrong} wrong, ${t.blank} blank, ${t.optionE} safe-skip E on ${attempt.testTitle}.`,
    }));

  appState.progress = {
    ...appState.progress,
    attempts: [attempt, ...appState.progress.attempts],
    errorLog: [...autoErrors, ...appState.progress.errorLog].slice(0, 120),
  };
  persistAndRender(true);
}

function render() {
  if (!rootEl) return;

  if (appState.cbt) {
    rootEl.innerHTML = renderCbtRunner(appState.cbt);
    return;
  }

  const priorityRows = buildPriorityMatrix(ALL_PYQ_QUESTIONS, appState.progress.weakTopics, false);
  let mainHtml = '';
  if (appState.activeTab === 'overview') {
    mainHtml = renderOverviewView({ progress: appState.progress, priorityRows });
  } else if (appState.activeTab === 'analysis') {
    mainHtml = renderAnalysisView({ priorityRows, progress: appState.progress, state: appState.analysis });
  } else if (appState.activeTab === 'probable') {
    mainHtml = renderProbableView({ attempts: appState.progress.attempts, state: appState.probable });
  } else if (appState.activeTab === 'plan') {
    mainHtml = renderStudyPlanView({ progress: appState.progress, state: appState.plan });
  } else {
    mainHtml = renderTestsView({
      attempts: appState.progress.attempts,
      pyqScoringMode: appState.pyqScoringMode,
    });
  }

  rootEl.innerHTML = `
    <div class="app-shell">
      ${renderHeader({ activeTab: appState.activeTab, mobileMenuOpen: appState.mobileMenuOpen })}
      <main class="container main-content">${mainHtml}</main>
      <footer class="site-footer">
        <div class="container footer-inner">
          <span>GanitTRE · Forensic PYQ analysis strictly based on attached TRE-1, TRE-2, and TRE-3 (July 2024 Re-exam) booklets.</span>
          <span>Probable topics &amp; mocks are practice guidance only — verify official TRE 4.0 updates on bpsc.bihar.gov.in.</span>
        </div>
      </footer>
    </div>
  `;

  if (appState.plan.editingNoteDay !== null) {
    const noteInput = rootEl.querySelector('[data-action="save-day-note-input"]');
    if (noteInput) noteInput.focus();
  }
}

// ============================================================
// EVENT DELEGATION
// ============================================================
rootEl.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  // Navigation
  if (action === 'nav') {
    appState.activeTab = target.dataset.tab;
    appState.mobileMenuOpen = false;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }
  if (action === 'toggle-mobile-menu') {
    appState.mobileMenuOpen = !appState.mobileMenuOpen;
    render();
    return;
  }
  if (action === 'start-quick-mock') {
    launchTest('PDF-MOCK-1', 'TRE4');
    return;
  }
  if (action === 'launch-test') {
    launchTest(target.dataset.testId, target.dataset.mode || 'TRE4');
    return;
  }
  if (action === 'review-attempt') {
    openReviewAttempt(target.dataset.attemptId);
    return;
  }

  // Analysis actions
  if (action === 'analysis-phase') {
    appState.analysis.phase = target.dataset.phase;
    render();
    return;
  }
  if (action === 'analysis-expand') {
    const qid = target.dataset.qid;
    appState.analysis.expandedQ = appState.analysis.expandedQ === qid ? null : qid;
    render();
    return;
  }
  if (action === 'analysis-load-more') {
    appState.analysis.visibleLimit += 100;
    render();
    return;
  }
  if (action === 'analysis-pattern-sec') {
    appState.analysis.patternSection = target.dataset.val;
    render();
    return;
  }

  // Probable actions
  if (action === 'probable-conf') {
    appState.probable.confFilter = target.dataset.val;
    render();
    return;
  }
  if (action === 'probable-ca') {
    appState.probable.caFilter = target.dataset.val;
    render();
    return;
  }

  // Tests actions
  if (action === 'pyq-mode') {
    appState.pyqScoringMode = target.dataset.val;
    render();
    return;
  }

  // Study plan actions
  if (action === 'toggle-day') {
    const day = Number(target.dataset.day);
    const set = new Set(appState.progress.completedDays);
    if (set.has(day)) set.delete(day);
    else set.add(day);
    appState.progress.completedDays = Array.from(set).sort((a, b) => a - b);
    persistAndRender();
    return;
  }
  if (action === 'edit-day-note') {
    appState.plan.editingNoteDay = Number(target.dataset.day);
    render();
    return;
  }
  if (action === 'remove-error') {
    const id = target.dataset.id;
    appState.progress.errorLog = appState.progress.errorLog.filter((item) => item.id !== id);
    persistAndRender();
    return;
  }

  // CBT runner actions
  if (appState.cbt) {
    const s = appState.cbt;
    if (action === 'cbt-exit') {
      stopTimer();
      appState.cbt = null;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (action === 'cbt-toggle-lang') {
      const next = getNextMedium(s.medium);
      s.medium = next;
      appState.progress.medium = next;
      saveProgress(appState.progress);
      render();
      return;
    }
    if (action === 'cbt-section') {
      const sec = target.dataset.sec;
      s.activeSection = sec;
      const idx = s.questions.findIndex((q) => q.section === sec);
      if (idx >= 0) s.currentIdx = idx;
      render();
      return;
    }
    if (action === 'cbt-option' && !s.submittedAttempt) {
      const q = s.questions[s.currentIdx];
      if (q) s.answers[q.id] = target.dataset.key;
      render();
      return;
    }
    if (action === 'cbt-clear' && !s.submittedAttempt) {
      const q = s.questions[s.currentIdx];
      if (q) delete s.answers[q.id];
      render();
      return;
    }
    if (action === 'cbt-toggle-mark' && !s.submittedAttempt) {
      const q = s.questions[s.currentIdx];
      if (q) {
        if (s.marked.has(q.id)) s.marked.delete(q.id);
        else s.marked.add(q.id);
      }
      render();
      return;
    }
    if (action === 'cbt-prev') {
      s.currentIdx = Math.max(0, s.currentIdx - 1);
      if (s.questions[s.currentIdx]) s.activeSection = s.questions[s.currentIdx].section;
      render();
      return;
    }
    if (action === 'cbt-next') {
      s.currentIdx = Math.min(s.questions.length - 1, s.currentIdx + 1);
      if (s.questions[s.currentIdx]) s.activeSection = s.questions[s.currentIdx].section;
      render();
      return;
    }
    if (action === 'cbt-jump') {
      const idx = Number(target.dataset.idx);
      if (Number.isInteger(idx) && idx >= 0 && idx < s.questions.length) {
        s.currentIdx = idx;
        s.activeSection = s.questions[idx].section;
        s.showMobilePalette = false;
        render();
      }
      return;
    }
    if (action === 'cbt-open-palette') {
      s.showMobilePalette = true;
      render();
      return;
    }
    if (action === 'cbt-close-palette') {
      s.showMobilePalette = false;
      render();
      return;
    }
    if (action === 'cbt-close-palette-bg' && e.target === target) {
      s.showMobilePalette = false;
      render();
      return;
    }
    if (action === 'cbt-open-submit') {
      s.showMobilePalette = false;
      s.showConfirmModal = true;
      render();
      return;
    }
    if (action === 'cbt-cancel-submit') {
      s.showConfirmModal = false;
      render();
      return;
    }
    if (action === 'cbt-confirm-submit') {
      finishActiveTest();
      return;
    }
    if (action === 'cbt-review-filter') {
      s.reviewFilter = target.dataset.val;
      render();
      return;
    }
  }
});

rootEl.addEventListener('change', (e) => {
  const target = e.target;
  const action = target.dataset && target.dataset.action;
  if (!action) return;

  if (action === 'set-medium') {
    appState.progress.medium = target.value === 'HI' ? 'HI' : 'EN';
    persistAndRender();
    return;
  }
  if (action === 'analysis-paper') {
    appState.analysis.paperFilter = target.value;
    render();
    return;
  }
  if (action === 'analysis-section') {
    appState.analysis.sectionFilter = target.value;
    render();
    return;
  }
  if (action === 'analysis-diff') {
    appState.analysis.diffFilter = target.value;
    render();
    return;
  }
  if (action === 'analysis-flagged') {
    appState.analysis.flaggedOnly = target.checked;
    render();
    return;
  }
  if (action === 'analysis-bihar') {
    appState.analysis.biharOnly = target.checked;
    render();
    return;
  }
  if (action === 'analysis-ca') {
    appState.analysis.caOnly = target.checked;
    render();
    return;
  }
  if (action === 'toggle-weak') {
    const topic = target.dataset.topic;
    const list = appState.progress.weakTopics;
    appState.progress.weakTopics = list.includes(topic)
      ? list.filter((t) => t !== topic)
      : [...list, topic];
    persistAndRender();
    return;
  }
  if (action === 'toggle-mastered') {
    const topic = target.dataset.topic;
    const list = appState.progress.masteredTopics;
    appState.progress.masteredTopics = list.includes(topic)
      ? list.filter((t) => t !== topic)
      : [...list, topic];
    persistAndRender();
    return;
  }
  if (action === 'toggle-strategy') {
    const id = target.dataset.id;
    const list = appState.progress.checklistDone;
    appState.progress.checklistDone = list.includes(id)
      ? list.filter((x) => x !== id)
      : [...list, id];
    persistAndRender();
    return;
  }
  if (action === 'plan-week') {
    appState.plan.selectedWeek = target.value === 'ALL' ? 'ALL' : Number(target.value);
    render();
    return;
  }
});

rootEl.addEventListener('input', (e) => {
  const target = e.target;
  const action = target.dataset && target.dataset.action;
  if (!action) return;

  if (action === 'analysis-search') {
    const pos = target.selectionStart || 0;
    appState.analysis.search = target.value;
    appState.analysis.visibleLimit = 60;
    render();
    const input = rootEl.querySelector('[data-action="analysis-search"]');
    if (input) {
      input.focus();
      input.setSelectionRange(pos, pos);
    }
    return;
  }
  if (action === 'ev-range') {
    appState.plan.eliminated = Number(target.value);
    render();
    return;
  }
  if (action === 'save-day-note-input') {
    const day = Number(target.dataset.day);
    appState.progress.dayNotes[day] = target.value;
    saveProgress(appState.progress);
    return;
  }
});

rootEl.addEventListener('focusout', (e) => {
  const target = e.target;
  if (target.dataset && target.dataset.action === 'save-day-note-input') {
    appState.plan.editingNoteDay = null;
    persistAndRender();
  }
});

rootEl.addEventListener('keydown', (e) => {
  const target = e.target;
  if (target.dataset && target.dataset.action === 'save-day-note-input' && e.key === 'Enter') {
    e.preventDefault();
    appState.plan.editingNoteDay = null;
    persistAndRender();
  }
});

rootEl.addEventListener('submit', (e) => {
  const form = e.target;
  if (!form || form.dataset.action !== 'add-error-form') return;
  e.preventDefault();
  const fd = new FormData(form);
  const note = String(fd.get('note') || '').trim();
  if (!note) return;
  const entry = {
    id: `ERR-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: new Date().toISOString().slice(0, 10),
    sourceTest: String(fd.get('source') || 'Self Study').trim() || 'Self Study',
    topic: String(fd.get('topic') || 'General').trim() || 'General',
    errorType: String(fd.get('errorType') || 'Concept Gap'),
    note,
  };
  appState.progress.errorLog = [entry, ...appState.progress.errorLog];
  appState.plan.errNote = '';
  persistAndRender();
});

// Boot application
render();
