import {
  TRACK_CONFIGS,
  generateExamPacket,
  evaluateExamResults,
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

// Landing filter & Bedah Soal
const btnMobileNav = document.getElementById('btn-mobile-nav');
const mainNav = document.getElementById('main-nav');
const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
const materiCards = document.querySelectorAll('.materi-card[data-category]');
const bedahFilterPills = document.querySelectorAll('.filter-pill[data-bedah-filter]');
const bedahTopicGrid = document.getElementById('bedah-topic-grid');
const bedahDetailCard = document.getElementById('bedah-detail-card');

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
const weaknessFilters = document.querySelectorAll('[data-weakness-filter]');
const weaknessSummaryEl = document.getElementById('res-weakness-summary');
const weaknessCardsEl = document.getElementById('res-weakness-cards');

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
  remainingSeconds: 0,
  totalAllocatedSeconds: 0,
  timerIntervalId: null,
  violations: 0,
  lastViolationTs: 0,
  graceUntilTs: 0,
  lastResult: null,
  lastCompletedMeta: null,
  activeReviewFilter: 'all',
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
      meta: '100 Menit - TWK ≥ 65, TIU ≥ 80, TKP ≥ 166'
    },
    {
      value: 'cumlaude',
      title: 'Cum Laude & Diaspora',
      meta: '100 Menit - Kumulatif ≥ 311, TIU ≥ 85'
    },
    {
      value: 'disabilitas_umum',
      title: 'Disabilitas & Putra/Putri Papua',
      meta: '100 Menit - Kumulatif ≥ 286, TIU ≥ 60'
    },
    {
      value: 'disabilitas_netra',
      title: 'Disabilitas Sensorik Netra',
      meta: '130 Menit - Kumulatif ≥ 286, TIU ≥ 60'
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
// VIEW SWITCHING
// =========================================================================
function switchView(target) {
  viewLanding.hidden = target !== 'landing';
  viewExam.hidden = target !== 'exam';
  viewResult.hidden = target !== 'result';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// =========================================================================
// LANDING PAGE LOGIC
// =========================================================================
if (btnMobileNav && mainNav) {
  btnMobileNav.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    btnMobileNav.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      btnMobileNav.setAttribute('aria-expanded', 'false');
    });
  });
}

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
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      clickLockUntil = Date.now() + 700;
      setActiveLink(id);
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

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });

    materiCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
    });
  });
});

// Bedah Soal SKD
function getFilteredBedahItems() {
  if (state.bedahFilter === 'all') return BEDAH_SOAL_DATA;
  return BEDAH_SOAL_DATA.filter((item) => item.category === state.bedahFilter);
}

function renderBedahTopics() {
  if (!bedahTopicGrid) return;
  const visibleItems = getFilteredBedahItems();
  if (!visibleItems.some((item) => item.id === state.bedahSelectedId) && visibleItems.length > 0) {
    state.bedahSelectedId = visibleItems[0].id;
  }

  const frag = document.createDocumentFragment();
  visibleItems.forEach((item) => {
    const active = item.id === state.bedahSelectedId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `bedah-topic-btn${active ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(active));
    btn.dataset.bedahId = item.id;

    const meta = document.createElement('span');
    meta.className = 'bedah-topic-meta';

    const catEl = document.createElement('span');
    catEl.className = 'bedah-topic-cat';
    catEl.textContent = item.category;

    const nameEl = document.createElement('span');
    nameEl.className = 'bedah-topic-name';
    nameEl.textContent = item.title;

    meta.append(catEl, nameEl);
    btn.append(meta);

    btn.addEventListener('click', () => {
      state.bedahSelectedId = item.id;
      renderBedahTopics();
      renderBedahDetail();
    });

    frag.appendChild(btn);
  });

  bedahTopicGrid.replaceChildren(frag);
}

function renderBedahDetail() {
  if (!bedahDetailCard) return;
  const visibleItems = getFilteredBedahItems();
  const activeIdx = Math.max(
    0,
    visibleItems.findIndex((item) => item.id === state.bedahSelectedId)
  );
  const item = visibleItems[activeIdx] || BEDAH_SOAL_DATA[0];
  if (!item) return;

  const pickedLetter = state.bedahSelectedAnswers.get(item.id) || null;
  const hasPicked = Boolean(pickedLetter);
  const isTkp = item.category === 'TKP';

  // Header
  const head = document.createElement('div');
  head.className = 'bedah-detail-head';

  const headLeft = document.createElement('div');
  const badgesRow = document.createElement('div');
  badgesRow.className = 'bedah-head-badges';

  const catTag = document.createElement('span');
  catTag.className = `tag tag-${item.category.toLowerCase()}`;
  catTag.textContent = item.category;

  const focusPill = document.createElement('span');
  focusPill.className = 'bedah-focus-pill';
  focusPill.textContent = item.focusTag;

  badgesRow.append(catTag, focusPill);

  const titleEl = document.createElement('h3');
  titleEl.textContent = item.title;
  headLeft.append(badgesRow, titleEl);
  head.append(headLeft);

  // Kotak Soal & Uji Coba Opsi
  const questionBox = document.createElement('div');
  questionBox.className = 'bedah-question-box';

  const kicker = document.createElement('span');
  kicker.className = 'bedah-box-kicker';
  kicker.textContent = 'Contoh Soal (Klik salah satu opsi untuk menguji jawaban)';

  const promptEl = document.createElement('p');
  promptEl.className = 'bedah-question-prompt';
  promptEl.textContent = item.prompt;

  questionBox.append(kicker);

  if (item.stimulusHtml) {
    const stimDiv = document.createElement('div');
    stimDiv.className = 'q-stimulus';
    stimDiv.innerHTML = item.stimulusHtml;
    questionBox.append(stimDiv);
  }

  questionBox.append(promptEl);

  const optionsList = document.createElement('div');
  optionsList.className = 'bedah-options-list';

  item.options.forEach((opt) => {
    const optBtn = document.createElement('button');
    optBtn.type = 'button';
    optBtn.className = 'bedah-opt-btn';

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

    const textEl = document.createElement('span');
    textEl.textContent = opt.text;

    optBtn.append(letterEl, textEl);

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
      renderBedahDetail();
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
        feedbackEl.textContent = `Pilihan ${pickedLetter} bernilai +${chosenOpt.score} poin. Opsi dengan poin tertinggi (5) adalah ${item.correctLetter}.`;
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

  // Penjabaran Maksud Soal & Tips Trik Efisien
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
  tipsTitle.textContent = 'Tips & Trik Pengerjaan Efisien';
  const tipsList = document.createElement('ul');
  tipsList.className = 'bedah-tips-list';
  item.tipsTrik.forEach((stepText) => {
    const li = document.createElement('li');
    li.textContent = stepText;
    tipsList.append(li);
  });
  tipsBox.append(tipsTitle, tipsList);

  breakdownGrid.append(intentBox, tipsBox);

  // Pembahasan & Kunci Jawaban
  const keyBox = document.createElement('section');
  keyBox.className = 'bedah-analysis-box is-key';
  const keyTitle = document.createElement('h4');
  keyTitle.textContent = isTkp
    ? `Kunci Poin Tertinggi (Opsi ${item.correctLetter} — 5 Poin)`
    : `Kunci Jawaban (Opsi ${item.correctLetter})`;
  const keyText = document.createElement('p');
  keyText.textContent = item.pembahasan;
  keyBox.append(keyTitle, keyText);

  // Footer navigasi antar materi
  const footer = document.createElement('div');
  footer.className = 'bedah-detail-footer';

  const btnPrev = document.createElement('button');
  btnPrev.type = 'button';
  btnPrev.className = 'btn btn-outline btn-sm';
  btnPrev.textContent = '← Sebelumnya';
  btnPrev.disabled = visibleItems.length <= 1;
  btnPrev.addEventListener('click', () => {
    const prevIdx = (activeIdx - 1 + visibleItems.length) % visibleItems.length;
    state.bedahSelectedId = visibleItems[prevIdx].id;
    renderBedahTopics();
    renderBedahDetail();
  });

  const btnNext = document.createElement('button');
  btnNext.type = 'button';
  btnNext.className = 'btn btn-primary btn-sm';
  btnNext.textContent = 'Selanjutnya →';
  btnNext.disabled = visibleItems.length <= 1;
  btnNext.addEventListener('click', () => {
    const nextIdx = (activeIdx + 1) % visibleItems.length;
    state.bedahSelectedId = visibleItems[nextIdx].id;
    renderBedahTopics();
    renderBedahDetail();
  });

  footer.append(btnPrev, btnNext);
  bedahDetailCard.replaceChildren(head, questionBox, breakdownGrid, keyBox, footer);
}

bedahFilterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.bedahFilter = pill.dataset.bedahFilter || 'all';
    bedahFilterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderBedahTopics();
    renderBedahDetail();
  });
});

renderBedahTopics();
renderBedahDetail();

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

  // Ragu-ragu button state
  const isRagu = state.raguSet.has(num);
  btnToggleRagu.setAttribute('aria-pressed', String(isRagu));
  btnToggleRagu.textContent = isRagu ? 'Batalkan Ragu-ragu' : 'Tandai Ragu-ragu';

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
    modalViolation.showModal();
  }
}

async function disqualifyParticipant() {
  stopCountdown();
  state.examActive = false;
  state.questions = [];
  state.answers.clear();
  state.raguSet.clear();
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
        modalFullscreenPrompt.showModal();
      }
    }, 280);
  }
});

btnAckViolation.addEventListener('click', async () => {
  state.graceUntilTs = Date.now() + 1200;
  modalViolation.close();
  if (!document.fullscreenElement) {
    await requestAppFullscreen();
  }
});

btnReenterFs.addEventListener('click', async () => {
  state.graceUntilTs = Date.now() + 1200;
  modalFullscreenPrompt.close();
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
  stopCountdown();
  state.examActive = false;
  markSessionActive(false);

  const usedSeconds = Math.max(1, state.totalAllocatedSeconds - state.remainingSeconds);
  const evaluation = evaluateExamResults(state.questions, state.answers, state.trackId);

  const now = new Date();
  const formattedDate = now.toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short'
  });

  state.lastResult = evaluation;
  state.lastCompletedMeta = {
    participantName: state.participantName,
    usedDurationText: `${Math.floor(usedSeconds / 60)} menit ${usedSeconds % 60} detik`,
    dateText: formattedDate
  };

  await exitAppFullscreen();
  renderResultView(evaluation, state.lastCompletedMeta);
  switchView('result');
}

function renderResultView(res, meta) {
  const { track, stats, totalScore, passed, twkPassed, tiuPassed, tkpPassed, cumulativePassed } = res;

  document.getElementById('res-total-score').textContent = String(totalScore);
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

  // TWK Card
  document.getElementById('res-twk-score').textContent = String(stats.TWK.score);
  document.getElementById('res-twk-pg').textContent = track.twkMin ? String(track.twkMin) : 'Ikut Kumulatif';
  document.getElementById('res-twk-bar').style.inlineSize = `${Math.round((stats.TWK.score / 150) * 100)}%`;
  document.getElementById('res-twk-stats').textContent =
    `Benar: ${stats.TWK.correct} - Salah: ${stats.TWK.wrong} - Kosong: ${stats.TWK.empty} (dari 30 soal)`;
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
  document.getElementById('res-tiu-stats').textContent =
    `Benar: ${stats.TIU.correct} - Salah: ${stats.TIU.wrong} - Kosong: ${stats.TIU.empty} (dari 35 soal)`;
  const tiuBadge = document.getElementById('res-tiu-badge');
  tiuBadge.textContent = tiuPassed ? 'LULUS PG' : 'BELUM LULUS';
  tiuBadge.className = `status-badge ${tiuPassed ? 'is-pass' : 'is-fail'}`;

  // TKP Card
  document.getElementById('res-tkp-score').textContent = String(stats.TKP.score);
  document.getElementById('res-tkp-pg').textContent = track.tkpMin ? String(track.tkpMin) : `Kumulatif ≥ ${track.cumulativeMin}`;
  document.getElementById('res-tkp-bar').style.inlineSize = `${Math.round((stats.TKP.score / 225) * 100)}%`;
  const avgTkp = stats.TKP.answered > 0 ? (stats.TKP.score / 45).toFixed(2) : '0.00';
  document.getElementById('res-tkp-stats').textContent =
    `Dijawab: ${stats.TKP.answered} - Kosong: ${stats.TKP.empty} - Rata-rata: ${avgTkp} poin/soal`;
  const tkpBadge = document.getElementById('res-tkp-badge');
  if (track.mode === 'per_subtest') {
    tkpBadge.textContent = tkpPassed ? 'LULUS PG' : 'BELUM LULUS';
    tkpBadge.className = `status-badge ${tkpPassed ? 'is-pass' : 'is-fail'}`;
  } else {
    tkpBadge.textContent = cumulativePassed ? 'KUMULATIF LULUS' : 'KUMULATIF KURANG';
    tkpBadge.className = `status-badge ${cumulativePassed ? 'is-pass' : 'is-fail'}`;
  }

  state.activeWeaknessFilter = 'weak';
  weaknessFilters.forEach((b) => b.classList.toggle('is-active', b.dataset.weaknessFilter === 'weak'));
  renderWeaknessAnalysis();

  state.activeReviewFilter = 'all';
  reviewFilters.forEach((b) => b.classList.toggle('is-active', b.dataset.reviewFilter === 'all'));
  renderReviewList();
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

  // 2. Kartu Analisis Subtopik
  const showAll = state.activeWeaknessFilter === 'all';
  const items = showAll ? subtopics : weakSubtopics;
  const cardsFrag = document.createDocumentFragment();

  if (!showAll && items.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'weakness-empty-state';
    emptyState.textContent =
      'Luar biasa! Tidak ada subtopik dengan capaian di bawah 80%. Klik "Semua Topik" jika ingin melihat rincian seluruh materi.';
    cardsFrag.appendChild(emptyState);
    weaknessCardsEl.replaceChildren(cardsFrag);
    return;
  }

  items.forEach((topic) => {
    const card = document.createElement('article');
    card.className = `weakness-card priority-${topic.priority}`;

    const head = document.createElement('div');
    head.className = 'weakness-card-head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'weakness-card-title-wrap';

    const catTag = document.createElement('span');
    catTag.className = `tag tag-${topic.category.toLowerCase()}`;
    catTag.style.alignSelf = 'flex-start';
    catTag.textContent = topic.category;

    const titleEl = document.createElement('h3');
    titleEl.textContent = topic.subtopic;

    titleWrap.append(catTag, titleEl);

    const priorityBadge = document.createElement('span');
    priorityBadge.className = `weakness-priority-badge is-${topic.priority}`;
    priorityBadge.textContent = topic.priorityLabel;

    head.append(titleWrap, priorityBadge);

    const metrics = document.createElement('div');
    metrics.className = 'weakness-metrics';
    const scoreText = document.createElement('span');
    scoreText.innerHTML = `Skor Topik: <strong>${topic.earnedPoints} / ${topic.maxPoints}</strong> (${topic.pct}%)`;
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
    if (topic.category === 'TKP') {
      detail.textContent = `Dari ${topic.totalQuestions} soal: ${topic.correctOrOptimalCount} poin maksimal (5), ${topic.partialCount} belum maksimal (1–4), ${topic.emptyCount} kosong.`;
    } else {
      detail.textContent = `Dari ${topic.totalQuestions} soal: ${topic.correctOrOptimalCount} benar, ${topic.wrongCount} salah, ${topic.emptyCount} kosong.`;
    }

    const tip = document.createElement('div');
    tip.className = 'weakness-tip';
    const tipLabel = document.createElement('strong');
    tipLabel.textContent = 'Saran Belajar: ';
    tip.append(tipLabel, document.createTextNode(topic.studyTip));

    card.append(head, metrics, barTrack, detail, tip);
    cardsFrag.appendChild(card);
  });

  weaknessCardsEl.replaceChildren(cardsFrag);
}

function renderReviewList() {
  if (!state.lastResult) return;
  const filter = state.activeReviewFilter;
  const items = state.lastResult.reviewItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'wrong') {
      return item.status === 'wrong' || item.status === 'empty' || (item.question.category === 'TKP' && item.earned < 5);
    }
    return item.question.category === filter;
  });

  const frag = document.createDocumentFragment();
  items.forEach((item) => {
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

    const badge = document.createElement('span');
    if (q.category === 'TKP') {
      badge.className = `status-badge ${item.earned >= 4 ? 'is-pass' : item.earned > 0 ? 'is-info' : 'is-fail'}`;
      badge.textContent = item.selectedLetter ? `Skor Diperoleh: +${item.earned} poin` : 'Kosong (0 poin)';
    } else {
      badge.className = `status-badge ${item.status === 'correct' ? 'is-pass' : 'is-fail'}`;
      badge.textContent = item.status === 'correct' ? 'Benar (+5)' : item.status === 'wrong' ? 'Salah (0)' : 'Kosong (0)';
    }

    head.append(leftMeta, badge);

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
    reviewFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderReviewList();
  });
});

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

  // Header bar biru
  const grad = ctx.createLinearGradient(48, 44, 1152, 160);
  grad.addColorStop(0, '#1d4ed8');
  grad.addColorStop(1, '#2563eb');
  ctx.fillStyle = grad;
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

  // Total Skor Badge di kanan atas
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.roundRect(920, 66, 196, 84, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('TOTAL SKOR SKD', 950, 92);
  ctx.font = '800 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${res.totalScore} / 550`, 946, 136);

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
