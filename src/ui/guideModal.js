// Full Illustrated Plain-English PACS Process Guide Modal for the 3D Visualizer

const GUIDE_HTML = `
  <div class="guide-hero">
    <p>
      <strong>No hospital background required:</strong> start with the everyday analogies below, follow one real ER patient from check-in to diagnosis, and study the 3 visual diagrams so you can explain the entire PACS workflow confidently in an interview.
    </p>
  </div>

  <div class="guide-section">
    <h3>1. PACS Terms Translated Into Everyday English</h3>
    <div class="guide-analogies">
      <div class="analogy-card">
        <span class="analogy-k cyan">PACS &amp; CPACS · THE PHOTO VAULT</span>
        <p><strong>PACS</strong> is like a hospital's private Google Photos for CT, MRI &amp; X-Ray. <strong>CPACS</strong> is the Cardiology version built for moving heart video clips ("cine loops") &amp; ECG measurements.</p>
      </div>
      <div class="analogy-card">
        <span class="analogy-k emerald">MRN vs. ACCESSION # · ACCOUNT vs. TRACKING #</span>
        <p><strong>MRN</strong> is a patient's permanent lifetime account ID. <strong>Accession #</strong> is the <em>single tracking number</em> for one specific scan today—1 MRN gets a new Accession # for every exam.</p>
      </div>
      <div class="analogy-card">
        <span class="analogy-k emerald">HL7 v2 vs. DICOM · RECEIPT vs. PHOTO</span>
        <p><strong>HL7</strong> moves <em>text only</em> (orders <code>ORM</code>, patient demographics <code>ADT</code>, signed reports <code>ORU</code>). <strong>DICOM</strong> is the <em>actual medical image + shipping label</em> glued to every slice.</p>
      </div>
      <div class="analogy-card">
        <span class="analogy-k cyan">AE TITLE · STRICT CASE-SENSITIVE CALLER ID</span>
        <p>Every scanner and server has an exact network name (e.g., <code>CT_ER_01</code> → <code>PACS_PROD</code>). Even one missing letter (<code>PACS_PRO</code>) causes PACS to reject the connection!</p>
      </div>
      <div class="analogy-card">
        <span class="analogy-k violet">HANGING PROTOCOL · WORKSPACE PRESET</span>
        <p>Just like saved <strong>Adobe Illustrator / Photoshop workspace layouts</strong>—rules that auto-arrange today's scan views and last year's prior scan across a doctor's dual monitors.</p>
      </div>
      <div class="analogy-card">
        <span class="analogy-k amber">MWL &amp; EXCEPTION QUEUE · ORDER SCREEN &amp; QUARANTINE</span>
        <p><strong>Modality Worklist (MWL)</strong> lets scanner techs tap a patient's name instead of typing. If someone mistypes an Accession #, PACS safely quarantines the scan in the <strong>Exception Queue</strong>.</p>
      </div>
    </div>
  </div>

  <div class="guide-section">
    <h3>2. Visual 1 · The 6-Stage Hospital Imaging Pipeline</h3>
    <div class="guide-img-frame">
      <img src="./visuals/pacs_workflow_diagram.jpg" alt="Hospital RIS / PACS / CPACS End-to-End Workflow" />
    </div>
    <div class="guide-story">
      <h4>Follow One Real Patient: Jane Doe's ER Visit (8:10 AM – 8:25 AM)</h4>
      <ol>
        <li><strong>8:10 AM · Order Placed (Epic Radiant):</strong> ER doctor orders a STAT CT Head. Epic creates Accession <code>ACC-88412</code> and fires text message <strong>HL7 ORM^O01</strong> to the HL7 Engine.</li>
        <li><strong>8:12 AM · Worklist Pull (MWL):</strong> CT tech refreshes the scanner console (<strong>DICOM C-FIND</strong>, Port 105) and taps Jane's name—eliminating manual typing errors.</li>
        <li><strong>8:15 AM · Scan &amp; Send (C-STORE):</strong> CT acquires 312 brain slices stamped with DICOM tags and pushes them via <strong>DICOM C-STORE</strong> (Port 104) to <code>PACS_PROD</code>.</li>
        <li><strong>8:16 AM · Archive &amp; Prefetch (PACS / Cloud VNA):</strong> PACS matches <code>ACC-88412</code> to Epic's order, caches it on fast NVMe storage, backs it up to Cloud VNA, and auto-fetches Jane's 2025 prior CT.</li>
        <li><strong>8:18 AM · Doctor Reads (Windows Reading Station):</strong> Exam floats to the top of the STAT ER Exam Filter and opens in a 2x2 Hanging Protocol beside her 2025 prior on calibrated Barco monitors.</li>
        <li><strong>8:24 AM · Dictate &amp; Sign (HL7 ORU^R01):</strong> Radiologist dictates with Accession-locked Context Sync and clicks Sign—firing <strong>HL7 ORU^R01</strong> back to Epic so the ER doctor sees the final report at 8:25 AM.</li>
      </ol>
    </div>
  </div>

  <div class="guide-section">
    <h3>3. Visual 2 · HL7 v2 vs. DICOM &amp; Radiology vs. Cardiology CPACS</h3>
    <div class="guide-img-frame">
      <img src="./visuals/dicom_hl7_anatomy.svg" alt="HL7 v2 vs DICOM and Radiology PACS vs Cardiology CPACS" />
    </div>
  </div>

  <div class="guide-section">
    <h3>4. Visual 3 · Daily PACS Admin Troubleshooting Cheat Sheet</h3>
    <div class="guide-img-frame">
      <img src="./visuals/pacs_troubleshooting_cheatsheet.svg" alt="Daily Hospital PACS Troubleshooting Cheat Sheet" />
    </div>
  </div>

  <div class="guide-section">
    <h3>5. Your 30-Second Interview Summary</h3>
    <div class="guide-script">
      "An ER doctor places an order in <strong>Epic</strong>, creating an <strong>Accession #</strong> and sending an <strong>HL7 ORM</strong> order to the <strong>Modality Worklist</strong>. The scanner tech selects the patient instead of free-typing, completes the scan, and sends images via <strong>DICOM C-STORE</strong> to <strong>Enterprise PACS / CPACS</strong>. PACS matches the Accession #, prefetches prior exams from the <strong>VNA</strong>, displays them on the doctor's Windows workstation with a <strong>Hanging Protocol</strong>, and once signed in dictation, an <strong>HL7 ORU</strong> message delivers the final report back to Epic."
    </div>
  </div>
`;

export function initGuideModal() {
  const modal = document.getElementById('guide-modal');
  const body = document.getElementById('guide-modal-body');
  const openBtn = document.getElementById('btn-open-guide');
  const welcomeGuideBtn = document.getElementById('btn-welcome-guide');
  const closeBtn = document.getElementById('btn-close-guide');

  if (body) body.innerHTML = GUIDE_HTML;

  function open() {
    modal?.classList.remove('hidden');
  }
  function close() {
    modal?.classList.add('hidden');
  }

  openBtn?.addEventListener('click', open);
  welcomeGuideBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  return { open, close };
}
