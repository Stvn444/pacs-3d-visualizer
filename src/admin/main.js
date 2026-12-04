import './styles.css';
import { createInitialState } from './data/simStore.js';
import { executeShellCommand } from './shell/pacsShell.js';
import { renderDocsMarkup } from './docs/processDocs.js';
import { renderReadinessTab, READINESS_QUESTIONS } from './exam/readinessModule.js';
import { renderSecurityTab } from './security/securityModule.js';
import { renderDowntimeTab } from './downtime/downtimeModule.js';
import { OrthancClient } from './services/orthancClient.js';

const STORAGE_KEY = 'pacs_admin_sim_state_v2';
const orthanc = new OrthancClient('/orthanc');

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...createInitialState(), ...parsed };
    }
  } catch {
    // Ignore storage issues
  }
  return createInitialState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

let state = loadSavedState();
let shellHistoryHtml = [
  `<span class="term-ok">Windows PowerShell — Enterprise PACS Admin Workstation (RAD-ADM-04)</span>`,
  `DCMTK v3.6.8 &amp; PACS SQL CLI loaded. Connected to PACS_PROD (10.42.8.100:104) &amp; CPACS_CORE (:11112).`,
  `Type <span class="term-cmd">help</span> or click a quick command above to troubleshoot live systems.\n`,
];

const mainPane = document.getElementById('main-pane');
const auditFeed = document.getElementById('audit-feed');
const missionScore = document.getElementById('mission-score');
const missionsGrid = document.getElementById('missions-grid');
const missionsDrawer = document.getElementById('missions-drawer');
const simModal = document.getElementById('sim-modal');
const simModalContent = document.getElementById('sim-modal-content');

let studySearch = '';
let studyModFilter = 'ALL';
let selectedHl7Id = 'MSG-901';

// Helpers
function nowShort() {
  return new Date().toTimeString().slice(0, 8);
}

function logAudit(user, level, msg) {
  state.auditLog.unshift({ time: nowShort(), user, level, msg });
  if (state.auditLog.length > 60) state.auditLog.pop();
  renderAuditBar();
}

function renderAuditBar() {
  const top = state.auditLog[0];
  if (!top) return;
  const cls = top.level === 'ERROR' ? 'red' : top.level === 'WARN' ? 'amber' : 'emerald';
  auditFeed.innerHTML = `<span class="${cls}">[${top.time} · ${top.user}]</span> ${top.msg}`;
}

function checkMissions() {
  const ct = state.modalities.find((m) => m.id === 'mod-ct1');
  if (ct && ct.calledAE === 'PACS_PROD' && ct.status === 'ONLINE') {
    state.missions.fixCtEcho = true;
  }
  const orm = state.hl7Channels.find((c) => c.id === 'ch-orm');
  if (orm && orm.status === 'RUNNING' && orm.queued === 0) {
    state.missions.fixMwlChannel = true;
  }
  if (state.modalities.length > 5 && state.modalities.slice(5).some((m) => m.status === 'ONLINE')) {
    state.missions.onboardModality = true;
  }
  const hp = state.hangingProtocols.find((h) => h.id === 'hp-chest');
  if (
    hp &&
    hp.seriesMatch.includes('*') &&
    hp.layout === '2x2 MPR' &&
    Number(hp.prefetchMonths) >= 12 &&
    hp.dictationSync === 'CONNECTED'
  ) {
    state.missions.fixHangingProtocol = true;
  }
  if (state.sqlAudited && state.reportSigned) {
    state.missions.runSqlAndSign = true;
  }
  const staleDisabled = state.users.every((u) => !(u.hrStatus === 'TERMINATED' && u.pacsStatus === 'ACTIVE'));
  const vipHandled = state.hipaaAudit.every((ev) => !ev.suspicious || ev.escalated);
  if (staleDisabled && vipHandled) {
    state.missions.hipaaSecurity = true;
  }
  if (state.downtime?.completed) {
    state.missions.completeDowntime = true;
  }
  renderMissions();
  renderSidebarBadges();
  saveState();
}

const MISSION_DEFS = [
  {
    key: 'fixCtEcho',
    tab: 'modalities',
    title: '1. Fix CT AE Title & C-ECHO',
    sub: 'Fix CT_ER_01 Called AE (PACS_PRO -> PACS_PROD) & pass C-ECHO.',
  },
  {
    key: 'reconcileException',
    tab: 'exceptions',
    title: '2. Reconcile Exception Queue',
    sub: 'Match a quarantined study to its live RIS order (verify Name + DOB).',
  },
  {
    key: 'fixMwlChannel',
    tab: 'hl7',
    title: '3. Recover HL7 / MWL Queue',
    sub: 'Restart blocked MWL_BROKER_01 channel to flush 14 ORM orders.',
  },
  {
    key: 'onboardModality',
    tab: 'modalities',
    title: '4. Onboard New Modality',
    sub: 'Add a new scanner (AE Title, IP, Port 104) & verify C-ECHO.',
  },
  {
    key: 'fixHangingProtocol',
    tab: 'protocols',
    title: '5. Repair Hanging Protocol',
    sub: 'Fix Dr. Chen’s CT Chest wildcard (*CHEST*), 2x2 MPR, prefetch & dictation.',
  },
  {
    key: 'runSqlAndSign',
    tab: 'shell',
    title: '6. Run SQL Audit & Sign ORU',
    sub: 'Run a SQL query in DCMTK/SQL Shell & sign a report in Viewer.',
  },
  {
    key: 'hipaaSecurity',
    tab: 'security',
    title: '7. AD Offboarding & HIPAA Audit',
    sub: 'Disable terminated tech t.brooks & lock VIP chart snooper (MRN-990011).',
  },
  {
    key: 'completeDowntime',
    tab: 'downtime',
    title: '8. Complete 2 AM Downtime DR',
    sub: 'Run all 4 phases of the PACS outage, STAT backfill & parity audit.',
  },
];

function renderMissions() {
  const doneCount = Object.values(state.missions).filter(Boolean).length;
  missionScore.textContent = `${doneCount} / ${MISSION_DEFS.length}`;

  missionsGrid.innerHTML = MISSION_DEFS.map((m) => {
    const done = state.missions[m.key];
    return `
      <button class="mission-card ${done ? 'done' : ''}" data-mtab="${m.tab}">
        <span class="mission-check">${done ? '✓' : '·'}</span>
        <span>
          <span class="mission-title">${m.title}</span>
          <span class="mission-sub">${m.sub}</span>
        </span>
      </button>`;
  }).join('');

  missionsGrid.querySelectorAll('.mission-card').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.mtab));
  });
}

function renderSidebarBadges() {
  document.getElementById('badge-studies').textContent = state.studies.length;

  const exBadge = document.getElementById('badge-exceptions');
  exBadge.textContent = state.exceptions.length;
  exBadge.className = `nav-count ${state.exceptions.length > 0 ? 'alert' : 'ok'}`;

  const modErr = state.modalities.filter((m) => m.status !== 'ONLINE').length;
  const modBadge = document.getElementById('badge-modalities');
  modBadge.textContent = modErr > 0 ? `${modErr} ERR` : `${state.modalities.length} OK`;
  modBadge.className = `nav-count ${modErr > 0 ? 'alert' : 'ok'}`;

  const hl7Err = state.hl7Channels.filter((c) => c.status !== 'RUNNING').length;
  const hl7Badge = document.getElementById('badge-hl7');
  hl7Badge.textContent = hl7Err > 0 ? `${hl7Err} BLK` : 'OK';
  hl7Badge.className = `nav-count ${hl7Err > 0 ? 'alert' : 'ok'}`;

  const hpErr = state.hangingProtocols.filter((h) => h.dictationSync !== 'CONNECTED' || h.prefetchMonths === 0).length;
  const hpBadge = document.getElementById('badge-protocols');
  hpBadge.textContent = hpErr > 0 ? `${hpErr} ALRT` : 'OK';
  hpBadge.className = `nav-count ${hpErr > 0 ? 'alert' : 'ok'}`;

  const secIssues =
    state.users.filter((u) => u.hrStatus === 'TERMINATED' && u.pacsStatus === 'ACTIVE').length +
    state.hipaaAudit.filter((ev) => ev.suspicious && !ev.escalated).length;
  const secBadge = document.getElementById('badge-security');
  if (secBadge) {
    secBadge.textContent = secIssues > 0 ? `${secIssues} ALRT` : 'OK';
    secBadge.className = `nav-count ${secIssues > 0 ? 'alert' : 'ok'}`;
  }

  const dtBadge = document.getElementById('badge-downtime');
  if (dtBadge) {
    dtBadge.textContent = state.downtime?.completed ? '✓ DR' : state.downtime?.phase > 0 ? `P${state.downtime.phase}` : 'DR';
    dtBadge.className = `nav-count ${state.downtime?.completed ? 'ok' : state.downtime?.phase > 0 ? 'alert' : 'cli'}`;
  }

  const examAns = state.examAnswers || {};
  const correct = Object.entries(examAns).filter(
    ([idx, pick]) => READINESS_QUESTIONS[Number(idx)]?.ans === pick
  ).length;
  const rdBadge = document.getElementById('badge-readiness');
  if (rdBadge) {
    rdBadge.textContent = `${correct}/${READINESS_QUESTIONS.length}`;
    rdBadge.className = `nav-count ${correct >= 12 ? 'ok' : 'cli'}`;
  }
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  renderActiveTab();
}

// =========================================================
// TAB 1: STUDIES & WORKLIST (RADIOLOGY + CPACS)
// =========================================================
function renderStudiesTab() {
  const q = studySearch.toLowerCase().trim();
  const filtered = state.studies.filter((s) => {
    const matchMod = studyModFilter === 'ALL' || s.modality === studyModFilter;
    const hay = `${s.accession} ${s.mrn} ${s.patient} ${s.description} ${s.department}`.toLowerCase();
    return matchMod && (!q || hay.includes(q));
  });

  const selected = state.studies.find((s) => s.id === state.selectedStudyId) || filtered[0];

  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>Enterprise Imaging Worklist (Radiology PACS &amp; Cardiology CPACS)</h1>
        <p>Search active studies, launch calibrated Diagnostic Viewer, prefetch VNA priors, or route studies to another AE Title.</p>
      </div>
      <div class="toolbar">
        <input type="search" id="inp-study-search" placeholder="Search Patient, MRN, Accession #..." value="${studySearch}" style="width:240px;" />
        <select id="sel-study-mod">
          <option value="ALL" ${studyModFilter === 'ALL' ? 'selected' : ''}>All Modalities</option>
          <option value="CT" ${studyModFilter === 'CT' ? 'selected' : ''}>CT (Radiology)</option>
          <option value="MR" ${studyModFilter === 'MR' ? 'selected' : ''}>MR (Radiology)</option>
          <option value="DX" ${studyModFilter === 'DX' ? 'selected' : ''}>DX (X-Ray)</option>
          <option value="XA" ${studyModFilter === 'XA' ? 'selected' : ''}>XA (Cath CPACS)</option>
          <option value="US" ${studyModFilter === 'US' ? 'selected' : ''}>US (Echo CPACS)</option>
        </select>
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>Accession #</th>
              <th>Patient Name / MRN</th>
              <th>Mod</th>
              <th>Study Description</th>
              <th>Imgs</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (s) => `
              <tr class="${selected && s.id === selected.id ? 'selected' : ''}" data-sid="${s.id}" style="cursor:pointer;">
                <td><span class="pill ${s.priority.toLowerCase()}">${s.priority}</span></td>
                <td class="mono blue">${s.accession}</td>
                <td><strong>${s.patient}</strong><br /><span class="mono muted" style="font-size:13px;">${s.mrn} · DOB ${s.dob}</span></td>
                <td><span class="pill ${s.modality.toLowerCase()}">${s.modality}</span></td>
                <td>${s.description}<br /><span class="muted" style="font-size:13px;">${s.department} · Source: ${s.aeSource}</span></td>
                <td class="mono">${s.images}</td>
                <td><span class="pill ${s.status.toLowerCase()}">${s.status.replace('_', ' ')}</span></td>
                <td>
                  <button class="small-btn primary btn-open-viewer" data-sid="${s.id}">⊞ View / Sign</button>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    ${
      selected
        ? `
      <div class="card">
        <div class="card-head">
          <span>Study Admin Inspector — ${selected.accession} (${selected.patient})</span>
          <div class="toolbar">
            <button class="small-btn" id="btn-split-study">✂ Split Study</button>
            <button class="small-btn" id="btn-prefetch-prior">↓ Prefetch VNA Prior</button>
            <button class="small-btn" id="btn-route-study">⇄ Push C-STORE to 3D Lab</button>
            <button class="small-btn primary" id="btn-launch-selected">⊞ Open Diagnostic Viewer</button>
          </div>
        </div>
        <div class="card-pad detail-grid">
          <div class="kv-box"><div class="kv-k">(0008,0050) ACCESSION</div><div class="kv-v mono blue">${selected.accession}</div></div>
          <div class="kv-box"><div class="kv-k">(0010,0020) PATIENT MRN</div><div class="kv-v mono">${selected.mrn}</div></div>
          <div class="kv-box"><div class="kv-k">(0008,103E) SERIES DESC</div><div class="kv-v mono">${selected.seriesDesc}</div></div>
          <div class="kv-box"><div class="kv-k">SOURCE MODALITY AE</div><div class="kv-v mono">${selected.aeSource}</div></div>
          <div class="kv-box"><div class="kv-k">STORAGE / ARCHIVE TIER</div><div class="kv-v">${selected.archive}</div></div>
          <div class="kv-box"><div class="kv-k">VNA PRIOR COMPARISON</div><div class="kv-v emerald">${selected.priors}</div></div>
        </div>
      </div>`
        : ''
    }
  `;

  document.getElementById('inp-study-search').addEventListener('input', (e) => {
    studySearch = e.target.value;
    renderStudiesTab();
  });
  document.getElementById('sel-study-mod').addEventListener('change', (e) => {
    studyModFilter = e.target.value;
    renderStudiesTab();
  });

  mainPane.querySelectorAll('tr[data-sid]').forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      state.selectedStudyId = row.dataset.sid;
      renderStudiesTab();
    });
  });

  mainPane.querySelectorAll('.btn-open-viewer').forEach((btn) => {
    btn.addEventListener('click', () => openDiagnosticViewer(btn.dataset.sid));
  });

  document.getElementById('btn-launch-selected')?.addEventListener('click', () => openDiagnosticViewer(selected.id));
  document.getElementById('btn-split-study')?.addEventListener('click', () => openSplitStudyModal(selected));
  document.getElementById('btn-prefetch-prior')?.addEventListener('click', () => {
    selected.priors = '2025-11-14 PRIOR FETCHED FROM CLOUD VNA (C-MOVE OK)';
    logAudit('ADMIN', 'INFO', `Manual VNA Prior Prefetch completed for ${selected.accession} (${selected.mrn}).`);
    saveState();
    renderStudiesTab();
  });
  document.getElementById('btn-route-study')?.addEventListener('click', () => {
    logAudit('DICOM', 'INFO', `C-STORE Push ${selected.accession} (${selected.images} imgs) -> TERARECON_3D:104 [0x0000 SUCCESS].`);
  });
}

function openSplitStudyModal(study) {
  const newAcc = `ACC-${Math.floor(88700 + Math.random() * 250)}`;
  openModal(`
    <div class="modal-head">
      <h2>✂ Split DICOM Study — ${study.accession} (${study.patient})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">A core daily PACS Admin I workflow: when a scanner sends combined body parts under 1 Accession #, split the secondary series onto its own RIS Accession # with a newly generated StudyInstanceUID.</p>
      <div class="form-grid">
        <label class="form-field">
          <span>Original Study Accession # (Keeps Series 1)</span>
          <input type="text" class="mono" value="${study.accession}" disabled />
        </label>
        <label class="form-field">
          <span>Target New Accession # (Secondary Order)</span>
          <input type="text" id="split-new-acc" class="mono" value="${newAcc}" />
        </label>
        <label class="form-field full">
          <span>New Split Exam Description</span>
          <input type="text" id="split-new-desc" value="${study.modality} SECONDARY SERIES (SPLIT FROM ${study.accession})" />
        </label>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn primary" id="m-commit-split">✂ Commit Study Split &amp; Re-Index</button>
    </div>
  `);

  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-cancel').onclick = closeModal;
  document.getElementById('m-commit-split').onclick = () => {
    const acc = document.getElementById('split-new-acc').value.trim() || newAcc;
    const desc = document.getElementById('split-new-desc').value.trim();
    const half = Math.max(1, Math.floor(study.images / 2));
    study.images = Math.max(1, study.images - half);
    state.studies.unshift({
      ...study,
      id: `ST-SPLIT-${Date.now()}`,
      accession: acc,
      description: desc,
      images: half,
      status: 'UNREAD',
      studyTime: nowShort().slice(0, 5),
    });
    logAudit('ADMIN', 'INFO', `Split study ${study.accession} -> created linked study ${acc} (${half} images, new StudyInstanceUID).`);
    closeModal();
    saveState();
    renderSidebarBadges();
    renderStudiesTab();
  };
}

// =========================================================
// TAB 2: EXCEPTION QUEUE RECONCILIATION
// =========================================================
function renderExceptionsTab() {
  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>PACS Exception / Unmatched Queue Reconciliation</h1>
        <p>When technologists bypass Modality Worklist and mistype MRN or Accession #, studies quarantine here. Verify 2 patient identifiers against RIS Orders before merging.</p>
      </div>
    </div>

    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Quarantined Studies (${state.exceptions.length})</span>
          <span class="pill ${state.exceptions.length ? 'error' : 'online'}">${state.exceptions.length ? 'ACTION REQUIRED' : 'QUEUE CLEAR'}</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:12px;">
          ${
            state.exceptions.length === 0
              ? `<p class="emerald"><strong>✓ All unmatched studies have been reconciled and indexed into the main Worklist!</strong></p>`
              : state.exceptions
                  .map(
                    (ex) => `
              <div class="kv-box" style="border-color:rgba(251,113,133,0.45);display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong class="red">${ex.id} · ${ex.reason}</strong>
                  <span class="pill ${ex.modality.toLowerCase()}">${ex.modality} · ${ex.images} imgs</span>
                </div>
                <div style="font-size:12.5px;">
                  <strong>Patient:</strong> ${ex.sentPatient} &nbsp;|&nbsp; <strong>DOB:</strong> ${ex.dob}<br />
                  <strong>Sent Acc#:</strong> <span class="mono red">${ex.sentAccession}</span> &nbsp;|&nbsp;
                  <strong>Sent MRN:</strong> <span class="mono amber">${ex.sentMrn}</span><br />
                  <strong>Exam:</strong> ${ex.description} <span class="muted">(from ${ex.aeSource})</span>
                </div>
                <div>
                  <button class="small-btn primary btn-reconcile" data-exid="${ex.id}">⇄ Reconcile &amp; Match to RIS Order</button>
                </div>
              </div>`
                  )
                  .join('')
          }
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <span>Live EHR / RIS Orders (Epic Radiant &amp; Cupid Source of Truth)</span>
          <span class="pill online">LIVE HL7 SYNC</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Valid Acc#</th>
                <th>Valid MRN</th>
                <th>Patient / DOB</th>
                <th>Exam / Source</th>
              </tr>
            </thead>
            <tbody>
              ${state.risOrders
                .map(
                  (o) => `
                <tr>
                  <td class="mono emerald"><strong>${o.accession}</strong></td>
                  <td class="mono">${o.mrn}</td>
                  <td><strong>${o.patient}</strong><br /><span class="muted" style="font-size:13px;">DOB ${o.dob}</span></td>
                  <td>${o.exam}<br /><span class="muted" style="font-size:13px;">${o.source} · ${o.risStatus}</span></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  mainPane.querySelectorAll('.btn-reconcile').forEach((btn) => {
    btn.addEventListener('click', () => openReconcileModal(btn.dataset.exid));
  });
}

function openReconcileModal(exId) {
  const ex = state.exceptions.find((e) => e.id === exId);
  if (!ex) return;

  openModal(`
    <div class="modal-head">
      <h2>Reconcile Exception Study — ${ex.id} (${ex.sentPatient})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">Compare <strong>Patient Name + DOB</strong> with the live RIS Order below, then select the exact matching RIS order to correct DICOM tags <code>(0008,0050)</code> and <code>(0010,0020)</code>.</p>
      <div class="detail-grid">
        <div class="kv-box"><div class="kv-k">SENT PATIENT / DOB</div><div class="kv-v">${ex.sentPatient} (${ex.dob})</div></div>
        <div class="kv-box"><div class="kv-k">SENT ACCESSION (BAD)</div><div class="kv-v mono red">${ex.sentAccession}</div></div>
        <div class="kv-box"><div class="kv-k">SENT MRN</div><div class="kv-v mono amber">${ex.sentMrn}</div></div>
      </div>

      <label class="form-field">
        <span>Select Verified Matching RIS Order (2-Identifier Patient Safety Check):</span>
        <select id="sel-ris-match">
          <option value="">-- Choose verified RIS Order --</option>
          ${state.risOrders
            .map(
              (o) =>
                `<option value="${o.orderId}">${o.accession} | ${o.mrn} | ${o.patient} (DOB ${o.dob}) — ${o.exam}</option>`
            )
            .join('')}
        </select>
      </label>
      <div id="rec-error" class="red" style="font-size:12.5px;"></div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn success" id="m-commit-rec">✓ Commit Merge &amp; Index to PACS</button>
    </div>
  `);

  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-cancel').onclick = closeModal;
  document.getElementById('m-commit-rec').onclick = () => {
    const pickedId = document.getElementById('sel-ris-match').value;
    const errEl = document.getElementById('rec-error');
    if (!pickedId) {
      errEl.textContent = 'Select a matching RIS order first.';
      return;
    }
    const order = state.risOrders.find((o) => o.orderId === pickedId);
    if (order.patient !== ex.sentPatient || order.dob !== ex.dob) {
      errEl.textContent = `PATIENT SAFETY BLOCK: "${order.patient} (${order.dob})" does NOT match "${ex.sentPatient} (${ex.dob})". Never merge onto the wrong patient!`;
      logAudit('SAFETY', 'ERROR', `Blocked wrong-patient merge attempt on ${ex.id}!`);
      return;
    }

    // Commit reconciliation!
    state.exceptions = state.exceptions.filter((e) => e.id !== ex.id);
    order.risStatus = 'LINKED — IMAGES AVAILABLE';
    state.studies.unshift({
      id: `ST-REC-${Date.now()}`,
      accession: order.accession,
      mrn: order.mrn,
      patient: order.patient,
      dob: order.dob,
      sex: 'U',
      modality: ex.modality,
      department: 'Radiology',
      description: order.exam,
      seriesDesc: 'RECONCILED DICOM SERIES',
      images: ex.images,
      priority: 'STAT',
      status: 'UNREAD',
      aeSource: ex.aeSource,
      archive: 'Tier-1 NVMe + VNA',
      priors: 'Reconciled — Prefetch Queued',
      studyTime: nowShort().slice(0, 5),
    });

    state.missions.reconcileException = true;
    logAudit('ADMIN', 'INFO', `Reconciled ${ex.id} -> Linked to ${order.accession} (${order.mrn}) & published to EHR.`);
    closeModal();
    checkMissions();
    renderExceptionsTab();
  };
}

// =========================================================
// TAB 3: MODALITIES & DICOM AE TITLE CONFIG
// =========================================================
function renderModalitiesTab() {
  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>Imaging Modalities &amp; DICOM AE Title Registry</h1>
        <p>Configure scanner Calling/Called AE Titles, IP addresses, and TCP Ports (104 for PACS_PROD, 11112 for CPACS_CORE) and verify connectivity via DICOM C-ECHO.</p>
      </div>
      <div class="toolbar">
        <button class="btn primary" id="btn-add-mod">+ Add New Modality</button>
      </div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Modality Name</th>
              <th>Calling AE (Scanner)</th>
              <th>Called AE (Target)</th>
              <th>IP : Port</th>
              <th>Last C-ECHO Result</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${state.modalities
              .map(
                (m) => `
              <tr>
                <td><span class="pill ${m.status.toLowerCase()}">${m.status}</span></td>
                <td><strong>${m.name}</strong><br /><span class="muted" style="font-size:13px;">Modality Tag: ${m.modality} · MWL: ${m.mwl ? 'ON' : 'OFF'}</span></td>
                <td class="mono blue">${m.callingAE}</td>
                <td class="mono ${m.calledAE !== m.expectedCalledAE ? 'red' : 'emerald'}">${m.calledAE}</td>
                <td class="mono">${m.ip} : ${m.port}</td>
                <td class="mono" style="font-size:13.5px;">${m.lastEcho}</td>
                <td style="white-space:nowrap;">
                  <button class="small-btn primary btn-echo" data-mid="${m.id}">⚡ C-ECHO</button>
                  <button class="small-btn btn-edit-mod" data-mid="${m.id}">✎ Edit</button>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  mainPane.querySelectorAll('.btn-echo').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = state.modalities.find((x) => x.id === btn.dataset.mid);
      if (!m) return;
      if (m.calledAE !== m.expectedCalledAE) {
        m.status = 'ERROR';
        m.lastEcho = `REJECTED (Unknown Called AE "${m.calledAE}")`;
        logAudit('DICOM', 'ERROR', `C-ECHO FAILED: ${m.callingAE} -> ${m.calledAE} (Expected "${m.expectedCalledAE}")`);
      } else if (m.port !== 104 && m.port !== 11112) {
        m.status = 'ERROR';
        m.lastEcho = `TIMEOUT (Port ${m.port} refused — use 104 or 11112)`;
        logAudit('DICOM', 'ERROR', `C-ECHO TIMEOUT on ${m.callingAE}:${m.port}`);
      } else {
        m.status = 'ONLINE';
        const ms = 7 + Math.floor(Math.random() * 8);
        m.lastEcho = `0x0000 OK (${ms}ms)`;
        logAudit('DICOM', 'INFO', `C-ECHO SUCCESS: ${m.callingAE} -> ${m.calledAE} (${m.ip}:${m.port}) [${ms}ms]`);
      }
      checkMissions();
      renderModalitiesTab();
    });
  });

  mainPane.querySelectorAll('.btn-edit-mod').forEach((btn) => {
    btn.addEventListener('click', () => openModalityModal(btn.dataset.mid));
  });

  document.getElementById('btn-add-mod').addEventListener('click', () => openModalityModal(null));
}

function openModalityModal(modId) {
  const existing = modId ? state.modalities.find((m) => m.id === modId) : null;
  const isNew = !existing;

  openModal(`
    <div class="modal-head">
      <h2>${isNew ? 'Onboard New Imaging Modality' : `Edit DICOM Configuration — ${existing.callingAE}`}</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">Remember the 3 DICOM pillars: <strong>Calling/Called AE Title</strong> (exact &amp; case-sensitive), <strong>IP Address</strong>, and <strong>TCP Port</strong> (<code>104</code> for Radiology <code>PACS_PROD</code>, <code>11112</code> for Cardiology <code>CPACS_CORE</code>).</p>
      <div class="form-grid">
        <label class="form-field full">
          <span>Modality Display Name</span>
          <input type="text" id="f-name" value="${existing ? existing.name : 'ER Ultrasound Unit 05'}" />
        </label>
        <label class="form-field">
          <span>Modality Type (0008,0060)</span>
          <select id="f-mod">
            ${['CT', 'MR', 'DX', 'US', 'XA'].map((t) => `<option value="${t}" ${(existing?.modality || 'US') === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </label>
        <label class="form-field">
          <span>Calling AE Title (Scanner)</span>
          <input type="text" id="f-calling" class="mono" value="${existing ? existing.callingAE : 'US_ER_05'}" />
        </label>
        <label class="form-field">
          <span>Called AE Title (Destination PACS)</span>
          <input type="text" id="f-called" class="mono" value="${existing ? existing.calledAE : 'PACS_PROD'}" />
        </label>
        <label class="form-field">
          <span>Scanner IP Address</span>
          <input type="text" id="f-ip" class="mono" value="${existing ? existing.ip : '10.42.12.55'}" />
        </label>
        <label class="form-field">
          <span>TCP Port (104 or 11112)</span>
          <input type="number" id="f-port" class="mono" value="${existing ? existing.port : 104}" />
        </label>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Cancel</button>
      <button class="btn primary" id="m-save-mod">Save &amp; Run C-ECHO</button>
    </div>
  `);

  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-cancel').onclick = closeModal;
  document.getElementById('m-save-mod').onclick = () => {
    const name = document.getElementById('f-name').value.trim();
    const modality = document.getElementById('f-mod').value;
    const callingAE = document.getElementById('f-calling').value.trim();
    const calledAE = document.getElementById('f-called').value.trim();
    const ip = document.getElementById('f-ip').value.trim();
    const port = Number(document.getElementById('f-port').value);
    const expectedCalledAE = existing ? existing.expectedCalledAE : port === 11112 ? 'CPACS_CORE' : 'PACS_PROD';

    const ok = calledAE === expectedCalledAE && (port === 104 || port === 11112);

    if (isNew) {
      state.modalities.push({
        id: `mod-${Date.now()}`,
        name,
        modality,
        callingAE,
        calledAE,
        expectedCalledAE,
        ip,
        port,
        mwl: true,
        status: ok ? 'ONLINE' : 'ERROR',
        lastEcho: ok ? '0x0000 OK (10ms · Onboarded)' : `REJECTED (Check AE/Port)`,
      });
      logAudit('ADMIN', ok ? 'INFO' : 'ERROR', `Onboarded modality ${callingAE} -> ${calledAE}:${port} (${ok ? 'C-ECHO OK' : 'FAILED'})`);
    } else {
      existing.name = name;
      existing.modality = modality;
      existing.callingAE = callingAE;
      existing.calledAE = calledAE;
      existing.ip = ip;
      existing.port = port;
      existing.status = ok ? 'ONLINE' : 'ERROR';
      existing.lastEcho = ok ? '0x0000 OK (9ms · Config Synced)' : `REJECTED (Unknown Called AE "${calledAE}")`;
      logAudit('ADMIN', ok ? 'INFO' : 'ERROR', `Updated ${callingAE} -> ${calledAE}:${port} (${ok ? 'C-ECHO SUCCESS' : 'FAILED'})`);
    }

    closeModal();
    checkMissions();
    renderModalitiesTab();
  };
}

// =========================================================
// TAB 4: HL7 v2 & MODALITY WORKLIST (MWL) ENGINE
// =========================================================
function renderHl7Tab() {
  const selectedMsg = state.hl7Messages.find((m) => m.id === selectedHl7Id) || state.hl7Messages[0];

  const highlightHl7 = (raw) =>
    raw
      .split('\n')
      .map((line) => {
        const seg = line.slice(0, 3);
        return `<span class="hl7-seg-name">${seg}</span>${line.slice(3)}`;
      })
      .join('\n');

  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>HL7 v2 Interface Engine &amp; Modality Worklist (MWL) Monitor</h1>
        <p>Monitor inbound/outbound Epic Radiant &amp; Cupid channels, restart stalled MLLP threads, and inspect raw HL7 segments (MSH, PID, ORC, OBR, OBX).</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><span>Active HL7 MLLP Channels</span></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Channel Name</th>
              <th>Flow / Endpoint</th>
              <th>Message Types</th>
              <th>Queued</th>
              <th>Last ACK</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${state.hl7Channels
              .map(
                (c) => `
              <tr>
                <td><span class="pill ${c.status.toLowerCase()}">${c.status}</span></td>
                <td><strong>${c.name}</strong></td>
                <td class="mono muted">${c.direction}<br />${c.port}</td>
                <td class="mono">${c.types}</td>
                <td class="mono ${c.queued > 0 ? 'red' : 'emerald'}"><strong>${c.queued}</strong></td>
                <td class="mono" style="font-size:13.5px;">${c.lastAck}</td>
                <td>
                  <button class="small-btn ${c.status === 'BLOCKED' ? 'success' : ''} btn-restart-hl7" data-cid="${c.id}">
                    ${c.status === 'BLOCKED' ? '↻ Restart & Flush Queue' : '↻ Bounce Thread'}
                  </button>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="split-grid">
      <div class="card">
        <div class="card-head"><span>Recent HL7 Messages (Click to Inspect)</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Time</th><th>Type</th><th>Channel</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${state.hl7Messages
                .map(
                  (m) => `
                <tr class="${selectedMsg && m.id === selectedMsg.id ? 'selected' : ''}" data-msgid="${m.id}" style="cursor:pointer;">
                  <td class="mono muted">${m.time}</td>
                  <td><span class="pill ct">${m.type}</span></td>
                  <td class="mono">${m.channel}</td>
                  <td><span class="pill ${m.status.includes('QUEUED') ? 'queued' : 'online'}">${m.status}</span></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><span>Raw HL7 v2 Segment Inspector — ${selectedMsg.id} (${selectedMsg.type})</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="hl7-raw">${highlightHl7(selectedMsg.raw)}</div>
          <div style="font-size:13.5px;color:var(--text-dim);line-height:1.5;">
            <strong class="emerald">MSH</strong> = Header (sender/receiver/type) ·
            <strong class="emerald">PID</strong> = Patient MRN, Name, DOB ·
            <strong class="emerald">ORC</strong> = Order Control (NW=New, STAT) ·
            <strong class="emerald">OBR</strong> = Accession # &amp; Exam Code ·
            <strong class="emerald">OBX</strong> = Final Report Text
          </div>
        </div>
      </div>
    </div>
  `;

  mainPane.querySelectorAll('.btn-restart-hl7').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = state.hl7Channels.find((x) => x.id === btn.dataset.cid);
      if (!c) return;
      const flushed = c.queued;
      c.status = 'RUNNING';
      c.queued = 0;
      c.lastAck = 'AA (5ms · Socket Restored)';
      state.hl7Messages.forEach((m) => {
        if (m.channel === 'MWL_BROKER_01' && m.status === 'QUEUED') {
          m.status = 'DELIVERED (AA)';
        }
      });
      logAudit('HL7', 'INFO', `Restarted ${c.name} — flushed ${flushed} queued ORM^O01 orders to Modality Worklist!`);
      checkMissions();
      renderHl7Tab();
    });
  });

  mainPane.querySelectorAll('tr[data-msgid]').forEach((row) => {
    row.addEventListener('click', () => {
      selectedHl7Id = row.dataset.msgid;
      renderHl7Tab();
    });
  });
}

// =========================================================
// TAB 5: HANGING PROTOCOLS, EXAM FILTERS & DICTATION ADMIN
// =========================================================
function renderProtocolsTab() {
  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>Reading Room — Hanging Protocols, Exam Filters &amp; Dictation Sync</h1>
        <p>Support radiologists &amp; cardiologists by tuning DICOM Series Description matching rules, VNA prior-prefetch windows, and voice dictation Accession locking.</p>
      </div>
    </div>

    <div class="hp-grid">
      ${state.hangingProtocols
        .map((hp) => {
          const hasIssue = hp.dictationSync !== 'CONNECTED' || hp.prefetchMonths === 0 || !hp.seriesMatch.includes('*');
          return `
          <div class="card" style="${hasIssue ? 'border-color:rgba(251,113,133,0.55);' : ''}">
            <div class="card-head">
              <span>${hp.physician}</span>
              <span class="pill ${hasIssue ? 'error' : 'online'}">${hasIssue ? 'TICKET OPEN' : 'HEALTHY'}</span>
            </div>
            <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
              <div class="muted" style="font-size:13.5px;">Workstation: <span class="mono blue">${hp.workstation}</span> · Filter: <strong>${hp.examFilter}</strong></div>

              <div class="form-grid">
                <label class="form-field full">
                  <span>Series Description Wildcard Match (0008,103E)</span>
                  <input type="text" class="mono hp-series" data-hpid="${hp.id}" value="${hp.seriesMatch}" />
                </label>
                <label class="form-field">
                  <span>Monitor Layout Preset</span>
                  <select class="hp-layout" data-hpid="${hp.id}">
                    ${['1x1', '2x1 Side-by-Side', '2x2 MPR', 'Cardiology 2x2 Cine']
                      .map((l) => `<option value="${l}" ${hp.layout === l ? 'selected' : ''}>${l}</option>`)
                      .join('')}
                  </select>
                </label>
                <label class="form-field">
                  <span>VNA Prior Prefetch (Months)</span>
                  <input type="number" class="mono hp-prefetch" data-hpid="${hp.id}" value="${hp.prefetchMonths}" min="0" max="60" />
                </label>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;flex-wrap:wrap;gap:8px;">
                <div>
                  <span class="muted" style="font-size:13.5px;">Dictation Context Sync: </span>
                  <span class="pill ${hp.dictationSync.toLowerCase()}">${hp.dictationSync}</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${
                    hp.dictationSync !== 'CONNECTED'
                      ? `<button class="small-btn success btn-fix-dict" data-hpid="${hp.id}">Reconnect Dictation</button>`
                      : ''
                  }
                  <button class="small-btn btn-ws-cache" data-ws="${hp.workstation}">🧹 Clear Cache</button>
                  <button class="small-btn btn-ws-gsdf" data-ws="${hp.workstation}">🖥️ GSDF Check</button>
                  <button class="small-btn primary btn-save-hp" data-hpid="${hp.id}">Save Profile</button>
                </div>
              </div>
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;

  mainPane.querySelectorAll('.btn-fix-dict').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hp = state.hangingProtocols.find((h) => h.id === btn.dataset.hpid);
      if (!hp) return;
      hp.dictationSync = 'CONNECTED';
      logAudit('ADMIN', 'INFO', `Rebound PowerScribe Dictation Context Sync on ${hp.workstation} (Accession Lock active).`);
      checkMissions();
      renderProtocolsTab();
    });
  });

  mainPane.querySelectorAll('.btn-ws-cache').forEach((btn) => {
    btn.addEventListener('click', () => {
      logAudit('WIN11', 'INFO', `Cleared local PACS viewer cache on ${btn.dataset.ws} (freed 4.2 GB — fast image load restored).`);
    });
  });

  mainPane.querySelectorAll('.btn-ws-gsdf').forEach((btn) => {
    btn.addEventListener('click', () => {
      logAudit('QA', 'INFO', `DICOM GSDF Luminance Calibration PASSED on ${btn.dataset.ws} (Peak 500 cd/m², Delta < 2.1%).`);
    });
  });

  mainPane.querySelectorAll('.btn-save-hp').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.hpid;
      const hp = state.hangingProtocols.find((h) => h.id === id);
      if (!hp) return;
      hp.seriesMatch = mainPane.querySelector(`.hp-series[data-hpid="${id}"]`).value.trim();
      hp.layout = mainPane.querySelector(`.hp-layout[data-hpid="${id}"]`).value;
      hp.prefetchMonths = Number(mainPane.querySelector(`.hp-prefetch[data-hpid="${id}"]`).value);
      logAudit('ADMIN', 'INFO', `Saved Hanging Protocol for ${hp.physician}: Match="${hp.seriesMatch}", Layout=${hp.layout}, Prefetch=${hp.prefetchMonths}mo.`);
      checkMissions();
      renderProtocolsTab();
    });
  });
}

// =========================================================
// TAB 6: WINDOWS PACS POWERSHELL / DCMTK & SQL SHELL
// =========================================================
function renderShellTab() {
  const quickCmds = [
    'help',
    'netstat -an',
    'echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104',
    'dcmdump ACC-88412',
    'hl7parse MSG-901',
    'findscu -mwl CT',
    "sql SELECT * FROM studies WHERE priority='STAT'",
    'ipconfig',
  ];

  mainPane.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>Windows PACS Admin Shell — DCMTK &amp; SQL Diagnostics</h1>
        <p>Practice real command-line troubleshooting used by Windows PACS Administrators: <code>echoscu</code>, <code>findscu</code>, <code>storescu</code>, <code>ping</code>, and live <code>sql</code> queries.</p>
      </div>
    </div>

    <div class="terminal-card">
      <div class="terminal-topbar">
        <span>Administrator: Windows PowerShell — RAD-ADM-04 (C:\\PACS\\Tools\\dcmtk)</span>
        <span class="emerald">● LIVE CONNECTED TO SIMULATOR STATE</span>
      </div>
      <div class="terminal-quick">
        ${quickCmds.map((c) => `<button class="cmd-chip" data-cmd="${c.replace(/"/g, '&quot;')}">${c}</button>`).join('')}
      </div>
      <div class="terminal-output" id="term-output">${shellHistoryHtml.join('\n')}</div>
      <form class="terminal-input-row" id="term-form">
        <span class="terminal-prompt">PS C:\\PACS\\Admin&gt;</span>
        <input type="text" class="terminal-input" id="term-input" autocomplete="off" placeholder="Type a command (e.g., echoscu, findscu -mwl, sql SELECT * FROM studies)..." />
      </form>
    </div>
  `;

  const outEl = document.getElementById('term-output');
  const inpEl = document.getElementById('term-input');
  outEl.scrollTop = outEl.scrollHeight;

  function run(cmdText) {
    if (!cmdText.trim()) return;
    const res = executeShellCommand(cmdText, state, { logAudit, checkMissions });
    if (res.clear) {
      shellHistoryHtml = [];
    } else {
      shellHistoryHtml.push(`<span class="term-cmd">PS C:\\PACS\\Admin&gt; ${cmdText}</span>\n${res.html}\n`);
    }
    outEl.innerHTML = shellHistoryHtml.join('\n');
    outEl.scrollTop = outEl.scrollHeight;
    renderSidebarBadges();
  }

  document.getElementById('term-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inpEl.value;
    inpEl.value = '';
    run(val);
  });

  mainPane.querySelectorAll('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      run(chip.dataset.cmd);
      inpEl.focus();
    });
  });

  inpEl.focus();
}

// =========================================================
// DIAGNOSTIC STUDY VIEWER MODAL (WW/WL + SIGN HL7 ORU^R01)
// =========================================================
function openDiagnosticViewer(studyId) {
  const s = state.studies.find((x) => x.id === studyId);
  if (!s) return;

  let ww = 400;
  let wl = 40;

  openModal(`
    <div class="modal-head">
      <h2>Diagnostic Viewer — ${s.patient} (${s.accession} · ${s.modality})</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <div class="viewer-grid">
        <div class="vp-box">
          <div class="vp-tag tl">AXIAL · ${s.seriesDesc}</div>
          <div class="vp-tag tr">${s.accession}</div>
          <canvas id="dv-c0" width="320" height="220"></canvas>
          <div class="vp-tag bl" id="dv-ww0">WW: 400 · WL: 40</div>
        </div>
        <div class="vp-box">
          <div class="vp-tag tl">PRIOR COMPARISON (VNA)</div>
          <div class="vp-tag tr">${s.priors}</div>
          <canvas id="dv-c1" width="320" height="220"></canvas>
          <div class="vp-tag bl">LINKED SCROLL · GSDF CALIBRATED</div>
        </div>
      </div>

      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
        <label style="flex:1;font-size:13.5px;">Window Width (Contrast): <strong id="lbl-ww">400</strong>
          <input type="range" id="dv-sl-ww" min="60" max="1400" value="400" style="width:100%;" />
        </label>
        <label style="flex:1;font-size:13.5px;">Window Level (Brightness): <strong id="lbl-wl">40</strong>
          <input type="range" id="dv-sl-wl" min="-350" max="450" value="40" style="width:100%;" />
        </label>
      </div>

      <label class="form-field">
        <span>Voice Dictation Report (Synced to ${s.accession} — Transmits HL7 ORU^R01 on Sign):</span>
        <textarea class="report-box" id="dv-report">EXAM: ${s.description}
PATIENT: ${s.patient} (${s.mrn}) · ACCESSION: ${s.accession}
FINDINGS: Diagnostic quality exam reviewed with prior comparison (${s.priors}). No acute interval abnormality identified.
IMPRESSION: Stable findings; no acute process.</textarea>
      </label>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Close Viewer</button>
      <button class="btn success" id="m-sign-oru">✓ Sign &amp; Send HL7 ORU^R01 to EHR</button>
    </div>
  `);

  const c0 = document.getElementById('dv-c0');
  const c1 = document.getElementById('dv-c1');

  function drawScan(canvas, isPrior) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const tone = (b) => {
      const contrast = 420 / Math.max(ww, 60);
      const shift = (40 - wl) * 0.16;
      const v = Math.round(Math.max(0, Math.min(255, (b - 128) * contrast + 128 + shift)));
      return `rgb(${v},${v},${v})`;
    };

    ctx.fillStyle = '#02050b';
    ctx.fillRect(0, 0, w, h);

    if (s.modality === 'XA' || s.modality === 'US') {
      ctx.fillStyle = tone(150);
      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tone(25);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 10, 26);
      ctx.quadraticCurveTo(cx + 18, cy, cx + 45, cy + 68);
      ctx.moveTo(cx + 6, cy - 12);
      ctx.quadraticCurveTo(cx - 38, cy + 12, cx - 48, cy + 64);
      ctx.stroke();
    } else {
      ctx.fillStyle = tone(128);
      ctx.beginPath();
      ctx.ellipse(cx, cy, isPrior ? 80 : 86, isPrior ? 64 : 68, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tone(24);
      ctx.beginPath();
      ctx.ellipse(cx - 28, cy - 4, 22, 34, -0.15, 0, Math.PI * 2);
      ctx.ellipse(cx + 28, cy - 4, 22, 34, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tone(240);
      ctx.beginPath();
      ctx.arc(cx, cy + 32, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function redraw() {
    drawScan(c0, false);
    drawScan(c1, true);
    document.getElementById('dv-ww0').textContent = `WW: ${ww} · WL: ${wl}`;
  }
  redraw();

  document.getElementById('dv-sl-ww').addEventListener('input', (e) => {
    ww = Number(e.target.value);
    document.getElementById('lbl-ww').textContent = ww;
    redraw();
  });
  document.getElementById('dv-sl-wl').addEventListener('input', (e) => {
    wl = Number(e.target.value);
    document.getElementById('lbl-wl').textContent = wl;
    redraw();
  });

  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-cancel').onclick = closeModal;
  document.getElementById('m-sign-oru').onclick = () => {
    const reportText = document.getElementById('dv-report').value.trim();
    s.status = 'FINAL';
    state.reportSigned = true;
    state.hl7Messages.unshift({
      id: `MSG-${Math.floor(902 + Math.random() * 90)}`,
      time: nowShort(),
      channel: 'DICTATION_ORU_OUT',
      type: 'ORU^R01',
      status: 'DELIVERED (AA)',
      raw: `MSH|^~\\&|POWERSCRIBE|EMC|EPIC_RADIANT|EMC|20261203${nowShort().replace(/:/g, '')}||ORU^R01|SIGNED|P|2.5
PID|1||${s.mrn}^^^EMC||${s.patient.replace(', ', '^')}||${s.dob.replace(/-/g, '')}|${s.sex}
OBR|1|ORD-${s.accession}|${s.accession}|${s.modality}_EXAM|||||||||||||||F
OBX|1|TX|IMPRESSION||${reportText.split('\n').pop()}`,
    });
    logAudit('HL7', 'INFO', `Signed & transmitted HL7 ORU^R01 for ${s.accession} -> EHR/RIS (Status: FINAL).`);
    closeModal();
    checkMissions();
    renderActiveTab();
  };
}

// Modal helpers
function openModal(html) {
  simModalContent.innerHTML = html;
  simModal.classList.remove('hidden');
}

function closeModal() {
  simModal.classList.add('hidden');
}

simModal.addEventListener('click', (e) => {
  if (e.target === simModal) closeModal();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Router
function renderActiveTab() {
  if (state.activeTab === 'studies') renderStudiesTab();
  else if (state.activeTab === 'exceptions') renderExceptionsTab();
  else if (state.activeTab === 'modalities') renderModalitiesTab();
  else if (state.activeTab === 'hl7') renderHl7Tab();
  else if (state.activeTab === 'protocols') renderProtocolsTab();
  else if (state.activeTab === 'shell') renderShellTab();
  else if (state.activeTab === 'docs') mainPane.innerHTML = renderDocsMarkup();
  else if (state.activeTab === 'security') {
    renderSecurityTab(mainPane, state, {
      logAudit,
      openModal,
      closeModal,
      onStateChange: () => checkMissions(),
    });
  } else if (state.activeTab === 'downtime') {
    renderDowntimeTab(mainPane, state, {
      logAudit,
      onStateChange: () => checkMissions(),
    });
  } else if (state.activeTab === 'readiness') {
    renderReadinessTab(mainPane, state, {
      logAudit,
      onStateChange: () => {
        saveState();
        renderSidebarBadges();
      },
    });
  }
}

// =========================================================
// REAL ORTHANC DICOM SERVER LIVE BRIDGE MODAL (fetch REST API)
// =========================================================
function openOrthancModal() {
  const statusLbl = document.getElementById('orthanc-status-label');
  openModal(`
    <div class="modal-head">
      <h2>🔌 Live Orthanc DICOM Server Bridge (Real REST API &amp; C-ECHO)</h2>
      <button class="small-btn" id="m-close">✕</button>
    </div>
    <div class="modal-body">
      <p class="muted">
        Connect this console to a <strong>real Orthanc DICOM Server</strong> via HTTP REST (<code>GET /system</code>, <code>GET /studies?expand</code>, <code>POST /instances</code>, <code>POST /modalities/{id}/echo</code>). Run <code>docker compose up -d</code> in the repo root to spin up a real local Orthanc server on port <code>8042</code> (DICOM port <code>4242</code>).
      </p>

      <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;">
        <label class="form-field" style="flex:1;min-width:240px;">
          <span>Orthanc REST Endpoint URL (local Vite proxy: <code>/orthanc</code> or CORS URL)</span>
          <input type="text" id="orth-url" class="mono" value="${orthanc.baseUrl}" />
        </label>
        <button class="btn primary" id="btn-orth-test">⚡ Connect &amp; Sync Studies</button>
      </div>

      <div class="kv-box" id="orth-result-box">
        <div class="kv-k ${orthanc.connected ? 'emerald' : 'blue'}">${orthanc.connected ? '🟢 LIVE ORTHANC CONNECTED' : 'SIMULATION MODE (NO LIVE SERVER CONNECTED YET)'}</div>
        <div class="kv-v" style="font-weight:400;" id="orth-result-text">
          ${
            orthanc.connected
              ? `Connected to ${orthanc.systemInfo?.Name} (Orthanc v${orthanc.systemInfo?.Version} · AE Title: ${orthanc.systemInfo?.DicomAet} · Port ${orthanc.systemInfo?.DicomPort})`
              : 'Click "Connect & Sync Studies" after running docker compose up -d locally—or keep exploring with realistic simulated hospital data.'
          }
        </div>
      </div>

      <div class="form-grid">
        <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="kv-k blue">UPLOAD REAL .DCM TO ORTHANC (POST /instances)</div>
          <input type="file" id="orth-dcm-upload" accept=".dcm,application/dicom" />
          <span class="muted" style="font-size:12px;">Sends a real binary DICOM file over HTTP to Orthanc and pulls it straight into the Worklist.</span>
        </div>
        <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
          <div class="kv-k emerald">FIRE REAL DICOM C-ECHO (POST /modalities/CT_ER_01/echo)</div>
          <button class="btn success" id="btn-orth-echo">⚡ Trigger Real Orthanc C-ECHO</button>
          <span class="muted" style="font-size:12px;">Executes a genuine DICOM network association handshake from Orthanc!</span>
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="m-cancel">Close</button>
    </div>
  `);

  const resText = document.getElementById('orth-result-text');
  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-cancel').onclick = closeModal;

  document.getElementById('btn-orth-test').onclick = async () => {
    const url = document.getElementById('orth-url').value.trim();
    orthanc.setBaseUrl(url);
    resText.textContent = `Connecting to ${url}/system ...`;
    try {
      const info = await orthanc.connect();
      const liveStudies = await orthanc.getStudiesExpanded();
      // Merge real Orthanc studies to top of Worklist!
      state.studies = [...liveStudies, ...state.studies.filter((s) => !s.isLiveOrthanc)];
      if (statusLbl) statusLbl.textContent = `Live: ${info.DicomAet}`;
      resText.innerHTML = `<span class="emerald">✓ LIVE CONNECTED: ${info.Name} (Orthanc v${info.Version} · AE: ${info.DicomAet}) — Synced ${liveStudies.length} live DICOM studies!</span>`;
      logAudit('ORTHANC', 'INFO', `Connected to LIVE Orthanc v${info.Version} (${info.DicomAet}) — synced ${liveStudies.length} real DICOM studies.`);
      renderSidebarBadges();
      renderActiveTab();
    } catch (err) {
      orthanc.connected = false;
      if (statusLbl) statusLbl.textContent = 'Orthanc: Simulated';
      resText.innerHTML = `<span class="amber">Could not reach live Orthanc at "${url}" (${err.message}). Run <code>docker compose up -d</code> locally for live mode; staying in Simulation Mode seamlessly.</span>`;
      logAudit('ORTHANC', 'WARN', `Live Orthanc unreachable at ${url} (${err.message}) — using Simulation Mode.`);
    }
  };

  document.getElementById('orth-dcm-upload').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const resp = await orthanc.uploadDicomFile(file);
      const liveStudies = await orthanc.getStudiesExpanded();
      state.studies = [...liveStudies, ...state.studies.filter((s) => !s.isLiveOrthanc)];
      resText.innerHTML = `<span class="emerald">✓ Uploaded real DICOM "${file.name}" to Orthanc (Instance ID: ${resp.ID}) &amp; added to live Worklist!</span>`;
      logAudit('ORTHANC', 'INFO', `POST /instances uploaded "${file.name}" to live Orthanc (${resp.ID}).`);
      renderSidebarBadges();
      renderActiveTab();
    } catch (err) {
      resText.innerHTML = `<span class="red">Upload failed: ${err.message}. Connect a live Orthanc server first.</span>`;
    }
  });

  document.getElementById('btn-orth-echo').onclick = async () => {
    try {
      const ms = await orthanc.dicomEcho('CT_ER_01');
      resText.innerHTML = `<span class="emerald">✓ REAL DICOM C-ECHO PASSED (Orthanc -> CT_ER_01 · ${ms}ms · 0x0000 Success)!</span>`;
      logAudit('ORTHANC', 'INFO', `Live Orthanc DICOM C-ECHO -> CT_ER_01 PASSED (${ms}ms).`);
    } catch (err) {
      resText.innerHTML = `<span class="amber">C-ECHO failed: ${err.message}. Start local Orthanc via docker compose up -d first.</span>`;
    }
  };
}

document.getElementById('btn-orthanc-connect')?.addEventListener('click', openOrthancModal);

// Global Controls
document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.getElementById('btn-toggle-missions').addEventListener('click', () => {
  missionsDrawer.classList.toggle('hidden');
});
document.getElementById('btn-hide-missions').addEventListener('click', () => {
  missionsDrawer.classList.add('hidden');
});

document.getElementById('btn-reset-sim').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  state = createInitialState();
  renderMissions();
  renderSidebarBadges();
  renderAuditBar();
  renderActiveTab();
  logAudit('SYSTEM', 'INFO', 'Shift simulator reset — all 6 Day-1 incidents re-armed.');
});

// Live Windows taskbar clock
function updateClock() {
  const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('win-clock').textContent = `${t} · Windows 11 Enterprise`;
}
updateClock();
setInterval(updateClock, 15000);

// Boot (honor #readiness, #security, #downtime, or other tab hashes)
const hashTab = window.location.hash.replace('#', '');
if (['studies', 'exceptions', 'modalities', 'hl7', 'protocols', 'security', 'downtime', 'shell', 'docs', 'readiness'].includes(hashTab)) {
  state.activeTab = hashTab;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === hashTab);
  });
}
renderMissions();
renderSidebarBadges();
renderAuditBar();
renderActiveTab();
