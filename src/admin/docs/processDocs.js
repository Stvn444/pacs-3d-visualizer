// Plain-English, Comprehensive Illustrated Process Documentation for Windows PACS Admin Simulator

export function renderDocsMarkup() {
  return `
    <div class="pane-header">
      <div>
        <h1>PACS Administrator I — Plain-English Process Guide &amp; Visual Playbook</h1>
        <p>No prior hospital jargon needed: master everyday analogies, the 6-stage patient journey, 6 real shift calls, Active Directory / HIPAA audits, and the 2:00 AM Downtime SOP.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn primary" href="./index.html#memory">🧠 Open 3D Memory Lab (Pipeline + 12 Flashcards)</a>
      </div>
    </div>

    <!-- Section 0: Plain-English Everyday Analogies -->
    <div class="card">
      <div class="card-head">
        <span>Start Here · PACS Terms Translated Into Everyday English</span>
        <span class="pill online">ZERO-JARGON CHEAT SHEET</span>
      </div>
      <div class="card-pad">
        <div class="detail-grid">
          <div class="kv-box">
            <div class="kv-k blue">PACS &amp; CPACS (THE PHOTO VAULT)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Think of <strong>PACS</strong> like a hospital's private Google Photos for CT, MRI &amp; X-Ray. <strong>CPACS</strong> is the Cardiology version built for moving heart videos ("cine loops") &amp; ECG measurements.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">MRN vs. ACCESSION # (ACCOUNT vs. TRACKING #)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>MRN</strong> is a patient's permanent lifetime account ID. <strong>Accession #</strong> is the <em>single tracking number</em> for one specific scan today. One MRN gets a new Accession # for every exam!</div>
          </div>
          <div class="kv-box">
            <div class="kv-k emerald">HL7 v2 vs. DICOM (RECEIPT vs. PHOTO)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>HL7</strong> moves <em>text only</em> (orders <code>ORM</code>, patient info <code>ADT</code>, written reports <code>ORU</code>). <strong>DICOM</strong> is the <em>actual medical photo + shipping label</em> glued to every image slice.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k blue">AE TITLE (STRICT CALLER ID)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Every scanner and server has a case-sensitive network name (e.g., <code>CT_ER_01</code> -&gt; <code>PACS_PROD</code>). Even one missing letter (<code>PACS_PRO</code>) makes PACS hang up the connection!</div>
          </div>
          <div class="kv-box">
            <div class="kv-k" style="color:#c4b5fd;">HANGING PROTOCOL (WORKSPACE PRESET)</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;">Just like saved <strong>Adobe Illustrator/Photoshop workspace layouts</strong>—rules that auto-arrange today's views and last year's prior scan across a doctor's dual monitors.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k amber">MODALITY WORKLIST &amp; EXCEPTION QUEUE</div>
            <div class="kv-v" style="font-weight:400;line-height:1.55;"><strong>MWL</strong> is the scanner's live order screen so techs tap a name instead of typing. If someone types a wrong Accession #, PACS safely quarantines the scan in the <strong>Exception Queue</strong>.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Visual 1: End-to-End Hospital Imaging Pipeline Infographic -->
    <div class="card">
      <div class="card-head">
        <span>Visual 1 · The 6-Stage Hospital Imaging Workflow (Follow Jane Doe's ER Visit)</span>
        <span class="pill ct">END-TO-END INFOGRAPHIC</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div class="img-frame">
          <img src="./visuals/pacs_workflow_diagram.jpg" alt="Hospital RIS / PACS / CPACS End-to-End Workflow" />
        </div>

        <div class="kv-box" style="background:#0d1a2e;border-color:rgba(56,189,248,0.35);">
          <div class="kv-k blue">HOW TO EXPLAIN THIS IN AN INTERVIEW (30-SECOND VERSION)</div>
          <div class="kv-v" style="font-weight:400;margin-top:5px;line-height:1.6;">
            "An ER doctor places an order in <strong>Epic</strong>, which creates an <strong>Accession #</strong> and sends an <strong>HL7 ORM</strong> order to the <strong>Modality Worklist</strong>. The scanner tech selects the patient instead of typing manually, scans the patient, and pushes images via <strong>DICOM C-STORE</strong> to <strong>Enterprise PACS/CPACS</strong>. PACS matches the Accession #, pulls prior scans from the <strong>VNA</strong>, opens them on the doctor's Windows workstation using a <strong>Hanging Protocol</strong>, and once the doctor signs their dictation, an <strong>HL7 ORU</strong> message sends the final report straight back to Epic."
          </div>
        </div>
      </div>
    </div>

    <!-- Visual 2: HL7 vs DICOM & PACS vs CPACS -->
    <div class="card">
      <div class="card-head">
        <span>Visual 2 · HL7 v2 vs. DICOM &amp; Radiology PACS vs. Cardiology CPACS</span>
        <span class="pill cpacs">PROTOCOL COMPARISON</span>
      </div>
      <div class="card-pad">
        <div class="img-frame">
          <img src="./visuals/dicom_hl7_anatomy.svg" alt="HL7 v2 vs DICOM and Radiology PACS vs Cardiology CPACS" />
        </div>
      </div>
    </div>

    <!-- Visual 3: Daily PACS Admin Troubleshooting Cheat Sheet -->
    <div class="card">
      <div class="card-head">
        <span>Visual 3 · Daily PACS Admin Troubleshooting Cheat Sheet</span>
        <span class="pill stat">QUICK REFERENCE POSTER</span>
      </div>
      <div class="card-pad" style="display:flex;flex-direction:column;gap:14px;">
        <div class="img-frame">
          <img src="./visuals/pacs_troubleshooting_cheatsheet.svg" alt="Daily Hospital PACS Troubleshooting Cheat Sheet" />
        </div>
      </div>
    </div>

    <!-- Section 4: 6 Most Common Real-Shift Hospital Calls -->
    <div class="card">
      <div class="card-head">
        <span>Playbook · How to Handle the 6 Most Common Hospital Calls</span>
        <span class="pill stat">REAL-SHIFT RUNBOOK</span>
      </div>
      <div class="card-pad">
        <div class="hp-grid">
          <div class="kv-box" style="border-left:4px solid #38bdf8;">
            <div class="kv-k blue">CALL 1 · "THE SCANNER WON'T SEND IMAGES!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> The scanner and PACS stopped recognizing each other (usually right after a vendor update).<br />
              <strong>Your Fix:</strong> Run <code>ping</code> then <code>echoscu</code> (DICOM Ping). Check the 3 pillars—<strong>AE Title (exact!), IP, and Port (104 or 11112)</strong>—on both ends, fix the typo, re-test, and resend.<br />
              <strong class="red">Never reboot production PACS for 1 scanner!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #34d399;">
            <div class="kv-k emerald">CALL 2 · "MY PATIENT LIST IS BLANK ON THE SCANNER!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Orders aren't reaching the Modality Worklist.<br />
              <strong>Your Fix:</strong> If <em>1 patient</em> is missing, check if they were marked "Arrived" in Epic. If <em>all patients</em> are missing, open the <strong>HL7 &amp; MWL Engine</strong> tab, restart the blocked <code>ORM^O01</code> thread, and flush queued orders.<br />
              <strong class="red">Never tell techs to hand-type MRNs!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #fbbf24;">
            <div class="kv-k amber">CALL 3 · "WE DID THE X-RAY, BUT IT'S MISSING IN EPIC!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Someone mistyped the Accession # or MRN, so PACS safely locked the scan in quarantine.<br />
              <strong>Your Fix:</strong> Open the <strong>Exception Queue</strong>, compare the scan against the live Epic order, verify <strong>2 identifiers (Name + DOB)</strong>, and merge the corrected tag.<br />
              <strong class="red">Never delete images or re-scan the patient!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #a78bfa;">
            <div class="kv-k" style="color:#c4b5fd;">CALL 4 · "MY LAYOUT IS BROKEN / DICTATION WON'T SYNC!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> The doctor's saved screen layout rule stopped matching, or the dictation mic lost its Accession lock.<br />
              <strong>Your Fix:</strong> Open <strong>Hanging Protocols</strong>, fix the wildcard rule (e.g., <code>*CHEST*</code>), enable 24-month VNA prior prefetch, and reconnect Dictation Context Sync.<br />
              <strong class="emerald">Always give a quick workaround first if it's STAT!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #c084fc;">
            <div class="kv-k" style="color:#e9d5ff;">CALL 5 · "CATH LAB CINE LOOPS &amp; EF MISSING IN CUPID!"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Cardiology CPACS runs on dedicated Port <code>11112</code> (<code>CPACS_CORE</code>) for multi-frame video cine loops + Structured Reports (SR).<br />
              <strong>Your Fix:</strong> Verify Cath Lab targets <code>CPACS_CORE:11112</code> (not Radiology Port 104), enable DICOM SR export, run <code>echoscu</code>, and resend cine runs.<br />
              <strong class="red">Never ask Cardiology to hand-type 28 measurements!</strong>
            </div>
          </div>

          <div class="kv-box" style="border-left:4px solid #fb7185;">
            <div class="kv-k" style="color:#fda4af;">CALL 6 · "WHO OPENED THIS VIP PATIENT'S CHART?"</div>
            <div class="kv-v" style="font-weight:400;margin-top:6px;line-height:1.62;">
              <strong>Plain English:</strong> Privacy Officer HIPAA audit request for unauthorized PHI snooping or stale terminated accounts.<br />
              <strong>Your Fix:</strong> Open <strong>Access &amp; HIPAA Audit</strong>, filter logs by MRN, verify care-team roles, disable unauthorized/terminated AD accounts immediately, and export CSV.<br />
              <strong class="red">Never alter audit logs or leave terminated accounts active!</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 5: Security/RBAC + 2:00 AM Downtime SOP -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head">
          <span>Active Directory RBAC &amp; HIPAA Security Rule</span>
          <span class="pill online">ACCESS CONTROL</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k blue">LEAST-PRIVILEGE RBAC</div><div class="kv-v" style="font-weight:400;">Radiologists sign ORU reports; Cardiologists get CPACS + Cupid SR; Technologists get MWL + QC Send ONLY (never study delete or PHI merge).</div></div>
          <div class="kv-box"><div class="kv-k amber">AD SYNC &amp; TERMINATED ACCOUNTS</div><div class="kv-v" style="font-weight:400;">Never share logins. Disable terminated traveling techs in Active Directory &amp; PACS immediately during daily security audits.</div></div>
          <div class="kv-box"><div class="kv-k emerald">VIP BREAK-GLASS &amp; AUDIT TRAIL</div><div class="kv-v" style="font-weight:400;">Every chart view is logged (User, Role, Workstation, MRN, Timestamp). Investigate anomalies, lock access, export CSV, escalate to Privacy Officer.</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <span>2:00 AM PACS Downtime &amp; Disaster Recovery SOP</span>
          <span class="pill stat">4-PHASE DR</span>
        </div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k amber">PHASE 1 · LOCAL BUFFER &amp; PAPER REQS</div><div class="kv-v" style="font-weight:400;">Scanners store images on local SSDs while techs log Name, DOB, MRN &amp; Accession # on Downtime Paper Requisitions.</div></div>
          <div class="kv-box"><div class="kv-k blue">PHASE 2 · READ-ONLY VNA PRIORS</div><div class="kv-v" style="font-weight:400;">Doctors review historical priors via the Read-Only Cloud VNA / DR viewer while STAT ER scans route locally or to backup teleradiology.</div></div>
          <div class="kv-box"><div class="kv-k emerald">PHASES 3–4 · STAT-FIRST BACKFILL &amp; 100% PARITY</div><div class="kv-v" style="font-weight:400;">Once PACS Core passes C-ECHO, backfill <strong>STAT ER / Cath FIRST</strong>, Routine SECOND, reconcile paper reqs, and confirm 100% study-count parity.</div></div>
        </div>
      </div>
    </div>

    <!-- Section 6: What Your Actual Day Looks Like + Key Commands -->
    <div class="split-grid">
      <div class="card">
        <div class="card-head"><span>What Your Actual Day Looks Like (PACS Admin I)</span></div>
        <div class="card-pad" style="display:flex;flex-direction:column;gap:10px;">
          <div class="kv-box"><div class="kv-k emerald">7:30 AM · MORNING HEALTH CHECK</div><div class="kv-v" style="font-weight:400;">Clear overnight Exception Queue typos, confirm HL7 queues are at 0, check Tier-1 storage &amp; Cloud VNA sync.</div></div>
          <div class="kv-box"><div class="kv-k blue">9:00 AM · SCANNERS &amp; TECH SUPPORT</div><div class="kv-v" style="font-weight:400;">Troubleshoot CT/MRI/X-Ray/Cath connectivity, onboard new ultrasound/portable units, verify C-ECHO &amp; MWL.</div></div>
          <div class="kv-box"><div class="kv-k" style="color:#c4b5fd;">11:00 AM · RADIOLOGIST &amp; CARDIOLOGY SUPPORT</div><div class="kv-v" style="font-weight:400;">Tune Hanging Protocols, Exam Filters, prior prefetch rules, CPACS cine/SR, and PowerScribe dictation sync on Windows PCs.</div></div>
          <div class="kv-box"><div class="kv-k amber">2:00 PM · WORKSTATIONS, HIPAA &amp; STAFF TRAINING</div><div class="kv-v" style="font-weight:400;">Deploy Windows reading stations, verify Barco GSDF calibration, audit AD/HIPAA logs, and coach staff on clean MWL workflows (English &amp; Spanish!).</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><span>The Top Windows Commands &amp; DICOM Tags to Memorize</span></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tag / Command</th><th>Plain-English Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono blue">(0008,0050)</td><td><strong>Accession #</strong> — Single-exam tracking # linking scan to Epic.</td></tr>
              <tr><td class="mono blue">(0010,0020)</td><td><strong>Patient MRN</strong> — Lifetime patient ID linking old VNA priors.</td></tr>
              <tr><td class="mono blue">(0008,103E)</td><td><strong>SeriesDescription</strong> — Text label used by Hanging Protocols.</td></tr>
              <tr><td class="mono emerald">echoscu</td><td><strong>DICOM Ping</strong> — Tests AE Title, IP &amp; Port handshake (104 / 11112).</td></tr>
              <tr><td class="mono emerald">findscu -mwl</td><td><strong>Worklist Test</strong> — Checks if MWL Broker returns scheduled patients.</td></tr>
              <tr><td class="mono emerald">dcmdump</td><td><strong>Tag Inspector</strong> — Prints raw DICOM header tags from any .dcm file.</td></tr>
              <tr><td class="mono emerald">sql SELECT ...</td><td><strong>Database Audit</strong> — Finds STAT exams, stuck queues, or HIPAA logs.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
