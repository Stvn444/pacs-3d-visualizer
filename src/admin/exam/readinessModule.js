// 2:00 AM On-Call Pager Simulator + 12-Question Eisenhower PACS Admin I Readiness Exam

export const ONCALL_PAGES = [
  {
    id: 'oc-1',
    time: '02:14 AM',
    priority: 'STAT TRAUMA',
    caller: 'ER Charge Nurse & CT Tech (Rancho Mirage ER)',
    message:
      'PAGE: "Trauma Code CT Chest/Abd/Pelvis finished 6 minutes ago on CT_ER_01. Nothing is showing up in PACS for the overnight teleradiologist! Patient is unstable."',
    choices: [
      {
        text: '1) Give immediate workaround (have tech verify local viewer / push backup route to CT_ER_02 or secondary router), then VPN in to run echoscu & check AE Title/storage.',
        correct: true,
        feedback:
          'Text-book On-Call PACS Admin response! In a STAT trauma, patient safety comes first: ensure the ER physician/radiologist isn’t blocked while you immediately isolate connectivity over VPN via C-ECHO, check send queues, and verify PACS Tier-1 storage.',
      },
      {
        text: 'Tell the ER to wait until 7:30 AM when the day-shift PACS team arrives.',
        correct: false,
        feedback:
          'Never defer a STAT ER trauma page! On-call PACS Admins triage life-critical ER, Trauma, Stroke, and Cath Lab pages immediately over VPN.',
      },
      {
        text: 'Reboot the entire hospital PACS server cluster right away over VPN.',
        correct: false,
        feedback:
          'Dangerous! Rebooting production PACS knocks all overnight ER, ICU, and teleradiology reading offline hospital-wide. Always isolate the single scanner first.',
      },
    ],
  },
  {
    id: 'oc-2',
    time: '03:40 AM',
    priority: 'STAT STEMI (CPACS)',
    caller: 'On-Call Interventional Cardiologist (Cath Lab 01)',
    message:
      'PAGE: "Emergency STEMI Cath Lab case — my coronary angiogram cine loops are stuttering/freezing on CARD-WS-003 and Echo measurements aren’t flowing into Epic Cupid!"',
    choices: [
      {
        text: 'Check CARD-WS-003 network link/local cache & verify CPACS_CORE (Port 11112) + DICOM SR / HL7 Cupid channel health; direct doctor to adjacent Cath workstation if needed.',
        correct: true,
        feedback:
          'Spot on! Cardiology CPACS cine loops require high bandwidth and clean local workstation caching, while measurements rely on DICOM Structured Reports (SR) + the Epic Cupid HL7 channel. Offering an adjacent station keeps STEMI care moving.',
      },
      {
        text: 'Tell the cardiologist to convert the cine video to a static JPEG screenshot.',
        correct: false,
        feedback:
          'Never degrade diagnostic medical imaging! Cardiologists need full-framerate lossless DICOM XA cine loops to evaluate coronary arteries.',
      },
      {
        text: 'Disable the hospital firewall completely so video streams faster.',
        correct: false,
        feedback:
          'Major HIPAA & cybersecurity violation! Check workstation NIC/cache, QoS, and CPACS router services without compromising security.',
      },
    ],
  },
  {
    id: 'oc-3',
    time: '04:55 AM',
    priority: 'STAT STROKE REPORT',
    caller: 'ER Attending Physician',
    message:
      'PAGE: "The radiologist called me with a verbal read and signed Jane Doe’s CT Head report 12 minutes ago, but Epic Radiant still shows the order as In Progress with no report!"',
    choices: [
      {
        text: 'Verify the report is Signed/Final (not Draft) in Dictation, then inspect the HL7 ORU^R01 outbound channel in the Interface Engine for stalled ACKs or mismatched Accession #.',
        correct: true,
        feedback:
          'Exact right workflow! Signed reports travel from dictation to Epic Radiant via HL7 ORU^R01. Checking Final status + the ORU queue immediately pinpoints whether it’s a draft report, stalled MLLP thread, or Accession mismatch.',
      },
      {
        text: 'Ask the CT technologist to re-scan the patient so a new report generates.',
        correct: false,
        feedback:
          'Never repeat radiation when the scan is already completed and interpreted! This is purely an HL7 ORU^R01 reporting interface issue.',
      },
      {
        text: 'Reinstall Barco monitor drivers on the radiologist’s PC.',
        correct: false,
        feedback:
          'Display drivers don’t affect HL7 report transmission from Dictation to Epic Radiant.',
      },
    ],
  },
];

export const READINESS_QUESTIONS = [
  {
    cat: 'HL7 vs. DICOM',
    q: 'Which statement accurately describes the difference between HL7 v2 and DICOM in a hospital?',
    opts: [
      'HL7 carries clinical text workflows (ADT demographics, ORM orders, ORU reports); DICOM carries medical images, scanner worklists (MWL), and image metadata tags.',
      'DICOM carries written physician reports; HL7 carries CT and MRI pixel data.',
      'HL7 is only used in Cardiology, while DICOM is only used in Radiology.',
    ],
    ans: 0,
    why: 'HL7 = clinical text (ADT/ORM/ORU). DICOM = medical images, worklists (C-FIND), and transfers (C-STORE/C-ECHO).',
  },
  {
    cat: 'DICOM Networking',
    q: 'What 3 configuration parameters MUST match identically on both a scanner and PACS for DICOM C-STORE to succeed?',
    opts: [
      'Windows Username, Monitor Resolution, and Printer IP',
      'AE Title (case-sensitive), IP Address, and TCP Port (e.g., 104 or 11112)',
      'Patient DOB, Accession Number, and Study Date',
    ],
    ans: 1,
    why: 'The 3 DICOM pillars are Calling/Called AE Title (exact & case-sensitive), static IP address, and TCP Port.',
  },
  {
    cat: 'DICOM Commands',
    q: 'A CT scanner fails to send images after a vendor software update. What is the fastest first diagnostic command?',
    opts: [
      'DICOM C-ECHO (echoscu) to test the DICOM association handshake',
      'HL7 ADT^A40 patient merge',
      'Reformatting the scanner hard drive',
    ],
    ans: 0,
    why: 'C-ECHO ("DICOM Ping") immediately confirms whether TCP/IP, Port, and AE Titles are accepted (`0x0000`) or rejected (`Reason 7`).',
  },
  {
    cat: 'Identifiers',
    q: 'What is the difference between a Patient MRN and an Accession Number?',
    opts: [
      'MRN is permanent for the patient’s lifetime; Accession # is unique to one specific imaging exam/order.',
      'Accession # stays the same for life; MRN changes on every scan.',
      'They are two names for the exact same number.',
    ],
    ans: 0,
    why: 'One patient (1 MRN) receives a brand-new Accession # for every single imaging order so Epic and PACS can track each exam.',
  },
  {
    cat: 'Modality Worklist',
    q: 'Why is DICOM Modality Worklist (MWL / C-FIND) critical to hospital PACS operations?',
    opts: [
      'It increases X-Ray radiation dose for clearer pictures.',
      'It populates scheduled patient demographics straight onto the scanner console, preventing manual MRN/Accession typos.',
      'It replaces the need for a VNA archive.',
    ],
    ans: 1,
    why: 'MWL eliminates hand-typing demographics at the scanner, which is the #1 cause of Exception Queue and wrong-patient errors.',
  },
  {
    cat: 'Patient Safety',
    q: 'An ICU portable X-Ray arrives in the PACS Exception Queue with a mistyped Accession #. What must you verify BEFORE reconciling/merging it?',
    opts: [
      'Only the room number',
      'At least two patient identifiers (e.g., Patient Name + DOB) verified against the live RIS order / technologist',
      'Nothing — auto-merge it to the newest order in RIS',
    ],
    ans: 1,
    why: 'Always confirm two patient identifiers (Name + DOB) before modifying DICOM metadata to prevent wrong-patient chart contamination (HIPAA & patient safety).',
  },
  {
    cat: 'Cardiology CPACS',
    q: 'How does Cardiology CPACS (paired with Epic Cupid) differ from standard Radiology PACS (paired with Epic Radiant)?',
    opts: [
      'Cardiology heavily relies on multi-frame motion video ("cine loops") from Cath/Echo plus DICOM Structured Reports (SR) for hemodynamic & EF measurements.',
      'Cardiology CPACS does not use DICOM.',
      'Cardiology never stores prior studies.',
    ],
    ans: 0,
    why: 'CPACS handles high-bandwidth multi-frame XA/US cine loops and DICOM SR measurements that auto-populate Cardiology IS reports.',
  },
  {
    cat: 'Hanging Protocols',
    q: 'A radiologist says CT Chest studies suddenly stopped opening in their 2x2 Hanging Protocol after a scanner protocol rename. Which DICOM tag should you inspect?',
    opts: [
      '(0008,103E) SeriesDescription (and BodyPartExamined)',
      '(0010,0040) PatientSex',
      'The router MAC address',
    ],
    ans: 0,
    why: 'Hanging Protocols match against SeriesDescription / BodyPart tags; using wildcards like `*CHEST*` prevents brittle exact-match breaks.',
  },
  {
    cat: 'HL7 Reporting',
    q: 'Which HL7 v2 message type carries a finalized, signed radiologist or cardiologist report back into Epic?',
    opts: ['ADT^A08', 'ORM^O01', 'ORU^R01'],
    ans: 2,
    why: 'ADT = Demographics, ORM = Order, ORU = Observation Result (Final Report).',
  },
  {
    cat: 'Archive & VNA',
    q: 'What is the purpose of a Vendor Neutral Archive (VNA) like Philips HealthSuite Cloud VNA?',
    opts: [
      'Long-term standardized DICOM storage across departments (Radiology, Cardiology, etc.) supporting 7+ yr retention, disaster recovery, and enterprise EHR viewing.',
      'Editing hospital payroll.',
      'Replacing TCP/IP networking.',
    ],
    ans: 0,
    why: 'VNAs decouple long-term imaging data from a single PACS vendor, enabling enterprise-wide viewing, cloud scalability, and prior prefetching.',
  },
  {
    cat: 'Windows Workstations',
    q: 'What OS do hospital diagnostic reading workstations typically run, and what does DICOM GSDF refer to?',
    opts: [
      'Windows Enterprise PCs; GSDF is the Grayscale Standard Display Function used to calibrate medical monitors so subtle pathology looks consistent.',
      'Chromebooks; GSDF is a billing code.',
      'iOS tablets; GSDF is an HL7 order segment.',
    ],
    ans: 0,
    why: 'Radiologists read on Windows Enterprise workstations with high-spec GPUs and GSDF-calibrated medical displays (Barco/EIZO).',
  },
  {
    cat: 'Study Split / Merge',
    q: 'An ER trauma CT Chest + Abdomen arrived combined under ONE Accession #, but Epic has TWO separate orders (CT Chest and CT Abdomen). What PACS Admin workflow fixes this?',
    opts: [
      'Perform a Study Split in PACS — splitting the abdomen series into a new study linked to the CT Abdomen Accession # while keeping chest series on the CT Chest Accession #.',
      'Delete the abdomen slices so only the chest gets read.',
      'Ask the ER doctor to cancel the abdomen order.',
    ],
    ans: 0,
    why: 'Study Splitting & Merging is a core daily PACS Admin I workflow ensuring every ordered exam has its exact matching anatomical series for accurate interpretation and billing.',
  },
  {
    cat: 'User Access & RBAC',
    q: 'An HR offboarding alert shows a traveling CT technologist left the hospital 2 days ago, yet their PACS account is still ACTIVE. What is the correct HIPAA-compliant action?',
    opts: [
      'Disable/deprovision their PACS account immediately and verify Active Directory group sync so terminated staff cannot access PHI.',
      'Leave it active in case they return next year.',
      'Share their login with the next traveling tech.',
    ],
    ans: 0,
    why: 'Prompt offboarding via Active Directory / RBAC and prohibiting shared logins are mandatory HIPAA Security Rule safeguards.',
  },
  {
    cat: 'HIPAA Audit',
    q: 'The Hospital Privacy Officer asks: "Who opened this VIP patient’s CT scan last night?" How do you investigate?',
    opts: [
      'Query the PACS HIPAA Access Audit Log by Patient MRN, cross-check each user’s role and active clinical relationship, flag unauthorized snooping, lock the account if needed, and export the audit trail.',
      'Ask around the break room who looked at it.',
      'Delete the audit log so nobody gets in trouble.',
    ],
    ans: 0,
    why: 'Every chart view, export, and Break-the-Glass override is logged for HIPAA audits. Unauthorized VIP snooping must be escalated immediately to the Privacy Officer.',
  },
  {
    cat: 'Downtime & DR',
    q: 'Primary PACS goes completely offline at 2:00 AM. How does the hospital keep scanning safely, and in what order do you backfill exams once PACS recovers?',
    opts: [
      'Scanners buffer images locally + use Downtime Paper Requisitions & Read-Only VNA viewer for priors; on recovery, backfill STAT ER/Trauma & Cath Lab studies FIRST, then Routine exams, and verify 100% study-count parity.',
      'Stop all ER trauma CT scans until 8:00 AM.',
      'Flush every scanner simultaneously at maximum speed and skip reconciling paper requisitions.',
    ],
    ans: 0,
    why: 'Controlled downtime keeps patient care moving safely; STAT-first backfill prevents DICOM router saturation, and parity audits confirm zero lost exams.',
  },
];

export function renderReadinessTab(container, runtimeState, { logAudit, onStateChange }) {
  const ocSolved = runtimeState.oncallSolved || {};
  const examAnswers = runtimeState.examAnswers || {};
  const answeredCount = Object.keys(examAnswers).length;
  const correctCount = Object.entries(examAnswers).filter(
    ([idx, pick]) => READINESS_QUESTIONS[Number(idx)].ans === pick
  ).length;
  const pct = answeredCount > 0 ? Math.round((correctCount / READINESS_QUESTIONS.length) * 100) : 0;

  container.innerHTML = `
    <div class="pane-header">
      <div>
        <h1>2:00 AM On-Call Pager Drill &amp; PACS Admin I Readiness Exam</h1>
        <p>Eisenhower Health requires on-call rotations and Year-1 certification readiness. Drill realistic after-hours STAT pages and test your score across all 12 core competencies.</p>
      </div>
      <div class="toolbar">
        <span class="pill ${correctCount >= 12 ? 'online' : 'ct'}">EXAM SCORE: ${correctCount} / ${READINESS_QUESTIONS.length} (${pct}%)</span>
        <button class="small-btn" id="btn-reset-exam">↺ Retake Exam</button>
      </div>
    </div>

    <!-- Section 1: 2:00 AM On-Call Pager Simulator -->
    <div class="card">
      <div class="card-head">
        <span>📟 Part 1 · 2:00 AM On-Call Pager Triage Simulator (${Object.values(ocSolved).filter(Boolean).length} / 3 Resolved)</span>
        <span class="pill stat">ON-CALL ROTATION PREP</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        ${ONCALL_PAGES.map((pg, pIdx) => {
          const solved = Boolean(ocSolved[pg.id]);
          const rot = pIdx % pg.choices.length;
          const ordered = pg.choices.map((_, i) => pg.choices[(i + rot) % pg.choices.length]);
          return `
            <div class="kv-box" style="border-left:4px solid ${solved ? '#34d399' : '#fb7185'};display:flex;flex-direction:column;gap:9px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div>
                  <span class="pill ${solved ? 'online' : 'stat'}">${pg.time} · ${pg.priority}</span>
                  <strong style="margin-left:8px;">${pg.caller}</strong>
                </div>
                ${solved ? '<span class="emerald mono" style="font-weight:700;">✓ TRIAGED SAFELY</span>' : ''}
              </div>
              <p style="font-style:italic;color:#f1f5f9;">${pg.message}</p>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${ordered
                  .map(
                    (ch, cIdx) => `
                  <button class="oc-choice-btn" data-pid="${pg.id}" data-cidx="${cIdx}" data-ok="${ch.correct ? '1' : '0'}" data-fb="${ch.feedback.replace(/"/g, '&quot;')}">
                    ${ch.text}
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="oc-fb hidden" id="oc-fb-${pg.id}"></div>
            </div>`;
        }).join('')}
      </div>
    </div>

    <!-- Section 2: 15-Question Scored PACS Admin I Readiness Exam -->
    <div class="card">
      <div class="card-head">
        <span>🎓 Part 2 · 15-Question PACS Administrator I Readiness Exam</span>
        <span class="pill ${correctCount >= 12 ? 'online' : 'unread'}">${answeredCount} / ${READINESS_QUESTIONS.length} Answered</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        ${READINESS_QUESTIONS.map((q, qIdx) => {
          const picked = examAnswers[qIdx];
          const isAnswered = picked !== undefined;
          return `
            <div class="kv-box" style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="kv-k blue">Q${qIdx + 1} · ${q.cat.toUpperCase()}</span>
                ${
                  isAnswered
                    ? `<span class="pill ${picked === q.ans ? 'online' : 'stat'}">${picked === q.ans ? '✓ CORRECT' : '✕ REVIEW'}</span>`
                    : ''
                }
              </div>
              <div style="font-weight:700;color:#ffffff;">${q.q}</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${q.opts
                  .map((opt, oIdx) => {
                    let cls = 'oc-choice-btn';
                    if (isAnswered) {
                      if (oIdx === q.ans) cls += ' right';
                      else if (oIdx === picked) cls += ' wrong';
                    }
                    return `<button class="${cls} exam-opt" data-qidx="${qIdx}" data-oidx="${oIdx}">${opt}</button>`;
                  })
                  .join('')}
              </div>
              ${
                isAnswered
                  ? `<div class="oc-fb ${picked === q.ans ? 'right' : 'wrong'}">${picked === q.ans ? '✓ ' : '✕ '}${q.why}</div>`
                  : ''
              }
            </div>`;
        }).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.oc-choice-btn[data-pid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.pid;
      const ok = btn.dataset.ok === '1';
      const fbEl = document.getElementById(`oc-fb-${pid}`);
      fbEl.classList.remove('hidden', 'right', 'wrong');
      fbEl.classList.add(ok ? 'right' : 'wrong');
      fbEl.textContent = `${ok ? '✓ ' : '✕ '}${btn.dataset.fb}`;
      if (ok) {
        runtimeState.oncallSolved[pid] = true;
        logAudit('ONCALL', 'INFO', `Resolved ${pid.toUpperCase()} after-hours on-call triage safely.`);
        onStateChange();
      } else {
        logAudit('ONCALL', 'WARN', `On-call triage warning on ${pid.toUpperCase()} — review patient-safety protocol.`);
      }
    });
  });

  container.querySelectorAll('.exam-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.qidx);
      const oIdx = Number(btn.dataset.oidx);
      runtimeState.examAnswers[qIdx] = oIdx;
      onStateChange();
      renderReadinessTab(container, runtimeState, { logAudit, onStateChange });
    });
  });

  document.getElementById('btn-reset-exam')?.addEventListener('click', () => {
    runtimeState.examAnswers = {};
    runtimeState.oncallSolved = {};
    onStateChange();
    renderReadinessTab(container, runtimeState, { logAudit, onStateChange });
  });
}
