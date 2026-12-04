import './styles.css';
import {
  FLASHCARDS,
  GLOSSARY,
  INTERVIEW_QUESTIONS,
  LEARNING_STAGES,
  NODES,
  SCENARIOS,
  STUDY_TEMPLATES,
} from './data/pacsData.js';
import { PacsScene } from './scene/PacsScene.js';
import { initWorkstationModal } from './ui/workstationModal.js';
import { initDicomInspectorModal } from './ui/dicomInspectorModal.js';
import { initGuideModal } from './ui/guideModal.js';

// Core DOM Elements
const canvas = document.getElementById('scene-canvas');
const labelsLayer = document.getElementById('labels-layer');
const leftPanel = document.getElementById('left-panel');
const leftEyebrow = document.getElementById('left-panel-eyebrow');
const reopenLeftBtn = document.getElementById('btn-reopen-left');

const inspectorPanel = document.getElementById('inspector-panel');
const inspectorZone = document.getElementById('inspector-zone');
const inspectorName = document.getElementById('inspector-name');
const inspectorBody = document.getElementById('inspector-body');

const consolePanel = document.getElementById('console-panel');
const consoleLogEl = document.getElementById('console-log');
const tickerPreview = document.getElementById('ticker-preview');
const cameraDock = document.getElementById('camera-dock');
const toggleConsoleBtn = document.getElementById('btn-toggle-console');

const masteryText = document.getElementById('mastery-text');
const welcomeCard = document.getElementById('welcome-card');
const demoBanner = document.getElementById('demo-banner');
const demoBannerText = document.getElementById('demo-banner-text');
const autoDemoBtn = document.getElementById('btn-auto-demo');
const lookCuePill = document.getElementById('look-cue-pill');
const lookCueText = document.getElementById('look-cue-text');
const cuePulseBtn = document.getElementById('btn-cue-pulse');
const coachStatsEl = document.getElementById('coach-stats');
const coachTipEl = document.getElementById('coach-tip');
const coachGoBtn = document.getElementById('btn-coach-go');

// Troubleshoot DOM
const ticketQueueView = document.getElementById('ticket-queue-view');
const ticketSolvedCount = document.getElementById('ticket-solved-count');
const scenarioListEl = document.getElementById('scenario-list');
const runbookCard = document.getElementById('runbook-card');
const runbookSeverity = document.getElementById('runbook-severity');
const runbookTicket = document.getElementById('runbook-ticket');
const runbookTitle = document.getElementById('runbook-title');
const runbookCaller = document.getElementById('runbook-caller');
const runbookDesc = document.getElementById('runbook-desc');
const runbookTriage = document.getElementById('runbook-triage');
const runbookTriageChoices = document.getElementById('runbook-triage-choices');
const runbookTriageFeedback = document.getElementById('runbook-triage-feedback');
const runbookDiff = document.getElementById('runbook-diff');
const runbookDiffTitle = document.getElementById('runbook-diff-title');
const runbookDiffRows = document.getElementById('runbook-diff-rows');
const runbookSteps = document.getElementById('runbook-steps');
const runbookLesson = document.getElementById('runbook-lesson');
const runbookInterviewTip = document.getElementById('runbook-interview-tip');
const runbookActions = document.getElementById('runbook-actions');
const tpStep1 = document.getElementById('tp-step-1');
const tpStep2 = document.getElementById('tp-step-2');
const tpStep3 = document.getElementById('tp-step-3');
const traceTitleEl = document.getElementById('trace-title');
const traceAccEl = document.getElementById('trace-acc');
const traceStepsEl = document.getElementById('trace-steps');

const globalStatusPill = document.getElementById('global-status-pill');
const systemStatusDot = document.getElementById('system-status-dot');
const kpiDicom = document.getElementById('kpi-dicom');
const kpiHl7 = document.getElementById('kpi-hl7');
const kpiStudies = document.getElementById('kpi-studies');
const kpiExceptions = document.getElementById('kpi-exceptions');

// App State
let currentMode = 'learn';
let activeStageIdx = 0;
let activeScenarioId = 'normal';
let diagCompleted = false;
let fixCompleted = false;
let activeLogFilter = 'all';
let demoTimer = null;

const PROGRESS_KEY = 'pacs_3d_progress_v1';
function load3dProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        masteredStages: new Set(Array.isArray(p.masteredStages) ? p.masteredStages : []),
        tickets: new Set(Array.isArray(p.tickets) ? p.tickets : []),
        confidentQs: new Set(Array.isArray(p.confidentQs) ? p.confidentQs : []),
        masteredCards: new Set(Array.isArray(p.masteredCards) ? p.masteredCards : []),
        pipelineBuilt: Boolean(p.pipelineBuilt),
      };
    }
  } catch {
    // Ignore storage issues
  }
  return {
    masteredStages: new Set(),
    tickets: new Set(),
    confidentQs: new Set(),
    masteredCards: new Set(),
    pipelineBuilt: false,
  };
}

const initialProg = load3dProgress();
const masteredStages = initialProg.masteredStages;
const solvedTickets = initialProg.tickets;
const confidentQs = initialProg.confidentQs;
const masteredCards = initialProg.masteredCards;
let pipelineBuilt = initialProg.pipelineBuilt;
const allLogs = [];

function save3dProgress() {
  try {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({
        masteredStages: Array.from(masteredStages),
        tickets: Array.from(solvedTickets),
        confidentQs: Array.from(confidentQs),
        masteredCards: Array.from(masteredCards),
        pipelineBuilt,
      })
    );
  } catch {
    // Ignore
  }
}

function dismissWelcome() {
  welcomeCard?.classList.add('hidden');
}

// Verified Mastery Tracker (6 quiz-verified stages + 5 solved tickets + 1 pipeline drill = 12)
let activeCoachAction = () => {};

function updateStudyCoach() {
  if (!coachStatsEl || !coachTipEl || !coachGoBtn) return;
  coachStatsEl.textContent = `Quizzes ${masteredStages.size}/6 · Pipeline ${pipelineBuilt ? '✓' : '—'} · Cards ${masteredCards.size}/${FLASHCARDS.length}`;

  const nextUnmasteredIdx = LEARNING_STAGES.findIndex((_, i) => !masteredStages.has(i));
  if (nextUnmasteredIdx !== -1) {
    const st = LEARNING_STAGES[nextUnmasteredIdx];
    coachTipEl.textContent = `Next 2-min goal: Study Stage ${st.step} (${st.shortTitle.slice(3)}) & pass its 10s quiz to verify mastery.`;
    coachGoBtn.textContent = `Stage ${st.step} Quiz →`;
    activeCoachAction = () => {
      switchLearnTab('tour');
      selectLearnStage(nextUnmasteredIdx, true);
      setStageSubTab('quiz');
    };
  } else if (!pipelineBuilt) {
    coachTipEl.textContent = 'All 6 stage quizzes passed! Now test recall: build the 6-stage pipeline from memory.';
    coachGoBtn.textContent = 'Build Pipeline →';
    activeCoachAction = () => {
      switchLearnTab('memory');
      switchMemoryTab('pipeline');
    };
  } else if (masteredCards.size < FLASHCARDS.length) {
    coachTipEl.textContent = `Pipeline mastered! Drill the remaining ${FLASHCARDS.length - masteredCards.size} spaced-repetition flashcards.`;
    coachGoBtn.textContent = 'Drill Cards →';
    activeCoachAction = () => {
      switchLearnTab('memory');
      switchMemoryTab('flashcards');
    };
  } else {
    coachTipEl.textContent = 'Learn Mastery 100%! Ready for hands-on P1 Help Desk Tickets in Troubleshoot Lab.';
    coachGoBtn.textContent = 'Troubleshoot →';
    activeCoachAction = () => setMode('troubleshoot');
  }
}

coachGoBtn?.addEventListener('click', () => activeCoachAction());

function updateMastery() {
  const total = masteredStages.size + solvedTickets.size + (pipelineBuilt ? 1 : 0);
  masteryText.textContent = `${total} / 12 Verified`;
  if (ticketSolvedCount) {
    ticketSolvedCount.textContent = `${solvedTickets.size} / 5 Solved`;
  }
  updateStudyCoach();
  save3dProgress();
}

function updateLookCue(text, show = true) {
  if (!lookCuePill || !lookCueText) return;
  if (text) lookCueText.textContent = text;
  const shouldShow = show && currentMode === 'learn' && !demoTimer && welcomeCard?.classList.contains('hidden');
  lookCuePill.classList.toggle('hidden', !shouldShow);
  lookCuePill.classList.toggle('panel-closed', leftPanel.classList.contains('collapsed'));
}

// Console Telemetry Logger
function nowTime() {
  return new Date().toTimeString().slice(0, 8);
}

function pushLog(tag, msg) {
  const entry = { time: nowTime(), tag, msg };
  allLogs.unshift(entry);
  if (allLogs.length > 80) allLogs.pop();
  tickerPreview.textContent = `[${tag}] ${msg}`;
  renderLogs();
}

function renderLogs() {
  const filtered =
    activeLogFilter === 'all'
      ? allLogs
      : allLogs.filter((l) => l.tag === activeLogFilter);

  consoleLogEl.innerHTML = filtered
    .slice(0, 35)
    .map(
      (l) => `
      <div class="log-line">
        <span class="log-time">[${l.time}]</span>
        <span class="log-tag ${l.tag}">${l.tag}</span>
        <span class="log-msg">${l.msg}</span>
      </div>`
    )
    .join('');
}

// Initialize 3D Scene
const pacsScene = new PacsScene(canvas, labelsLayer, {
  onNodeSelect: (nodeConfig) => openInspector(nodeConfig),
});

// Initialize Diagnostic Reading Workstation Modal
const workstationModal = initWorkstationModal({
  onSignReport: (reportTag) => {
    pushLog('HL7', reportTag);
    pacsScene.fireStudyBurst('ws-ris', 'hl7', () => {
      pushLog('HL7', 'EHR/RIS ACK (AA) received — Order status updated to FINAL.');
    });
  },
  onFilterChange: (filterLabel) => {
    pushLog('DICOM', `RAD-WS-014 Exam Filter switched -> "${filterLabel}" (Hanging Protocol refreshed).`);
  },
});

// Initialize Client-Side DICOM Part-10 Tag Inspector Modal
const dicomModal = initDicomInspectorModal({
  onLog: (tag, msg) => pushLog(tag, msg),
});

// Initialize Illustrated Process Guide Modal (with 1-click jump to 3D stages & Memory Lab!)
const guideModal = initGuideModal({
  onJumpStage: (stageIdx) => {
    setMode('learn');
    switchLearnTab('tour');
    selectLearnStage(stageIdx, true);
  },
  onJumpMemory: (sub) => {
    setMode('learn');
    switchLearnTab('memory');
    switchMemoryTab(sub || 'pipeline');
  },
  onJumpTroubleshoot: (scenarioId) => {
    setMode('troubleshoot');
    if (scenarioId) activateScenario(scenarioId);
  },
});

// =========================================================
// MODE SWITCHING (LEARN / TROUBLESHOOT / INTERVIEW PREP)
// =========================================================
const MODE_META = {
  learn: { view: 'view-learn', eyebrow: 'INTERACTIVE LEARNING TRACK' },
  troubleshoot: { view: 'view-troubleshoot', eyebrow: 'PACS ADMIN TICKET LAB' },
  interview: { view: 'view-interview', eyebrow: 'EISENHOWER PACS ADMIN I PREP' },
};

function setMode(mode) {
  dismissWelcome();
  currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  Object.entries(MODE_META).forEach(([k, meta]) => {
    document.getElementById(meta.view).classList.toggle('hidden', k !== mode);
  });
  leftEyebrow.textContent = MODE_META[mode].eyebrow;

  // Ensure left panel is open when switching modes
  leftPanel.classList.remove('collapsed');
  reopenLeftBtn.classList.add('hidden');
  cameraDock.classList.remove('panel-closed');
  pacsScene.setLeftInset(438);

  if (mode === 'learn') {
    if (activeScenarioId !== 'normal') {
      resetScenarioQuietly();
    }
    selectLearnStage(activeStageIdx, true);
    updateLookCue(LEARNING_STAGES[activeStageIdx].lookCue, true);
  } else if (mode === 'troubleshoot') {
    stopAutoDemo();
    updateLookCue(null, false);
    pacsScene.clearFocusHighlight();
    pacsScene.setCameraPreset('overview');
    updateCameraPresetHighlight('overview');
  } else if (mode === 'interview') {
    stopAutoDemo();
    updateLookCue(null, false);
    if (activeScenarioId !== 'normal') {
      resetScenarioQuietly();
    }
    pacsScene.clearFocusHighlight();
    pacsScene.setCameraPreset('overview');
    updateCameraPresetHighlight('overview');
  }
}

document.querySelectorAll('.mode-tab').forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

// Collapse / Reopen Left Panel
document.getElementById('btn-collapse-left').addEventListener('click', () => {
  leftPanel.classList.add('collapsed');
  reopenLeftBtn.classList.remove('hidden');
  cameraDock.classList.add('panel-closed');
  lookCuePill?.classList.add('panel-closed');
  pacsScene.setLeftInset(0);
});

reopenLeftBtn.addEventListener('click', () => {
  dismissWelcome();
  leftPanel.classList.remove('collapsed');
  reopenLeftBtn.classList.add('hidden');
  cameraDock.classList.remove('panel-closed');
  lookCuePill?.classList.remove('panel-closed');
  pacsScene.setLeftInset(438);
  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === currentMode);
  });
  if (currentMode === 'learn') {
    updateLookCue(LEARNING_STAGES[activeStageIdx]?.lookCue, true);
  }
});

// Welcome Showcase Buttons
document.getElementById('btn-dismiss-welcome')?.addEventListener('click', dismissWelcome);
document.getElementById('btn-welcome-demo')?.addEventListener('click', () => {
  dismissWelcome();
  startAutoDemo();
});
document.getElementById('btn-welcome-learn')?.addEventListener('click', () => setMode('learn'));
document.getElementById('btn-welcome-lab')?.addEventListener('click', () => setMode('troubleshoot'));

// =========================================================
// MODE 1: LEARN PACS (6-STAGE LIFECYCLE + ANALOGIES + QUIZ + GLOSSARY)
// =========================================================
const stepperEl = document.getElementById('learn-stepper');
const learnTime = document.getElementById('learn-time');
const learnBadge = document.getElementById('learn-badge');
const learnTitle = document.getElementById('learn-title');
const learnAnalogy = document.getElementById('learn-analogy');
const learnSummary = document.getElementById('learn-summary');
const learnFailBox = document.getElementById('learn-fail-box');
const learnFailText = document.getElementById('learn-fail-text');
const previewFailBtn = document.getElementById('btn-preview-fail');
const learnCodeTitle = document.getElementById('learn-code-title');
const learnCodeLines = document.getElementById('learn-code-lines');
const learnCodeExplainer = document.getElementById('learn-code-explainer');
const learnTakeaways = document.getElementById('learn-takeaways');
const learnDeepLink = document.getElementById('learn-deep-link');
const learnQuizQ = document.getElementById('learn-quiz-q');
const learnQuizStatus = document.getElementById('learn-quiz-status');
const learnQuizOptions = document.getElementById('learn-quiz-options');
const learnQuizFeedback = document.getElementById('learn-quiz-feedback');
const learnQaQ = document.getElementById('learn-qa-q');
const learnQaA = document.getElementById('learn-qa-a');
const toggleStageQaBtn = document.getElementById('btn-toggle-stage-qa');
const learnStageCounter = document.getElementById('learn-stage-counter');

let activeStageSubTab = 'overview';
let failPreviewActive = false;

function setStageSubTab(tabName) {
  activeStageSubTab = tabName;
  document.querySelectorAll('.stage-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.stagetab === tabName);
  });
  ['overview', 'decode', 'quiz'].forEach((k) => {
    document.getElementById(`stage-panel-${k}`)?.classList.toggle('hidden', k !== tabName);
  });
}

document.querySelectorAll('.stage-tab').forEach((btn) => {
  btn.addEventListener('click', () => setStageSubTab(btn.dataset.stagetab));
});

function clearFailPreview(st) {
  failPreviewActive = false;
  learnFailBox.classList.add('hidden');
  previewFailBtn.classList.remove('active-fail');
  previewFailBtn.textContent = '⚡ Test Failure in 3D';
  if (st) {
    pacsScene.applyScenarioVisuals({ ...SCENARIOS[0], focusCamera: null });
    pacsScene.setFocusHighlight(st.highlightNodes, st.highlightLinks);
  }
}

function renderStepper() {
  stepperEl.innerHTML = LEARNING_STAGES.map((st, idx) => {
    const isActive = idx === activeStageIdx;
    const isMastered = masteredStages.has(idx);
    const shortLbl = st.shortTitle.split('. ')[1].split(' ')[0];
    return `
      <button class="step-pill ${isActive ? 'active' : ''} ${isMastered ? 'mastered' : ''}" data-stage="${idx}" title="${isMastered ? 'Quiz Verified ✓' : 'Pass 10s quiz to unlock ✓'}">
        <span><strong class="step-num">${st.step}</strong>${shortLbl}</span>
        ${isMastered ? '<span class="step-check">✓</span>' : '<span class="step-dot-pending">○</span>'}
      </button>`;
  }).join('');

  stepperEl.querySelectorAll('.step-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopAutoDemo();
      selectLearnStage(Number(btn.dataset.stage), true);
    });
  });
}

function selectLearnStage(idx, animateScene = true) {
  activeStageIdx = (idx + LEARNING_STAGES.length) % LEARNING_STAGES.length;
  renderStepper();

  const st = LEARNING_STAGES[activeStageIdx];
  clearFailPreview(null);
  setStageSubTab('overview');

  learnTime.textContent = st.timeLabel;
  learnBadge.textContent = st.protocolBadge;
  learnBadge.className = `tag ${st.protocolType}`;
  learnTitle.textContent = st.title;
  learnAnalogy.textContent = st.analogy;
  learnSummary.textContent = st.summary;
  learnFailText.textContent = st.failurePreview;
  learnStageCounter.textContent = `${st.step} / ${LEARNING_STAGES.length}`;

  if (animateScene) {
    updateLookCue(st.lookCue, true);
  }

  // Interactive Protocol Code Dissector
  learnCodeTitle.textContent = st.codeTitle;
  learnCodeLines.innerHTML = st.codeLines
    .map(
      (line, i) => `
      <div class="code-line ${i === 0 ? 'active' : ''}" data-idx="${i}">
        <span class="code-seg">${line.seg}</span>${line.text}
      </div>`
    )
    .join('');
  learnCodeExplainer.innerHTML = `<strong>Decoded:</strong> ${st.codeLines[0].note}`;

  learnCodeLines.querySelectorAll('.code-line').forEach((row) => {
    const activateRow = () => {
      learnCodeLines.querySelectorAll('.code-line').forEach((r) => r.classList.remove('active'));
      row.classList.add('active');
      learnCodeExplainer.innerHTML = `<strong>Decoded:</strong> ${st.codeLines[Number(row.dataset.idx)].note}`;
    };
    row.addEventListener('mouseenter', activateRow);
    row.addEventListener('click', activateRow);
  });

  // Takeaways + 1-click hands-on Admin Console deep-link
  learnTakeaways.innerHTML = st.keyTakeaways.map((t) => `<li>${t}</li>`).join('');
  if (learnDeepLink && st.adminDeepLink) {
    learnDeepLink.href = st.adminDeepLink;
    learnDeepLink.textContent = `🖥️ ${st.adminDeepLabel}`;
  }

  // Quiz-Verified Knowledge Check (Passing unlocks verified ✓ mastery!)
  const alreadyMastered = masteredStages.has(activeStageIdx);
  if (learnQuizStatus) {
    learnQuizStatus.textContent = alreadyMastered ? '✓ Quiz Verified' : 'Pass to unlock ✓';
    learnQuizStatus.classList.toggle('verified', alreadyMastered);
  }
  learnQuizQ.textContent = st.quiz.q;
  learnQuizFeedback.classList.add('hidden');
  const rot = activeStageIdx % st.quiz.options.length;
  const orderedOpts = st.quiz.options.map((_, i) => st.quiz.options[(i + rot) % st.quiz.options.length]);
  learnQuizOptions.innerHTML = orderedOpts
    .map((o, i) => `<button class="quiz-opt" data-qidx="${i}">${o.text}</button>`)
    .join('');
  learnQuizOptions.querySelectorAll('.quiz-opt').forEach((optBtn) => {
    optBtn.addEventListener('click', () => {
      const opt = orderedOpts[Number(optBtn.dataset.qidx)];
      learnQuizOptions.querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('right', 'wrong'));
      optBtn.classList.add(opt.ok ? 'right' : 'wrong');
      learnQuizFeedback.classList.remove('hidden', 'right', 'wrong');
      learnQuizFeedback.classList.add(opt.ok ? 'right' : 'wrong');
      learnQuizFeedback.textContent = `${opt.ok ? '✓ ' : '✕ '}${opt.why}`;
      if (opt.ok) {
        masteredStages.add(activeStageIdx);
        if (learnQuizStatus) {
          learnQuizStatus.textContent = '✓ Quiz Verified';
          learnQuizStatus.classList.add('verified');
        }
        renderStepper();
        updateMastery();
        pushLog('ADMIN', `Stage ${st.step} Quiz Verified ✓ (${masteredStages.size}/6 stages mastered).`);
      }
    });
  });

  // Interviewer Callout
  learnQaQ.textContent = st.interviewQ;
  learnQaA.textContent = st.interviewA;
  learnQaA.classList.add('hidden');
  toggleStageQaBtn.textContent = 'Reveal Answer';

  if (animateScene) {
    pacsScene.applyScenarioVisuals({ ...SCENARIOS[0], focusCamera: null });
    pacsScene.setCameraPreset(st.camera);
    updateCameraPresetHighlight(st.camera);
    pacsScene.setFocusHighlight(st.highlightNodes, st.highlightLinks);
    if (st.burstLink) {
      pacsScene.fireStudyBurst(st.burstLink, st.protocolType);
      setTimeout(() => pacsScene.fireStudyBurst(st.burstLink, st.protocolType), 600);
    }
    pushLog(st.protocolType === 'hl7' ? 'HL7' : st.protocolType === 'cpacs' ? 'CPACS' : 'DICOM', `Learn Stage ${st.step}/6: ${st.title}`);
  }
}

previewFailBtn.addEventListener('click', () => {
  const st = LEARNING_STAGES[activeStageIdx];
  if (failPreviewActive) {
    clearFailPreview(st);
    pushLog('ADMIN', `Restored healthy flow for Stage ${st.step}.`);
    return;
  }
  failPreviewActive = true;
  learnFailBox.classList.remove('hidden');
  previewFailBtn.classList.add('active-fail');
  previewFailBtn.textContent = '✓ Restore Normal Flow';
  pacsScene.applyScenarioVisuals({
    faultNodes: [st.highlightNodes[0]],
    warnNodes: st.highlightNodes.slice(1),
    faultLinks: [st.burstLink || st.highlightLinks[0]],
    warnLinks: [],
    focusCamera: st.camera,
  });
  pushLog('ALERT', `Failure Preview (Stage ${st.step}): ${st.failurePreview}`);
});

toggleStageQaBtn.addEventListener('click', () => {
  const hidden = learnQaA.classList.toggle('hidden');
  toggleStageQaBtn.textContent = hidden ? 'Reveal Answer' : 'Hide Answer';
});

document.getElementById('btn-prev-stage').addEventListener('click', () => {
  stopAutoDemo();
  selectLearnStage(activeStageIdx - 1, true);
});

document.getElementById('btn-next-stage').addEventListener('click', () => {
  stopAutoDemo();
  selectLearnStage(activeStageIdx + 1, true);
});

function replayCurrentStageBurst() {
  const st = LEARNING_STAGES[activeStageIdx];
  if (failPreviewActive) clearFailPreview(st);
  pacsScene.setCameraPreset(st.camera);
  st.highlightLinks.forEach((lnk, i) => {
    setTimeout(() => pacsScene.fireStudyBurst(lnk, st.protocolType), i * 260);
  });
}

document.getElementById('btn-replay-stage').addEventListener('click', replayCurrentStageBurst);
cuePulseBtn?.addEventListener('click', replayCurrentStageBurst);

// Learn Sub-Tabs (Tour vs Memory Lab vs Glossary)
function switchLearnTab(tab) {
  document.querySelectorAll('[data-learntab]').forEach((b) => b.classList.toggle('active', b.dataset.learntab === tab));
  document.getElementById('learn-tour-pane')?.classList.toggle('hidden', tab !== 'tour');
  document.getElementById('learn-memory-pane')?.classList.toggle('hidden', tab !== 'memory');
  document.getElementById('learn-glossary-pane')?.classList.toggle('hidden', tab !== 'glossary');
  if (tab === 'tour') {
    updateLookCue(LEARNING_STAGES[activeStageIdx]?.lookCue, true);
  } else if (tab === 'memory') {
    updateLookCue('Memory Lab active: every correct pipeline step lights up the live 3D hospital!', true);
  } else {
    updateLookCue(null, false);
  }
}

document.querySelectorAll('[data-learntab]').forEach((btn) => {
  btn.addEventListener('click', () => switchLearnTab(btn.dataset.learntab));
});

// =========================================================
// MEMORY LAB: DRILL 1 (6-STAGE PIPELINE BUILDER) + DRILL 2 (12 FLASHCARDS)
// =========================================================
const pipeGridEl = document.getElementById('pipe-grid');
const pipeFeedbackEl = document.getElementById('pipe-feedback');
const pipeProgFill = document.getElementById('pipe-prog-fill');
const pipePillBadge = document.getElementById('pipe-pill-badge');

const PIPELINE_CARDS = [
  { stepIdx: 0, title: 'ER Doctor Places Exam Order', sub: 'Epic Radiant / Cupid → HL7 ORM^O01', hint: 'Everything starts with the doctor placing an order in Epic (HL7 ORM^O01) to create an Accession #.' },
  { stepIdx: 1, title: 'Scanner Pulls Scheduled Worklist', sub: 'DICOM C-FIND · MWL Port 105', hint: 'Before scanning, how does the scanner pull the patient’s MRN & Accession # without manual typing? (MWL!)' },
  { stepIdx: 2, title: 'Modality Acquires & Sends Images', sub: 'DICOM C-STORE · Port 104 / 11112', hint: 'After selecting the patient from MWL, the scanner completes the scan and transmits images via DICOM C-STORE.' },
  { stepIdx: 3, title: 'PACS Matches Acc#, Archives & Prefetches', sub: 'Enterprise PACS Core + Cloud VNA', hint: 'Once C-STORE arrives, PACS matches the Accession #, archives to Cloud VNA, and prefetches prior scans.' },
  { stepIdx: 4, title: 'Reading Room Opens Hanging Protocol', sub: 'Barco Monitors + 2x2 MPR + Priors', hint: 'With images archived and priors prefetched, the doctor opens the study on the Reading Room workstation.' },
  { stepIdx: 5, title: 'Doctor Signs & Delivers Final Report', sub: 'Dictation Sync → HL7 ORU^R01 to EHR', hint: 'The final step closes the loop: signed dictation sends an HL7 ORU^R01 report back to Epic!' },
];

let pipeOrder = [];
let pipeNextExpected = 0;
let pipeMistakes = 0;

function shuffleCards(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it never starts already perfectly sorted
  if (arr.every((c, idx) => c.stepIdx === idx)) {
    [arr[0], arr[3]] = [arr[3], arr[0]];
  }
  return arr;
}

function resetPipelineGame() {
  pipeOrder = shuffleCards(PIPELINE_CARDS);
  pipeNextExpected = 0;
  pipeMistakes = 0;
  if (pipeFeedbackEl) pipeFeedbackEl.classList.add('hidden');
  renderPipelineGame();
}

function renderPipelineGame() {
  if (!pipeGridEl) return;
  const pct = Math.round((pipeNextExpected / PIPELINE_CARDS.length) * 100);
  if (pipeProgFill) pipeProgFill.style.width = `${pct}%`;
  if (pipePillBadge) pipePillBadge.textContent = pipelineBuilt ? '✓ 6/6' : `${pipeNextExpected}/6`;

  pipeGridEl.innerHTML = pipeOrder
    .map((card) => {
      const locked = card.stepIdx < pipeNextExpected;
      return `
        <button class="pipe-btn ${locked ? 'locked' : ''}" data-stepidx="${card.stepIdx}" ${locked ? 'disabled' : ''}>
          <div class="pipe-btn-main">
            <span class="pipe-btn-title">${card.title}</span>
            <span class="pipe-btn-sub">${card.sub}</span>
          </div>
          <span class="pipe-order-badge">${locked ? `✓ ${card.stepIdx + 1}` : '?'}</span>
        </button>`;
    })
    .join('');

  pipeGridEl.querySelectorAll('.pipe-btn:not(:disabled)').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.stepidx);
      const expectedCard = PIPELINE_CARDS[pipeNextExpected];
      if (picked === pipeNextExpected) {
        const st = LEARNING_STAGES[picked];
        pipeNextExpected++;
        pacsScene.setCameraPreset(st.camera);
        updateCameraPresetHighlight(st.camera);
        pacsScene.setFocusHighlight(st.highlightNodes, st.highlightLinks);
        if (st.burstLink) pacsScene.fireStudyBurst(st.burstLink, st.protocolType);
        updateLookCue(`Step ${picked + 1} Locked! ${st.lookCue}`, true);

        pipeFeedbackEl.classList.remove('hidden', 'wrong');
        pipeFeedbackEl.classList.add('right');
        if (pipeNextExpected === PIPELINE_CARDS.length) {
          pipelineBuilt = true;
          updateMastery();
          pipeFeedbackEl.innerHTML = `<strong>🎉 6/6 Pipeline Mastered!</strong> (${pipeMistakes === 0 ? 'Flawless run!' : `${pipeMistakes} miss${pipeMistakes > 1 ? 'es' : ''}`}) You can now walk an interviewer through the full hospital imaging flow from memory.`;
          pushLog('ADMIN', 'Memory Lab: 6-Stage Hospital Pipeline built from memory ✓');
        } else {
          pipeFeedbackEl.innerHTML = `<strong>✓ Step ${picked + 1} Correct:</strong> ${expectedCard.title}. Now pick <strong>Step ${pipeNextExpected + 1}</strong>!`;
        }
        renderPipelineGame();
      } else {
        pipeMistakes++;
        btn.classList.add('wrong-flash');
        setTimeout(() => btn.classList.remove('wrong-flash'), 420);
        pipeFeedbackEl.classList.remove('hidden', 'right');
        pipeFeedbackEl.classList.add('wrong');
        pipeFeedbackEl.innerHTML = `<strong>✕ Not Step ${pipeNextExpected + 1} yet.</strong> Hint: ${expectedCard.hint}`;
      }
    });
  });
}

document.getElementById('btn-pipe-reset')?.addEventListener('click', resetPipelineGame);

// Drill 2: 12-Card Spaced-Repetition Flashcard Deck
const fcProgressLabel = document.getElementById('fc-progress-label');
const fcProgFill = document.getElementById('fc-prog-fill');
const fcPillBadge = document.getElementById('fc-pill-badge');
const fcTagEl = document.getElementById('fc-tag');
const fcQueueChip = document.getElementById('fc-queue-chip');
const fcQuestionEl = document.getElementById('fc-question');
const fcAnswerWrap = document.getElementById('fc-answer-wrap');
const fcAnswerEl = document.getElementById('fc-answer');
const fcFlipRow = document.getElementById('fc-flip-row');
const fcRateRow = document.getElementById('fc-rate-row');

let fcQueue = [];
let fcFlipped = false;

function buildFlashcardQueue() {
  const unmastered = FLASHCARDS.filter((c) => !masteredCards.has(c.id));
  fcQueue = unmastered.map((c) => c.id);
  fcFlipped = false;
  renderFlashcard();
}

function renderFlashcard() {
  if (!fcQuestionEl) return;
  const total = FLASHCARDS.length;
  const mastered = masteredCards.size;
  if (fcProgressLabel) fcProgressLabel.textContent = `SPACED REPETITION · ${mastered} / ${total} MASTERED`;
  if (fcProgFill) fcProgFill.style.width = `${Math.round((mastered / total) * 100)}%`;
  if (fcPillBadge) fcPillBadge.textContent = `${mastered}/${total}`;

  if (fcQueue.length === 0) {
    fcTagEl.textContent = '100% MASTERED';
    fcTagEl.className = 'tag hl7';
    fcQueueChip.textContent = '0 remaining';
    fcQuestionEl.textContent = '🎉 You mastered all 12 PACS Admin I Flashcards!';
    fcAnswerEl.textContent = 'Click "Reset Deck" anytime before your Eisenhower Health interview for a 3-minute rapid-fire warm-up, or head into Troubleshoot Lab to fix live tickets.';
    fcAnswerWrap.classList.remove('hidden');
    fcFlipRow.classList.add('hidden');
    fcRateRow.classList.add('hidden');
    return;
  }

  const card = FLASHCARDS.find((c) => c.id === fcQueue[0]);
  fcTagEl.textContent = card.tag;
  fcTagEl.className = 'tag dicom';
  fcQueueChip.textContent = `${fcQueue.length} due in queue`;
  fcQuestionEl.textContent = card.front;
  fcAnswerEl.textContent = card.back;
  fcAnswerWrap.classList.toggle('hidden', !fcFlipped);
  fcFlipRow.classList.toggle('hidden', fcFlipped);
  fcRateRow.classList.toggle('hidden', !fcFlipped);
}

document.getElementById('btn-fc-flip')?.addEventListener('click', () => {
  fcFlipped = true;
  renderFlashcard();
});

document.getElementById('btn-fc-again')?.addEventListener('click', () => {
  if (!fcQueue.length) return;
  const currentId = fcQueue.shift();
  // Spaced-repetition re-insert: bring missed card back 2 cards later so recall sticks!
  const insertAt = Math.min(2, fcQueue.length);
  fcQueue.splice(insertAt, 0, currentId);
  fcFlipped = false;
  renderFlashcard();
});

document.getElementById('btn-fc-gotit')?.addEventListener('click', () => {
  if (!fcQueue.length) return;
  const currentId = fcQueue.shift();
  masteredCards.add(currentId);
  fcFlipped = false;
  updateMastery();
  renderFlashcard();
});

document.getElementById('btn-fc-reset')?.addEventListener('click', () => {
  masteredCards.clear();
  updateMastery();
  buildFlashcardQueue();
});

function switchMemoryTab(tab) {
  document.querySelectorAll('[data-memtab]').forEach((b) => b.classList.toggle('active', b.dataset.memtab === tab));
  document.getElementById('mem-pipeline-view')?.classList.toggle('hidden', tab !== 'pipeline');
  document.getElementById('mem-flashcards-view')?.classList.toggle('hidden', tab !== 'flashcards');
}

document.querySelectorAll('[data-memtab]').forEach((btn) => {
  btn.addEventListener('click', () => switchMemoryTab(btn.dataset.memtab));
});

resetPipelineGame();
buildFlashcardQueue();

// Searchable Glossary
const glossaryListEl = document.getElementById('glossary-list');
const glossarySearchEl = document.getElementById('glossary-search');

function renderGlossary(filter = '') {
  const q = filter.toLowerCase().trim();
  const rows = GLOSSARY.filter((g) => !q || `${g.term} ${g.full} ${g.def}`.toLowerCase().includes(q));
  glossaryListEl.innerHTML = rows.length
    ? rows
        .map(
          (g) => `
      <div class="glossary-item">
        <div class="glossary-head">
          <span class="glossary-term">${g.term}</span>
          <span class="glossary-full">${g.full}</span>
        </div>
        <p class="glossary-def">${g.def}</p>
      </div>`
        )
        .join('')
    : `<p class="muted-hint">No glossary terms match "${filter}".</p>`;
}
renderGlossary();
glossarySearchEl?.addEventListener('input', (e) => renderGlossary(e.target.value));

// =========================================================
// 60-SECOND CINEMATIC AUTO-DEMO (FOR INTERVIEWERS)
// =========================================================
function startAutoDemo() {
  if (demoTimer) {
    stopAutoDemo();
    return;
  }
  setMode('learn');
  switchLearnTab('tour');
  demoBanner.classList.remove('hidden');
  updateLookCue(null, false);
  autoDemoBtn.textContent = '■ Stop Demo';

  let step = 0;
  const runDemoStep = () => {
    const st = LEARNING_STAGES[step];
    demoBannerText.textContent = `Guided PACS Architecture Demo — Stage ${step + 1}/6: ${st.shortTitle.slice(3)}`;
    selectLearnStage(step, true);
    step++;
    if (step >= LEARNING_STAGES.length) {
      demoTimer = setTimeout(() => {
        pacsScene.clearFocusHighlight();
        pacsScene.setCameraPreset('overview');
        updateCameraPresetHighlight('overview');
        stopAutoDemo();
        pushLog('ADMIN', '60-Second Guided PACS Demo complete — try Troubleshoot Lab or Reading Workstation!');
      }, 9000);
    } else {
      demoTimer = setTimeout(runDemoStep, 9000);
    }
  };
  runDemoStep();
}

function stopAutoDemo() {
  if (demoTimer) {
    clearTimeout(demoTimer);
    demoTimer = null;
  }
  demoBanner.classList.add('hidden');
  autoDemoBtn.textContent = '▶ Demo';
  if (currentMode === 'learn') {
    updateLookCue(LEARNING_STAGES[activeStageIdx]?.lookCue, true);
  }
}

autoDemoBtn.addEventListener('click', startAutoDemo);
document.getElementById('btn-stop-demo').addEventListener('click', stopAutoDemo);

// =========================================================
// MODE 2: TROUBLESHOOT LAB (TICKET QUEUE <-> FOCUSED WORKSPACE + LIVE TRACER)
// =========================================================
document.querySelectorAll('[data-tstab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tstab;
    document.querySelectorAll('[data-tstab]').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('ts-tickets-pane')?.classList.toggle('hidden', tab !== 'tickets');
    document.getElementById('ts-tracer-pane')?.classList.toggle('hidden', tab !== 'tracer');
  });
});

document.getElementById('btn-back-tickets')?.addEventListener('click', () => {
  activateScenario('normal');
});

function resetScenarioQuietly() {
  activeScenarioId = 'normal';
  diagCompleted = false;
  fixCompleted = false;
  pacsScene.applyScenarioVisuals({ ...SCENARIOS[0], focusCamera: null });
  updateKpis(SCENARIOS[0], false);
  renderScenarioList();
  runbookCard.classList.add('hidden');
  ticketQueueView?.classList.remove('hidden');
}

function updateKpis(scenario, resolved = false) {
  const k = resolved ? SCENARIOS[0].kpis : scenario.kpis;
  kpiDicom.textContent = k.dicom;
  kpiHl7.textContent = k.hl7;
  kpiStudies.textContent = k.studies;
  kpiExceptions.textContent = k.exceptions;

  kpiDicom.className = `kpi-value ${!resolved && scenario.severity !== 'normal' ? 'amber' : 'cyan'}`;
  kpiHl7.className = `kpi-value ${!resolved && k.hl7 !== '0 Pending' ? 'red' : 'emerald'}`;
  kpiExceptions.className = `kpi-value ${!resolved && k.exceptions !== '0' ? 'red' : ''}`;

  if (resolved || scenario.severity === 'normal') {
    globalStatusPill.textContent = 'ALL SYSTEMS NOMINAL';
    globalStatusPill.className = 'status-pill healthy';
    systemStatusDot.classList.remove('alert');
  } else if (scenario.severity === 'p1') {
    globalStatusPill.textContent = `${scenario.ticket} · P1 ACTIVE`;
    globalStatusPill.className = 'status-pill fault';
    systemStatusDot.classList.add('alert');
  } else {
    globalStatusPill.textContent = `${scenario.ticket} · P2 ACTIVE`;
    globalStatusPill.className = 'status-pill warn';
    systemStatusDot.classList.add('alert');
  }
}

function renderScenarioList() {
  const tickets = SCENARIOS.filter((s) => s.id !== 'normal');
  scenarioListEl.innerHTML = tickets
    .map((sc) => {
      const isActive = sc.id === activeScenarioId;
      const isSolved = solvedTickets.has(sc.id);
      const stateCls = isActive
        ? sc.severity === 'p1'
          ? 'active fault'
          : 'active warn'
        : isSolved
        ? 'solved'
        : '';
      return `
      <button class="scenario-btn ${stateCls}" data-scenario="${sc.id}">
        <div class="scenario-btn-top">
          <span class="scenario-name">${sc.name}</span>
          <span class="sev-badge ${isSolved ? 'solved' : sc.severity}">${isSolved ? '✓ SOLVED' : sc.severityLabel}</span>
        </div>
        <span class="scenario-sub">${sc.shortDesc}</span>
      </button>`;
    })
    .join('');

  scenarioListEl.querySelectorAll('.scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => activateScenario(btn.dataset.scenario));
  });
}

function renderRunbook(scenario) {
  if (scenario.id === 'normal') {
    runbookCard.classList.add('hidden');
    ticketQueueView?.classList.remove('hidden');
    return;
  }

  // Switch cleanly into Focused Active Ticket Workspace at the very top of the panel!
  ticketQueueView?.classList.add('hidden');
  runbookCard.classList.remove('hidden');
  leftPanel.scrollTop = 0;

  // Update 3-step visual progress bar
  tpStep1.className = `tp-step ${diagCompleted || fixCompleted ? 'done' : 'active'}`;
  tpStep2.className = `tp-step ${fixCompleted ? 'done' : diagCompleted ? 'active' : ''}`;
  tpStep3.className = `tp-step ${fixCompleted ? 'done' : ''}`;

  runbookCard.classList.toggle('resolved', fixCompleted);
  runbookSeverity.textContent = fixCompleted ? '✓ TICKET RESOLVED' : `${scenario.severityLabel} INCIDENT`;
  runbookTicket.textContent = scenario.ticket;
  runbookTitle.textContent = scenario.name;
  runbookCaller.textContent = `${scenario.caller}`;
  runbookDesc.textContent = scenario.description;

  // Interactive 3-Choice Clinical Triage before diagnosis completes
  if (!diagCompleted && !fixCompleted && scenario.triageChoices) {
    runbookTriage.classList.remove('hidden');
    runbookTriageFeedback.classList.add('hidden');
    // Deterministically rotate options so the correct answer isn't always first
    const rot = SCENARIOS.findIndex((s) => s.id === scenario.id) % scenario.triageChoices.length;
    const ordered = scenario.triageChoices.map((_, i) => scenario.triageChoices[(i + rot) % scenario.triageChoices.length]);

    runbookTriageChoices.innerHTML = ordered
      .map((ch, idx) => `<button class="triage-btn" data-tidx="${idx}">${ch.label}</button>`)
      .join('');

    runbookTriageChoices.querySelectorAll('.triage-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = ordered[Number(btn.dataset.tidx)];
        runbookTriageFeedback.classList.remove('hidden', 'wrong', 'right');
        if (ch.correct) {
          btn.classList.add('right');
          runbookTriageFeedback.classList.add('right');
          runbookTriageFeedback.textContent = `✓ ${ch.feedback}`;
          diagCompleted = true;
          scenario.diagLogs.forEach((l, i) => setTimeout(() => pushLog(l.tag, l.msg), i * 280));
          setTimeout(() => renderRunbook(scenario), 650);
        } else {
          btn.classList.add('wrong');
          runbookTriageFeedback.classList.add('wrong');
          runbookTriageFeedback.textContent = `✕ ${ch.feedback}`;
          pushLog('ALERT', `Triage Warning: ${ch.feedback}`);
        }
      });
    });
  } else {
    runbookTriage.classList.add('hidden');
  }

  // Show visual Config / Protocol Diff once diagnosed or fixed
  if (diagCompleted || fixCompleted) {
    runbookDiff.classList.remove('hidden');
    runbookDiffTitle.textContent = scenario.diffTitle;
    runbookDiffRows.innerHTML = scenario.diffRows
      .map((row) => {
        const val = fixCompleted ? row.good : row.bad;
        const cls = row.match ? 'neutral' : fixCompleted ? 'good' : 'bad';
        return `<div class="diff-row"><span class="diff-k">${row.field}</span><span class="diff-v ${cls}">${val}</span></div>`;
      })
      .join('');
  } else {
    runbookDiff.classList.add('hidden');
  }

  runbookSteps.innerHTML = scenario.diagnosticSteps
    .map((step, idx) => {
      const done = (idx < 2 && diagCompleted) || fixCompleted;
      return `
        <div class="runbook-step ${done ? 'done' : ''}">
          <span class="step-mark">${done ? '✓' : `${idx + 1}.`}</span>
          <span>${step}</span>
        </div>`;
    })
    .join('');

  if (fixCompleted && scenario.lesson) {
    runbookLesson.classList.remove('hidden');
    runbookLesson.innerHTML = `<strong>✓ Key PACS Lesson:</strong> ${scenario.lesson}`;
  } else {
    runbookLesson.classList.add('hidden');
  }

  if (fixCompleted && scenario.interviewTip) {
    runbookInterviewTip.classList.remove('hidden');
    runbookInterviewTip.innerHTML = `<strong>🎤 How to say this in your interview:</strong><br />${scenario.interviewTip}`;
  } else {
    runbookInterviewTip.classList.add('hidden');
  }

  if (fixCompleted) {
    const nextUnsolved = SCENARIOS.find((s) => s.id !== 'normal' && !solvedTickets.has(s.id));
    runbookActions.innerHTML = nextUnsolved
      ? `
        <button class="action-btn primary full-width" id="btn-next-ticket">Next Unsolved Ticket: ${nextUnsolved.ticket} →</button>
        <button class="action-btn ghost full-width" id="btn-runbook-normal">Back to All Tickets</button>`
      : `
        <div class="lesson-box" style="text-align:center;">🎉 All 5 Hospital Tickets Resolved! Try the Windows Admin Console for live CLI practice.</div>
        <a class="action-btn emerald-outline full-width" href="./admin.html">🖥️ Open Windows Admin Console →</a>
        <button class="action-btn ghost full-width" id="btn-runbook-normal">Back to All Tickets</button>`;
    document.getElementById('btn-next-ticket')?.addEventListener('click', () => activateScenario(nextUnsolved.id));
    document.getElementById('btn-runbook-normal')?.addEventListener('click', () => activateScenario('normal'));
  } else if (!diagCompleted) {
    runbookActions.innerHTML = `
      <button class="action-btn ghost full-width" id="btn-run-diag">Skip Quiz · ${scenario.diagActionLabel}</button>
    `;
    document.getElementById('btn-run-diag').addEventListener('click', () => {
      diagCompleted = true;
      scenario.diagLogs.forEach((l, i) => setTimeout(() => pushLog(l.tag, l.msg), i * 300));
      renderRunbook(scenario);
    });
  } else {
    const completeFix = () => {
      fixCompleted = true;
      solvedTickets.add(scenario.id);
      updateMastery();
      scenario.fixLogs.forEach((l, i) => setTimeout(() => pushLog(l.tag, l.msg), i * 320));
      pacsScene.applyScenarioVisuals({ ...SCENARIOS[0], focusCamera: null });
      scenario.faultLinks.forEach((linkId) => pacsScene.fireStudyBurst(linkId, 'dicom'));
      updateKpis(scenario, true);
      renderScenarioList();
      renderRunbook(scenario);
    };

    if (scenario.interactiveFix) {
      const fx = scenario.interactiveFix;
      runbookActions.innerHTML = `
        <div class="fix-input-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <label class="block-label" for="inp-live-fix">${fx.label}</label>
            <button type="button" class="mini-pill-btn" id="btn-fix-hint">💡 Hint</button>
          </div>
          <input type="text" id="inp-live-fix" class="dicom-search mono" value="${fx.initial}" autocomplete="off" />
          <div class="triage-feedback hidden" id="fix-val-msg"></div>
          <button class="action-btn success full-width" id="btn-apply-fix">⚡ Test &amp; Apply Config Fix</button>
        </div>
      `;
      const fixInput = document.getElementById('inp-live-fix');
      const valMsg = document.getElementById('fix-val-msg');
      document.getElementById('btn-fix-hint').addEventListener('click', () => {
        valMsg.classList.remove('hidden', 'wrong', 'right');
        valMsg.classList.add('right');
        valMsg.textContent = `💡 Hint: ${fx.hint}`;
      });
      const attemptFix = () => {
        const entered = fixInput.value.trim();
        const isExact = scenario.id === 'hanging-protocol'
          ? entered.toUpperCase().includes('*CHEST*')
          : entered === fx.expected;
        if (isExact) {
          completeFix();
        } else {
          valMsg.classList.remove('hidden', 'right');
          valMsg.classList.add('wrong');
          valMsg.textContent = `✕ ${fx.errorMsg}`;
          pushLog('ALERT', `Validation Failed ("${entered}"): ${fx.errorMsg}`);
        }
      };
      document.getElementById('btn-apply-fix').addEventListener('click', attemptFix);
      fixInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') attemptFix();
      });
      fixInput.focus();
      fixInput.select();
    } else {
      runbookActions.innerHTML = `
        <button class="action-btn success full-width" id="btn-apply-fix">${scenario.fixActionLabel}</button>
      `;
      document.getElementById('btn-apply-fix').addEventListener('click', completeFix);
    }
  }
}

function activateScenario(id) {
  const scenario = SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
  activeScenarioId = scenario.id;
  diagCompleted = false;
  fixCompleted = false;

  pacsScene.applyScenarioVisuals(scenario);
  updateKpis(scenario, false);
  renderScenarioList();
  renderRunbook(scenario);
  updateCameraPresetHighlight(scenario.focusCamera);

  if (scenario.id === 'normal') {
    pushLog('ADMIN', 'System reset to healthy baseline — all DICOM, HL7 & CPACS conduits nominal.');
  } else {
    pushLog('ALERT', `[${scenario.ticket}] ${scenario.name} — ${scenario.shortDesc}`);
  }
}

document.getElementById('btn-reset-normal').addEventListener('click', () => activateScenario('normal'));

// Live 5-Step End-to-End Study Tracer (Synced Visually to 3D Packet Hops!)
let activeTraceRunId = 0;

function traceStudy(studyKey) {
  const study = STUDY_TEMPLATES[studyKey];
  if (!study) return;
  if (activeScenarioId !== 'normal' && !fixCompleted) {
    resetScenarioQuietly();
  }

  const runId = ++activeTraceRunId;
  pushLog('ADMIN', `=== Tracing Study: ${study.title} (${study.accession} · ${study.slices}) ===`);
  pacsScene.clearFocusHighlight();
  pacsScene.setCameraPreset('overview');
  updateCameraPresetHighlight('overview');

  if (traceTitleEl) traceTitleEl.textContent = study.title.toUpperCase();
  if (traceAccEl) {
    traceAccEl.textContent = `${study.accession} · ${study.slices}`;
    traceAccEl.classList.remove('hidden');
  }

  const renderTraceSteps = (currentIdx) => {
    if (!traceStepsEl) return;
    traceStepsEl.innerHTML = study.steps
      .map((st, idx) => {
        const cls = idx < currentIdx ? 'done' : idx === currentIdx ? 'active' : '';
        return `
          <div class="trace-step ${cls}">
            <span class="trace-num">${idx < currentIdx ? '✓' : `${idx + 1}.`}</span>
            <span><strong class="${st.tag === 'HL7' ? 'emerald' : st.tag === 'CPACS' ? 'violet' : 'cyan'}">[${st.tag}]</strong> ${st.msg}</span>
          </div>`;
      })
      .join('');
  };

  const runStep = (index) => {
    if (runId !== activeTraceRunId) return;
    renderTraceSteps(index);
    if (index >= study.steps.length) {
      pacsScene.clearFocusHighlight();
      pushLog('ADMIN', `=== Study Complete: ${study.accession} finalized and visible in EHR ===`);
      return;
    }
    const st = study.steps[index];
    pushLog(st.tag, st.msg);
    pacsScene.setFocusHighlight([], [st.link]);
    const burstProto = st.tag === 'HL7' ? 'hl7' : st.tag === 'CPACS' ? 'cpacs' : 'dicom';
    pacsScene.fireStudyBurst(st.link, burstProto, () => {
      setTimeout(() => runStep(index + 1), 260);
    });
  };
  runStep(0);
}

document.querySelectorAll('.study-btn').forEach((btn) => {
  btn.addEventListener('click', () => traceStudy(btn.dataset.study));
});

// =========================================================
// MODE 3: INTERVIEW PREP DECK (8 EISENHOWER QUESTIONS + CONFIDENCE TRACKER)
// =========================================================
const interviewListEl = document.getElementById('interview-list');
const iqReadyPill = document.getElementById('iq-ready-pill');

function renderInterviewDeck() {
  if (iqReadyPill) {
    iqReadyPill.textContent = `${confidentQs.size} / ${INTERVIEW_QUESTIONS.length} READY`;
  }
  interviewListEl.innerHTML = INTERVIEW_QUESTIONS.map((item, idx) => {
    const isConfident = confidentQs.has(item.id);
    return `
    <div class="iq-card ${isConfident ? 'confident' : ''}" data-iq="${idx}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <span class="iq-cat">${item.category}</span>
        ${isConfident ? '<span class="sev-badge solved">✓ CONFIDENT</span>' : ''}
      </div>
      <p class="iq-q">${item.question}</p>
      <div class="iq-actions" style="flex-wrap:wrap;">
        <button class="mini-pill-btn btn-iq-3d" data-iq="${idx}">🎯 Show in 3D</button>
        <button class="mini-pill-btn btn-iq-ans" data-iq="${idx}">Reveal Answer</button>
        <button class="mini-pill-btn btn-iq-conf" data-qid="${item.id}">${isConfident ? '✓ Ready' : 'Mark Ready'}</button>
      </div>
      <div class="iq-a hidden" id="iq-ans-${idx}">${item.answer}</div>
    </div>`;
  }).join('');

  interviewListEl.querySelectorAll('.btn-iq-3d').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.iq);
      const item = INTERVIEW_QUESTIONS[idx];
      interviewListEl.querySelectorAll('.iq-card').forEach((c, i) => c.classList.toggle('active', i === idx));
      pacsScene.setCameraPreset(item.camera);
      updateCameraPresetHighlight(item.camera);
      pacsScene.setFocusHighlight(item.highlightNodes, item.highlightLinks);
      item.highlightLinks.forEach((lnk, i) => setTimeout(() => pacsScene.fireStudyBurst(lnk, 'dicom'), i * 250));
    });
  });

  interviewListEl.querySelectorAll('.btn-iq-ans').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.iq);
      const ansEl = document.getElementById(`iq-ans-${idx}`);
      const hidden = ansEl.classList.toggle('hidden');
      btn.textContent = hidden ? 'Reveal Answer' : 'Hide Answer';
    });
  });

  interviewListEl.querySelectorAll('.btn-iq-conf').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      if (confidentQs.has(qid)) confidentQs.delete(qid);
      else confidentQs.add(qid);
      save3dProgress();
      renderInterviewDeck();
    });
  });
}
renderInterviewDeck();

// =========================================================
// NODE INSPECTOR (RIGHT DRAWER)
// =========================================================
function openInspector(node) {
  dismissWelcome();
  inspectorPanel.classList.remove('collapsed');
  inspectorZone.textContent = node.zone;
  inspectorName.textContent = node.name;

  const specRows = Object.entries(node.specs)
    .map(([k, v]) => `<span class="spec-k">${k}</span><span class="spec-v">${v}</span>`)
    .join('');

  const checkpoints = node.checkpoints.map((c) => `<li>${c}</li>`).join('');

  const extraBtn =
    node.id === 'workstation'
      ? `<button class="action-btn primary full-width" id="insp-open-ws">⊞ Open Hanging Protocol &amp; Dictation View</button>`
      : node.id === 'ct' || node.id === 'mri' || node.id === 'xray' || node.id === 'cath'
      ? `<button class="action-btn ghost full-width" id="insp-echo-btn">⚡ Run DICOM C-ECHO Connectivity Test</button>`
      : '';

  inspectorBody.innerHTML = `
    <div class="spec-table">${specRows}</div>
    <p class="inspector-desc">${node.description}</p>
    <div>
      <span class="block-label" style="margin-bottom:6px;">PACS ADMIN CHECKPOINTS</span>
      <ul class="checkpoint-list">${checkpoints}</ul>
    </div>
    ${extraBtn}
  `;

  const wsBtn = document.getElementById('insp-open-ws');
  if (wsBtn) wsBtn.addEventListener('click', () => workstationModal.open());

  const echoBtn = document.getElementById('insp-echo-btn');
  if (echoBtn) {
    echoBtn.addEventListener('click', () => {
      const ae = node.specs['AE Title'];
      const isFaulted = activeScenarioId === 'ae-mismatch' && node.id === 'ct' && !fixCompleted;
      if (isFaulted) {
        pushLog('ALERT', `C-ECHO FAILED: ${ae} -> PACS_PRO:104 (Called AE Title Rejected)`);
      } else {
        const target = node.protocol === 'cpacs' ? 'CPACS_CORE:11112' : 'PACS_PROD:104';
        pushLog(node.protocol === 'cpacs' ? 'CPACS' : 'DICOM', `C-ECHO ${ae} -> ${target} [0x0000 SUCCESS · 9ms]`);
        pacsScene.fireStudyBurst(`${node.id}-pacs`, node.protocol);
      }
    });
  }
}

document.getElementById('btn-close-inspector').addEventListener('click', () => {
  inspectorPanel.classList.add('collapsed');
  pacsScene.clearSelection();
});

// =========================================================
// CAMERA DOCK & COLLAPSIBLE PROTOCOL CONSOLE
// =========================================================
function updateCameraPresetHighlight(preset) {
  document.querySelectorAll('.cam-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === preset);
  });
}

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    stopAutoDemo();
    const cam = btn.dataset.cam;
    pacsScene.setCameraPreset(cam);
    updateCameraPresetHighlight(cam);
  });
});

function toggleConsole() {
  const isMin = consolePanel.classList.toggle('minimized');
  cameraDock.classList.toggle('shifted', !isMin);
  leftPanel.classList.toggle('console-open', !isMin);
  inspectorPanel.classList.toggle('console-open', !isMin);
  toggleConsoleBtn.textContent = isMin ? '▴ Console' : '▾ Hide';
}

document.getElementById('console-header-bar').addEventListener('click', (e) => {
  if (e.target.closest('.console-filter')) return;
  toggleConsole();
});

document.querySelectorAll('.console-filter').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    activeLogFilter = btn.dataset.filter;
    document.querySelectorAll('.console-filter').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (consolePanel.classList.contains('minimized')) {
      toggleConsole();
    }
    renderLogs();
  });
});

// Gentle Ambient Telemetry
const AMBIENT_LOGS = [
  ['DICOM', 'C-ECHO keepalive CT_ER_01 -> PACS_PROD:104 [0x0000 OK · 8ms]'],
  ['HL7', 'ADT^A08 Patient Demographics synced -> MWL_BROKER_01 (AA ACK)'],
  ['DICOM', 'C-FIND MWL poll from MR_3T_02 (6 scheduled exams returned)'],
  ['CPACS', 'C-STORE CARD_CATH_01 -> CPACS_CORE:11112 (Echo cine loop verified)'],
  ['DICOM', 'VNA Tier-2 Replication check: 100% studies archived (0 pending)'],
  ['HL7', 'ORU^R01 Finalized report delivered -> EHR/RIS (Radiant)'],
];
let ambientIdx = 0;
setInterval(() => {
  if (activeScenarioId === 'normal' || fixCompleted) {
    const [tag, msg] = AMBIENT_LOGS[ambientIdx % AMBIENT_LOGS.length];
    ambientIdx++;
    pushLog(tag, msg);
  }
}, 5200);

// Keyboard Shortcuts (Arrows in Learn Mode, 1-5 Camera Views, Esc to close modals)
const CAM_KEYS = ['overview', 'modalities', 'integration', 'core', 'reading'];
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;

  if (e.key === 'Escape') {
    dismissWelcome();
    workstationModal.close();
    dicomModal.close();
    guideModal.close();
    inspectorPanel.classList.add('collapsed');
    pacsScene.clearSelection();
  } else if (currentMode === 'learn' && e.key === 'ArrowRight') {
    stopAutoDemo();
    selectLearnStage(activeStageIdx + 1, true);
  } else if (currentMode === 'learn' && e.key === 'ArrowLeft') {
    stopAutoDemo();
    selectLearnStage(activeStageIdx - 1, true);
  } else if (e.key >= '1' && e.key <= '5') {
    const preset = CAM_KEYS[Number(e.key) - 1];
    stopAutoDemo();
    pacsScene.setCameraPreset(preset);
    updateCameraPresetHighlight(preset);
  }
});

// Boot Sequence: Open into full, unobstructed 3D Overview with Recruiter Showcase card
renderScenarioList();
updateKpis(SCENARIOS[0], false);
selectLearnStage(0, false);
updateMastery();
renderStepper();
pacsScene.clearFocusHighlight();
pacsScene.setLeftInset(0);
pacsScene.setCameraPreset('overview');
if (window.location.hash === '#memory') {
  setMode('learn');
  switchLearnTab('memory');
}
pushLog('ADMIN', 'Enterprise PACS / RIS / CPACS 3D Visualizer ready — click "▶ Play 60s Demo", any 3D device, or choose a mode above.');

window.__pacsNodes = NODES;
