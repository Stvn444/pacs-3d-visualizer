// Full 4-Phase 2:00 AM PACS Downtime & Disaster Recovery (DR) Simulator

export function renderDowntimeTab(container, state, { logAudit, onStateChange }) {
  const dt = state.downtime;

  const phaseLabels = [
    { step: 0, label: 'Standby (Normal)' },
    { step: 1, label: 'Phase 1 · Declare & Notify' },
    { step: 2, label: 'Phase 2 · Local Buffer & DR Viewer' },
    { step: 3, label: 'Phase 3 · Failover & STAT Backfill' },
    { step: 4, label: 'Phase 4 · Parity Reconciliation' },
  ];

  const totalBuffered = dt.buffers.reduce((sum, b) => sum + b.buffered, 0);
  const totalIngested = dt.buffers.reduce((sum, b) => sum + b.ingested, 0);
  const totalPlanned = dt.buffers.reduce((sum, b) => sum + b.total, 0);

  container.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>2:00 AM PACS Downtime &amp; Disaster Recovery (DR) Simulator</h1>
        <p>Practice the complete end-to-end hospital downtime procedure: declaring Code Gray, local scanner buffering, Cloud VNA read-only continuity, STAT-first backfill, and post-downtime study parity audits.</p>
      </div>
      <div class="toolbar">
        ${
          dt.phase === 0
            ? `<button class="btn danger" id="btn-trigger-outage">🚨 Simulate 2:00 AM PACS Cluster Outage</button>`
            : `<button class="btn" id="btn-reset-dt">↺ Reset Downtime Drill</button>`
        }
      </div>
    </div>

    <!-- 4-Phase Visual Progress Bar -->
    <div class="card">
      <div class="card-head">
        <span>Downtime Procedure Timeline</span>
        <span class="pill ${dt.completed ? 'online' : dt.phase > 0 ? 'error' : 'ct'}">
          ${dt.completed ? '✓ DR RECOVERY & PARITY VERIFIED' : dt.phase === 0 ? 'ALL CLUSTERS ONLINE' : `CODE GRAY · PHASE ${dt.phase} OF 4`}
        </span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
          ${phaseLabels
            .slice(1)
            .map((p) => {
              const done = dt.phase > p.step || dt.completed;
              const active = dt.phase === p.step && !dt.completed;
              return `
                <div class="kv-box" style="border-color:${done ? '#34d399' : active ? '#fb7185' : 'var(--border)'};background:${done ? 'rgba(16,185,129,0.1)' : active ? 'rgba(244,63,94,0.14)' : 'var(--surface-2)'};">
                  <div class="kv-k ${done ? 'emerald' : active ? 'red' : ''}">${done ? '✓ DONE' : active ? '● ACTIVE' : 'PENDING'}</div>
                  <div class="kv-v" style="font-size:13px;">${p.label}</div>
                </div>`;
            })
            .join('')}
        </div>

        <!-- Live Phase Action Card -->
        ${renderPhaseActionBox(dt, totalBuffered, totalIngested, totalPlanned)}
      </div>
    </div>

    <!-- Modality Local Buffer & Backfill Parity Table -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Modality Local Storage Buffers &amp; Backfill Parity</span>
          <span class="mono ${totalBuffered > 0 ? 'amber' : 'emerald'}">${totalIngested} / ${totalPlanned} Synced</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Scanner AE</th>
                <th>Priority</th>
                <th>Held Locally</th>
                <th>Ingested to PACS</th>
                <th>VNA Replicated</th>
              </tr>
            </thead>
            <tbody>
              ${dt.buffers
                .map(
                  (b) => `
                <tr>
                  <td class="mono blue"><strong>${b.ae}</strong></td>
                  <td><span class="pill ${b.priority === 'STAT' ? 'stat' : 'routine'}">${b.priority}</span></td>
                  <td class="mono ${b.buffered > 0 ? 'amber' : 'emerald'}"><strong>${b.buffered} exams</strong></td>
                  <td class="mono">${b.ingested} / ${b.total}</td>
                  <td><span class="pill ${b.replicated ? 'online' : 'unread'}">${b.replicated ? '100% VNA ✓' : 'PENDING'}</span></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Backup & Disaster Recovery Architecture Reference -->
      <div class="card">
        <div class="card-head"><span>Hospital Backup &amp; Disaster Recovery (DR) Architecture</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box">
            <div class="kv-k blue">RTO &amp; RPO TARGETS (INTERVIEW ESSENTIALS)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              • <strong>RTO (Recovery Time Objective):</strong> Max allowed downtime before PACS/DR must be usable (typically <strong>&lt; 30–60 min</strong> for ER imaging).<br />
              • <strong>RPO (Recovery Point Objective):</strong> Max allowed data loss (<strong>Near-Zero</strong> via synchronous SAN mirror + Cloud VNA replication).
            </div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">3-TIER MEDICAL IMAGING BACKUP STRATEGY</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              1. <strong>Tier-1 Local NVMe Cache:</strong> Sub-second reading for active 90-day studies.<br />
              2. <strong>Tier-2 Hot Standby / DR Cluster:</strong> Secondary data center mirror for rapid failover.<br />
              3. <strong>Tier-3 Geo-Redundant Cloud VNA:</strong> Immutable 7+ yr HIPAA archive &amp; read-only downtime viewer (e.g., Philips HealthSuite Cloud).
            </div>
          </div>
          <div class="kv-box">
            <div class="kv-k amber">HL7 STORE-AND-FORWARD SAFETY NET</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">
              While PACS is offline, the HL7 Interface Engine safely queues Epic <code>ADT</code> and <code>ORM</code> messages on disk instead of dropping them—replaying them in order once PACS reconnects.
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-trigger-outage')?.addEventListener('click', () => {
    dt.phase = 1;
    dt.completed = false;
    dt.buffers = [
      { ae: 'CT_ER_01', priority: 'STAT', total: 4, buffered: 4, ingested: 0, replicated: false },
      { ae: 'CARD_CATH_01', priority: 'STAT', total: 2, buffered: 2, ingested: 0, replicated: false },
      { ae: 'MR_3T_02', priority: 'ROUTINE', total: 2, buffered: 2, ingested: 0, replicated: false },
      { ae: 'DX_INPT_04', priority: 'ROUTINE', total: 7, buffered: 7, ingested: 0, replicated: false },
    ];
    logAudit('DOWNTIME', 'ERROR', '02:00 AM ALERT: Primary PACS Storage Cluster (PACS_PROD) unreachable hospital-wide!');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-reset-dt')?.addEventListener('click', () => {
    dt.phase = 0;
    dt.completed = false;
    dt.statFlushed = false;
    dt.buffers.forEach((b) => {
      b.buffered = 0;
      b.ingested = b.total;
      b.replicated = true;
    });
    logAudit('DOWNTIME', 'INFO', 'Reset Downtime & DR simulator to normal standby.');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-dt-phase1')?.addEventListener('click', () => {
    dt.phase = 2;
    logAudit('DOWNTIME', 'WARN', 'Phase 1 Complete: Verified hospital-wide scope, declared Code Gray PACS Downtime, notified ER/Radiology/Cardiology/House Supervisor.');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-dt-phase2')?.addEventListener('click', () => {
    dt.phase = 3;
    logAudit('DOWNTIME', 'INFO', 'Phase 2 Active: Cloud VNA Read-Only Viewer enabled for priors; scanners buffering locally + ER STAT routing to backup teleradiology; Downtime Paper Requisitions active.');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-dt-flush-stat')?.addEventListener('click', () => {
    dt.statFlushed = true;
    dt.buffers.forEach((b) => {
      if (b.priority === 'STAT') {
        b.buffered = 0;
        b.ingested = b.total;
      }
    });
    logAudit('DOWNTIME', 'INFO', 'Phase 3A: DR Standby online, C-ECHO verified on all scanners, flushed STAT ER CT & Cath Lab studies FIRST (6 exams ingested).');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-dt-flush-routine')?.addEventListener('click', () => {
    dt.buffers.forEach((b) => {
      b.buffered = 0;
      b.ingested = b.total;
    });
    dt.phase = 4;
    logAudit('DOWNTIME', 'INFO', 'Phase 3B: Controlled backfill of Routine MRI & X-Ray queues complete (15/15 buffered studies received without saturating DICOM router).');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });

  document.getElementById('btn-dt-phase4')?.addEventListener('click', () => {
    dt.buffers.forEach((b) => {
      b.replicated = true;
    });
    dt.completed = true;
    state.missions.completeDowntime = true;
    logAudit('DOWNTIME', 'INFO', 'Phase 4 Complete: Verified 15/15 study-count parity across Modalities = PACS = Cloud VNA, cleared HL7 backlog, and closed Code Gray!');
    onStateChange();
    renderDowntimeTab(container, state, { logAudit, onStateChange });
  });
}

function renderPhaseActionBox(dt, totalBuffered, totalIngested, totalPlanned) {
  if (dt.phase === 0) {
    return `
      <div class="kv-box" style="background:#0d1a2e;border-color:rgba(56,189,248,0.38);">
        <div class="kv-k blue">READY FOR DRILL</div>
        <div class="kv-v" style="font-weight:400;line-height:1.55;">
          Click <strong>🚨 Simulate 2:00 AM PACS Cluster Outage</strong> above to walk step-by-step through how a hospital maintains emergency imaging continuity when primary PACS goes offline, then brings everything back with zero lost studies.
        </div>
      </div>`;
  }

  if (dt.phase === 1) {
    return `
      <div class="kv-box" style="border-color:rgba(251,113,133,0.55);background:rgba(244,63,94,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k red">02:00 AM · PHASE 1 — DETECT, CONFIRM SCOPE &amp; DECLARE DOWNTIME</div>
        <p>All 4 imaging modalities report C-STORE failures to <code>PACS_PROD</code>. Ping to primary SAN cluster fails. You confirm this is a <strong>hospital-wide PACS outage</strong> (not a single scanner).</p>
        <p class="muted" style="font-size:13px;"><strong>Required Actions:</strong> Open P1 Bridge with IS Infrastructure &amp; Vendor Support, declare <strong>Code Gray (PACS Downtime)</strong>, and alert ER, Radiology, Cardiology, and House Supervisor within 5 minutes.</p>
        <div><button class="btn primary" id="btn-dt-phase1">✓ Declare Code Gray &amp; Notify Clinical Departments →</button></div>
      </div>`;
  }

  if (dt.phase === 2) {
    return `
      <div class="kv-box" style="border-color:rgba(251,191,36,0.55);background:rgba(245,158,11,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k amber">02:10 AM · PHASE 2 — ACTIVE DOWNTIME CONTINUITY WORKFLOW</div>
        <p>Patient care NEVER stops when PACS is down! Right now, <strong>${totalBuffered} new exams</strong> are holding safely on scanner local drives.</p>
        <p class="muted" style="font-size:13px;"><strong>Required Actions:</strong> 1) Direct physicians to the <strong>Read-Only Cloud VNA / DR Viewer</strong> for prior history. 2) Enable direct STAT send from ER CT to backup teleradiology. 3) Have technologists log every scan on <strong>Downtime Paper Requisitions</strong> (MRN + Accession #) for post-recovery reconciliation.</p>
        <div><button class="btn primary" id="btn-dt-phase2">✓ Activate VNA Read-Only DR &amp; Local Buffering Protocol →</button></div>
      </div>`;
  }

  if (dt.phase === 3) {
    return `
      <div class="kv-box" style="border-color:rgba(56,189,248,0.55);background:rgba(14,165,233,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k blue">03:15 AM · PHASE 3 — FAILOVER RECOVERY &amp; PRIORITIZED BACKFILL</div>
        <p>Storage cluster has failed over to the DR standby and passed <code>C-ECHO</code>! <strong>Critical Rule:</strong> Never flush all modalities simultaneously or you will flood the DICOM router—always flush <strong>STAT ER / Cath Lab studies FIRST</strong>, then Routine queues.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn ${dt.statFlushed ? 'success' : 'primary'}" id="btn-dt-flush-stat" ${dt.statFlushed ? 'disabled' : ''}>
            ${dt.statFlushed ? '✓ 1. STAT ER & Cath Flushed (6/6)' : '1. Flush STAT ER CT & Cath Lab First (6 exams)'}
          </button>
          <button class="btn primary" id="btn-dt-flush-routine" ${!dt.statFlushed ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
            2. Backfill Routine MRI &amp; X-Ray Queues (9 exams) →
          </button>
        </div>
      </div>`;
  }

  if (dt.phase === 4 && !dt.completed) {
    return `
      <div class="kv-box" style="border-color:rgba(52,211,153,0.55);background:rgba(16,185,129,0.1);display:flex;flex-direction:column;gap:10px;">
        <div class="kv-k emerald">03:45 AM · PHASE 4 — POST-DOWNTIME STUDY PARITY &amp; RECONCILIATION</div>
        <p>All <strong>${totalIngested} / ${totalPlanned}</strong> buffered studies have arrived in PACS! Before declaring All-Clear, you must audit <strong>100% Study-Count Parity</strong> (Modalities Sent == PACS Ingested == Cloud VNA Replicated), verify HL7 store-and-forward queues drained to 0, and reconcile any downtime paper requisitions.</p>
        <div><button class="btn success" id="btn-dt-phase4">✓ Verify 100% Study Parity &amp; Close Code Gray Downtime</button></div>
      </div>`;
  }

  return `
    <div class="kv-box" style="border-color:rgba(52,211,153,0.65);background:rgba(16,185,129,0.14);">
      <div class="kv-k emerald">✓ CODE GRAY CLOSED — 100% ZERO-LOSS RECOVERY VERIFIED</div>
      <div class="kv-v" style="font-weight:400;line-height:1.55;">
        All 15 downtime exams were backfilled in priority order (STAT first), matched to Epic Radiant/Cupid orders, and replicated to Cloud VNA. You can now walk an interviewer calmly through every single step of hospital PACS downtime &amp; disaster recovery!
      </div>
    </div>`;
}
