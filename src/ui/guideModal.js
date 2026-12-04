// Interactive 6-Chapter PACS Administrator I Field Guide & Visual Playbook

const TRIAGE_CALLS = [
  {
    id: 'ct-send',
    badge: 'P1 · DICOM',
    badgeCls: 'cyan',
    call: '1. "CT Scanner won’t send STAT images!"',
    caller: 'ER CT Technologist (Right after vendor maintenance)',
    cause: 'The scanner and PACS stopped recognizing each other because a vendor patch overwrote one of the 3 DICOM network pillars: AE Title (case-sensitive), IP Address, or TCP Port (104).',
    steps: [
      'Run TCP ping, then DICOM C-ECHO (echoscu) from CT_ER_01 → PACS_PROD:104.',
      'Compare Calling/Called AE Title, IP, and Port on BOTH sides (watch for typos like PACS_PRO vs PACS_PROD).',
      'Correct the mismatch, re-verify 0x0000 Success, resend queued STAT slices, and confirm arrival with the radiologist.',
    ],
    cmd: 'echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104',
    never: 'NEVER reboot production Enterprise PACS for a single misconfigured scanner — you would knock every other modality offline!',
    actionType: 'troubleshoot',
    actionTarget: 'ae-mismatch',
    actionLabel: '⚡ Fix This Ticket Live in 3D →',
  },
  {
    id: 'mwl-blank',
    badge: 'P1 · HL7 / MWL',
    badgeCls: 'emerald',
    call: '2. "My scanner patient list (Worklist) is blank!"',
    caller: 'MRI / CT Technologist',
    cause: 'If 1 patient is missing, the front desk hasn’t marked the order "Arrived" in Epic. If ALL patients are missing across multiple scanners, the HL7 ORM^O01 outbound queue or MWL Broker thread stalled.',
    steps: [
      'Ask immediately: "Is it ONE patient or ALL patients on the worklist?"',
      'For 1 patient: verify Order Status = Arrived in Epic Radiant/Cupid. For ALL patients: inspect HL7 ORM^O01 queue & restart stalled MWL Broker thread.',
      'Run DICOM C-FIND (findscu -mwl) on Port 105 to confirm scheduled patients populate again.',
    ],
    cmd: 'findscu -mwl -aet MR_3T_02 -aec MWL_BROKER_01 10.42.4.25 105',
    never: 'NEVER tell techs to free-type patient MRNs and Accession #s manually — manual entry is the #1 cause of broken studies and wrong-patient merges.',
    actionType: 'troubleshoot',
    actionTarget: 'mwl-outage',
    actionLabel: '⚡ Fix Blank MWL Ticket in 3D →',
  },
  {
    id: 'exc-queue',
    badge: 'P2 · SAFETY',
    badgeCls: 'amber',
    call: '3. "We took the X-Ray, but it’s missing in Epic!"',
    caller: 'ICU Nurse / Portable X-Ray Tech',
    cause: 'A technologist bypassed Modality Worklist and mistyped the Accession # or MRN. PACS safely quarantined the orphan study in the Exception Queue instead of attaching it to the wrong chart.',
    steps: [
      'Search the PACS Exception Queue / Unmatched Studies list by patient name or modality timestamp.',
      'Verify AT LEAST TWO patient identifiers (Full Name + Date of Birth) against the live Epic order and technologist.',
      'Update DICOM tag (0008,0050) Accession # & (0010,0020) MRN, merge cleanly into the live order, and confirm visibility.',
    ],
    cmd: 'dcmdump DX_PORTABLE_04.dcm | findstr "0008,0050 0010,0020"',
    never: 'NEVER delete clinical images or tell the tech to re-expose the patient to unnecessary radiation!',
    actionType: 'troubleshoot',
    actionTarget: 'orphan-study',
    actionLabel: '⚡ Reconcile Orphan Study in 3D →',
  },
  {
    id: 'hp-dict',
    badge: 'P2 · READING ROOM',
    badgeCls: 'violet',
    call: '4. "My Hanging Protocol broke & dictation won’t lock!"',
    caller: 'On-Call Radiologist (Reading Room B)',
    cause: 'A scanner protocol update changed DICOM tag (0008,103E) SeriesDescription so an exact-match layout rule stopped firing, or the dictation Context Sync bridge token expired.',
    steps: [
      'Give a quick workaround first if it’s a STAT exam so patient care never waits.',
      'Update the Hanging Protocol SeriesDescription rule from brittle exact-match to wildcard (e.g., *CHEST*) and confirm 24-month VNA prior prefetch.',
      'Refresh workstation cache, verify Barco GSDF calibration, and re-bind the PowerScribe/dictation Accession Context Sync.',
    ],
    cmd: 'sql SELECT RuleName, SeriesMatch, PrefetchMonths FROM HangingProtocols;',
    never: 'NEVER tell a busy radiologist to manually type Accession #s into dictation all shift — a single typo puts a report on the wrong patient chart!',
    actionType: 'troubleshoot',
    actionTarget: 'hanging-protocol',
    actionLabel: '⚡ Repair Hanging Protocol in 3D →',
  },
  {
    id: 'cpacs-cath',
    badge: 'P1 · CARDIOLOGY',
    badgeCls: 'violet',
    call: '5. "Cath Lab cine loops & EF won’t show in Cupid!"',
    caller: 'Interventional Cardiology Cath Lab RN',
    cause: 'Cardiology CPACS runs on a dedicated AE Title & TCP Port (CPACS_CORE:11112, separate from Radiology :104) to handle multi-frame XA/Echo video ("cine loops") and DICOM Structured Reports (SR).',
    steps: [
      'Test DICOM C-ECHO from CARD_CATH_01 → CPACS_CORE on Port 11112 (not Radiology Port 104).',
      'Verify DICOM Structured Report (SR) export is enabled so Ejection Fraction (LVEF) & hemodynamics auto-populate Epic Cupid.',
      'Resend all 28 multi-frame XA cine runs and confirm smooth cine playback with the cardiologist.',
    ],
    cmd: 'echoscu -aet CARD_CATH_01 -aec CPACS_CORE 10.42.8.105 11112',
    never: 'NEVER tell Cardiology to manually transcribe 28 hemodynamic measurements by hand — fix DICOM SR so measurements flow accurately.',
    actionType: 'troubleshoot',
    actionTarget: 'cpacs-cine',
    actionLabel: '⚡ Fix Cardiology CPACS Ticket in 3D →',
  },
  {
    id: 'hipaa-vip',
    badge: 'HIPAA · SECURITY',
    badgeCls: 'red',
    call: '6. "Who opened this VIP patient’s chart in PACS?"',
    caller: 'Hospital Privacy Officer / Compliance',
    cause: 'Under the HIPAA Security Rule, PACS Admins must audit PHI access logs, enforce Role-Based Access Control (RBAC) via Active Directory, and disable terminated accounts immediately.',
    steps: [
      'Query the PACS HIPAA Access Audit Log filtered by the VIP Patient’s MRN and timestamp window.',
      'Compare every accessing user against the patient’s assigned care team (flag out-of-department or break-the-glass snooping).',
      'Suspend unauthorized/terminated AD accounts immediately, export the immutable CSV audit report, and escalate to the Privacy Officer.',
    ],
    cmd: 'sql SELECT Timestamp, UserID, Role, Action, MRN FROM HipaaAuditLog WHERE MRN = \'MRN-990101\';',
    never: 'NEVER confront a suspected employee privately, alter audit logs, or leave a terminated traveler’s account active!',
    actionType: 'admin',
    actionTarget: './admin.html#security',
    actionLabel: '🛡️ Practice HIPAA Audit in Admin Console →',
  },
];

const CHAPTERS = [
  { id: 'start', label: '1. Start Here' },
  { id: 'journey', label: '2. Patient Journey' },
  { id: 'protocols', label: '3. Protocols & CLI' },
  { id: 'triage', label: '4. Triage Playbook' },
  { id: 'security', label: '5. Security & 2 AM DR' },
  { id: 'pitch', label: '6. Shift & 30s Pitch' },
];

const JOURNEY_STEPS = [
  {
    idx: 0,
    time: '8:10 AM',
    proto: 'HL7 ORM^O01',
    protoCls: 'hl7',
    title: 'ER Doctor Places STAT Order in Epic Radiant',
    desc: 'Physician orders CT Head w/o Contrast. Epic assigns unique tracking number ACC-88412 and fires an HL7 ORM^O01 text order to the HL7 Engine.',
  },
  {
    idx: 1,
    time: '8:12 AM',
    proto: 'DICOM MWL :105',
    protoCls: 'dicom',
    title: 'CT Technologist Pulls Modality Worklist (C-FIND)',
    desc: 'Tech hits Refresh on CT_ER_01. Scanner queries MWL_BROKER_01 on Port 105 and selects Jane Doe—zero manual MRN typing.',
  },
  {
    idx: 2,
    time: '8:15 AM',
    proto: 'DICOM C-STORE :104',
    protoCls: 'dicom',
    title: 'CT Acquires 312 Slices & Pushes to PACS Core',
    desc: 'Every slice carries DICOM tags (MRN, Accession #, SeriesDescription). CT_ER_01 negotiates AE Title & pushes to PACS_PROD:104.',
  },
  {
    idx: 3,
    time: '8:16 AM',
    proto: 'PACS + Cloud VNA',
    protoCls: 'dicom',
    title: 'PACS Matches Accession #, Archives & Prefetches Priors',
    desc: 'PACS caches the scan on Tier-1 NVMe, replicates to Tier-2 Cloud VNA, and auto-prefetches Jane’s 2025 prior CT.',
  },
  {
    idx: 4,
    time: '8:18 AM',
    proto: 'Hanging Protocol',
    protoCls: 'cpacs',
    title: 'Radiologist Opens 2x2 MPR Layout on Barco Monitors',
    desc: 'Exam floats to top of STAT ER Exam Filter and snaps into 2x2 Axial/Coronal/Sagittal + Prior layout automatically.',
  },
  {
    idx: 5,
    time: '8:24 AM',
    proto: 'HL7 ORU^R01',
    protoCls: 'hl7',
    title: 'Dictation Context Sync & Final Signed Report to Epic',
    desc: 'Radiologist signs dictation with Accession lock. HL7 Engine delivers ORU^R01 back to Epic—ER physician reads it at 8:25 AM.',
  },
];

function buildGuideMarkup() {
  return `
    <div class="guide-nav-bar" role="tablist" aria-label="Process Guide Chapters">
      ${CHAPTERS.map(
        (ch, i) => `
        <button class="guide-tab ${i === 0 ? 'active' : ''}" data-gchap="${ch.id}">
          ${ch.label}
        </button>`
      ).join('')}
    </div>

    <div class="guide-body-wrap">
      <!-- CHAPTER 1: START HERE -->
      <section class="guide-chap" id="gchap-start">
        <div class="guide-hero">
          <p>
            <strong>Welcome to your PACS Admin I Field Manual.</strong> Every term below is translated into everyday English—no hospital jargon required. Use the 6 chapter tabs above to master the architecture, memorize the top CLI commands, practice live triage, and nail your 30-second interview pitch.
          </p>
        </div>

        <div class="guide-section">
          <h3>PACS Terms Translated Into Everyday English</h3>
          <div class="guide-analogies">
            <div class="analogy-card">
              <span class="analogy-k cyan">PACS &amp; CPACS · THE PHOTO VAULT</span>
              <p><strong>PACS</strong> is like a hospital’s private Google Photos for CT, MRI &amp; X-Ray. <strong>CPACS</strong> is the Cardiology version built for moving heart video clips ("cine loops") &amp; ECG measurements.</p>
            </div>
            <div class="analogy-card">
              <span class="analogy-k emerald">MRN vs. ACCESSION # · ACCOUNT vs. TRACKING #</span>
              <p><strong>MRN</strong> is a patient’s permanent lifetime account ID. <strong>Accession #</strong> is the <em>single tracking number</em> for one specific scan today—1 MRN gets a new Accession # every exam.</p>
            </div>
            <div class="analogy-card">
              <span class="analogy-k emerald">HL7 v2 vs. DICOM · RECEIPT vs. PHOTO</span>
              <p><strong>HL7</strong> moves <em>text only</em> (orders <code>ORM</code>, demographics <code>ADT</code>, reports <code>ORU</code>). <strong>DICOM</strong> is the <em>actual medical image + shipping label</em> glued to every slice.</p>
            </div>
            <div class="analogy-card">
              <span class="analogy-k cyan">AE TITLE · STRICT CASE-SENSITIVE CALLER ID</span>
              <p>Every scanner &amp; server has an exact network name (e.g., <code>CT_ER_01</code> → <code>PACS_PROD</code>). Even one missing letter (<code>PACS_PRO</code>) causes PACS to reject the connection!</p>
            </div>
            <div class="analogy-card">
              <span class="analogy-k violet">HANGING PROTOCOL · WORKSPACE PRESET</span>
              <p>Just like saved <strong>Adobe Illustrator / Photoshop workspace layouts</strong>—rules that auto-arrange today’s scan views and last year’s prior scan across a doctor’s dual monitors.</p>
            </div>
            <div class="analogy-card">
              <span class="analogy-k amber">MWL &amp; EXCEPTION QUEUE · ORDER SCREEN &amp; QUARANTINE</span>
              <p><strong>Modality Worklist (MWL)</strong> lets techs tap a patient’s name instead of typing. If someone mistypes an Accession #, PACS safely quarantines the scan in the <strong>Exception Queue</strong>.</p>
            </div>
          </div>
        </div>

        <div class="guide-section">
          <h3>How Your Exact Background Bridges Straight Into PACS Admin I</h3>
          <div class="bridge-grid">
            <div class="bridge-card">
              <span class="analogy-k cyan">A.S. IN IT · NETWORKING &amp; SQL</span>
              <p>TCP/IP ports (<code>104</code>, <code>105</code>, <code>11112</code>), Windows Server/Workstation admin, Active Directory RBAC, and SQL queue audits map directly to daily PACS ops.</p>
            </div>
            <div class="bridge-card">
              <span class="analogy-k violet">GRAPHIC DESIGN · VISUAL PRECISION</span>
              <p>Calibrating high-resolution Barco diagnostic monitors (GSDF grayscale), tuning multi-panel Hanging Protocols, and pixel-level QC come naturally.</p>
            </div>
            <div class="bridge-card">
              <span class="analogy-k emerald">SHIFT LEADERSHIP &amp; BILINGUAL (EN/ES)</span>
              <p>Staying calm during STAT ER escalations, documenting clean SOPs, and coaching clinical staff clearly in English &amp; Spanish are huge day-1 strengths at Eisenhower Health.</p>
            </div>
          </div>
        </div>

        <div class="guide-section">
          <h3>Quick 30-Second Sanity Check (Tap to Verify)</h3>
          <div class="sanity-list">
            <details class="sanity-item">
              <summary>1. Which protocol moves the written order &amp; signed report, and which moves the actual CT slices?</summary>
              <p><strong>HL7 v2</strong> moves text (<code>ORM^O01</code> orders, <code>ORU^R01</code> reports). <strong>DICOM</strong> moves the actual images (<code>C-STORE</code>) and scanner worklists (<code>C-FIND</code>).</p>
            </details>
            <details class="sanity-item">
              <summary>2. A patient had a CT in 2025 and returns for a new CT today. Which ID stays the same, and which ID is brand new?</summary>
              <p><strong>MRN</strong> stays the same for life (linking prior scans in the VNA). <strong>Accession #</strong> is brand new for today’s specific exam order.</p>
            </details>
            <details class="sanity-item">
              <summary>3. What 3 network settings must match on BOTH sides before a scanner can push images to PACS?</summary>
              <p>1) Exact case-sensitive <strong>AE Title</strong>, 2) <strong>IP Address</strong>, and 3) <strong>TCP Port</strong> (<code>104</code> for Radiology PACS, <code>11112</code> for Cardiology CPACS).</p>
            </details>
          </div>
        </div>
      </section>

      <!-- CHAPTER 2: 6-STAGE PATIENT JOURNEY -->
      <section class="guide-chap hidden" id="gchap-journey">
        <div class="guide-section">
          <div class="guide-sec-head">
            <h3>End-to-End Hospital Imaging Workflow Diagram</h3>
            <span class="muted-hint">Click diagram to zoom full-screen</span>
          </div>
          <div class="guide-img-frame zoomable" data-zoom-src="./visuals/pacs_workflow_diagram.jpg" data-zoom-cap="Hospital RIS / PACS / CPACS 6-Stage End-to-End Imaging Workflow">
            <img src="./visuals/pacs_workflow_diagram.jpg" alt="Hospital RIS / PACS / CPACS End-to-End Workflow" />
            <span class="zoom-badge">🔍 Click to Zoom</span>
          </div>
        </div>

        <div class="guide-section">
          <h3>Interactive Timeline: Follow Jane Doe’s STAT ER Visit (8:10 AM – 8:25 AM)</h3>
          <div class="journey-cards">
            ${JOURNEY_STEPS.map(
              (s) => `
              <div class="journey-card">
                <div class="journey-top">
                  <span class="journey-step-num">STEP ${s.idx + 1} · ${s.time}</span>
                  <span class="tag ${s.protoCls}">${s.proto}</span>
                </div>
                <h4>${s.title}</h4>
                <p>${s.desc}</p>
                <button class="mini-pill-btn btn-guide-jump-stage" data-stageidx="${s.idx}">🎯 Inspect Step ${s.idx + 1} in 3D →</button>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      <!-- CHAPTER 3: PROTOCOLS, TAGS & CLI -->
      <section class="guide-chap hidden" id="gchap-protocols">
        <div class="guide-section">
          <div class="guide-sec-head">
            <h3>HL7 v2 vs. DICOM &amp; Radiology PACS vs. Cardiology CPACS</h3>
            <span class="muted-hint">Click diagram to zoom full-screen</span>
          </div>
          <div class="guide-img-frame zoomable" data-zoom-src="./visuals/dicom_hl7_anatomy.svg" data-zoom-cap="HL7 v2 vs DICOM & Radiology PACS vs Cardiology CPACS">
            <img src="./visuals/dicom_hl7_anatomy.svg" alt="HL7 v2 vs DICOM and Radiology PACS vs Cardiology CPACS" />
            <span class="zoom-badge">🔍 Click to Zoom</span>
          </div>
        </div>

        <div class="guide-two-col">
          <div class="guide-card-box">
            <h4>Must-Memorize DICOM Tags &amp; Hospital Ports</h4>
            <table class="guide-ref-table">
              <thead><tr><th>Tag / Port</th><th>What It Controls</th></tr></thead>
              <tbody>
                <tr><td class="mono cyan">(0008,0050)</td><td><strong>Accession #</strong> — Links scan to exact Epic order.</td></tr>
                <tr><td class="mono cyan">(0010,0020)</td><td><strong>Patient MRN</strong> — Lifetime ID matching VNA priors.</td></tr>
                <tr><td class="mono cyan">(0008,103E)</td><td><strong>SeriesDescription</strong> — Drives Hanging Protocol layout rules.</td></tr>
                <tr><td class="mono cyan">(0008,0060)</td><td><strong>Modality</strong> — CT, MR, DX, US, XA (routes PACS vs CPACS).</td></tr>
                <tr><td class="mono emerald">TCP 104</td><td>Standard Radiology DICOM C-STORE / C-ECHO port.</td></tr>
                <tr><td class="mono emerald">TCP 105</td><td>DICOM Modality Worklist (MWL C-FIND) broker port.</td></tr>
                <tr><td class="mono violet">TCP 11112</td><td>Dedicated Cardiology CPACS / Orthanc DICOM port.</td></tr>
                <tr><td class="mono amber">TCP 2575</td><td>HL7 v2 MLLP Interface Engine (ADT / ORM / ORU).</td></tr>
              </tbody>
            </table>
          </div>

          <div class="guide-card-box">
            <h4>Top 5 Windows DCMTK &amp; SQL Admin Commands</h4>
            <div class="cli-ref-list">
              <div class="cli-ref-item">
                <div class="cli-ref-head">
                  <strong>1. DICOM C-ECHO (DICOM Ping)</strong>
                  <button class="mini-pill-btn btn-copy-cmd" data-cmd="echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104">Copy</button>
                </div>
                <code>echoscu -aet CT_ER_01 -aec PACS_PROD 10.42.8.100 104</code>
                <span>Verifies AE Title, IP &amp; Port handshake in milliseconds.</span>
              </div>
              <div class="cli-ref-item">
                <div class="cli-ref-head">
                  <strong>2. Modality Worklist C-FIND Test</strong>
                  <button class="mini-pill-btn btn-copy-cmd" data-cmd="findscu -mwl -aet MR_3T_02 -aec MWL_BROKER_01 10.42.4.25 105">Copy</button>
                </div>
                <code>findscu -mwl -aet MR_3T_02 -aec MWL_BROKER_01 10.42.4.25 105</code>
                <span>Tests whether MWL Broker is actively returning scheduled exams.</span>
              </div>
              <div class="cli-ref-item">
                <div class="cli-ref-head">
                  <strong>3. Inspect Raw DICOM Header Tags</strong>
                  <button class="mini-pill-btn btn-copy-cmd" data-cmd="dcmdump CT_STROKE_001.dcm">Copy</button>
                </div>
                <code>dcmdump CT_STROKE_001.dcm</code>
                <span>Dumps PatientName, MRN, Accession # &amp; SeriesDescription.</span>
              </div>
              <div class="cli-ref-item">
                <div class="cli-ref-head">
                  <strong>4. Check Open Windows DICOM Ports</strong>
                  <button class="mini-pill-btn btn-copy-cmd" data-cmd="netstat -an | findstr 104">Copy</button>
                </div>
                <code>netstat -an | findstr 104</code>
                <span>Confirms the PACS DICOM listener service is actively bound.</span>
              </div>
              <div class="cli-ref-item">
                <div class="cli-ref-head">
                  <strong>5. SQL Audit of Unread STAT Studies</strong>
                  <button class="mini-pill-btn btn-copy-cmd" data-cmd="SELECT Accession, Modality, Status FROM Studies WHERE Priority='STAT';">Copy</button>
                </div>
                <code>SELECT Accession, Modality, Status FROM Studies WHERE Priority='STAT';</code>
                <span>Quick database query to spot delayed STAT ER exams.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CHAPTER 4: INTERACTIVE TRIAGE PLAYBOOK -->
      <section class="guide-chap hidden" id="gchap-triage">
        <div class="guide-section">
          <h3>Interactive Symptom Triage Wizard — Click Any Real Hospital Call</h3>
          <div class="triage-wizard-grid">
            <div class="triage-call-list" id="guide-triage-list">
              ${TRIAGE_CALLS.map(
                (t, i) => `
                <button class="triage-call-btn ${i === 0 ? 'active' : ''}" data-tid="${t.id}">
                  <span class="analogy-k ${t.badgeCls}">${t.badge}</span>
                  <strong>${t.call}</strong>
                </button>`
              ).join('')}
            </div>
            <div class="triage-detail-card" id="guide-triage-detail"></div>
          </div>
        </div>

        <div class="guide-section">
          <div class="guide-sec-head">
            <h3>Visual Troubleshooting Cheat Sheet</h3>
            <span class="muted-hint">Click diagram to zoom full-screen</span>
          </div>
          <div class="guide-img-frame zoomable" data-zoom-src="./visuals/pacs_troubleshooting_cheatsheet.svg" data-zoom-cap="Daily Hospital PACS Troubleshooting Cheat Sheet">
            <img src="./visuals/pacs_troubleshooting_cheatsheet.svg" alt="Daily Hospital PACS Troubleshooting Cheat Sheet" />
            <span class="zoom-badge">🔍 Click to Zoom</span>
          </div>
        </div>
      </section>

      <!-- CHAPTER 5: SECURITY, HIPAA & 2 AM DOWNTIME -->
      <section class="guide-chap hidden" id="gchap-security">
        <div class="guide-two-col">
          <div class="guide-card-box">
            <h4>Active Directory / RBAC &amp; HIPAA Audit Rules</h4>
            <p class="guide-box-intro">Interviewers ask about user access and HIPAA constantly. Master least-privilege Role-Based Access Control (RBAC):</p>
            <table class="guide-ref-table">
              <thead><tr><th>Hospital Role</th><th>PACS / CPACS Permissions</th></tr></thead>
              <tbody>
                <tr><td><strong>Radiologist</strong></td><td>Diagnostic Viewer, Hanging Protocols, Dictation Sign (ORU), Break-Glass logged.</td></tr>
                <tr><td><strong>Cardiologist</strong></td><td>CPACS Cine Viewer, DICOM SR / Echo Measurements, Epic Cupid Report Sign.</td></tr>
                <tr><td><strong>Technologist</strong></td><td>MWL Pull, QC / Send Images, NO Study Delete, NO PHI Merge.</td></tr>
                <tr><td><strong>PACS Admin I</strong></td><td>AE Config, Exception Queue Merge (2-ID rule), HL7 Queue, HIPAA Audit Export.</td></tr>
                <tr><td><strong style="color:var(--red);">Terminated Staff</strong></td><td><strong>Disable in AD + PACS immediately</strong> (zero stale or shared accounts!).</td></tr>
              </tbody>
            </table>
            <div class="guide-callout emerald-tint">
              <strong>VIP Chart Snooping Audit ("Who opened this VIP patient’s chart?"):</strong>
              Filter Audit Log by MRN → check clinical relationship → suspend unauthorized user → export CSV trail → escalate to Privacy Officer.
            </div>
            <a class="action-btn emerald-outline full-width" href="./admin.html#security">🛡️ Practice AD Provisioning &amp; VIP HIPAA Audit in Admin Console →</a>
          </div>

          <div class="guide-card-box">
            <h4>2:00 AM PACS Downtime &amp; Disaster Recovery SOP</h4>
            <p class="guide-box-intro">When primary PACS goes offline at 2 AM, patient care NEVER stops. Follow the 4-Phase Hospital Downtime Runbook:</p>
            <ol class="dr-phase-list">
              <li>
                <strong>Phase 1 · Immediate Containment &amp; Local Buffering</strong>
                <span>Notify ER/Radiology leads, post Downtime Banner, switch scanners to <strong>local hard-drive image buffering</strong> + <strong>Downtime Paper Requisitions</strong> (MRN, Name, DOB, Accession #).</span>
              </li>
              <li>
                <strong>Phase 2 · Clinical Continuity (Read-Only VNA Priors)</strong>
                <span>Direct physicians to the <strong>Read-Only Cloud VNA / Disaster Recovery viewer</strong> for prior comparisons and enable direct STAT ER local review/teleradiology routing.</span>
              </li>
              <li>
                <strong>Phase 3 · Recovery &amp; STAT-First Backfill</strong>
                <span>Verify PACS Core + DICOM C-ECHO health first. Backfill buffered exams in strict priority order: <strong>1) STAT ER / Stroke / Cath Lab FIRST</strong> → <strong>2) Inpatient / Routine SECOND</strong>.</span>
              </li>
              <li>
                <strong>Phase 4 · Reconciliation &amp; 100% Study-Count Parity</strong>
                <span>Reconcile Paper Requisitions in the Exception Queue, confirm <strong>100% study-count parity</strong> (Modalities Sent == PACS Received == VNA Archived), and file the post-incident report.</span>
              </li>
            </ol>
            <a class="action-btn primary full-width" href="./admin.html#downtime">🚨 Run 4-Phase 2:00 AM Downtime Drill in Admin Console →</a>
          </div>
        </div>
      </section>

      <!-- CHAPTER 6: DAY-IN-THE-LIFE & 30s INTERVIEW PITCH -->
      <section class="guide-chap hidden" id="gchap-pitch">
        <div class="guide-section">
          <h3>Interactive 30-Second Interview Pitch Coach</h3>
          <div class="pitch-coach-box">
            <div class="pitch-toolbar">
              <div class="pitch-timer-group">
                <span class="pitch-clock" id="guide-pitch-clock">00:30</span>
                <button class="action-btn primary" id="btn-pitch-timer">▶ Start 30s Practice Timer</button>
                <button class="action-btn ghost" id="btn-pitch-reset">↺ Reset</button>
              </div>
              <button class="action-btn emerald-outline" id="btn-pitch-cloze">🧠 Hide Key Terms (Recall Test)</button>
            </div>
            <div class="guide-script" id="guide-pitch-text">
              "An ER doctor places an order in <span class="cloze-term">Epic</span>, creating a unique <span class="cloze-term">Accession #</span> and sending an <span class="cloze-term">HL7 ORM</span> message to the <span class="cloze-term">Modality Worklist</span>. The scanner tech selects the patient instead of free-typing, completes the scan, and sends images via <span class="cloze-term">DICOM C-STORE</span> to <span class="cloze-term">Enterprise PACS / CPACS</span>. PACS matches the Accession #, prefetches prior exams from the <span class="cloze-term">Cloud VNA</span>, displays them on the doctor’s Windows workstation with a <span class="cloze-term">Hanging Protocol</span>, and once signed in dictation, an <span class="cloze-term">HL7 ORU</span> message delivers the final report back to Epic."
            </div>
            <p class="muted-hint" id="guide-pitch-hint">Hit <strong>Hide Key Terms</strong> to blank out the 8 core buzzwords and test speaking the full pipeline aloud! Tap any blank to peek.</p>
          </div>
        </div>

        <div class="guide-section">
          <h3>What Your Actual Day Looks Like — Eisenhower Health PACS Administrator I</h3>
          <div class="shift-timeline">
            <div class="shift-slot">
              <span class="analogy-k emerald">7:30 AM · MORNING HEALTH CHECK</span>
              <p>Clear overnight Exception Queue typos (2-ID verification), verify HL7 ORM/ORU queues are at 0, inspect Tier-1 NVMe storage &amp; Cloud VNA replication status.</p>
            </div>
            <div class="shift-slot">
              <span class="analogy-k cyan">9:00 AM · SCANNERS &amp; MODALITY SUPPORT</span>
              <p>Troubleshoot CT/MRI/X-Ray/Cath Lab connectivity with <code>echoscu</code> &amp; <code>findscu</code>, onboard new portable units, verify AE Titles &amp; MWL polling.</p>
            </div>
            <div class="shift-slot">
              <span class="analogy-k violet">11:00 AM · PHYSICIAN &amp; CARDIOLOGY SUPPORT</span>
              <p>Tune Radiologist Hanging Protocols, Exam Filters, 24-month prior prefetch rules, Cardiology CPACS cine/DICOM SR, and PowerScribe dictation Context Sync.</p>
            </div>
            <div class="shift-slot">
              <span class="analogy-k amber">2:00 PM · WINDOWS WORKSTATIONS, SECURITY &amp; TRAINING</span>
              <p>Deploy Windows reading stations, verify Barco GSDF calibration, provision/disable Active Directory RBAC accounts, run HIPAA audits, and coach staff (English &amp; Spanish).</p>
            </div>
          </div>
        </div>

        <div class="guide-next-cta">
          <button class="action-btn primary" id="btn-guide-to-memory">🧠 Test Your Recall in Memory Lab (Pipeline + 12 Flashcards) →</button>
          <a class="action-btn emerald-outline" href="./admin.html#readiness">📟 Take the 15-Question Readiness Exam →</a>
        </div>
      </section>
    </div>

    <div class="guide-footer-nav">
      <button class="action-btn ghost" id="btn-guide-prev">← Previous Chapter</button>
      <span class="stage-counter" id="guide-chap-counter">Chapter 1 of 6</span>
      <button class="action-btn primary" id="btn-guide-next">Next Chapter →</button>
    </div>

    <!-- Fullscreen Diagram Zoom Lightbox -->
    <div class="guide-lightbox hidden" id="guide-lightbox">
      <div class="guide-lightbox-inner">
        <div class="guide-lightbox-head">
          <span id="guide-lightbox-cap">Diagram Preview</span>
          <button class="close-btn" id="btn-close-lightbox" aria-label="Close zoom">✕</button>
        </div>
        <img id="guide-lightbox-img" src="" alt="Zoomed Diagram" />
      </div>
    </div>
  `;
}

export function initGuideModal(callbacks = {}) {
  const modal = document.getElementById('guide-modal');
  const body = document.getElementById('guide-modal-body');
  const openBtn = document.getElementById('btn-open-guide');
  const welcomeGuideBtn = document.getElementById('btn-welcome-guide');
  const closeBtn = document.getElementById('btn-close-guide');

  if (!body) return { open: () => {}, close: () => {} };
  body.innerHTML = buildGuideMarkup();

  let activeChapIdx = 0;
  let pitchInterval = null;
  let pitchSeconds = 30;
  let clozeActive = false;

  const counterEl = document.getElementById('guide-chap-counter');
  const prevBtn = document.getElementById('btn-guide-prev');
  const nextBtn = document.getElementById('btn-guide-next');
  const triageDetailEl = document.getElementById('guide-triage-detail');
  const lightbox = document.getElementById('guide-lightbox');
  const lightboxImg = document.getElementById('guide-lightbox-img');
  const lightboxCap = document.getElementById('guide-lightbox-cap');

  function selectChapter(idx) {
    activeChapIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    const activeId = CHAPTERS[activeChapIdx].id;
    body.querySelectorAll('.guide-tab').forEach((btn, i) => {
      btn.classList.toggle('active', i === activeChapIdx);
    });
    CHAPTERS.forEach((ch) => {
      document.getElementById(`gchap-${ch.id}`)?.classList.toggle('hidden', ch.id !== activeId);
    });
    if (counterEl) counterEl.textContent = `Chapter ${activeChapIdx + 1} of ${CHAPTERS.length}`;
    if (prevBtn) prevBtn.disabled = activeChapIdx === 0;
    if (nextBtn) nextBtn.textContent = activeChapIdx === CHAPTERS.length - 1 ? 'Back to Chapter 1 ↺' : 'Next Chapter →';
    const wrap = body.querySelector('.guide-body-wrap');
    if (wrap) wrap.scrollTop = 0;
  }

  body.querySelectorAll('.guide-tab').forEach((btn, idx) => {
    btn.addEventListener('click', () => selectChapter(idx));
  });

  prevBtn?.addEventListener('click', () => selectChapter(activeChapIdx - 1));
  nextBtn?.addEventListener('click', () => {
    selectChapter(activeChapIdx === CHAPTERS.length - 1 ? 0 : activeChapIdx + 1);
  });

  // Render Interactive Triage Detail
  function renderTriageCall(id) {
    const item = TRIAGE_CALLS.find((t) => t.id === id) || TRIAGE_CALLS[0];
    body.querySelectorAll('.triage-call-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tid === item.id);
    });
    if (!triageDetailEl) return;

    const actionBtnHtml =
      item.actionType === 'admin'
        ? `<a class="action-btn emerald-outline" href="${item.actionTarget}">${item.actionLabel}</a>`
        : `<button class="action-btn primary" id="btn-triage-jump-3d">${item.actionLabel}</button>`;

    triageDetailEl.innerHTML = `
      <div class="triage-detail-top">
        <span class="analogy-k ${item.badgeCls}">${item.badge}</span>
        <span class="muted-hint">${item.caller}</span>
      </div>
      <h4>${item.call}</h4>
      <p class="triage-cause"><strong>Plain-English Root Cause:</strong> ${item.cause}</p>
      <ol class="triage-steps-ol">
        ${item.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
      <div class="cli-ref-item compact">
        <div class="cli-ref-head">
          <strong>Exact Diagnostic Command</strong>
          <button class="mini-pill-btn btn-copy-triage" data-cmd="${item.cmd.replace(/"/g, '&quot;')}">Copy</button>
        </div>
        <code>${item.cmd}</code>
      </div>
      <div class="triage-never-box"><strong>🚨 Patient Safety Rule:</strong> ${item.never}</div>
      <div class="triage-action-row">${actionBtnHtml}</div>
    `;

    triageDetailEl.querySelector('.btn-copy-triage')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      navigator.clipboard?.writeText(btn.dataset.cmd || '').catch(() => {});
      btn.textContent = '✓ Copied';
      setTimeout(() => (btn.textContent = 'Copy'), 1200);
    });

    document.getElementById('btn-triage-jump-3d')?.addEventListener('click', () => {
      close();
      callbacks.onJumpTroubleshoot?.(item.actionTarget);
    });
  }

  body.querySelectorAll('.triage-call-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderTriageCall(btn.dataset.tid));
  });
  renderTriageCall(TRIAGE_CALLS[0].id);

  // Copy CLI Commands
  body.querySelectorAll('.btn-copy-cmd').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.cmd || '').catch(() => {});
      btn.textContent = '✓ Copied';
      setTimeout(() => (btn.textContent = 'Copy'), 1200);
    });
  });

  // Jump from Chapter 2 timeline straight to 3D stage
  body.querySelectorAll('.btn-guide-jump-stage').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.stageidx);
      close();
      callbacks.onJumpStage?.(idx);
    });
  });

  // Jump from Chapter 6 to Memory Lab
  document.getElementById('btn-guide-to-memory')?.addEventListener('click', () => {
    close();
    callbacks.onJumpMemory?.('pipeline');
  });

  // Chapter 6: 30-Second Pitch Timer + Hide Key Terms (Cloze Recall)
  const clockEl = document.getElementById('guide-pitch-clock');
  const timerBtn = document.getElementById('btn-pitch-timer');
  const resetTimerBtn = document.getElementById('btn-pitch-reset');
  const clozeBtn = document.getElementById('btn-pitch-cloze');
  const pitchTextEl = document.getElementById('guide-pitch-text');

  function stopPitchTimer() {
    if (pitchInterval) {
      clearInterval(pitchInterval);
      pitchInterval = null;
    }
    if (timerBtn) timerBtn.textContent = '▶ Start 30s Practice Timer';
  }

  function updateClockUI() {
    if (!clockEl) return;
    const s = String(pitchSeconds).padStart(2, '0');
    clockEl.textContent = `00:${s}`;
    clockEl.classList.toggle('urgent', pitchSeconds <= 5 && pitchSeconds > 0);
    clockEl.classList.toggle('done', pitchSeconds === 0);
  }

  timerBtn?.addEventListener('click', () => {
    if (pitchInterval) {
      stopPitchTimer();
      return;
    }
    if (pitchSeconds <= 0) pitchSeconds = 30;
    updateClockUI();
    timerBtn.textContent = '⏸ Pause Timer';
    pitchInterval = setInterval(() => {
      pitchSeconds = Math.max(0, pitchSeconds - 1);
      updateClockUI();
      if (pitchSeconds === 0) {
        stopPitchTimer();
      }
    }, 1000);
  });

  resetTimerBtn?.addEventListener('click', () => {
    stopPitchTimer();
    pitchSeconds = 30;
    updateClockUI();
  });

  clozeBtn?.addEventListener('click', () => {
    clozeActive = !clozeActive;
    clozeBtn.textContent = clozeActive ? '👁 Reveal All Terms' : '🧠 Hide Key Terms (Recall Test)';
    pitchTextEl?.querySelectorAll('.cloze-term').forEach((span) => {
      span.classList.toggle('masked', clozeActive);
      span.classList.remove('peeked');
    });
  });

  pitchTextEl?.querySelectorAll('.cloze-term').forEach((span) => {
    span.addEventListener('click', () => {
      if (span.classList.contains('masked')) {
        span.classList.toggle('peeked');
      }
    });
  });

  // Fullscreen Diagram Lightbox
  function closeLightbox() {
    lightbox?.classList.add('hidden');
  }

  body.querySelectorAll('.zoomable').forEach((frame) => {
    frame.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = frame.dataset.zoomSrc || '';
      if (lightboxCap) lightboxCap.textContent = frame.dataset.zoomCap || 'Diagram Preview';
      lightbox.classList.remove('hidden');
    });
  });

  document.getElementById('btn-close-lightbox')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function open(chapterId) {
    modal?.classList.remove('hidden');
    if (chapterId) {
      const idx = CHAPTERS.findIndex((c) => c.id === chapterId);
      if (idx !== -1) selectChapter(idx);
    }
  }

  function close() {
    stopPitchTimer();
    closeLightbox();
    modal?.classList.add('hidden');
  }

  openBtn?.addEventListener('click', () => open());
  welcomeGuideBtn?.addEventListener('click', () => open());
  closeBtn?.addEventListener('click', close);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  selectChapter(0);
  return { open, close };
}
