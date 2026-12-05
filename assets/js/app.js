import {
  TRACK_CONFIGS,
  generateExamPacket,
  generatePracticePacket,
  generateSavedPracticePacket,
  evaluateExamResults,
  analyzeTimePacing,
  canSaveQuestion,
  getSavedQuestionsCount,
  isQuestionSaved,
  toggleBookmarkQuestion,
  recordMissedQuestions,
  recordSavedDrillResult,
  removeSavedQuestion,
  clearSavedQuestions,
  markSessionActive,
  checkAndClearInterruptedSession
} from './engine.js';
import { BEDAH_SOAL_DATA } from './bedah-soal.js';

// =========================================================================
// DOM REFERENCES
// =========================================================================
const viewLanding = document.getElementById('view-landing');
const viewExam = document.getElementById('view-exam');
const viewResult = document.getElementById('view-result');
const viewBedah = document.getElementById('view-bedah');
const viewPractice = document.getElementById('view-practice');

// Landing filter, Riwayat & Bedah Soal
const btnMobileNav = document.getElementById('btn-mobile-nav');
const mainNav = document.getElementById('main-nav');
const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
const materiCards = document.querySelectorAll('.materi-card[data-category]');
const materiExpandWrap = document.getElementById('materi-expand-wrap');
const btnMateriExpand = document.getElementById('btn-materi-expand');
const riwayatSection = document.getElementById('riwayat-section');
const riwayatTbody = document.getElementById('riwayat-tbody');
const btnClearHistory = document.getElementById('btn-clear-history');

const bedahFilterPills = document.querySelectorAll('.filter-pill[data-bedah-filter]');
const bedahTopicSelect = document.getElementById('bedah-topic-select');
const bedahStage = document.getElementById('bedah-stage');
const bedahQuestionCard = document.getElementById('bedah-question-card');
const bedahDetailExplanation = document.getElementById('bedah-detail-explanation');
const bedahArrowSvg = document.getElementById('bedah-arrow-svg');
const bedahArrowShadow = document.getElementById('bedah-arrow-shadow');
const bedahArrowBody = document.getElementById('bedah-arrow-body');
const bedahArrowShine = document.getElementById('bedah-arrow-shine');
const bedahArrowMotion = document.getElementById('bedah-arrow-motion');
const bedahCalloutPopup = document.getElementById('bedah-callout-popup');
const bedahCalloutStep = document.getElementById('bedah-callout-step');
const bedahCalloutTitle = document.getElementById('bedah-callout-title');
const bedahCalloutText = document.getElementById('bedah-callout-text');
const btnBedahPopupClose = document.getElementById('btn-bedah-popup-close');
const btnBedahStepPrev = document.getElementById('btn-bedah-step-prev');
const btnBedahStepNext = document.getElementById('btn-bedah-step-next');
const btnBedahReplay = document.getElementById('btn-bedah-replay');
const btnBedahPrev = document.getElementById('btn-bedah-prev');
const btnBedahNext = document.getElementById('btn-bedah-next');

// Practice Mode
const practiceSetup = document.getElementById('practice-setup');
const practiceWorkspace = document.getElementById('practice-workspace');
const practiceSummary = document.getElementById('practice-summary');
const practiceCatBtns = document.querySelectorAll('[data-practice-cat]');
const practiceCountBtns = document.querySelectorAll('[data-practice-count]');
const practiceInstantCheck = document.getElementById('practice-instant-feedback');
const btnStartPractice = document.getElementById('btn-start-practice');
const btnFinishPractice = document.getElementById('btn-finish-practice');
const btnPracticeAgain = document.getElementById('btn-practice-again');
const practiceProgressText = document.getElementById('practice-progress-text');
const practiceProgressFill = document.getElementById('practice-progress-fill');
const practiceQTag = document.getElementById('practice-q-tag');
const practiceQSubtopic = document.getElementById('practice-q-subtopic');
const practiceQPrompt = document.getElementById('practice-q-prompt');
const practiceQStimulus = document.getElementById('practice-q-stimulus');
const practiceOptionsList = document.getElementById('practice-options-list');
const practiceFeedback = document.getElementById('practice-feedback');
const btnPracticePrev = document.getElementById('btn-practice-prev');
const btnPracticeNext = document.getElementById('btn-practice-next');
const practiceSummaryStats = document.getElementById('practice-summary-stats');
const practiceSummaryNote = document.getElementById('practice-summary-note');
const savedCountChip = document.getElementById('saved-count-chip');
const btnPracticeCountAll = document.getElementById('btn-practice-count-all');
const savedBankBar = document.getElementById('saved-bank-bar');
const savedBankInfo = document.getElementById('saved-bank-info');
const btnClearSavedBank = document.getElementById('btn-clear-saved-bank');
const btnPracticeBookmark = document.getElementById('btn-practice-bookmark');
const btnPracticeMaster = document.getElementById('btn-practice-master');

// Modals
const modalStart = document.getElementById('modal-start-rules');
const startExamForm = document.getElementById('start-exam-form');
const inputParticipantName = document.getElementById('participant-name');
const selectFormationTrack = document.getElementById('formation-track');
const btnCancelStart = document.getElementById('btn-cancel-start');

const modalViolation = document.getElementById('modal-violation');
const violationBadge = document.getElementById('violation-badge');
const violationTitle = document.getElementById('violation-title');
const violationMessage = document.getElementById('violation-message');
const btnAckViolation = document.getElementById('btn-ack-violation');

const modalDisqualified = document.getElementById('modal-disqualified');
const btnCloseDisq = document.getElementById('btn-close-disq');

const modalFullscreenPrompt = document.getElementById('modal-fullscreen-prompt');
const btnReenterFs = document.getElementById('btn-reenter-fs');

const modalFinish = document.getElementById('modal-finish');
const finishNoteEl = document.getElementById('finish-note');
const btnCancelFinish = document.getElementById('btn-cancel-finish');
const btnJumpEmpty = document.getElementById('btn-jump-empty');
const btnConfirmFinish = document.getElementById('btn-confirm-finish');

// Exam UI
const examTimerBox = document.getElementById('exam-timer-box');
const examTimerEl = document.getElementById('exam-timer');

const countAnsweredEl = document.getElementById('count-answered');
const countRaguEl = document.getElementById('count-ragu');
const countEmptyEl = document.getElementById('count-empty');
const questionPaletteEl = document.getElementById('question-palette');
const btnTogglePalette = document.getElementById('btn-toggle-palette');

const qPromptEl = document.getElementById('q-prompt');
const qStimulusEl = document.getElementById('q-stimulus');
const optionsListEl = document.getElementById('options-list');

const btnPrevQ = document.getElementById('btn-prev-q');
const btnNextQ = document.getElementById('btn-next-q');
const btnToggleRagu = document.getElementById('btn-toggle-ragu');
const btnClearAnswer = document.getElementById('btn-clear-answer');

// Result UI
const btnDownloadPng = document.getElementById('btn-download-png');
const btnPrintPdf = document.getElementById('btn-print-pdf');
const btnRetryTest = document.getElementById('btn-retry-test');
const btnBackHome = document.getElementById('btn-back-home');
const reviewFilters = document.querySelectorAll('[data-review-filter]');
const reviewListEl = document.getElementById('review-list');
const reviewSearchInput = document.getElementById('review-search-input');
const btnSaveAllWrong = document.getElementById('btn-save-all-wrong');
const reviewPaginationTop = document.getElementById('review-pagination-top');
const reviewPaginationBottom = document.getElementById('review-pagination-bottom');
const weaknessFilters = document.querySelectorAll('[data-weakness-filter]');
const weaknessSummaryEl = document.getElementById('res-weakness-summary');
const weaknessCardsEl = document.getElementById('res-weakness-cards');
const resPacingSection = document.getElementById('res-pacing-section');
const resPacingSubtitle = document.getElementById('res-pacing-subtitle');
const resPacingOverallBadge = document.getElementById('res-pacing-overall-badge');
const resPacingGrid = document.getElementById('res-pacing-grid');
const resPacingFooter = document.getElementById('res-pacing-footer');
const btnDrillSavedResult = document.getElementById('btn-drill-saved-result');
const resSavedCountEl = document.getElementById('res-saved-count');

// =========================================================================
// APPLICATION STATE
// =========================================================================
const state = {
  examActive: false,
  participantName: '',
  trackId: 'umum',
  questions: [],
  currentIndex: 0,
  answers: new Map(),   // questionNumber -> 'A'|'B'|'C'|'D'|'E'
  raguSet: new Set(),   // Set<questionNumber>
  questionTimeMs: new Map(), // questionNumber -> accumulated active ms
  questionVisitStartTs: null,
  timingPaused: false,
  remainingSeconds: 0,
  totalAllocatedSeconds: 0,
  timerIntervalId: null,
  violations: 0,
  lastViolationTs: 0,
  graceUntilTs: 0,
  lastResult: null,
  lastCompletedMeta: null,
  activeReviewFilter: 'all',
  reviewSearchQuery: '',
  reviewPage: 1,
  activeWeaknessFilter: 'weak',
  bedahFilter: 'all',
  bedahSelectedId: BEDAH_SOAL_DATA[0]?.id || '',
  bedahSelectedAnswers: new Map()
};

// Bersihkan sesi yang terputus akibat tutup tab/refresh agar soal selalu diacak ulang
checkAndClearInterruptedSession();

// =========================================================================
// CUSTOM SELECT FALLBACK (Bila browser belum mendukung appearance: base-select)
// =========================================================================
function initFormationDropdownFallback() {
  if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('appearance', 'base-select')) {
    return;
  }

  const wrap = document.getElementById('formation-select-wrap');
  const nativeSelect = selectFormationTrack;
  if (!wrap || !nativeSelect) return;

  nativeSelect.classList.add('visually-hidden');
  nativeSelect.tabIndex = -1;

  const items = [
    {
      value: 'umum',
      title: 'Kebutuhan Umum',
      meta: '100 Menit'
    },
    {
      value: 'cumlaude',
      title: 'Cum Laude & Diaspora',
      meta: '100 Menit'
    },
    {
      value: 'disabilitas_umum',
      title: 'Disabilitas & Putra/Putri Papua',
      meta: '100 Menit'
    },
    {
      value: 'disabilitas_netra',
      title: 'Disabilitas Sensorik Netra',
      meta: '130 Menit'
    }
  ];

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'custom-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const triggerText = document.createElement('span');
  triggerText.className = 'opt-content';

  const chevronSvg = `
    <svg class="custom-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  trigger.append(triggerText);
  trigger.insertAdjacentHTML('beforeend', chevronSvg);

  const menu = document.createElement('div');
  menu.className = 'custom-select-menu';
  menu.setAttribute('role', 'listbox');
  menu.hidden = true;

  const checkSvg = `
    <svg class="custom-select-check" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  function syncUI() {
    const active = items.find((i) => i.value === nativeSelect.value) || items[0];
    triggerText.innerHTML = `<span class="opt-title">${active.title}</span><span class="opt-meta">${active.meta}</span>`;
    menu.querySelectorAll('.custom-select-option').forEach((btn) => {
      const selected = btn.dataset.value === active.value;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', String(selected));
    });
  }

  function setOpen(open) {
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  items.forEach((item) => {
    const optBtn = document.createElement('button');
    optBtn.type = 'button';
    optBtn.className = 'custom-select-option';
    optBtn.dataset.value = item.value;
    optBtn.setAttribute('role', 'option');
    optBtn.innerHTML = `<span class="opt-content"><span class="opt-title">${item.title}</span><span class="opt-meta">${item.meta}</span></span>${checkSvg}`;
    optBtn.addEventListener('click', () => {
      nativeSelect.value = item.value;
      syncUI();
      setOpen(false);
      trigger.focus();
    });
    menu.appendChild(optBtn);
  });

  trigger.addEventListener('click', () => {
    setOpen(menu.hidden);
  });

  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      trigger.focus();
    }
  });

  modalStart.addEventListener('click', (e) => {
    if (!menu.hidden && !wrap.contains(e.target)) {
      setOpen(false);
    }
  });

  modalStart.addEventListener('close', () => setOpen(false));

  wrap.append(trigger, menu);
  syncUI();
}

initFormationDropdownFallback();

// =========================================================================
// VIEW SWITCHING & COMFORT PREFERENCES
// =========================================================================
const THEME_STORAGE_KEY = 'belajar_dulu_theme_v1';
const FONT_STORAGE_KEY = 'belajar_dulu_font_v1';
const HISTORY_STORAGE_KEY = 'belajar_dulu_history_v1';

const MOON_ICON_SVG =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
const SUN_ICON_SVG =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
const HAMBURGER_ICON_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
const CLOSE_MENU_ICON_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

const FONT_SCALES = ['small', 'normal', 'large'];
const FONT_LABELS = {
  small: 'Ukuran Teks: Kecil',
  normal: 'Ukuran Teks: Sedang',
  large: 'Ukuran Teks: Besar'
};

function buildFontIconSvg(scale) {
  const level = scale === 'small' ? 1 : scale === 'large' ? 3 : 2;
  const d2Opacity = level >= 2 ? '1' : '0.28';
  const d3Opacity = level >= 3 ? '1' : '0.28';
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 16L7.5 6L11.5 16"></path><path d="M5 13H10"></path><path d="M15.2 12.2a2.3 2.3 0 0 1 4.6 0V16"></path><path d="M19.8 13.2h-2.5a1.6 1.6 0 0 0 0 3.1h2.5"></path><circle cx="8" cy="20.5" r="1.25" fill="currentColor" stroke="none"></circle><circle cx="12" cy="20.5" r="1.25" fill="currentColor" stroke="none" opacity="${d2Opacity}"></circle><circle cx="16" cy="20.5" r="1.25" fill="currentColor" stroke="none" opacity="${d3Opacity}"></circle></svg>`;
}

function applyThemePreference(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  const iconSvg = isDark ? SUN_ICON_SVG : MOON_ICON_SVG;
  const textLabel = isDark ? 'Mode Terang' : 'Mode Gelap';
  document.querySelectorAll('.js-toggle-theme').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    btn.setAttribute('title', textLabel);
    if (btn.classList.contains('btn-icon')) {
      btn.innerHTML = iconSvg;
    } else {
      btn.innerHTML = `${iconSvg}<span>${textLabel}</span>`;
    }
  });
}

function applyFontPreference(scale) {
  const validScale = FONT_SCALES.includes(scale) ? scale : 'normal';
  document.documentElement.dataset.fontScale = validScale;
  const label = FONT_LABELS[validScale];
  const iconHtml = buildFontIconSvg(validScale);
  document.querySelectorAll('.js-toggle-font').forEach((btn) => {
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    if (btn.classList.contains('btn-icon')) {
      btn.innerHTML = iconHtml;
    } else {
      btn.innerHTML = `${iconHtml}<span>${label}</span>`;
    }
  });
}

try {
  applyThemePreference(localStorage.getItem(THEME_STORAGE_KEY) || 'light');
  applyFontPreference(localStorage.getItem(FONT_STORAGE_KEY) || 'normal');
} catch {
  applyThemePreference('light');
  applyFontPreference('normal');
}

document.querySelectorAll('.js-toggle-theme').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyThemePreference(next);
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
  });
});

document.querySelectorAll('.js-toggle-font').forEach((btn) => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.dataset.fontScale || 'normal';
    const next = FONT_SCALES[(FONT_SCALES.indexOf(current) + 1) % FONT_SCALES.length];
    applyFontPreference(next);
    try { localStorage.setItem(FONT_STORAGE_KEY, next); } catch {}
    if (viewBedah && !viewBedah.hidden) {
      requestAnimationFrame(positionBedahCallout);
    }
  });
});

function switchView(target) {
  closeAllMobileNavs();
  const spotlightBackdrop = document.getElementById('bedah-spotlight-backdrop');
  if (spotlightBackdrop && target !== 'bedah') {
    spotlightBackdrop.hidden = true;
  }
  viewLanding.hidden = target !== 'landing';
  viewExam.hidden = target !== 'exam';
  viewResult.hidden = target !== 'result';
  if (viewBedah) viewBedah.hidden = target !== 'bedah';
  if (viewPractice) viewPractice.hidden = target !== 'practice';
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (target === 'bedah') {
    requestAnimationFrame(() => positionBedahCallout());
  } else if (target === 'landing') {
    requestAnimationFrame(() => positionPromoArrow());
  }
}

const bedahMainNav = document.getElementById('bedah-main-nav');
const btnBedahMobileNav = document.getElementById('btn-bedah-mobile-nav');
const practiceMainNav = document.getElementById('practice-main-nav');
const btnPracticeMobileNav = document.getElementById('btn-practice-mobile-nav');
const examMobileMenu = document.getElementById('exam-mobile-menu');
const btnExamMobileNav = document.getElementById('btn-exam-mobile-nav');

const MOBILE_NAV_PAIRS = [
  { btn: btnMobileNav, nav: mainNav },
  { btn: btnBedahMobileNav, nav: bedahMainNav },
  { btn: btnPracticeMobileNav, nav: practiceMainNav },
  { btn: btnExamMobileNav, nav: examMobileMenu }
];

function syncHamburgerButton(btn, isOpen) {
  if (!btn) return;
  btn.setAttribute('aria-expanded', String(isOpen));
  btn.innerHTML = isOpen ? CLOSE_MENU_ICON_SVG : HAMBURGER_ICON_SVG;
}

function closeAllNavDropdowns(exceptDropdown = null) {
  document.querySelectorAll('.nav-dropdown').forEach((dd) => {
    if (dd === exceptDropdown) return;
    dd.classList.remove('is-open');
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    const menu = dd.querySelector('.nav-dropdown-menu');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  });
}

document.querySelectorAll('.nav-dropdown').forEach((dd) => {
  const trigger = dd.querySelector('.nav-dropdown-trigger');
  const menu = dd.querySelector('.nav-dropdown-menu');
  if (!trigger || !menu) return;

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = menu.hidden;
    closeAllNavDropdowns(willOpen ? dd : null);
    dd.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
    menu.hidden = !willOpen;
  });

  menu.querySelectorAll('.nav-dropdown-item').forEach((item) => {
    item.addEventListener('click', () => {
      closeAllNavDropdowns();
      closeAllMobileNavs();
    });
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-dropdown')) {
    closeAllNavDropdowns();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllNavDropdowns();
  }
});

function closeAllMobileNavs() {
  closeAllNavDropdowns();
  MOBILE_NAV_PAIRS.forEach(({ btn, nav }) => {
    if (nav) nav.classList.remove('is-open');
    syncHamburgerButton(btn, false);
  });
}

MOBILE_NAV_PAIRS.forEach(({ btn, nav }) => {
  if (!btn || !nav) return;
  syncHamburgerButton(btn, false);
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    syncHamburgerButton(btn, isOpen);
  });
  nav.querySelectorAll('a, .nav-mobile-cta').forEach((el) => {
    el.addEventListener('click', () => {
      nav.classList.remove('is-open');
      syncHamburgerButton(btn, false);
    });
  });
});

document.querySelectorAll('.js-open-bedah').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    closeAllMobileNavs();
    bedahPopupOpen = true;
    bedahStepIndex = 0;
    renderBedahPage();
    switchView('bedah');
  });
});

document.querySelectorAll('.js-landing-jump').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    closeAllMobileNavs();
    const targetSelector = el.dataset.jump || el.getAttribute('href') || '#top';
    switchView('landing');
    if (targetSelector && targetSelector !== '#top') {
      requestAnimationFrame(() => {
        const sectionEl = document.querySelector(targetSelector);
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  });
});

document.querySelectorAll('.js-open-practice').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    resetPracticeToSetup();
    switchView('practice');
  });
});

document.querySelectorAll('.js-back-home').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    practiceState.active = false;
    switchView('landing');
  });
});

// =========================================================================
// LANDING PAGE LOGIC
// =========================================================================
function positionPromoArrow() {
  const container = document.getElementById('bedah-promo-preview');
  const markEl = document.getElementById('promo-preview-mark');
  const calloutEl = document.getElementById('promo-preview-callout');
  const svg = document.getElementById('promo-arrow-svg');
  const shadowPath = document.getElementById('promo-arrow-shadow');
  const bodyPath = document.getElementById('promo-arrow-body');
  const shinePath = document.getElementById('promo-arrow-shine');
  const motionPath = document.getElementById('promo-arrow-motion');
  if (!container || !markEl || !calloutEl || !svg || !bodyPath) return;
  if (viewLanding && viewLanding.hidden) return;

  const cRect = container.getBoundingClientRect();
  if (cRect.width === 0 || cRect.height === 0) return;

  const rects = [...markEl.getClientRects()].filter((r) => r.width > 2 && r.height > 2);
  const targetRect = rects.length > 0 ? rects[rects.length - 1] : markEl.getBoundingClientRect();
  const callRect = calloutEl.getBoundingClientRect();

  const endX = Math.max(24, Math.min(cRect.width - 24, targetRect.left - cRect.left + targetRect.width * 0.5));
  const endY = targetRect.bottom - cRect.top + 5;

  const startX = Math.max(
    callRect.left - cRect.left + 28,
    Math.min(callRect.right - cRect.left - 28, callRect.left - cRect.left + callRect.width * 0.48)
  );
  const startY = callRect.top - cRect.top - 2;

  if (startY - endY < 16) return;

  const bendSign = endX >= startX ? 1 : -1;
  svg.setAttribute('width', String(cRect.width));
  svg.setAttribute('height', String(cRect.height));
  svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);

  const paths = buildComicArrowPaths(startX, startY, endX, endY, bendSign);
  bodyPath.setAttribute('d', paths.body);
  if (shadowPath) {
    shadowPath.setAttribute('d', paths.body);
    shadowPath.setAttribute('transform', 'translate(3, 4)');
  }
  if (shinePath) shinePath.setAttribute('d', paths.shine);
  if (motionPath) motionPath.setAttribute('d', paths.motion);
}

window.addEventListener('resize', () => {
  if (viewLanding && !viewLanding.hidden) {
    requestAnimationFrame(positionPromoArrow);
  }
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => requestAnimationFrame(positionPromoArrow));
}
requestAnimationFrame(positionPromoArrow);

// Navbar active section indicator (scroll spy + click sync)
function initNavbarScrollSpy() {
  if (!mainNav) return;
  const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
  if (!navLinks.length) return;

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      return el ? { id, el, link, li: link.closest('li') } : null;
    })
    .filter(Boolean);

  let clickLockUntil = 0;

  function setActiveLink(targetId) {
    sections.forEach(({ id, link, li }) => {
      const active = id === targetId;
      if (li) li.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateFromScroll() {
    if (viewLanding.hidden || Date.now() < clickLockUntil) return;

    const scrollTop = window.scrollY;
    const atBottom =
      window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24;

    if (atBottom) {
      setActiveLink(sections[sections.length - 1].id);
      return;
    }

    const offset = 140;
    let currentId = sections[0].id;
    for (const sec of sections) {
      if (sec.id === 'top') continue;
      const top = sec.el.getBoundingClientRect().top;
      if (top <= offset) {
        currentId = sec.id;
      }
    }
    setActiveLink(currentId);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const id = href.slice(1);
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      e.preventDefault();
      closeAllMobileNavs();
      clickLockUntil = Date.now() + 750;
      setActiveLink(id);

      requestAnimationFrame(() => {
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (history.replaceState) {
          history.replaceState(null, '', `#${id}`);
        }
      });
    });
  });

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateFromScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateFromScroll();
}

initNavbarScrollSpy();

if (btnTogglePalette && questionPaletteEl) {
  btnTogglePalette.addEventListener('click', () => {
    const isCollapsed = questionPaletteEl.classList.toggle('is-collapsed');
    btnTogglePalette.setAttribute('aria-expanded', String(!isCollapsed));
    btnTogglePalette.textContent = isCollapsed ? 'Tampilkan' : 'Sembunyikan';
  });
}

const MAX_MATERI_COLLAPSED = 4;
let activeMateriFilter = 'all';
let isMateriExpanded = false;

function renderMateriGrid() {
  const matching = [];
  materiCards.forEach((card) => {
    const match = activeMateriFilter === 'all' || card.dataset.category === activeMateriFilter;
    if (match) matching.push(card);
    card.hidden = true;
  });

  const limit = isMateriExpanded ? matching.length : MAX_MATERI_COLLAPSED;
  matching.forEach((card, idx) => {
    card.hidden = idx >= limit;
  });

  if (materiExpandWrap && btnMateriExpand) {
    const needsToggle = matching.length > MAX_MATERI_COLLAPSED;
    materiExpandWrap.hidden = !needsToggle;
    btnMateriExpand.setAttribute('aria-expanded', String(isMateriExpanded));
    btnMateriExpand.classList.toggle('is-expanded', isMateriExpanded);
    const labelEl = btnMateriExpand.querySelector('.materi-expand-label');
    if (labelEl) {
      labelEl.textContent = isMateriExpanded ? 'Tampilkan lebih sedikit' : 'Selengkapnya';
    }
  }
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    activeMateriFilter = pill.dataset.filter || 'all';
    isMateriExpanded = false;
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderMateriGrid();
  });
});

if (btnMateriExpand) {
  btnMateriExpand.addEventListener('click', () => {
    isMateriExpanded = !isMateriExpanded;
    renderMateriGrid();
  });
}

renderMateriGrid();

// =========================================================================
// RIWAYAT TRY OUT RINGKAS (localStorage)
// =========================================================================
function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistoryEntry(evaluation) {
  try {
    const history = loadHistory();
    const shortDate = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    history.unshift({
      date: shortDate,
      trackLabel: evaluation.track.label,
      twk: evaluation.stats.TWK.score,
      tiu: evaluation.stats.TIU.score,
      tkp: evaluation.stats.TKP.score,
      total: evaluation.totalScore,
      passed: Boolean(evaluation.passed)
    });
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 15)));
    renderHistorySection();
  } catch {
    // Ignore storage quota errors
  }
}

function renderHistorySection() {
  if (!riwayatSection || !riwayatTbody) return;
  const history = loadHistory();
  if (history.length === 0) {
    riwayatSection.hidden = true;
    return;
  }

  const frag = document.createDocumentFragment();
  history.slice(0, 5).forEach((row) => {
    const tr = document.createElement('tr');

    const tdDate = document.createElement('td');
    tdDate.textContent = row.date;

    const tdTrack = document.createElement('td');
    tdTrack.textContent = row.trackLabel;

    const tdTwk = document.createElement('td');
    tdTwk.textContent = String(row.twk);

    const tdTiu = document.createElement('td');
    tdTiu.textContent = String(row.tiu);

    const tdTkp = document.createElement('td');
    tdTkp.textContent = String(row.tkp);

    const tdTotal = document.createElement('td');
    const totalStrong = document.createElement('strong');
    totalStrong.textContent = String(row.total);
    tdTotal.appendChild(totalStrong);

    const tdStatus = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `status-badge ${row.passed ? 'is-pass' : 'is-fail'}`;
    badge.textContent = row.passed ? 'Lulus' : 'Belum Lulus';
    tdStatus.appendChild(badge);

    tr.append(tdDate, tdTrack, tdTwk, tdTiu, tdTkp, tdTotal, tdStatus);
    frag.appendChild(tr);
  });

  riwayatTbody.replaceChildren(frag);
  riwayatSection.hidden = false;
}

if (btnClearHistory) {
  btnClearHistory.addEventListener('click', () => {
    try { localStorage.removeItem(HISTORY_STORAGE_KEY); } catch {}
    renderHistorySection();
  });
}

renderHistorySection();

// =========================================================================
// BEDAH SOAL INTERAKTIF (#view-bedah)
// =========================================================================
let bedahStepIndex = 0;
let bedahPopupOpen = true;

function getFilteredBedahItems() {
  if (state.bedahFilter === 'all') return BEDAH_SOAL_DATA;
  return BEDAH_SOAL_DATA.filter((item) => item.category === state.bedahFilter);
}

function getActiveBedahItem() {
  const visibleItems = getFilteredBedahItems();
  if (visibleItems.length === 0) return BEDAH_SOAL_DATA[0];
  if (!visibleItems.some((item) => item.id === state.bedahSelectedId)) {
    state.bedahSelectedId = visibleItems[0].id;
  }
  return visibleItems.find((item) => item.id === state.bedahSelectedId) || visibleItems[0];
}

function buildHighlightedPrompt(promptText, guidedSteps) {
  const frag = document.createDocumentFragment();
  const promptSteps = (guidedSteps || [])
    .map((step, idx) => ({ step, idx }))
    .filter(({ step }) => step.targetType === 'prompt' && step.phrase);

  if (promptSteps.length === 0) {
    frag.appendChild(document.createTextNode(promptText));
    return frag;
  }

  // Match non-overlapping phrases in order of appearance
  const matches = [];
  promptSteps.forEach(({ step, idx }) => {
    const start = promptText.indexOf(step.phrase);
    if (start !== -1) {
      matches.push({ start, end: start + step.phrase.length, idx, phrase: step.phrase });
    }
  });
  matches.sort((a, b) => a.start - b.start);

  let cursor = 0;
  matches.forEach((m) => {
    if (m.start < cursor) return;
    if (m.start > cursor) {
      frag.appendChild(document.createTextNode(promptText.slice(cursor, m.start)));
    }
    const mark = document.createElement('mark');
    mark.className = 'bedah-hl';
    mark.dataset.hl = `step-${m.idx}`;
    mark.textContent = m.phrase;
    frag.appendChild(mark);
    cursor = m.end;
  });

  if (cursor < promptText.length) {
    frag.appendChild(document.createTextNode(promptText.slice(cursor)));
  }
  return frag;
}

function populateBedahSelector() {
  if (!bedahTopicSelect) return;
  const visibleItems = getFilteredBedahItems();
  const frag = document.createDocumentFragment();
  visibleItems.forEach((item) => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = `${item.category} - ${item.title}`;
    opt.selected = item.id === state.bedahSelectedId;
    frag.appendChild(opt);
  });
  bedahTopicSelect.replaceChildren(frag);
}

function renderBedahPage() {
  if (!bedahQuestionCard || !bedahDetailExplanation) return;
  const visibleItems = getFilteredBedahItems();
  const item = getActiveBedahItem();
  if (!item) return;

  populateBedahSelector();

  const pickedLetter = state.bedahSelectedAnswers.get(item.id) || null;
  const hasPicked = Boolean(pickedLetter);
  const isTkp = item.category === 'TKP';

  // 1. Render Question Stage Card (1 Soal per Halaman)
  const head = document.createElement('div');
  head.className = 'bedah-detail-head';

  const badgesRow = document.createElement('div');
  badgesRow.className = 'bedah-head-badges';
  const catTag = document.createElement('span');
  catTag.className = `tag tag-${item.category.toLowerCase()}`;
  catTag.textContent = item.category;
  const focusPill = document.createElement('span');
  focusPill.className = 'bedah-focus-pill';
  focusPill.textContent = item.focusTag;
  badgesRow.append(catTag, focusPill);

  const titleEl = document.createElement('h2');
  titleEl.textContent = item.title;
  head.append(badgesRow, titleEl);

  const questionBox = document.createElement('div');
  questionBox.className = 'bedah-question-box';

  const kicker = document.createElement('span');
  kicker.className = 'bedah-box-kicker';
  kicker.textContent = 'Klik opsi untuk mencoba menjawab, atau ikuti panduan sorotan';
  questionBox.append(kicker);

  if (item.stimulusHtml) {
    const stimDiv = document.createElement('div');
    stimDiv.className = 'q-stimulus bedah-stimulus-target';
    stimDiv.dataset.hl = 'stimulus';
    stimDiv.innerHTML = item.stimulusHtml;
    questionBox.append(stimDiv);
  }

  const promptEl = document.createElement('p');
  promptEl.className = 'bedah-question-prompt';
  promptEl.appendChild(buildHighlightedPrompt(item.prompt, item.guidedSteps));
  questionBox.append(promptEl);

  const optionsList = document.createElement('div');
  const isFiguralOpts = Boolean(item.isFiguralOptions || item.options.some((o) => o.html));
  optionsList.className = isFiguralOpts ? 'bedah-options-list is-figural-options' : 'bedah-options-list';

  item.options.forEach((opt) => {
    const optBtn = document.createElement('button');
    optBtn.type = 'button';
    optBtn.className = isFiguralOpts ? 'bedah-opt-btn is-figural-opt' : 'bedah-opt-btn';
    optBtn.dataset.hl = `option-${opt.letter}`;
    if (isFiguralOpts && opt.text) {
      optBtn.setAttribute('aria-label', `Opsi ${opt.letter}: ${opt.text}`);
      optBtn.title = opt.text;
    }

    if (hasPicked) {
      if (isTkp) {
        if (opt.score === 5) optBtn.classList.add('is-correct');
        else if (opt.letter === pickedLetter) optBtn.classList.add('is-partial');
      } else {
        if (opt.letter === item.correctLetter) optBtn.classList.add('is-correct');
        else if (opt.letter === pickedLetter) optBtn.classList.add('is-wrong');
      }
    }

    const letterEl = document.createElement('span');
    letterEl.className = 'bedah-opt-letter';
    letterEl.textContent = opt.letter;

    if (opt.html) {
      const figEl = document.createElement('span');
      figEl.className = 'bedah-opt-figural';
      figEl.innerHTML = opt.html;
      optBtn.append(letterEl, figEl);
    } else {
      const textEl = document.createElement('span');
      textEl.textContent = opt.text;
      optBtn.append(letterEl, textEl);
    }

    if (hasPicked) {
      if (isTkp) {
        const scoreTag = document.createElement('span');
        scoreTag.className = 'bedah-opt-score';
        scoreTag.textContent = `${opt.score} poin`;
        optBtn.append(scoreTag);
      } else if (opt.letter === item.correctLetter) {
        const scoreTag = document.createElement('span');
        scoreTag.className = 'bedah-opt-score';
        scoreTag.textContent = 'Kunci (+5)';
        optBtn.append(scoreTag);
      }
    }

    optBtn.addEventListener('click', () => {
      state.bedahSelectedAnswers.set(item.id, opt.letter);
      renderBedahPage();
    });

    optionsList.append(optBtn);
  });

  questionBox.append(optionsList);

  if (hasPicked) {
    const chosenOpt = item.options.find((o) => o.letter === pickedLetter);
    const feedbackEl = document.createElement('p');
    feedbackEl.className = 'bedah-try-feedback';
    if (isTkp && chosenOpt) {
      if (chosenOpt.score === 5) {
        feedbackEl.classList.add('is-good');
        feedbackEl.textContent = `Pilihan ${pickedLetter} meraih nilai tertinggi (+5 poin).`;
      } else {
        feedbackEl.classList.add('is-mid');
        feedbackEl.textContent = `Pilihan ${pickedLetter} bernilai +${chosenOpt.score} poin. Poin tertinggi (5) adalah ${item.correctLetter}.`;
      }
    } else if (pickedLetter === item.correctLetter) {
      feedbackEl.classList.add('is-good');
      feedbackEl.textContent = `Tepat! Jawaban ${pickedLetter} benar (+5 poin).`;
    } else {
      feedbackEl.classList.add('is-warn');
      feedbackEl.textContent = `Pilihan ${pickedLetter} belum tepat. Kunci jawaban adalah ${item.correctLetter}.`;
    }
    questionBox.append(feedbackEl);
  }

  bedahQuestionCard.replaceChildren(head, questionBox);

  // 2. Render Detailed Explanation Card Below
  const breakdownGrid = document.createElement('div');
  breakdownGrid.className = 'bedah-breakdown-grid';

  const intentBox = document.createElement('section');
  intentBox.className = 'bedah-analysis-box is-intent';
  const intentTitle = document.createElement('h4');
  intentTitle.textContent = 'Maksud & Inti Soal';
  const intentText = document.createElement('p');
  intentText.textContent = item.maksudSoal;
  intentBox.append(intentTitle, intentText);

  const tipsBox = document.createElement('section');
  tipsBox.className = 'bedah-analysis-box is-tips';
  const tipsTitle = document.createElement('h4');
  tipsTitle.textContent = 'Tips & Trik (Klik untuk sorot langkah)';
  const tipsList = document.createElement('ul');
  tipsList.className = 'bedah-tips-list';
  (item.guidedSteps || []).forEach((step, idx) => {
    const li = document.createElement('li');
    const stepBtn = document.createElement('button');
    stepBtn.type = 'button';
    stepBtn.className = 'bedah-tip-jump';
    stepBtn.textContent = `${step.title}: ${step.text}`;
    stepBtn.addEventListener('click', () => {
      bedahStepIndex = idx;
      bedahPopupOpen = true;
      positionBedahCallout();
    });
    li.appendChild(stepBtn);
    tipsList.append(li);
  });
  tipsBox.append(tipsTitle, tipsList);

  breakdownGrid.append(intentBox, tipsBox);

  const keyBox = document.createElement('section');
  keyBox.className = 'bedah-analysis-box is-key';
  const keyTitle = document.createElement('h4');
  keyTitle.textContent = isTkp
    ? `Pembahasan Lengkap & Kunci Poin Tertinggi (Opsi ${item.correctLetter} - 5 Poin)`
    : `Pembahasan Lengkap & Kunci Jawaban (Opsi ${item.correctLetter})`;
  const keyText = document.createElement('p');
  keyText.textContent = item.pembahasan;
  keyBox.append(keyTitle, keyText);

  bedahDetailExplanation.replaceChildren(breakdownGrid, keyBox);

  if (btnBedahPrev) btnBedahPrev.disabled = visibleItems.length <= 1;
  if (btnBedahNext) btnBedahNext.disabled = visibleItems.length <= 1;

  requestAnimationFrame(positionBedahCallout);
}

function getTargetElementForStep(item, step, stepIdx) {
  if (!bedahQuestionCard || !step) return null;
  if (step.targetType === 'stimulus') {
    return bedahQuestionCard.querySelector('[data-hl="stimulus"]');
  }
  if (step.targetType === 'option' && step.letter) {
    return bedahQuestionCard.querySelector(`[data-hl="option-${step.letter}"]`);
  }
  if (step.targetType === 'prompt') {
    return bedahQuestionCard.querySelector(`[data-hl="step-${stepIdx}"]`);
  }
  return null;
}

const COMIC_VARIANTS = ['yellow', 'cyan', 'mint'];
const COMIC_ARROW_FILLS = ['#facc15', '#38bdf8', '#facc15'];

function quadPoint(p0x, p0y, cx, cy, p1x, p1y, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0x + 2 * mt * t * cx + t * t * p1x,
    y: mt * mt * p0y + 2 * mt * t * cy + t * t * p1y
  };
}

function buildComicArrowPaths(startX, startY, endX, endY, bendSign) {
  const dx = endX - startX;
  const dy = endY - startY;
  const dist = Math.max(36, Math.hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  // Consistent left-hand normal for shaft thickness
  const mnX = -uy;
  const mnY = ux;

  // Curve control point bowed gently toward bendSign side
  const bow = Math.min(44, Math.max(22, dist * 0.3));
  const cx = (startX + endX) / 2 + mnX * bendSign * bow;
  const cy = (startY + endY) / 2 + mnY * bendSign * bow;

  // Tangent at tip (end of quadratic Bezier)
  const tx = endX - cx;
  const ty = endY - cy;
  const tLen = Math.max(1, Math.hypot(tx, ty));
  const tux = tx / tLen;
  const tuy = ty / tLen;
  const tnx = -tuy;
  const tny = tux;

  const headLen = Math.min(24, Math.max(16, dist * 0.28));
  const headHalfW = headLen * 0.68;
  const shaftHalfW = headLen * 0.3;

  const neckX = endX - tux * headLen;
  const neckY = endY - tuy * headLen;

  const nLx = neckX + tnx * shaftHalfW;
  const nLy = neckY + tny * shaftHalfW;
  const nRx = neckX - tnx * shaftHalfW;
  const nRy = neckY - tny * shaftHalfW;

  const wLx = neckX - tux * 3 + tnx * headHalfW;
  const wLy = neckY - tuy * 3 + tny * headHalfW;
  const wRx = neckX - tux * 3 - tnx * headHalfW;
  const wRy = neckY - tuy * 3 - tny * headHalfW;

  const cLx = cx + mnX * (shaftHalfW * 0.58);
  const cLy = cy + mnY * (shaftHalfW * 0.58);
  const cRx = cx - mnX * (shaftHalfW * 0.58);
  const cRy = cy - mnY * (shaftHalfW * 0.58);

  const r = (v) => Math.round(v * 10) / 10;
  const body =
    `M ${r(startX)} ${r(startY)} ` +
    `Q ${r(cLx)} ${r(cLy)} ${r(nLx)} ${r(nLy)} ` +
    `L ${r(wLx)} ${r(wLy)} L ${r(endX)} ${r(endY)} L ${r(wRx)} ${r(wRy)} ` +
    `L ${r(nRx)} ${r(nRy)} Q ${r(cRx)} ${r(cRy)} ${r(startX)} ${r(startY)} Z`;

  // Glossy inner highlight arc near convex side
  const sh1 = quadPoint(startX, startY, cx, cy, neckX, neckY, 0.35);
  const shM = quadPoint(startX, startY, cx, cy, neckX, neckY, 0.62);
  const sh2 = quadPoint(startX, startY, cx, cy, neckX, neckY, 0.86);
  const shine = `M ${r(sh1.x)} ${r(sh1.y)} Q ${r(shM.x)} ${r(shM.y)} ${r(sh2.x)} ${r(sh2.y)}`;

  // Outer comic motion accent line on convex back of curve
  const mOff = bendSign * (shaftHalfW + 6.5);
  const m1 = quadPoint(startX, startY, cx + mnX * mOff, cy + mnY * mOff, neckX, neckY, 0.16);
  const mM = quadPoint(startX, startY, cx + mnX * mOff, cy + mnY * mOff, neckX, neckY, 0.44);
  const m2 = quadPoint(startX, startY, cx + mnX * mOff, cy + mnY * mOff, neckX, neckY, 0.72);
  const motion = `M ${r(m1.x + mnX * mOff * 0.4)} ${r(m1.y + mnY * mOff * 0.4)} Q ${r(mM.x + mnX * mOff * 0.5)} ${r(mM.y + mnY * mOff * 0.5)} ${r(m2.x + mnX * mOff * 0.35)} ${r(m2.y + mnY * mOff * 0.35)}`;

  return { body, shine, motion };
}

function positionBedahCallout() {
  if (!bedahStage || !bedahCalloutPopup || !bedahArrowSvg || !bedahArrowBody) return;
  const spotlightBackdrop = document.getElementById('bedah-spotlight-backdrop');
  if (viewBedah && viewBedah.hidden) {
    if (spotlightBackdrop) spotlightBackdrop.hidden = true;
    return;
  }

  // Clear previous highlight rings
  bedahStage.querySelectorAll('.is-spotlight-target').forEach((el) => {
    el.classList.remove('is-spotlight-target');
  });

  const item = getActiveBedahItem();
  const steps = item?.guidedSteps || [];
  if (!bedahPopupOpen || steps.length === 0) {
    bedahCalloutPopup.hidden = true;
    bedahArrowSvg.style.display = 'none';
    if (spotlightBackdrop) spotlightBackdrop.hidden = true;
    return;
  }

  if (spotlightBackdrop) spotlightBackdrop.hidden = false;

  if (bedahStepIndex < 0) bedahStepIndex = 0;
  if (bedahStepIndex >= steps.length) bedahStepIndex = steps.length - 1;

  const step = steps[bedahStepIndex];
  bedahCalloutPopup.dataset.comicVariant = COMIC_VARIANTS[bedahStepIndex % COMIC_VARIANTS.length];
  bedahCalloutStep.textContent = `Langkah ${bedahStepIndex + 1} / ${steps.length}`;
  bedahCalloutTitle.textContent = step.title;
  bedahCalloutText.textContent = step.text;

  if (btnBedahStepPrev) btnBedahStepPrev.disabled = bedahStepIndex === 0;
  if (btnBedahStepNext) {
    btnBedahStepNext.textContent = bedahStepIndex === steps.length - 1 ? 'Selesai' : 'Berikutnya';
  }

  const targetEl = getTargetElementForStep(item, step, bedahStepIndex);
  bedahCalloutPopup.hidden = false;

  if (!targetEl) {
    bedahArrowSvg.style.display = 'none';
    bedahCalloutPopup.style.top = '28px';
    bedahCalloutPopup.style.left = '18px';
    return;
  }

  targetEl.classList.add('is-spotlight-target');

  const stageRect = bedahStage.getBoundingClientRect();
  const bedahHeader = viewBedah ? viewBedah.querySelector('.site-header') : null;
  const headerBottom = bedahHeader ? bedahHeader.getBoundingClientRect().bottom : 72;
  const minSafeTop = Math.max(28, headerBottom - stageRect.top + 30);

  const inlineRects = targetEl.tagName === 'MARK' ? Array.from(targetEl.getClientRects()) : [];
  const baseRect = inlineRects.length > 0 ? inlineRects[0] : targetEl.getBoundingClientRect();
  const lastRect = inlineRects.length > 0 ? inlineRects[inlineRects.length - 1] : baseRect;
  const popupRect = bedahCalloutPopup.getBoundingClientRect();

  const baseTop = baseRect.top - stageRect.top;
  const stageW = stageRect.width;
  const popupW = Math.min(popupRect.width || 340, stageW - 36);
  const popupH = popupRect.height || 185;

  const gap = stageW >= 780 ? 64 : 54;
  const canPlaceAbove = baseTop - popupH - gap >= minSafeTop;
  const placeAbove = canPlaceAbove && (stageW >= 780 || baseTop > stageRect.height * 0.48);

  // Use first line rect if popup is above, last line rect if popup is below
  const anchorRect = placeAbove ? baseRect : lastRect;
  const relTop = anchorRect.top - stageRect.top;
  const relBottom = anchorRect.bottom - stageRect.top;
  const relLeft = anchorRect.left - stageRect.left;
  const relRight = anchorRect.right - stageRect.left;
  const targetMidX = (relLeft + relRight) / 2;

  const popTop = placeAbove
    ? Math.max(minSafeTop, relTop - popupH - gap)
    : Math.max(minSafeTop, relBottom + gap);
  const popLeft = stageW >= 780
    ? Math.max(20, Math.min(stageW - popupW - 20, targetMidX - popupW / 2))
    : Math.max(18, (stageW - popupW) / 2);

  bedahCalloutPopup.style.left = `${Math.round(popLeft)}px`;
  bedahCalloutPopup.style.top = `${Math.round(popTop)}px`;

  // Draw dynamic tapered curved comic arrow from pop-up edge to the exact highlighted target
  const svgH = Math.max(stageRect.height, popTop + popupH + 28);
  bedahArrowSvg.style.display = 'block';
  bedahArrowSvg.setAttribute('viewBox', `0 0 ${Math.round(stageW)} ${Math.round(svgH)}`);
  bedahArrowSvg.style.height = `${Math.round(svgH)}px`;

  const isPopupBelow = !placeAbove;
  const popCenterX = popLeft + popupW / 2;
  // Offset startX slightly from targetMidX so the comic arrow has a dynamic sweeping angle
  const desiredOffset = targetMidX > stageW * 0.55 ? -26 : 26;
  const startX = Math.max(popLeft + 36, Math.min(popLeft + popupW - 36, popCenterX + desiredOffset));
  const startY = isPopupBelow ? popTop + 2 : popTop + popupH - 2;
  const endX = targetMidX;
  const endY = isPopupBelow ? relBottom + 4 : relTop - 4;
  const bendSign = startX <= endX ? 1 : -1;

  const { body, shine, motion } = buildComicArrowPaths(startX, startY, endX, endY, bendSign);
  const arrowFill = COMIC_ARROW_FILLS[bedahStepIndex % COMIC_ARROW_FILLS.length];

  bedahArrowBody.setAttribute('d', body);
  bedahArrowBody.setAttribute('fill', arrowFill);
  if (bedahArrowShadow) {
    bedahArrowShadow.setAttribute('d', body);
    bedahArrowShadow.setAttribute('transform', 'translate(3, 4)');
  }
  if (bedahArrowShine) bedahArrowShine.setAttribute('d', shine);
  if (bedahArrowMotion) bedahArrowMotion.setAttribute('d', motion);
}

bedahFilterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.bedahFilter = pill.dataset.bedahFilter || 'all';
    bedahFilterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    bedahStepIndex = 0;
    bedahPopupOpen = true;
    renderBedahPage();
  });
});

if (bedahTopicSelect) {
  bedahTopicSelect.addEventListener('change', () => {
    state.bedahSelectedId = bedahTopicSelect.value;
    bedahStepIndex = 0;
    bedahPopupOpen = true;
    renderBedahPage();
  });
}

if (btnBedahPrev) {
  btnBedahPrev.addEventListener('click', () => {
    const visibleItems = getFilteredBedahItems();
    if (visibleItems.length <= 1) return;
    const idx = visibleItems.findIndex((i) => i.id === state.bedahSelectedId);
    const prevIdx = (idx - 1 + visibleItems.length) % visibleItems.length;
    state.bedahSelectedId = visibleItems[prevIdx].id;
    bedahStepIndex = 0;
    bedahPopupOpen = true;
    renderBedahPage();
  });
}

if (btnBedahNext) {
  btnBedahNext.addEventListener('click', () => {
    const visibleItems = getFilteredBedahItems();
    if (visibleItems.length <= 1) return;
    const idx = visibleItems.findIndex((i) => i.id === state.bedahSelectedId);
    const nextIdx = (idx + 1) % visibleItems.length;
    state.bedahSelectedId = visibleItems[nextIdx].id;
    bedahStepIndex = 0;
    bedahPopupOpen = true;
    renderBedahPage();
  });
}

if (btnBedahPopupClose) {
  btnBedahPopupClose.addEventListener('click', () => {
    bedahPopupOpen = false;
    positionBedahCallout();
  });
}

if (btnBedahReplay) {
  btnBedahReplay.addEventListener('click', () => {
    bedahStepIndex = 0;
    bedahPopupOpen = true;
    positionBedahCallout();
  });
}

if (btnBedahStepPrev) {
  btnBedahStepPrev.addEventListener('click', () => {
    if (bedahStepIndex > 0) {
      bedahStepIndex -= 1;
      positionBedahCallout();
    }
  });
}

if (btnBedahStepNext) {
  btnBedahStepNext.addEventListener('click', () => {
    const item = getActiveBedahItem();
    const steps = item?.guidedSteps || [];
    if (bedahStepIndex < steps.length - 1) {
      bedahStepIndex += 1;
      positionBedahCallout();
    } else {
      bedahPopupOpen = false;
      positionBedahCallout();
    }
  });
}

window.addEventListener('resize', () => {
  if (viewBedah && !viewBedah.hidden && bedahPopupOpen) {
    requestAnimationFrame(positionBedahCallout);
  }
});

// =========================================================================
// MODE LATIHAN FOKUS (#view-practice)
// =========================================================================
const practiceState = {
  active: false,
  category: 'all',
  count: 10,
  instantFeedback: true,
  questions: [],
  currentIndex: 0,
  answers: new Map(),
  startTimeMs: 0
};

function syncSavedBankUI() {
  const count = getSavedQuestionsCount();
  if (savedCountChip) savedCountChip.textContent = String(count);
  if (resSavedCountEl) resSavedCountEl.textContent = String(count);
  if (btnDrillSavedResult) btnDrillSavedResult.hidden = count === 0;

  const isSavedSelected = practiceState.category === 'saved';
  if (btnPracticeCountAll) {
    btnPracticeCountAll.hidden = !isSavedSelected;
    btnPracticeCountAll.textContent = count > 0 ? `Semua (${count})` : 'Semua';
    if (!isSavedSelected && practiceState.count === 'all') {
      practiceState.count = 10;
      practiceCountBtns.forEach((b) => {
        b.classList.toggle('is-active', b.dataset.practiceCount === '10');
      });
    }
  }
  if (savedBankBar && savedBankInfo) {
    if (isSavedSelected || count > 0) {
      savedBankBar.hidden = false;
      savedBankInfo.textContent = count > 0
        ? `Tersimpan ${count} soal. Soal salah otomatis lulus setelah dijawab benar/poin 5 sebanyak 2x berturut-turut.`
        : 'Belum ada soal salah atau tersimpan. Ikuti Try Out atau klik Simpan pada soal latihan untuk mengisinya.';
    } else {
      savedBankBar.hidden = true;
    }
  }
  if (btnClearSavedBank) {
    btnClearSavedBank.hidden = count === 0;
  }
  if (btnStartPractice) {
    btnStartPractice.disabled = isSavedSelected && count === 0;
  }
}

function resetPracticeToSetup() {
  practiceState.active = false;
  if (practiceSetup) practiceSetup.hidden = false;
  if (practiceWorkspace) practiceWorkspace.hidden = true;
  if (practiceSummary) practiceSummary.hidden = true;
  syncSavedBankUI();
}

practiceCatBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    practiceState.category = btn.dataset.practiceCat || 'all';
    practiceCatBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    syncSavedBankUI();
  });
});

if (btnClearSavedBank) {
  btnClearSavedBank.addEventListener('click', () => {
    clearSavedQuestions();
    syncSavedBankUI();
  });
}

if (btnDrillSavedResult) {
  btnDrillSavedResult.addEventListener('click', () => {
    practiceState.category = 'saved';
    practiceCatBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.practiceCat === 'saved'));
    resetPracticeToSetup();
    switchView('practice');
  });
}

practiceCountBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const raw = btn.dataset.practiceCount;
    practiceState.count = raw === 'all' ? 'all' : (Number(raw) || 10);
    practiceCountBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

function renderPracticeQuestion() {
  const q = practiceState.questions[practiceState.currentIndex];
  if (!q) return;

  const total = practiceState.questions.length;
  const num = practiceState.currentIndex + 1;

  if (practiceProgressText) practiceProgressText.textContent = `Soal ${num} / ${total}`;
  if (practiceProgressFill) practiceProgressFill.style.inlineSize = `${Math.round((num / total) * 100)}%`;

  if (practiceQTag) {
    practiceQTag.className = `tag tag-${q.category.toLowerCase()}`;
    practiceQTag.textContent = q.category;
  }
  if (practiceQSubtopic) practiceQSubtopic.textContent = q.subtopic || '';
  if (practiceQPrompt) practiceQPrompt.textContent = q.prompt;

  // P1: Bookmark & Tandai Paham controls
  if (btnPracticeBookmark) {
    const saveable = canSaveQuestion(q);
    btnPracticeBookmark.hidden = !saveable;
    if (saveable) {
      const saved = isQuestionSaved(q.id);
      btnPracticeBookmark.classList.toggle('is-saved', saved);
      btnPracticeBookmark.setAttribute('aria-pressed', String(saved));
      btnPracticeBookmark.textContent = saved ? 'Tersimpan' : 'Simpan';
    }
  }
  if (btnPracticeMaster) {
    const inSavedDrill = practiceState.category === 'saved' && isQuestionSaved(q.id);
    btnPracticeMaster.hidden = !inSavedDrill;
  }

  if (practiceQStimulus) {
    if (q.stimulusHtml) {
      practiceQStimulus.innerHTML = q.stimulusHtml;
      practiceQStimulus.hidden = false;
    } else {
      practiceQStimulus.innerHTML = '';
      practiceQStimulus.hidden = true;
    }
  }

  const selectedLetter = practiceState.answers.get(q.number) || null;
  const showInstant = practiceState.instantFeedback && Boolean(selectedLetter);

  if (practiceOptionsList) {
    practiceOptionsList.className = `options-list${q.isFiguralOptions ? ' is-figural-options' : ''}`;
    const frag = document.createDocumentFragment();

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-item practice-opt-btn';
      if (selectedLetter === opt.letter) btn.classList.add('is-selected');

      if (showInstant) {
        if (q.category === 'TKP') {
          if (opt.score === 5) btn.classList.add('is-correct');
        } else if (opt.isCorrect) {
          btn.classList.add('is-correct');
        } else if (selectedLetter === opt.letter) {
          btn.classList.add('is-wrong');
        }
      }

      const keySpan = document.createElement('span');
      keySpan.className = 'option-letter';
      keySpan.textContent = opt.letter;

      const contentSpan = document.createElement('span');
      contentSpan.className = 'option-content';
      if (opt.html || opt.svgHtml) contentSpan.innerHTML = opt.html || opt.svgHtml;
      else contentSpan.textContent = opt.text;

      btn.append(keySpan, contentSpan);
      btn.addEventListener('click', () => {
        practiceState.answers.set(q.number, opt.letter);
        renderPracticeQuestion();
      });

      frag.appendChild(btn);
    });

    practiceOptionsList.replaceChildren(frag);
  }

  if (practiceFeedback) {
    if (showInstant) {
      const chosenOpt = q.options.find((o) => o.letter === selectedLetter);
      const fbTitle = document.createElement('strong');
      const fbDesc = document.createElement('p');

      if (q.category === 'TKP' && chosenOpt) {
        const bestOpt = q.options.find((o) => o.score === 5);
        fbTitle.textContent = `Pilihan ${selectedLetter} bernilai ${chosenOpt.score} poin${bestOpt ? ` (Poin 5: ${bestOpt.letter})` : ''}`;
        practiceFeedback.className = `practice-feedback ${chosenOpt.score === 5 ? 'is-good' : 'is-mid'}`;
      } else {
        const bestOpt = q.options.find((o) => o.isCorrect);
        const isCorrect = Boolean(chosenOpt?.isCorrect);
        fbTitle.textContent = isCorrect
          ? `Benar! (${selectedLetter})`
          : `Belum tepat. Kunci jawaban: ${bestOpt?.letter || '-'}`;
        practiceFeedback.className = `practice-feedback ${isCorrect ? 'is-good' : 'is-warn'}`;
      }

      fbDesc.textContent = q.explanation || '';
      practiceFeedback.replaceChildren(fbTitle, fbDesc);
      practiceFeedback.hidden = false;
    } else {
      practiceFeedback.hidden = true;
    }
  }

  if (btnPracticePrev) btnPracticePrev.disabled = practiceState.currentIndex === 0;
  if (btnPracticeNext) {
    btnPracticeNext.textContent = practiceState.currentIndex === total - 1 ? 'Selesai Latihan' : 'Selanjutnya';
  }
}

function finishPracticeSession() {
  practiceState.active = false;
  if (practiceWorkspace) practiceWorkspace.hidden = true;
  if (practiceSummary) practiceSummary.hidden = false;

  const elapsedSec = Math.max(1, Math.round((Date.now() - practiceState.startTimeMs) / 1000));
  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;

  let totalScore = 0;
  let maxScore = practiceState.questions.length * 5;
  let correctCount = 0;
  let answeredCount = 0;
  const missedQuestions = [];
  let graduatedCount = 0;

  practiceState.questions.forEach((q) => {
    const letter = practiceState.answers.get(q.number);
    if (!letter) return;
    answeredCount++;
    const opt = q.options.find((o) => o.letter === letter);
    if (!opt) return;

    let isOptimal = false;
    if (q.category === 'TKP') {
      totalScore += opt.score || 0;
      if (opt.score === 5) {
        correctCount++;
        isOptimal = true;
      }
    } else if (opt.isCorrect) {
      totalScore += 5;
      correctCount++;
      isOptimal = true;
    }

    if (practiceState.category === 'saved') {
      const res = recordSavedDrillResult(q.id, isOptimal);
      if (res.graduated) graduatedCount++;
    } else if (!isOptimal) {
      missedQuestions.push(q);
    }
  });

  let addedMissed = 0;
  if (practiceState.category !== 'saved' && missedQuestions.length > 0) {
    addedMissed = recordMissedQuestions(missedQuestions);
  }
  syncSavedBankUI();

  if (practiceSummaryNote) {
    if (practiceState.category === 'saved') {
      practiceSummaryNote.textContent = graduatedCount > 0
        ? `${graduatedCount} soal berhasil dikuasai (2x benar berturut-turut) dan otomatis dihapus dari daftar soal salah.`
        : 'Jawab soal salah dengan benar/poin 5 sebanyak 2x berturut-turut agar otomatis lulus dari daftar.';
      practiceSummaryNote.hidden = false;
    } else if (addedMissed > 0) {
      practiceSummaryNote.textContent = `${addedMissed} soal yang belum optimal otomatis dicatat ke daftar Soal Salah & Tersimpan untuk dilatih ulang.`;
      practiceSummaryNote.hidden = false;
    } else {
      practiceSummaryNote.hidden = true;
    }
  }

  if (practiceSummaryStats) {
    const items = [
      { label: 'Skor Diperoleh', value: `${totalScore} / ${maxScore}` },
      { label: 'Optimal / Benar', value: `${correctCount} dari ${practiceState.questions.length}` },
      { label: 'Dijawab', value: `${answeredCount} soal` },
      { label: 'Durasi', value: `${mins}m ${secs}d` }
    ];
    const frag = document.createDocumentFragment();
    items.forEach((it) => {
      const box = document.createElement('div');
      box.className = 'res-meta-item';
      const s = document.createElement('span');
      s.textContent = it.label;
      const st = document.createElement('strong');
      st.textContent = it.value;
      box.append(s, st);
      frag.appendChild(box);
    });
    practiceSummaryStats.replaceChildren(frag);
  }
}

if (btnStartPractice) {
  btnStartPractice.addEventListener('click', () => {
    practiceState.instantFeedback = Boolean(practiceInstantCheck?.checked);
    if (practiceState.category === 'saved') {
      const savedPacket = generateSavedPracticePacket(practiceState.count);
      if (savedPacket.length === 0) {
        syncSavedBankUI();
        return;
      }
      practiceState.questions = savedPacket;
    } else {
      practiceState.questions = generatePracticePacket(practiceState.category, practiceState.count);
    }
    practiceState.currentIndex = 0;
    practiceState.answers = new Map();
    practiceState.startTimeMs = Date.now();
    practiceState.active = true;

    if (practiceSetup) practiceSetup.hidden = true;
    if (practiceSummary) practiceSummary.hidden = true;
    if (practiceWorkspace) practiceWorkspace.hidden = false;
    renderPracticeQuestion();
  });
}

if (btnPracticeBookmark) {
  btnPracticeBookmark.addEventListener('click', () => {
    const q = practiceState.questions[practiceState.currentIndex];
    if (!q || !canSaveQuestion(q)) return;
    toggleBookmarkQuestion(q);
    syncSavedBankUI();
    renderPracticeQuestion();
  });
}

if (btnPracticeMaster) {
  btnPracticeMaster.addEventListener('click', () => {
    const q = practiceState.questions[practiceState.currentIndex];
    if (!q) return;
    removeSavedQuestion(q.id);
    syncSavedBankUI();
    renderPracticeQuestion();
  });
}

syncSavedBankUI();

if (btnPracticePrev) {
  btnPracticePrev.addEventListener('click', () => {
    if (practiceState.currentIndex > 0) {
      practiceState.currentIndex -= 1;
      renderPracticeQuestion();
    }
  });
}

if (btnPracticeNext) {
  btnPracticeNext.addEventListener('click', () => {
    if (practiceState.currentIndex < practiceState.questions.length - 1) {
      practiceState.currentIndex += 1;
      renderPracticeQuestion();
    } else {
      finishPracticeSession();
    }
  });
}

if (btnFinishPractice) {
  btnFinishPractice.addEventListener('click', finishPracticeSession);
}

if (btnPracticeAgain) {
  btnPracticeAgain.addEventListener('click', resetPracticeToSetup);
}

// =========================================================================
// KEYBOARD SHORTCUTS (UJIAN & LATIHAN)
// =========================================================================
document.addEventListener('keydown', (e) => {
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (document.querySelector('dialog[open]')) return;

  const keyUpper = e.key.toUpperCase();
  const letterMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E', A: 'A', B: 'B', C: 'C', D: 'D', E: 'E' };

  if (state.examActive && viewExam && !viewExam.hidden) {
    if (letterMap[keyUpper]) {
      const q = state.questions[state.currentIndex];
      const letter = letterMap[keyUpper];
      if (q && q.options.some((o) => o.letter === letter)) {
        state.answers.set(q.number, letter);
        renderCurrentQuestion();
        refreshPaletteBox(q.number);
        updatePaletteCounters();
      }
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (state.currentIndex > 0) goToQuestion(state.currentIndex - 1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
      return;
    }
    if (keyUpper === 'R') {
      btnToggleRagu?.click();
    }
    return;
  }

  if (practiceState.active && viewPractice && !viewPractice.hidden) {
    if (letterMap[keyUpper]) {
      const q = practiceState.questions[practiceState.currentIndex];
      const letter = letterMap[keyUpper];
      if (q && q.options.some((o) => o.letter === letter)) {
        practiceState.answers.set(q.number, letter);
        renderPracticeQuestion();
      }
      return;
    }
    if (e.key === 'ArrowLeft' && practiceState.currentIndex > 0) {
      e.preventDefault();
      practiceState.currentIndex -= 1;
      renderPracticeQuestion();
      return;
    }
    if (e.key === 'ArrowRight' && practiceState.currentIndex < practiceState.questions.length - 1) {
      e.preventDefault();
      practiceState.currentIndex += 1;
      renderPracticeQuestion();
    }
  }
});

document.querySelectorAll('.js-open-start').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.participantName) {
      inputParticipantName.value = state.participantName;
    }
    modalStart.showModal();
  });
});

btnCancelStart.addEventListener('click', () => {
  modalStart.close();
});

// =========================================================================
// FULLSCREEN HELPERS
// =========================================================================
async function requestAppFullscreen() {
  state.graceUntilTs = Date.now() + 1400;
  const el = document.documentElement;
  if (el.requestFullscreen) {
    try {
      await el.requestFullscreen();
    } catch {
      // Browser/environment dapat menolak fullscreen secara programatik; ujian tetap berjalan
    }
  }
}

async function exitAppFullscreen() {
  if (document.fullscreenElement && document.exitFullscreen) {
    try {
      await document.exitFullscreen();
    } catch {
      // Abaikan
    }
  }
}

// =========================================================================
// START & INITIALIZE EXAM SESSION
// =========================================================================
startExamForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = inputParticipantName.value.trim();
  if (!name) return;

  const trackId = selectFormationTrack.value;
  const track = TRACK_CONFIGS[trackId] || TRACK_CONFIGS.umum;

  modalStart.close();

  // Bangkitkan paket 110 soal yang sepenuhnya acak (soal & urutan opsi)
  state.participantName = name;
  state.trackId = track.id;
  state.questions = generateExamPacket();
  state.currentIndex = 0;
  state.answers = new Map();
  state.raguSet = new Set();
  state.questionTimeMs = new Map();
  state.timingPaused = false;
  state.questionVisitStartTs = Date.now();
  state.totalAllocatedSeconds = track.durationSeconds;
  state.remainingSeconds = track.durationSeconds;
  state.violations = 0;
  state.lastViolationTs = 0;
  state.examActive = true;

  markSessionActive(true);

  updateTimerUI();

  switchView('exam');
  if (questionPaletteEl && btnTogglePalette) {
    const isNarrow = window.matchMedia('(max-width: 960px)').matches;
    questionPaletteEl.classList.toggle('is-collapsed', isNarrow);
    btnTogglePalette.setAttribute('aria-expanded', String(!isNarrow));
    btnTogglePalette.textContent = isNarrow ? 'Tampilkan' : 'Sembunyikan';
  }
  renderPalette();
  renderCurrentQuestion();
  startCountdown();

  await requestAppFullscreen();
});

// =========================================================================
// COUNTDOWN TIMER
// =========================================================================
function formatDuration(totalSec) {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

function updateTimerUI() {
  examTimerEl.textContent = formatDuration(state.remainingSeconds);
  examTimerBox.classList.remove('is-warning', 'is-critical');
  if (state.remainingSeconds <= 300) {
    examTimerBox.classList.add('is-critical');
  } else if (state.remainingSeconds <= 600) {
    examTimerBox.classList.add('is-warning');
  }
}

function startCountdown() {
  stopCountdown();
  state.timerIntervalId = setInterval(() => {
    if (!state.examActive) return;
    if (state.remainingSeconds > 0) {
      state.remainingSeconds--;
      updateTimerUI();
    }
    if (state.remainingSeconds <= 0) {
      finalizeExam();
    }
  }, 1000);
}

function stopCountdown() {
  if (state.timerIntervalId !== null) {
    clearInterval(state.timerIntervalId);
    state.timerIntervalId = null;
  }
}

// =========================================================================
// P2: SILENT PER-QUESTION TIME TRACKING
// =========================================================================
const MAX_SINGLE_VISIT_MS = 10 * 60 * 1000; // Batasi lonjakan 10 menit bila perangkat sleep

function flushCurrentQuestionTime() {
  if (!state.examActive || state.timingPaused || state.questionVisitStartTs === null) return;
  const q = state.questions[state.currentIndex];
  if (!q) return;
  const now = Date.now();
  const delta = Math.min(Math.max(0, now - state.questionVisitStartTs), MAX_SINGLE_VISIT_MS);
  state.questionTimeMs.set(q.number, (state.questionTimeMs.get(q.number) || 0) + delta);
  state.questionVisitStartTs = now;
}

function pauseQuestionTiming() {
  flushCurrentQuestionTime();
  state.timingPaused = true;
  state.questionVisitStartTs = null;
}

function resumeQuestionTiming() {
  if (!state.examActive) return;
  state.timingPaused = false;
  state.questionVisitStartTs = Date.now();
}

function formatCompactSeconds(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec) || 0));
  if (sec < 60) return `${sec} dtk`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s > 0 ? `${m}m ${s}d` : `${m}m`;
}

// =========================================================================
// QUESTION PALETTE (8 KOTAK KE KANAN) & RENDER SOAL 1-1
// =========================================================================
function getBoxStateClass(num) {
  if (state.raguSet.has(num)) return 'state-ragu';
  if (state.answers.has(num)) return 'state-answered';
  return 'state-empty';
}

function updatePaletteCounters() {
  const total = state.questions.length;
  const raguCount = state.raguSet.size;
  let answeredNonRagu = 0;
  for (const num of state.answers.keys()) {
    if (!state.raguSet.has(num)) answeredNonRagu++;
  }
  const emptyCount = total - answeredNonRagu - raguCount;

  countAnsweredEl.textContent = String(answeredNonRagu);
  countRaguEl.textContent = String(raguCount);
  countEmptyEl.textContent = String(emptyCount);
}

function renderPalette() {
  const frag = document.createDocumentFragment();
  state.questions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `q-box ${getBoxStateClass(q.number)}${idx === state.currentIndex ? ' is-current' : ''}`;
    btn.textContent = String(q.number);
    btn.dataset.index = String(idx);
    btn.setAttribute('aria-label', `Soal nomor ${q.number}`);
    btn.addEventListener('click', () => {
      goToQuestion(idx);
    });
    frag.appendChild(btn);
  });

  questionPaletteEl.replaceChildren(frag);
  updatePaletteCounters();
}

function refreshPaletteBox(num) {
  const idx = num - 1;
  const btn = questionPaletteEl.children[idx];
  if (!btn) return;
  btn.className = `q-box ${getBoxStateClass(num)}${idx === state.currentIndex ? ' is-current' : ''}`;
  updatePaletteCounters();
}

function goToQuestion(newIdx) {
  if (newIdx < 0 || newIdx >= state.questions.length) return;
  flushCurrentQuestionTime();
  const prevNum = state.questions[state.currentIndex].number;
  state.currentIndex = newIdx;
  const nextNum = state.questions[state.currentIndex].number;

  refreshPaletteBox(prevNum);
  refreshPaletteBox(nextNum);
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;

  const num = q.number;
  const total = state.questions.length;

  qPromptEl.textContent = q.prompt;

  if (q.stimulusHtml) {
    qStimulusEl.innerHTML = q.stimulusHtml;
    qStimulusEl.hidden = false;
  } else {
    qStimulusEl.innerHTML = '';
    qStimulusEl.hidden = true;
  }

  // Render 5 radio options
  optionsListEl.classList.toggle('is-figural-options', Boolean(q.isFiguralOptions));
  const selectedLetter = state.answers.get(num) || null;
  const frag = document.createDocumentFragment();

  q.options.forEach((opt) => {
    const label = document.createElement('label');
    label.className = 'option-item';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `q-${num}`;
    input.value = opt.letter;
    input.checked = selectedLetter === opt.letter;
    input.addEventListener('change', () => {
      state.answers.set(num, opt.letter);
      refreshPaletteBox(num);
    });

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = opt.letter;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'option-content';
    if (opt.html) {
      contentDiv.innerHTML = opt.html;
    } else {
      contentDiv.textContent = opt.text;
    }

    label.append(input, letterSpan, contentDiv);
    frag.appendChild(label);
  });

  optionsListEl.replaceChildren(frag);

  // Ragu button state
  const isRagu = state.raguSet.has(num);
  btnToggleRagu.setAttribute('aria-pressed', String(isRagu));
  btnToggleRagu.textContent = isRagu ? 'Batal Ragu' : 'Ragu';

  btnPrevQ.disabled = state.currentIndex === 0;
  btnNextQ.textContent = state.currentIndex === total - 1 ? 'Tinjau & Selesai' : 'Simpan & Lanjutkan';
}

btnPrevQ.addEventListener('click', () => {
  goToQuestion(state.currentIndex - 1);
});

btnNextQ.addEventListener('click', () => {
  if (state.currentIndex < state.questions.length - 1) {
    goToQuestion(state.currentIndex + 1);
  } else {
    openFinishModal();
  }
});

btnToggleRagu.addEventListener('click', () => {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  if (state.raguSet.has(q.number)) {
    state.raguSet.delete(q.number);
  } else {
    state.raguSet.add(q.number);
  }
  refreshPaletteBox(q.number);
  renderCurrentQuestion();
});

btnClearAnswer.addEventListener('click', () => {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  state.answers.delete(q.number);
  state.raguSet.delete(q.number);
  refreshPaletteBox(q.number);
  renderCurrentQuestion();
});

// =========================================================================
// ANTI-CHEAT: TAB SWITCHING / WINDOW BLUR (3 STRIKES -> DISQUALIFIED)
// =========================================================================
function registerTabViolation(sourceReason) {
  if (!state.examActive) return;

  const now = Date.now();
  // Grace period saat transisi masuk fullscreen atau baru menutup dialog
  if (now < state.graceUntilTs) return;
  // Deduplikasi bila visibilitychange + blur terpanggil bersamaan pada 1 perpindahan tab
  if (now - state.lastViolationTs < 950) return;

  state.lastViolationTs = now;
  state.violations += 1;

  if (state.violations >= 3) {
    disqualifyParticipant();
    return;
  }

  // Tutup modal lain bila sedang terbuka agar dialog peringatan fokus di lapisan atas
  if (modalFinish.open) modalFinish.close();
  if (modalFullscreenPrompt.open) modalFullscreenPrompt.close();

  const remaining = 3 - state.violations;
  violationBadge.textContent =
    state.violations === 1 ? 'PERINGATAN 1 / 3' : 'PERINGATAN KERAS 2 / 3';
  violationTitle.textContent =
    state.violations === 1
      ? 'Terdeteksi Meninggalkan Halaman Ujian!'
      : 'Peringatan Terakhir Sebelum Diskualifikasi!';
  violationMessage.textContent =
    state.violations === 1
      ? `Sistem mendeteksi Anda berpindah tab atau keluar dari jendela ujian (${sourceReason}). Dilarang membuka tab atau aplikasi lain selama try out berlangsung. Tersisa ${remaining} kali toleransi sebelum diskualifikasi otomatis.`
      : `Ini adalah pelanggaran ke-2 dari batas maksimal 3 kali. Jika Anda kembali berpindah tab atau meninggalkan halaman ujian 1 kali lagi, sesi ujian langsung DIDISKUALIFIKASI dan Anda harus mengulang dari awal dengan paket soal baru.`;

  document.getElementById('v-step-1').classList.toggle('is-hit', state.violations >= 1);
  document.getElementById('v-step-2').classList.toggle('is-hit', state.violations >= 2);
  document.getElementById('v-step-3').classList.toggle('is-hit', state.violations >= 3);

  if (!modalViolation.open) {
    pauseQuestionTiming();
    modalViolation.showModal();
  }
}

async function disqualifyParticipant() {
  stopCountdown();
  state.examActive = false;
  state.questions = [];
  state.answers.clear();
  state.raguSet.clear();
  state.questionTimeMs.clear();
  state.questionVisitStartTs = null;
  state.timingPaused = false;
  state.violations = 0;
  markSessionActive(false);

  if (modalViolation.open) modalViolation.close();
  if (modalFullscreenPrompt.open) modalFullscreenPrompt.close();
  if (modalFinish.open) modalFinish.close();

  await exitAppFullscreen();
  switchView('landing');
  modalDisqualified.showModal();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.examActive) {
    registerTabViolation('berpindah tab browser');
  }
});

window.addEventListener('blur', () => {
  if (state.examActive && !modalViolation.open && !modalFinish.open) {
    registerTabViolation('keluar dari jendela aktif');
  }
});

document.addEventListener('fullscreenchange', () => {
  if (!state.examActive) return;
  if (!document.fullscreenElement) {
    setTimeout(() => {
      if (
        state.examActive &&
        !document.hidden &&
        !document.fullscreenElement &&
        !modalViolation.open &&
        !modalFinish.open &&
        !modalFullscreenPrompt.open
      ) {
        pauseQuestionTiming();
        modalFullscreenPrompt.showModal();
      }
    }, 280);
  }
});

btnAckViolation.addEventListener('click', async () => {
  state.graceUntilTs = Date.now() + 1200;
  modalViolation.close();
  resumeQuestionTiming();
  if (!document.fullscreenElement) {
    await requestAppFullscreen();
  }
});

btnReenterFs.addEventListener('click', async () => {
  state.graceUntilTs = Date.now() + 1200;
  modalFullscreenPrompt.close();
  resumeQuestionTiming();
  await requestAppFullscreen();
});

btnCloseDisq.addEventListener('click', () => {
  modalDisqualified.close();
});

// =========================================================================
// FINISH EXAM & RESULT EVALUATION
// =========================================================================
function openFinishModal() {
  const total = state.questions.length;
  const ragu = state.raguSet.size;
  let answeredNonRagu = 0;
  for (const num of state.answers.keys()) {
    if (!state.raguSet.has(num)) answeredNonRagu++;
  }
  const emptyUnanswered = total - state.answers.size;

  document.getElementById('fin-answered').textContent = String(answeredNonRagu);
  document.getElementById('fin-ragu').textContent = String(ragu);
  document.getElementById('fin-empty').textContent = String(total - answeredNonRagu - ragu);

  if (emptyUnanswered > 0) {
    finishNoteEl.textContent = `Masih ada ${emptyUnanswered} soal yang belum dijawab. Semua soal harus dikerjakan terlebih dahulu sebelum menyelesaikan ujian.`;
    btnConfirmFinish.disabled = true;
    btnJumpEmpty.hidden = false;
  } else {
    finishNoteEl.textContent = ragu > 0
      ? `Seluruh ${total} soal sudah dijawab (${ragu} ditandai ragu-ragu). Anda dapat meninjau ulang atau mengakhiri ujian sekarang.`
      : `Seluruh ${total} soal telah dijawab. Klik tombol di bawah untuk mengakhiri ujian dan melihat hasil.`;
    btnConfirmFinish.disabled = false;
    btnJumpEmpty.hidden = true;
  }

  modalFinish.showModal();
}

btnCancelFinish.addEventListener('click', () => modalFinish.close());
btnJumpEmpty.addEventListener('click', () => {
  modalFinish.close();
  const firstEmpty = state.questions.find((q) => !state.answers.has(q.number));
  if (firstEmpty) {
    goToQuestion(firstEmpty.number - 1);
  }
});
btnConfirmFinish.addEventListener('click', () => {
  if (state.answers.size < state.questions.length) return;
  modalFinish.close();
  finalizeExam();
});

async function finalizeExam() {
  if (!state.examActive) return;
  flushCurrentQuestionTime();
  stopCountdown();
  state.examActive = false;
  state.questionVisitStartTs = null;
  state.timingPaused = false;
  markSessionActive(false);

  const usedSeconds = Math.max(1, state.totalAllocatedSeconds - state.remainingSeconds);
  const evaluation = evaluateExamResults(state.questions, state.answers, state.trackId);
  evaluation.timePacing = analyzeTimePacing(state.questions, state.questionTimeMs, state.trackId);

  // P1: Catat otomatis soal salah/kosong (TWK/TIU) dan belum optimal (< 5 poin TKP)
  const missedExamQuestions = evaluation.reviewItems
    .filter((item) => item.status === 'wrong' || item.status === 'empty' || (item.question.category === 'TKP' && item.earned < 5))
    .map((item) => item.question);
  if (missedExamQuestions.length > 0) {
    recordMissedQuestions(missedExamQuestions);
  }
  syncSavedBankUI();

  const now = new Date();
  const formattedDate = now.toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short'
  });

  state.lastResult = evaluation;
  saveHistoryEntry(evaluation);
  state.lastCompletedMeta = {
    participantName: state.participantName,
    usedDurationText: `${Math.floor(usedSeconds / 60)} menit ${usedSeconds % 60} detik`,
    dateText: formattedDate
  };

  await exitAppFullscreen();
  renderResultView(evaluation, state.lastCompletedMeta);
  switchView('result');
}

function getScoreTier(res) {
  const { track, stats, totalScore, passed } = res;
  if (!passed) return 'fail';

  if (track.mode === 'per_subtest') {
    const isBorderline =
      totalScore < 340 ||
      stats.TWK.score - track.twkMin < 10 ||
      stats.TIU.score - track.tiuMin < 10 ||
      stats.TKP.score - track.tkpMin < 10;
    return isBorderline ? 'warning' : 'pass';
  }

  const isBorderline =
    totalScore - track.cumulativeMin < 25 ||
    stats.TIU.score - track.tiuMin < 10;
  return isBorderline ? 'warning' : 'pass';
}

function renderResultView(res, meta) {
  const { track, stats, totalScore, passed, twkPassed, tiuPassed, tkpPassed, cumulativePassed } = res;

  document.getElementById('res-total-score').textContent = String(totalScore);
  const scoreBox = document.getElementById('res-total-score-box');
  if (scoreBox) {
    const tier = getScoreTier(res);
    scoreBox.className = `total-score-box is-${tier}`;
  }
  document.getElementById('res-name').textContent = meta.participantName;
  document.getElementById('res-track').textContent = track.label;
  document.getElementById('res-duration').textContent = meta.usedDurationText;
  document.getElementById('res-date').textContent = meta.dateText;

  const statusTitle = document.getElementById('res-status-title');
  const statusDesc = document.getElementById('res-status-desc');
  const passingBanner = document.getElementById('res-passing-banner');

  if (passed) {
    statusTitle.textContent = 'Selamat, Anda Memenuhi Nilai Ambang Batas!';
    statusDesc.textContent = `Seluruh ketentuan passing grade untuk kategori ${track.label} telah tercapai.`;
    passingBanner.className = 'res-passing-banner is-pass';
    passingBanner.textContent = `STATUS: LULUS PASSING GRADE (${track.label}) — Total Skor ${totalScore} / 550`;
  } else {
    statusTitle.textContent = 'Belum Memenuhi Nilai Ambang Batas';
    statusDesc.textContent = `Masih terdapat nilai di bawah standar minimum untuk kategori ${track.label}. Pelajari pembahasan di bawah dan ulangi simulasi dengan paket soal baru.`;
    passingBanner.className = 'res-passing-banner is-fail';
    passingBanner.textContent = `STATUS: BELUM MEMENUHI PASSING GRADE (${track.label}) — Total Skor ${totalScore} / 550`;
  }

  // Helper: render ringkasan angka hanya untuk nilai > 0 dengan teks bold berwarna
  function renderColoredStatLine(targetEl, prefixText, parts) {
    if (!targetEl) return;
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createTextNode(prefixText));
    const visible = parts.filter((p) => p.show);
    visible.forEach((part, idx) => {
      if (idx > 0) frag.appendChild(document.createTextNode(', '));
      const strong = document.createElement('strong');
      strong.className = `stat-tone ${part.toneClass}`;
      strong.textContent = part.text;
      frag.appendChild(strong);
    });
    targetEl.replaceChildren(frag);
  }

  // TWK Card
  document.getElementById('res-twk-score').textContent = String(stats.TWK.score);
  document.getElementById('res-twk-pg').textContent = track.twkMin ? String(track.twkMin) : 'Ikut Kumulatif';
  document.getElementById('res-twk-bar').style.inlineSize = `${Math.round((stats.TWK.score / 150) * 100)}%`;
  renderColoredStatLine(document.getElementById('res-twk-stats'), 'Dari 30 soal: ', [
    { show: stats.TWK.correct > 0, text: `${stats.TWK.correct} benar`, toneClass: 'stat-tone-good' },
    { show: stats.TWK.wrong > 0, text: `${stats.TWK.wrong} salah`, toneClass: 'stat-tone-bad' },
    { show: stats.TWK.empty > 0, text: `${stats.TWK.empty} kosong`, toneClass: 'stat-tone-muted' }
  ]);
  const twkBadge = document.getElementById('res-twk-badge');
  if (track.mode === 'per_subtest') {
    twkBadge.textContent = twkPassed ? 'LULUS PG' : 'BELUM LULUS';
    twkBadge.className = `status-badge ${twkPassed ? 'is-pass' : 'is-fail'}`;
  } else {
    twkBadge.textContent = `SKOR ${stats.TWK.score}`;
    twkBadge.className = 'status-badge is-info';
  }

  // TIU Card
  document.getElementById('res-tiu-score').textContent = String(stats.TIU.score);
  document.getElementById('res-tiu-pg').textContent = String(track.tiuMin);
  document.getElementById('res-tiu-bar').style.inlineSize = `${Math.round((stats.TIU.score / 175) * 100)}%`;
  renderColoredStatLine(document.getElementById('res-tiu-stats'), 'Dari 35 soal: ', [
    { show: stats.TIU.correct > 0, text: `${stats.TIU.correct} benar`, toneClass: 'stat-tone-good' },
    { show: stats.TIU.wrong > 0, text: `${stats.TIU.wrong} salah`, toneClass: 'stat-tone-bad' },
    { show: stats.TIU.empty > 0, text: `${stats.TIU.empty} kosong`, toneClass: 'stat-tone-muted' }
  ]);
  const tiuBadge = document.getElementById('res-tiu-badge');
  tiuBadge.textContent = tiuPassed ? 'LULUS PG' : 'BELUM LULUS';
  tiuBadge.className = `status-badge ${tiuPassed ? 'is-pass' : 'is-fail'}`;

  // TKP Card
  document.getElementById('res-tkp-score').textContent = String(stats.TKP.score);
  document.getElementById('res-tkp-pg').textContent = track.tkpMin ? String(track.tkpMin) : `Kumulatif ≥ ${track.cumulativeMin}`;
  document.getElementById('res-tkp-bar').style.inlineSize = `${Math.round((stats.TKP.score / 225) * 100)}%`;
  const avgTkp = stats.TKP.answered > 0 ? (stats.TKP.score / 45).toFixed(2) : '0.00';
  renderColoredStatLine(document.getElementById('res-tkp-stats'), 'Dari 45 soal: ', [
    { show: stats.TKP.answered > 0, text: `${stats.TKP.answered} dijawab`, toneClass: 'stat-tone-good' },
    { show: stats.TKP.empty > 0, text: `${stats.TKP.empty} kosong`, toneClass: 'stat-tone-muted' },
    { show: true, text: `rata-rata ${avgTkp} poin/soal`, toneClass: 'stat-tone-neutral' }
  ]);
  const tkpBadge = document.getElementById('res-tkp-badge');
  if (track.mode === 'per_subtest') {
    tkpBadge.textContent = tkpPassed ? 'LULUS PG' : 'BELUM LULUS';
    tkpBadge.className = `status-badge ${tkpPassed ? 'is-pass' : 'is-fail'}`;
  } else {
    tkpBadge.textContent = cumulativePassed ? 'KUMULATIF LULUS' : 'KUMULATIF KURANG';
    tkpBadge.className = `status-badge ${cumulativePassed ? 'is-pass' : 'is-fail'}`;
  }

  renderTimePacing(res.timePacing);

  state.activeWeaknessFilter = 'weak';
  weaknessFilters.forEach((b) => b.classList.toggle('is-active', b.dataset.weaknessFilter === 'weak'));
  renderWeaknessAnalysis();

  state.activeReviewFilter = 'all';
  state.reviewSearchQuery = '';
  state.reviewPage = 1;
  if (reviewSearchInput) reviewSearchInput.value = '';
  reviewFilters.forEach((b) => b.classList.toggle('is-active', b.dataset.reviewFilter === 'all'));
  updateSaveAllWrongButton();
  renderReviewList();
  syncSavedBankUI();
}

function renderTimePacing(pacing) {
  if (!resPacingSection || !resPacingGrid || !resPacingFooter) return;
  if (!pacing || pacing.totalSec <= 0) {
    resPacingSection.hidden = true;
    return;
  }

  resPacingSection.hidden = false;
  if (resPacingSubtitle) {
    resPacingSubtitle.textContent = `Target ritme ideal CAT: ~${pacing.targetSecPerQ} detik/soal agar seluruh 110 soal selesai tepat waktu.`;
  }

  if (resPacingOverallBadge) {
    const badgeClass = pacing.overallStatus === 'slow' ? 'is-fail' : pacing.overallStatus === 'ideal' ? 'is-pass' : 'is-info';
    resPacingOverallBadge.className = `status-badge ${badgeClass}`;
    resPacingOverallBadge.textContent = pacing.overallStatusLabel;
  }

  const gridFrag = document.createDocumentFragment();

  // Kartu 1: Rata-rata Keseluruhan (tanpa teks redundan Target/status)
  const overallCard = document.createElement('article');
  overallCard.className = `pacing-card is-${pacing.overallStatus}`;
  const ovLabel = document.createElement('span');
  ovLabel.className = 'pacing-card-label';
  ovLabel.textContent = 'Rata-rata Total';
  const ovVal = document.createElement('strong');
  ovVal.className = 'pacing-card-value';
  ovVal.textContent = `${pacing.overallAvgSec} dtk/soal`;
  overallCard.append(ovLabel, ovVal);
  gridFrag.appendChild(overallCard);

  // Kartu 2-4: TWK, TIU, TKP (tampilkan total waktu saja, tanpa mengulang status keseluruhan)
  pacing.byCategory.forEach((cat) => {
    const card = document.createElement('article');
    card.className = `pacing-card is-${cat.status}`;
    const label = document.createElement('span');
    label.className = 'pacing-card-label';
    label.textContent = `${cat.category} (${cat.count} soal)`;
    const val = document.createElement('strong');
    val.className = 'pacing-card-value';
    val.textContent = `${cat.avgSec} dtk/soal`;
    const meta = document.createElement('small');
    meta.className = 'pacing-card-meta';
    meta.textContent = cat.status === 'slow'
      ? `Total ${formatCompactSeconds(cat.totalSec)} - Perlu dipercepat`
      : `Total ${formatCompactSeconds(cat.totalSec)}`;
    card.append(label, val, meta);
    gridFrag.appendChild(card);
  });

  resPacingGrid.replaceChildren(gridFrag);

  const footFrag = document.createDocumentFragment();
  if (pacing.slowestQuestions && pacing.slowestQuestions.length > 0) {
    const slowRow = document.createElement('div');
    slowRow.className = 'pacing-slow-list';
    const slowLabel = document.createElement('strong');
    slowLabel.textContent = 'Soal terlama: ';
    slowRow.appendChild(slowLabel);
    const slowSummary = pacing.slowestQuestions
      .map((s) => `No. ${s.number} (${s.category} - ${s.subtopic}: ${formatCompactSeconds(s.seconds)})`)
      .join(', ');
    slowRow.appendChild(document.createTextNode(slowSummary));
    footFrag.appendChild(slowRow);
  }

  const tipP = document.createElement('p');
  tipP.className = 'pacing-tip';
  tipP.textContent = pacing.summaryTip;
  footFrag.appendChild(tipP);

  resPacingFooter.replaceChildren(footFrag);
}

function renderWeaknessAnalysis() {
  if (!state.lastResult || !state.lastResult.weaknessAnalysis || !weaknessSummaryEl || !weaknessCardsEl) return;

  const { subtopics, weakSubtopics, diagnostics } = state.lastResult.weaknessAnalysis;

  // 1. Ringkasan Diagnostik Utama
  const summaryFrag = document.createDocumentFragment();
  diagnostics.forEach((diag) => {
    const box = document.createElement('div');
    box.className = `weakness-summary-item is-${diag.type}`;

    const title = document.createElement('strong');
    title.textContent = diag.title;

    const desc = document.createElement('p');
    desc.textContent = diag.text;

    box.append(title, desc);
    summaryFrag.appendChild(box);
  });
  weaknessSummaryEl.replaceChildren(summaryFrag);

  // 2. Kartu Analisis Subtopik (dikelompokkan per TWK, TIU, TKP agar tidak acak)
  const showAll = state.activeWeaknessFilter === 'all';
  const items = showAll ? subtopics : weakSubtopics;
  const groupsFrag = document.createDocumentFragment();

  if (!showAll && items.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'weakness-empty-state';
    emptyState.textContent =
      'Luar biasa! Tidak ada subtopik dengan capaian di bawah 80%. Klik "Semua Topik" jika ingin melihat rincian seluruh materi.';
    groupsFrag.appendChild(emptyState);
    weaknessCardsEl.replaceChildren(groupsFrag);
    return;
  }

  const CATEGORY_META = [
    { key: 'TWK', label: 'Tes Wawasan Kebangsaan' },
    { key: 'TIU', label: 'Tes Intelegensia Umum' },
    { key: 'TKP', label: 'Tes Karakteristik Pribadi' }
  ];

  CATEGORY_META.forEach(({ key, label }) => {
    const catItems = items.filter((topic) => topic.category === key);
    if (catItems.length === 0) return;

    const groupSection = document.createElement('div');
    groupSection.className = 'weakness-category-group';

    const groupHead = document.createElement('div');
    groupHead.className = 'weakness-group-header';

    const groupTag = document.createElement('span');
    groupTag.className = `tag tag-${key.toLowerCase()}`;
    groupTag.textContent = key;

    const groupTitle = document.createElement('h3');
    groupTitle.textContent = label;

    groupHead.append(groupTag, groupTitle);

    const grid = document.createElement('div');
    grid.className = 'weakness-grid';

    catItems.forEach((topic) => {
      const card = document.createElement('article');
      card.className = `weakness-card priority-${topic.priority}`;

      const head = document.createElement('div');
      head.className = 'weakness-card-head';

      const titleEl = document.createElement('h4');
      titleEl.textContent = topic.subtopic;

      const priorityBadge = document.createElement('span');
      priorityBadge.className = `weakness-priority-badge is-${topic.priority}`;
      priorityBadge.textContent = topic.priorityLabel;

      head.append(titleEl, priorityBadge);

      const metrics = document.createElement('div');
      metrics.className = 'weakness-metrics';
      const scoreText = document.createElement('span');
      scoreText.textContent = `Skor Topik: ${topic.earnedPoints} / ${topic.maxPoints} (${topic.pct}%)`;
      const lostText = document.createElement('span');
      lostText.textContent = topic.lostPoints > 0 ? `Kehilangan ${topic.lostPoints} poin` : 'Skor penuh';
      metrics.append(scoreText, lostText);

      const barTrack = document.createElement('div');
      barTrack.className = 'weakness-bar-track';
      const barFill = document.createElement('div');
      barFill.className = `weakness-bar-fill is-${topic.priority}`;
      barFill.style.inlineSize = `${topic.pct}%`;
      barTrack.appendChild(barFill);

      const detail = document.createElement('div');
      detail.className = 'weakness-detail';
      detail.appendChild(document.createTextNode(`Dari ${topic.totalQuestions} soal: `));
      const detailParts = topic.category === 'TKP'
        ? [
            { count: topic.correctOrOptimalCount, label: `${topic.correctOrOptimalCount} poin maksimal (5)`, tone: 'stat-tone-good' },
            { count: topic.partialCount, label: `${topic.partialCount} belum maksimal (1–4)`, tone: 'stat-tone-warn' },
            { count: topic.emptyCount, label: `${topic.emptyCount} kosong`, tone: 'stat-tone-muted' }
          ]
        : [
            { count: topic.correctOrOptimalCount, label: `${topic.correctOrOptimalCount} benar`, tone: 'stat-tone-good' },
            { count: topic.wrongCount, label: `${topic.wrongCount} salah`, tone: 'stat-tone-bad' },
            { count: topic.emptyCount, label: `${topic.emptyCount} kosong`, tone: 'stat-tone-muted' }
          ];
      detailParts
        .filter((p) => p.count > 0)
        .forEach((p, idx) => {
          if (idx > 0) detail.appendChild(document.createTextNode(', '));
          const st = document.createElement('strong');
          st.className = `stat-tone ${p.tone}`;
          st.textContent = p.label;
          detail.appendChild(st);
        });

      const tip = document.createElement('div');
      tip.className = 'weakness-tip';
      const tipLabel = document.createElement('strong');
      tipLabel.textContent = 'Saran Belajar: ';
      tip.append(tipLabel, document.createTextNode(topic.studyTip));

      card.append(head, metrics, barTrack, detail, tip);
      grid.appendChild(card);
    });

    groupSection.append(groupHead, grid);
    groupsFrag.appendChild(groupSection);
  });

  weaknessCardsEl.replaceChildren(groupsFrag);
}

const REVIEW_PAGE_SIZE = 10;

function getLowScoreReviewQuestions() {
  if (!state.lastResult) return [];
  return state.lastResult.reviewItems
    .filter((item) => item.status === 'wrong' || item.status === 'empty' || (item.question.category === 'TKP' && item.earned < 5))
    .map((item) => item.question)
    .filter((q) => canSaveQuestion(q));
}

function updateSaveAllWrongButton() {
  if (!btnSaveAllWrong) return;
  const lowQuestions = getLowScoreReviewQuestions();
  if (lowQuestions.length === 0) {
    btnSaveAllWrong.hidden = true;
    return;
  }
  btnSaveAllWrong.hidden = false;
  const unsavedCount = lowQuestions.filter((q) => !isQuestionSaved(q.id)).length;
  if (unsavedCount === 0) {
    btnSaveAllWrong.textContent = `Semua Salah Tersimpan (${lowQuestions.length})`;
    btnSaveAllWrong.classList.add('is-saved');
    btnSaveAllWrong.disabled = true;
  } else {
    btnSaveAllWrong.textContent = `Simpan Semua Salah / Skor Rendah (${unsavedCount})`;
    btnSaveAllWrong.classList.remove('is-saved');
    btnSaveAllWrong.disabled = false;
  }
}

function renderReviewPaginationBar(container, totalItems, totalPages, startIdx, endIdx) {
  if (!container) return;
  if (totalItems === 0) {
    container.replaceChildren();
    container.hidden = true;
    return;
  }
  container.hidden = false;

  const info = document.createElement('span');
  info.className = 'review-page-info';
  info.textContent = `Menampilkan ${startIdx + 1}–${endIdx} dari ${totalItems} soal`;

  const nav = document.createElement('div');
  nav.className = 'review-page-controls';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'btn btn-outline btn-sm';
  prevBtn.textContent = 'Sebelumnya';
  prevBtn.disabled = state.reviewPage <= 1;
  prevBtn.addEventListener('click', () => {
    if (state.reviewPage > 1) {
      state.reviewPage -= 1;
      renderReviewList();
      reviewPaginationTop?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  const pageLabel = document.createElement('span');
  pageLabel.className = 'review-page-num';
  pageLabel.textContent = `Hal. ${state.reviewPage} / ${totalPages}`;

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-outline btn-sm';
  nextBtn.textContent = 'Selanjutnya';
  nextBtn.disabled = state.reviewPage >= totalPages;
  nextBtn.addEventListener('click', () => {
    if (state.reviewPage < totalPages) {
      state.reviewPage += 1;
      renderReviewList();
      reviewPaginationTop?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  nav.append(prevBtn, pageLabel, nextBtn);
  container.replaceChildren(info, nav);
}

function renderReviewList() {
  if (!state.lastResult) return;
  const filter = state.activeReviewFilter;
  const query = (state.reviewSearchQuery || '').trim().toLowerCase();

  const items = state.lastResult.reviewItems.filter((item) => {
    const q = item.question;
    if (filter === 'wrong') {
      if (!(item.status === 'wrong' || item.status === 'empty' || (q.category === 'TKP' && item.earned < 5))) {
        return false;
      }
    } else if (filter === 'saved') {
      if (!isQuestionSaved(q.id)) return false;
    } else if (filter !== 'all' && q.category !== filter) {
      return false;
    }

    if (!query) return true;
    const numStr = String(q.number);
    if (numStr === query || `no. ${numStr}` === query || `no ${numStr}` === query) return true;
    return (
      numStr.includes(query) ||
      (q.subtopic || '').toLowerCase().includes(query) ||
      (q.prompt || '').toLowerCase().includes(query) ||
      (q.explanation || '').toLowerCase().includes(query)
    );
  });

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / REVIEW_PAGE_SIZE));
  if (state.reviewPage > totalPages) state.reviewPage = totalPages;
  if (state.reviewPage < 1) state.reviewPage = 1;

  const startIdx = (state.reviewPage - 1) * REVIEW_PAGE_SIZE;
  const endIdx = Math.min(totalItems, startIdx + REVIEW_PAGE_SIZE);
  const pageItems = items.slice(startIdx, endIdx);

  renderReviewPaginationBar(reviewPaginationTop, totalItems, totalPages, startIdx, endIdx);
  renderReviewPaginationBar(reviewPaginationBottom, totalItems, totalPages, startIdx, endIdx);

  if (pageItems.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'review-empty-state';
    empty.textContent = query
      ? `Tidak ditemukan soal yang cocok dengan "${state.reviewSearchQuery.trim()}".`
      : 'Tidak ada soal pada kategori filter ini.';
    reviewListEl.replaceChildren(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  pageItems.forEach((item) => {
    const q = item.question;
    const card = document.createElement('article');
    card.className = 'review-item';

    const head = document.createElement('div');
    head.className = 'review-item-head';

    const leftMeta = document.createElement('div');
    leftMeta.style.display = 'flex';
    leftMeta.style.gap = '0.45rem';
    leftMeta.style.flexWrap = 'wrap';
    leftMeta.innerHTML = `<span class="q-number-badge">No. ${q.number}</span><span class="tag tag-${q.category.toLowerCase()}">${q.category}</span><span class="q-subtopic-badge">${q.subtopic}</span>`;

    const rightMeta = document.createElement('div');
    rightMeta.className = 'review-item-actions';

    const badge = document.createElement('span');
    if (q.category === 'TKP') {
      badge.className = `status-badge ${item.earned >= 4 ? 'is-pass' : item.earned > 0 ? 'is-info' : 'is-fail'}`;
      badge.textContent = item.selectedLetter ? `Skor Diperoleh: +${item.earned} poin` : 'Kosong (0 poin)';
    } else {
      badge.className = `status-badge ${item.status === 'correct' ? 'is-pass' : 'is-fail'}`;
      badge.textContent = item.status === 'correct' ? 'Benar (+5)' : item.status === 'wrong' ? 'Salah (0)' : 'Kosong (0)';
    }
    rightMeta.appendChild(badge);

    if (canSaveQuestion(q)) {
      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      const savedNow = isQuestionSaved(q.id);
      saveBtn.className = `btn btn-outline btn-sm btn-bookmark${savedNow ? ' is-saved' : ''}`;
      saveBtn.setAttribute('aria-pressed', String(savedNow));
      saveBtn.textContent = savedNow ? 'Tersimpan' : 'Simpan';
      saveBtn.addEventListener('click', () => {
        const nextSaved = toggleBookmarkQuestion(q);
        saveBtn.classList.toggle('is-saved', nextSaved);
        saveBtn.setAttribute('aria-pressed', String(nextSaved));
        saveBtn.textContent = nextSaved ? 'Tersimpan' : 'Simpan';
        syncSavedBankUI();
        updateSaveAllWrongButton();
        if (state.activeReviewFilter === 'saved' && !nextSaved) {
          renderReviewList();
        }
      });
      rightMeta.appendChild(saveBtn);
    }

    head.append(leftMeta, rightMeta);

    const promptP = document.createElement('p');
    promptP.className = 'review-question-text';
    promptP.textContent = q.prompt;

    card.append(head, promptP);

    if (q.stimulusHtml) {
      const stim = document.createElement('div');
      stim.className = 'q-stimulus';
      stim.innerHTML = q.stimulusHtml;
      card.appendChild(stim);
    }

    const ansDiv = document.createElement('div');
    ansDiv.className = 'review-answers';

    if (q.category === 'TKP') {
      const bestOpt = [...q.options].sort((a, b) => b.score - a.score)[0];
      const userLine = document.createElement('div');
      userLine.innerHTML = `<strong>Jawaban Anda:</strong> ${item.selectedOpt ? `${item.selectedOpt.letter}. ${item.selectedOpt.text} (Bobot ${item.selectedOpt.score})` : '<em>Tidak dijawab</em>'}`;
      const bestLine = document.createElement('div');
      bestLine.innerHTML = `<strong>Opsi Poin Tertinggi (5):</strong> ${bestOpt.letter}. ${bestOpt.text}`;
      ansDiv.append(userLine, bestLine);
    } else if (q.isFiguralOptions) {
      const correctOpt = q.options.find((o) => o.isCorrect);
      const userLine = document.createElement('div');
      userLine.innerHTML = `<strong>Jawaban Anda:</strong> ${item.selectedLetter ? `Opsi ${item.selectedLetter}` : '<em>Tidak dijawab</em>'} &nbsp;|&nbsp; <strong>Kunci Jawaban:</strong> Opsi ${correctOpt.letter}`;
      ansDiv.appendChild(userLine);
    } else {
      const correctOpt = q.options.find((o) => o.isCorrect);
      const userLine = document.createElement('div');
      userLine.innerHTML = `<strong>Jawaban Anda:</strong> ${item.selectedOpt ? `${item.selectedOpt.letter}. ${item.selectedOpt.text}` : '<em>Tidak dijawab</em>'}`;
      const keyLine = document.createElement('div');
      keyLine.innerHTML = `<strong>Kunci Jawaban:</strong> ${correctOpt.letter}. ${correctOpt.text}`;
      ansDiv.append(userLine, keyLine);
    }

    const explDiv = document.createElement('div');
    explDiv.className = 'review-explanation';
    explDiv.innerHTML = `<strong>Pembahasan:</strong> ${q.explanation}`;

    card.append(ansDiv, explDiv);
    frag.appendChild(card);
  });

  reviewListEl.replaceChildren(frag);
}

weaknessFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.activeWeaknessFilter = btn.dataset.weaknessFilter;
    weaknessFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderWeaknessAnalysis();
  });
});

reviewFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.activeReviewFilter = btn.dataset.reviewFilter;
    state.reviewPage = 1;
    reviewFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderReviewList();
  });
});

if (reviewSearchInput) {
  reviewSearchInput.addEventListener('input', () => {
    state.reviewSearchQuery = reviewSearchInput.value;
    state.reviewPage = 1;
    renderReviewList();
  });
}

if (btnSaveAllWrong) {
  btnSaveAllWrong.addEventListener('click', () => {
    const lowQuestions = getLowScoreReviewQuestions();
    if (lowQuestions.length === 0) return;
    recordMissedQuestions(lowQuestions);
    syncSavedBankUI();
    updateSaveAllWrongButton();
    renderReviewList();
  });
}

// =========================================================================
// RESULT ACTIONS & DOWNLOAD PNG / PDF
// =========================================================================
btnPrintPdf.addEventListener('click', () => {
  window.print();
});

btnDownloadPng.addEventListener('click', () => {
  if (!state.lastResult || !state.lastCompletedMeta) return;
  downloadScoreCardPNG(state.lastResult, state.lastCompletedMeta);
});

btnRetryTest.addEventListener('click', () => {
  if (state.participantName) {
    inputParticipantName.value = state.participantName;
  }
  modalStart.showModal();
});

btnBackHome.addEventListener('click', () => {
  switchView('landing');
});

function downloadScoreCardPNG(res, meta) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Latar belakang putih bersih + aksen grid halus
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 1200, 720);

  ctx.strokeStyle = 'rgba(37, 99, 235, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1200; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 720);
    ctx.stroke();
  }
  for (let y = 0; y <= 720; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1200, y);
    ctx.stroke();
  }

  // Kartu utama
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(48, 44, 1104, 632, 20);
  ctx.fill();
  ctx.stroke();

  // Header bar biru solid (tanpa gradasi)
  ctx.fillStyle = '#1d4ed8';
  ctx.beginPath();
  ctx.roundRect(48, 44, 1104, 128, [20, 20, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Belajar', 88, 102);
  const belajarWidth = ctx.measureText('Belajar ').width;
  ctx.fillStyle = '#93c5fd';
  ctx.fillText('Dulu', 88 + belajarWidth, 102);
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#dbeafe';
  ctx.fillText('Laporan Hasil Try Out CAT SKD CPNS 2026', 88, 136);

  // Total Skor Badge di kanan atas (lebar cukup & center-aligned agar tidak meluber)
  const badgeX = 876;
  const badgeW = 236;
  const badgeCenterX = badgeX + badgeW / 2;
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.roundRect(badgeX, 66, badgeW, 84, 12);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('TOTAL SKOR SKD', badgeCenterX, 92);
  ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${res.totalScore} / 550`, badgeCenterX, 136);
  ctx.textAlign = 'left';

  // Info peserta
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Peserta: ${meta.participantName}`, 88, 220);
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText(`Formasi: ${res.track.label}   -   Durasi: ${meta.usedDurationText}   -   ${meta.dateText}`, 88, 252);

  // Banner status
  ctx.fillStyle = res.passed ? '#dcfce7' : '#fef2f2';
  ctx.strokeStyle = res.passed ? '#86efac' : '#fecaca';
  ctx.beginPath();
  ctx.roundRect(88, 276, 1024, 52, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = res.passed ? '#14532d' : '#991b1b';
  ctx.font = '800 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    res.passed
      ? 'STATUS: MEMENUHI NILAI AMBANG BATAS (PASSING GRADE)'
      : 'STATUS: BELUM MEMENUHI NILAI AMBANG BATAS (PASSING GRADE)',
    112,
    309
  );

  // 3 Kartu Subtes
  const cards = [
    {
      title: 'TWK (Wawasan Kebangsaan)',
      score: res.stats.TWK.score,
      max: 150,
      pg: res.track.twkMin ? `Ambang Batas: ${res.track.twkMin}` : 'Mengacu Kumulatif',
      detail: `Benar ${res.stats.TWK.correct} - Salah ${res.stats.TWK.wrong} - Kosong ${res.stats.TWK.empty}`,
      accent: '#3730a3'
    },
    {
      title: 'TIU (Intelegensia Umum)',
      score: res.stats.TIU.score,
      max: 175,
      pg: `Ambang Batas: ${res.track.tiuMin}`,
      detail: `Benar ${res.stats.TIU.correct} - Salah ${res.stats.TIU.wrong} - Kosong ${res.stats.TIU.empty}`,
      accent: '#2563eb'
    },
    {
      title: 'TKP (Karakteristik Pribadi)',
      score: res.stats.TKP.score,
      max: 225,
      pg: res.track.tkpMin ? `Ambang Batas: ${res.track.tkpMin}` : `Kumulatif Min: ${res.track.cumulativeMin}`,
      detail: `Dijawab ${res.stats.TKP.answered} - Kosong ${res.stats.TKP.empty} dari 45 soal`,
      accent: '#16a34a'
    }
  ];

  cards.forEach((c, idx) => {
    const x = 88 + idx * 350;
    const y = 356;
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(x, y, 324, 210, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = c.accent;
    ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(c.title, x + 22, y + 38);

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 54px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(c.score), x + 22, y + 108);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`/ ${c.max}`, x + 132, y + 108);

    ctx.fillStyle = '#334155';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(c.pg, x + 22, y + 148);

    ctx.fillStyle = '#475569';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(c.detail, x + 22, y + 178);
  });

  // Footer catatan penting
  ctx.fillStyle = '#64748b';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Catatan: Memenuhi passing grade tidak otomatis lolos ke tahap berikutnya; kelulusan akhir ditentukan oleh peringkat & ketentuan formasi.',
    88,
    622
  );

  const link = document.createElement('a');
  const safeName = meta.participantName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'peserta';
  link.download = `Hasil_TryOut_SKD_${safeName}_Belajar_Dulu.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
