export const CAMERA_PRESETS = {
  overview: { pos: [-1.0, 16.0, 23.5], target: [-0.8, 0.9, 0.4] },
  modalities: { pos: [-15.2, 7.2, 11.8], target: [-10.8, 1.2, 0] },
  integration: { pos: [-2.8, 7.8, 12.2], target: [-3.2, 1.2, 0] },
  core: { pos: [5.6, 8.2, 11.8], target: [4.5, 1.7, 0] },
  reading: { pos: [15.4, 5.8, 9.6], target: [11.4, 1.35, 0] },
};

export const ZONES = [
  { id: 'modalities', label: '01 · MODALITY LAYER (DICOM)', x: -11.0, width: 6.2, depth: 15.2, color: 0x0ea5e9 },
  { id: 'integration', label: '02 · RIS / HL7 / MWL ENGINE', x: -3.2, width: 5.8, depth: 12.2, color: 0x10b981 },
  { id: 'core', label: '03 · ENTERPRISE PACS / VNA / CPACS', x: 4.5, width: 6.0, depth: 12.2, color: 0x38bdf8 },
  { id: 'reading', label: '04 · DIAGNOSTIC READING ROOM', x: 11.4, width: 5.2, depth: 10.6, color: 0xa78bfa },
];

export const NODES = [
  {
    id: 'ct',
    name: 'CT Scanner (ER-01)',
    shortName: 'CT Scanner',
    type: 'ct',
    zone: 'MODALITY LAYER',
    protocol: 'dicom',
    position: [-11.0, 0, -5.2],
    specs: {
      'AE Title': 'CT_ER_01',
      'IP / Port': '10.42.12.21 : 104',
      'Modality Tag': 'CT (Computed Tomography)',
      'DICOM Services': 'MWL (C-FIND), C-STORE, MPPS',
      'Avg Study Size': '300–900 slices (~280 MB)',
    },
    description:
      'High-speed helical CT scanner serving Emergency & Trauma imaging. Queries Modality Worklist for patient demographics and pushes multi-slice DICOM series directly to Enterprise PACS.',
    checkpoints: [
      'Verify DICOM C-ECHO connectivity to PACS_PROD (Port 104)',
      'Confirm Calling/Called AE Titles match after vendor software updates',
      'Monitor STAT Stroke transmission latency (< 45s to reading room)',
    ],
  },
  {
    id: 'mri',
    name: 'MRI 3T Suite (MR-02)',
    shortName: 'MRI 3T',
    type: 'mri',
    zone: 'MODALITY LAYER',
    protocol: 'dicom',
    position: [-11.0, 0, -1.7],
    specs: {
      'AE Title': 'MR_3T_02',
      'IP / Port': '10.42.12.24 : 104',
      'Modality Tag': 'MR (Magnetic Resonance)',
      'DICOM Services': 'MWL (C-FIND), C-STORE',
      'Avg Study Size': '8–14 series (T1/T2/FLAIR/DWI)',
    },
    description:
      '3-Tesla MRI suite producing multi-sequence neuroimaging and MSK studies. Relies on accurate Series Descriptions so radiologist Hanging Protocols auto-arrange T1, T2, FLAIR, and DWI sequences.',
    checkpoints: [
      'Ensure Modality Worklist (MWL) refreshes every 60 seconds',
      'Validate Series Description naming for automated Hanging Protocols',
      'Verify all sequences arrive completely before tech closes exam',
    ],
  },
  {
    id: 'xray',
    name: 'Digital X-Ray (DR-04)',
    shortName: 'Digital X-Ray',
    type: 'xray',
    zone: 'MODALITY LAYER',
    protocol: 'dicom',
    position: [-11.0, 0, 1.8],
    specs: {
      'AE Title': 'DX_INPT_04',
      'IP / Port': '10.42.12.38 : 104',
      'Modality Tag': 'DX / CR (Digital Radiography)',
      'DICOM Services': 'MWL (C-FIND), C-STORE',
      'Avg Study Size': '2–4 projections (~24 MB)',
    },
    description:
      'High-volume inpatient & portable Digital Radiography unit. Most frequent source of manual-entry MRN/Accession mismatches when techs bypass MWL during urgent bedside exams.',
    checkpoints: [
      'Coach techs to pick scheduled orders from MWL rather than free-typing',
      'Audit PACS Exception Queue for mistyped Accession #s or MRNs',
      'Verify hospital Wi-Fi handoff stability on portable units',
    ],
  },
  {
    id: 'cath',
    name: 'Cardiology Cath / Echo',
    shortName: 'Cath Lab / CPACS',
    type: 'cath',
    zone: 'MODALITY LAYER (CARDIOLOGY)',
    protocol: 'cpacs',
    position: [-11.0, 0, 5.4],
    specs: {
      'AE Title': 'CARD_CATH_01',
      'IP / Port': '10.42.18.15 : 11112',
      'Modality Tag': 'XA / US (Angio & Echo Cine)',
      'DICOM Services': 'MWL, Multi-Frame C-STORE, SR',
      'Destination': 'CPACS Archive & Cardiology IS',
    },
    description:
      'Interventional Cardiology Cath Lab and Echo suite streaming high-framerate multi-frame cine loops and DICOM Structured Reports (hemodynamic & EF measurements) into CPACS.',
    checkpoints: [
      'Confirm Cardiology CPACS destination AE Title (CPACS_CORE:11112)',
      'Validate DICOM Structured Report (SR) values auto-populate Cupid/IS',
      'Verify network QoS/bandwidth for large multi-frame XA cine loops',
    ],
  },
  {
    id: 'ris',
    name: 'EHR / RIS & Cardiology IS',
    shortName: 'EHR · RIS / Cupid',
    type: 'ris',
    zone: 'INTEGRATION LAYER',
    protocol: 'hl7',
    position: [-3.2, 0, -3.2],
    specs: {
      'Platform Model': 'Radiology IS (Radiant) & Cardiology IS (Cupid)',
      'IP / Port': '10.42.4.10 : 2575',
      'Inbound HL7': 'ORU^R01 (Finalized Reports)',
      'Outbound HL7': 'ADT^A08, ORM^O01 (Orders)',
      'Source of Truth': 'Patient MRN, Accession #, Order Status',
    },
    description:
      'Enterprise EHR clinical modules managing imaging orders, scheduling, technologist exam tracking, and clinician access to finalized radiology and cardiology reports.',
    checkpoints: [
      'Verify ORM^O01 order fires cleanly when tech checks in patient',
      'Confirm Patient Merge (ADT^A40) events stay synced with PACS',
      'Ensure signed ORU^R01 reports flip order status to Final in EHR',
    ],
  },
  {
    id: 'hl7',
    name: 'HL7 Engine & MWL Broker',
    shortName: 'HL7 / MWL Broker',
    type: 'hl7',
    zone: 'INTEGRATION LAYER',
    protocol: 'hl7',
    position: [-3.2, 0, 2.8],
    specs: {
      'AE Title (MWL)': 'MWL_BROKER_01',
      'HL7 Listener': '10.42.4.25 : 6661 (MLLP)',
      'DICOM MWL Port': '10.42.4.25 : 105 (C-FIND)',
      'Role': 'Message Transformation & Worklist Distribution',
      'Throughput': '~1,400 HL7 msgs / hr',
    },
    description:
      'Interface bridge translating EHR HL7 ADT/ORM messages into DICOM Modality Worklist entries for scanners, while routing PACS order updates and signed ORU reports back to the EHR.',
    checkpoints: [
      'Monitor outbound HL7 thread queue depth for stalled ACK responses',
      'Verify AE Title whitelist for modalities polling C-FIND MWL',
      'Inspect dead-letter logs for malformed PID or OBR segments',
    ],
  },
  {
    id: 'pacs',
    name: 'Enterprise PACS / VNA & CPACS',
    shortName: 'Enterprise PACS / VNA',
    type: 'pacs',
    zone: 'ENTERPRISE IMAGING CORE',
    protocol: 'dicom',
    position: [4.5, 0, 0],
    specs: {
      'Radiology AE': 'PACS_PROD (10.42.8.100 : 104)',
      'Cardiology AE': 'CPACS_CORE (10.42.8.105 : 11112)',
      'Architecture': 'Enterprise Imaging + Cloud VNA Archive',
      'Tier-1 Cache': 'NVMe High-Speed Short-Term Storage',
      'Tier-2 Archive': 'Vendor Neutral Archive (7+ yr retention)',
    },
    description:
      'Central enterprise imaging core ingesting Radiology PACS and Cardiology CPACS exams, reconciling studies against RIS orders, auto-prefetching relevant priors, and serving diagnostic workstations.',
    checkpoints: [
      'Monitor Tier-1 storage capacity, DICOM router queues, and VNA sync',
      'Reconcile Exception Queue (split/merge mismatched MRN or Accession #)',
      'Tune automated prior-prefetch rules for STAT ER & inpatient studies',
    ],
  },
  {
    id: 'workstation',
    name: 'Diagnostic Reading Workstation',
    shortName: 'Reading Workstation',
    type: 'workstation',
    zone: 'DIAGNOSTIC READING ROOM',
    protocol: 'dicom',
    position: [11.4, 0, 0],
    specs: {
      'Host ID': 'RAD-WS-014 (Barco 6MP + Clinical Display)',
      'IP Address': '10.42.20.44 (10GbE Fiber)',
      'Modules': 'PACS Viewer, Hanging Protocols, Voice Dictation',
      'Exam Filters': 'STAT ER, Neuro, Body, Cardiology CPACS',
      'Reporting Out': 'HL7 ORU^R01 -> EHR / RIS',
    },
    description:
      'Calibrated multi-monitor diagnostic reading station used by radiologists and cardiologists. Applies modality-specific hanging protocols, displays prefetched priors, and transmits dictated reports to the EHR.',
    checkpoints: [
      'Verify display calibration (DICOM GSDF) & GPU acceleration',
      'Build/tune physician Hanging Protocols & Exam Filters',
      'Troubleshoot voice dictation mic, Accession context-sync & ORU delivery',
    ],
  },
];

export const LINKS = [
  { id: 'ris-hl7', from: 'ris', to: 'hl7', protocol: 'hl7', label: 'HL7 ADT / ORM Orders', curveOffset: 0.7 },
  { id: 'hl7-ris', from: 'hl7', to: 'ris', protocol: 'hl7', label: 'HL7 ORU Reports', curveOffset: -0.7 },
  { id: 'hl7-ct', from: 'hl7', to: 'ct', protocol: 'hl7', label: 'DICOM MWL (C-FIND)', curveOffset: 0.5 },
  { id: 'hl7-mri', from: 'hl7', to: 'mri', protocol: 'hl7', label: 'DICOM MWL (C-FIND)', curveOffset: 0.35 },
  { id: 'hl7-xray', from: 'hl7', to: 'xray', protocol: 'hl7', label: 'DICOM MWL (C-FIND)', curveOffset: 0.35 },
  { id: 'hl7-cath', from: 'hl7', to: 'cath', protocol: 'cpacs', label: 'Cardiology MWL', curveOffset: 0.45 },
  { id: 'hl7-pacs', from: 'hl7', to: 'pacs', protocol: 'hl7', label: 'HL7 Order Sync (ORM)', curveOffset: 0.5 },
  { id: 'ct-pacs', from: 'ct', to: 'pacs', protocol: 'dicom', label: 'DICOM C-STORE (CT)', curveOffset: 1.5, arcY: 2.3 },
  { id: 'mri-pacs', from: 'mri', to: 'pacs', protocol: 'dicom', label: 'DICOM C-STORE (MR)', curveOffset: 0.9, arcY: 1.9 },
  { id: 'xray-pacs', from: 'xray', to: 'pacs', protocol: 'dicom', label: 'DICOM C-STORE (DX)', curveOffset: -0.9, arcY: 1.6 },
  { id: 'cath-pacs', from: 'cath', to: 'pacs', protocol: 'cpacs', label: 'CPACS C-STORE (XA/US Cine)', curveOffset: -1.6, arcY: 2.1 },
  { id: 'pacs-ws', from: 'pacs', to: 'workstation', protocol: 'dicom', label: 'DICOM Stream + Prefetch Priors', curveOffset: 0.45, arcY: 0.9 },
  { id: 'ws-ris', from: 'workstation', to: 'ris', protocol: 'hl7', label: 'Dictation -> HL7 ORU^R01', curveOffset: -2.2, arcY: 3.1 },
];

// 6-STAGE INTERACTIVE LEARNING CURRICULUM (Plain-English + Analogies + Failure Preview + Mini-Quiz)
export const LEARNING_STAGES = [
  {
    id: 'order',
    step: 1,
    timeLabel: '8:10 AM · ER Check-In',
    lookCue: 'Watch emerald HL7 ORM^O01 packets leave Epic Radiant/Cupid into the HL7 Engine.',
    adminDeepLink: './admin.html#hl7',
    adminDeepLabel: 'Practice in HL7 Engine →',
    shortTitle: '1. Order (HL7)',
    title: 'Step 1 · Doctor Places an Imaging Order',
    protocolBadge: 'HL7 v2 · ORM^O01',
    protocolType: 'hl7',
    camera: 'integration',
    highlightNodes: ['ris', 'hl7'],
    highlightLinks: ['ris-hl7', 'hl7-pacs'],
    burstLink: 'ris-hl7',
    analogy: 'Think of HL7 ORM as the printed order ticket and the Accession # as a single-exam tracking number (Jane keeps 1 MRN for life, but gets a new Accession # for every scan).',
    summary:
      'Jane Doe arrives in the ER with a sudden severe headache. The ER doctor orders a STAT CT Head in Epic Radiant. Epic creates Accession # ACC-88412 and sends a text-only HL7 ORM^O01 message to the HL7 Engine.',
    failurePreview:
      'If Jane is not marked "Arrived" in Epic—or if the HL7 Engine drops the ORM message—her name never reaches the CT scanner worklist.',
    keyTakeaways: [
      'HL7 carries text workflows only (orders, demographics, reports)—never medical images.',
      'ADT = Patient Info · ORM = New Order · ORU = Final Signed Report.',
      'Accession # is the primary key linking Epic, the scanner, and PACS together.',
    ],
    codeTitle: 'Sample HL7 v2 Order Message (ORM^O01)',
    codeLines: [
      { seg: 'MSH', text: '|^~\\&|EPIC_RADIANT|EMC|MWL_BROKER|EMC|202612030810||ORM^O01', note: 'Header: Epic Radiant is sending a new Order (ORM^O01) to MWL Broker.' },
      { seg: 'PID', text: '|1||MRN-492018^^^EMC||DOE^JANE||19680412|F', note: 'Patient ID: Lifetime MRN-492018, Jane Doe, DOB 04/12/1968.' },
      { seg: 'ORC', text: '|NW|ORD-7712|||||^^^202612030810^^STAT', note: 'Common Order: NW = New Order, Priority = STAT emergency.' },
      { seg: 'OBR', text: '|1|ORD-7712|ACC-88412|CT_HEAD_WO^CT HEAD WO CONTRAST', note: 'Exam Details: Assigns tracking # ACC-88412 for CT Head without contrast.' },
    ],
    quiz: {
      q: 'Jane comes back next month for a Knee X-Ray. Which ID changes for the new scan?',
      options: [
        { text: 'Her Accession Number (new tracking # per exam)', ok: true, why: 'Correct! MRN stays the same for life, while every individual imaging exam gets a brand-new Accession #.' },
        { text: 'Her MRN (Medical Record Number)', ok: false, why: 'Not quite — MRN is Jane’s permanent hospital account ID so old and new scans stay linked.' },
        { text: 'Both stay completely identical', ok: false, why: 'Each exam needs its own unique Accession # so Epic and PACS can track it separately.' },
      ],
    },
    interviewQ: 'What is the difference between HL7 and DICOM?',
    interviewA:
      'HL7 moves clinical text workflows—like patient demographics (ADT), imaging orders (ORM), and signed reports (ORU)—between Epic and PACS. DICOM handles the actual medical images, scanner worklists (MWL), and image metadata headers.',
  },
  {
    id: 'mwl',
    step: 2,
    timeLabel: '8:12 AM · CT Room',
    lookCue: 'Watch the HL7/MWL Broker fan scheduled orders out to CT, MRI, X-Ray, and Cath Lab.',
    adminDeepLink: './admin.html#hl7',
    adminDeepLabel: 'Fix MWL Queue in Admin Console →',
    shortTitle: '2. Worklist (MWL)',
    title: 'Step 2 · Scanner Pulls the Worklist (MWL)',
    protocolBadge: 'DICOM MWL · Port 105',
    protocolType: 'dicom',
    camera: 'modalities',
    highlightNodes: ['hl7', 'ct', 'mri', 'xray', 'cath'],
    highlightLinks: ['hl7-ct', 'hl7-mri', 'hl7-xray', 'hl7-cath'],
    burstLink: 'hl7-ct',
    analogy: 'Think of Modality Worklist (MWL) as the live digital order screen at the scanner—techs simply tap Jane’s name instead of typing her MRN and Accession # by hand.',
    summary:
      'The HL7 Engine converts Epic’s order into a Modality Worklist entry. In the CT room, the technologist hits "Refresh Worklist"—triggering a DICOM C-FIND query on Port 105—and selects Jane Doe.',
    failurePreview:
      'If the MWL Broker thread stalls, ALL scanners show a blank patient list. Techs may try to free-type MRNs, causing dangerous typos that strand exams in PACS!',
    keyTakeaways: [
      'MWL is the #1 defense against mistyped MRNs and broken Accession #s.',
      'Scanners query MWL using DICOM C-FIND (typically TCP Port 105).',
      '1 patient missing = check Epic check-in status; ALL patients missing = check HL7 ORM queue.',
    ],
    codeTitle: 'DICOM C-FIND Modality Worklist Query',
    codeLines: [
      { seg: 'CMD', text: ' C-FIND-RQ  CT_ER_01 -> MWL_BROKER_01 (10.42.4.25:105)', note: 'CT Scanner asks the Worklist Broker: "Who is scheduled for CT today?"' },
      { seg: '(0008,0060)', text: ' Modality = "CT"', note: 'Filters the list so CT scanners only see CT orders (not MRI or X-Ray).' },
      { seg: '(0040,0002)', text: ' ScheduledStartDate = "20261203"', note: 'Returns today’s active scheduled & arrived patients.' },
      { seg: 'RSP', text: ' 0xFF00 -> Jane Doe | MRN-492018 | ACC-88412 (STAT)', note: 'Jane pops right onto the CT console ready to scan with zero typing!' },
    ],
    quiz: {
      q: 'Every scanner in Radiology suddenly shows a blank Modality Worklist. What should you check first?',
      options: [
        { text: 'Check the HL7 Interface Engine ORM queue & MWL Broker thread', ok: true, why: 'Spot on! When multiple modalities lose MWL at once, the shared HL7/MWL Broker is the bottleneck.' },
        { text: 'Tell every tech to hand-type MRNs until tomorrow', ok: false, why: 'Risky shortcut — manual typing causes typos and wrong-patient errors in PACS.' },
        { text: 'Replace the CT scanner’s monitor', ok: false, why: 'If all scanners are blank, it’s an upstream interface/MWL issue, not local hardware.' },
      ],
    },
    interviewQ: 'A technologist calls saying a patient isn’t showing up on the MRI Modality Worklist. How do you troubleshoot it?',
    interviewA:
      'First ask if it’s one patient or all patients. If one patient, verify the order is marked "Arrived" in Epic Radiant. If all patients, inspect the HL7 ORM outbound queue, restart any stalled MWL Broker thread, and verify C-FIND/C-ECHO connectivity.',
  },
  {
    id: 'acquire',
    step: 3,
    timeLabel: '8:15 AM · Scanning',
    lookCue: 'Watch cyan DICOM C-STORE (:104) and violet CPACS (:11112) arcs push scans to PACS Core.',
    adminDeepLink: './admin.html#modalities',
    adminDeepLabel: 'Configure AE Titles & C-ECHO →',
    shortTitle: '3. Send (C-STORE)',
    title: 'Step 3 · Scan Acquired & Pushed to PACS',
    protocolBadge: 'DICOM C-STORE · Port 104',
    protocolType: 'dicom',
    camera: 'modalities',
    highlightNodes: ['ct', 'mri', 'xray', 'cath', 'pacs'],
    highlightLinks: ['ct-pacs', 'mri-pacs', 'xray-pacs', 'cath-pacs'],
    burstLink: 'ct-pacs',
    analogy: 'Think of AE Title + IP + Port as a strict, case-sensitive Caller ID—if the CT scanner calls "PACS_PRO" instead of "PACS_PROD", the PACS server hangs up immediately.',
    summary:
      'The CT acquires 312 brain slices (~250 MB), stamps hidden DICOM tags into every slice, and transmits them over the hospital network via DICOM C-STORE to Enterprise PACS (Port 104) or Cardiology CPACS (Port 11112).',
    failurePreview:
      'After a vendor patch, one mistyped letter in the Called AE Title causes PACS to reject the association—leaving Jane’s STAT stroke images trapped in the scanner queue!',
    keyTakeaways: [
      'The 3 DICOM Pillars must match on BOTH ends: AE Title (case-sensitive), IP, and TCP Port.',
      'DICOM C-ECHO ("DICOM Ping") is always your first test when a scanner cannot send.',
      'Cardiology (CPACS) streams multi-frame heart video ("cine loops") + DICOM SR measurements.',
    ],
    codeTitle: 'Hidden DICOM Tags Stamped Into Every Scan Slice',
    codeLines: [
      { seg: '(0010,0020)', text: ' PatientID        = "MRN-492018"', note: 'Jane’s lifetime MRN — connects today’s scan to past exams.' },
      { seg: '(0008,0050)', text: ' AccessionNumber  = "ACC-88412"', note: 'Exact tracking # that links these 312 slices to Epic’s order.' },
      { seg: '(0020,000D)', text: ' StudyInstanceUID = "1.2.840.113619.2.55.3.283"', note: 'Globally unique fingerprint grouping all 312 slices into 1 study.' },
      { seg: '(0008,103E)', text: ' SeriesDescription= "HEAD 1.25MM AXIAL"', note: 'Label read by Hanging Protocols so views snap into place automatically.' },
    ],
    quiz: {
      q: 'Which command acts like a "DICOM Ping" to test if a scanner’s AE Title, IP, and Port are accepted by PACS?',
      options: [
        { text: 'DICOM C-ECHO (echoscu)', ok: true, why: 'Exactly! C-ECHO performs a fast handshake verification and immediately reveals AE Title or Port rejections.' },
        { text: 'HL7 ORU^R01', ok: false, why: 'ORU^R01 is for finalized text reports returning to the EHR, not scanner connectivity.' },
        { text: 'Window Width / Level', ok: false, why: 'WW/WL controls image contrast and brightness on the radiologist’s monitor.' },
      ],
    },
    interviewQ: 'What 3 things must match to configure a new modality to send images to PACS?',
    interviewA:
      'The AE Title (Application Entity Title — exact and case-sensitive), the static IP address, and the TCP Port (typically 104 for PACS or 11112 for CPACS), configured identically on both the scanner and PACS, then verified with a DICOM C-ECHO.',
  },
  {
    id: 'archive',
    step: 4,
    timeLabel: '8:16 AM · PACS Core',
    lookCue: 'Notice the 3 layers: PACS_PROD (NVMe), CPACS_CORE, front Exception Pod, and Cloud VNA above.',
    adminDeepLink: './admin.html#exceptions',
    adminDeepLabel: 'Reconcile Exception Queue →',
    shortTitle: '4. Archive & VNA',
    title: 'Step 4 · PACS Matches, Caches & Fetches Priors',
    protocolBadge: 'PACS / VNA · Exception Queue',
    protocolType: 'dicom',
    camera: 'core',
    highlightNodes: ['pacs', 'hl7'],
    highlightLinks: ['ct-pacs', 'cath-pacs', 'hl7-pacs'],
    burstLink: 'hl7-pacs',
    analogy: 'Think of PACS + VNA like a fast front counter (Tier-1 NVMe cache) paired with a 7-year cloud vault (VNA)—plus a quarantine box (Exception Queue) for packages with a bad tracking number.',
    summary:
      'Enterprise PACS receives Jane’s 312 slices, confirms ACC-88412 matches Epic’s order, caches them on fast NVMe storage, copies them to the Cloud VNA (e.g., Philips HealthSuite), and automatically pulls Jane’s 2025 prior CT.',
    failurePreview:
      'If a tech mistyped Jane’s Accession # as "8841", PACS cannot match Epic’s order—so it quarantines the scan in the Exception Queue and the ER doctor sees NO images in Epic!',
    keyTakeaways: [
      'Unmatched Accession # or MRN studies land in the Exception Queue—never delete or re-scan!',
      'Always verify 2 patient identifiers (Name + DOB) before merging/reconciling a study.',
      'Auto-prefetching prior exams from Cloud VNA lets radiologists spot subtle changes fast.',
    ],
    codeTitle: 'What Enterprise PACS Does in Under 3 Seconds',
    codeLines: [
      { seg: 'INGEST', text: ' Saved 312 CT slices to fast Tier-1 NVMe storage', note: 'Fast local cache so radiologists open scans instantaneously.' },
      { seg: 'MATCH', text: ' Verified Acc# ACC-88412 + MRN-492018 vs. Epic ORM', note: 'If either tag mismatches, study goes to Exception Queue for PACS Admin.' },
      { seg: 'PREFETCH', text: ' Pulled 2025-11-14 CT Head Prior from Cloud VNA', note: 'Automatically loads relevant history alongside today’s scan.' },
      { seg: 'ARCHIVE', text: ' Replicated lossless copy to Cloud VNA (7+ yr HIPAA)', note: 'Long-term disaster recovery & hospital-wide EHR viewing.' },
    ],
    quiz: {
      q: 'A portable ICU X-Ray arrives with a mistyped Accession # and lands in the Exception Queue. What is the safe fix?',
      options: [
        { text: 'Verify 2 patient identifiers (Name + DOB) against RIS, then fix the Accession tag & merge', ok: true, why: '100% right! Never repeat radiation or delete studies — verify Name + DOB and reconcile the tag.' },
        { text: 'Ask the tech to X-Ray the patient a second time', ok: false, why: 'Patient safety violation — never expose a patient to unnecessary radiation when the image already exists!' },
        { text: 'Delete the study from PACS storage', ok: false, why: 'Never delete clinical images; always reconcile metadata safely.' },
      ],
    },
    interviewQ: 'What happens if a technologist scans a patient under the wrong Accession Number or MRN?',
    interviewA:
      'The study quarantines in the PACS Exception Queue (or risks attaching to the wrong chart). I verify two patient identifiers—Name and DOB—with the tech and RIS order, correct the DICOM tags in PACS, confirm EHR visibility, and log any wrong-patient incident per HIPAA policy.',
  },
  {
    id: 'reading',
    step: 5,
    timeLabel: '8:18 AM · Reading Room',
    lookCue: 'See the 3 forward-facing Barco displays loading Axial CT, MRI Prior, and PowerScribe.',
    adminDeepLink: './admin.html#protocols',
    adminDeepLabel: 'Tune Hanging Protocols →',
    shortTitle: '5. Reading Room',
    title: 'Step 5 · Radiologist Opens Hanging Protocol',
    protocolBadge: 'Windows PC · Hanging Protocols',
    protocolType: 'cpacs',
    camera: 'reading',
    highlightNodes: ['pacs', 'workstation'],
    highlightLinks: ['pacs-ws'],
    burstLink: 'pacs-ws',
    analogy: 'Think of Hanging Protocols like saved Adobe Illustrator / Photoshop workspace presets—the instant the doctor clicks Jane’s exam, every scan view and prior snaps into place across calibrated monitors.',
    summary:
      'On a Windows 11 Enterprise workstation with dual calibrated medical monitors (Barco/EIZO), Exam Filters float Jane’s STAT stroke scan to the top. The Hanging Protocol displays today’s 3 views beside her 2025 prior.',
    failurePreview:
      'If a scanner update renames SeriesDescription, the Hanging Protocol stops matching—dumping scans into a messy 1x1 window without priors during a busy ER shift.',
    keyTakeaways: [
      'Diagnostic reading stations run on Windows Enterprise with medical GPUs & GSDF-calibrated monitors.',
      'Exam Filters route urgent cases (STAT ER, Neuro, Cardiology CPACS) to the right doctors.',
      'Window Width (WW) = contrast; Window Level (WL) = brightness (Lung, Bone, Brain, Soft Tissue).',
    ],
    codeTitle: 'How a Hanging Protocol Rule Matches a Scan',
    codeLines: [
      { seg: 'FILTER', text: ' Worklist = "STAT_ER_UNREAD"  (CT / MR / DX)', note: 'Exam Filter ensures emergency scans appear at the very top.' },
      { seg: 'RULE', text: ' IF Modality=="CT" AND SeriesDesc LIKE "*HEAD*"', note: 'Wildcards (*HEAD*) keep layouts working even if scanner labels vary.' },
      { seg: 'MON 1', text: ' Current Axial (1.25mm) + Coronal + Sagittal MPR', note: 'Primary diagnostic monitor displays today’s high-res slices.' },
      { seg: 'MON 2', text: ' 2025-11-14 Prior CT (Auto-Prefetched, Linked Scroll)', note: 'Doctor scrolls both years simultaneously to spot subtle changes.' },
    ],
    quiz: {
      q: 'What DICOM tag do Hanging Protocols most commonly read to decide where to place each MRI or CT series?',
      options: [
        { text: '(0008,103E) SeriesDescription (e.g., AX T2 FLAIR / AXIAL 1.25MM)', ok: true, why: 'Yes! When a scanner update tweaks SeriesDescription wording, Hanging Protocol rules often need wildcard updates.' },
        { text: 'The patient’s home zip code', ok: false, why: 'Hanging Protocols use imaging metadata like Modality, Body Part, and SeriesDescription.' },
        { text: 'The Windows wallpaper setting', ok: false, why: 'Layouts are driven by DICOM tags inside the study, not OS desktop themes.' },
      ],
    },
    interviewQ: 'A radiologist says their Hanging Protocol isn’t loading priors or arranging MRI sequences right. What do you check?',
    interviewA:
      'First give a quick workaround if it’s STAT. Then inspect the study’s DICOM SeriesDescription and BodyPartExamined tags to see if a naming change broke the match rule, verify VNA prior-prefetch rules for that exam code, and test whether the issue is user-profile specific.',
  },
  {
    id: 'report',
    step: 6,
    timeLabel: '8:24 AM · Signed Report',
    lookCue: 'Watch the high emerald HL7 ORU^R01 arc fly from the Reading Room all the way back to Epic!',
    adminDeepLink: './admin.html#studies',
    adminDeepLabel: 'Sign a Live ORU Report →',
    shortTitle: '6. Report (ORU)',
    title: 'Step 6 · Dictation & Signed HL7 ORU Report',
    protocolBadge: 'Dictation · HL7 ORU^R01',
    protocolType: 'hl7',
    camera: 'overview',
    highlightNodes: ['workstation', 'ris'],
    highlightLinks: ['ws-ris'],
    burstLink: 'ws-ris',
    analogy: 'Think of Context Sync as a seat belt locking the voice mic to Jane’s exact Accession #, and HL7 ORU^R01 as the signed receipt flying straight back to the ER doctor’s screen.',
    summary:
      'The radiologist dictates "No acute intracranial hemorrhage" using an Accession-locked mic and clicks Sign. An HL7 ORU^R01 message flies back to Epic Radiant—updating Jane’s order to FINAL at 8:25 AM.',
    failurePreview:
      'If Dictation Context Sync disconnects, the doctor risks dictating on the wrong patient—or if the outbound HL7 ORU queue stalls, the ER doctor waits indefinitely for a signed result!',
    keyTakeaways: [
      'Context Sync automatically locks the dictation module to the exact Accession # open in PACS.',
      'HL7 ORU^R01 carries the finalized written report back to Epic Radiant or Epic Cupid.',
      'You can practice signing an ORU report right now by clicking "⊞ Viewer" in the top bar!',
    ],
    codeTitle: 'Sample Final Report Message Returning to Epic (ORU^R01)',
    codeLines: [
      { seg: 'MSH', text: '|^~\\&|POWERSCRIBE|EMC|EPIC_RADIANT|EMC||ORU^R01', note: 'Header: Voice dictation system sending a Result (ORU^R01) back to Epic.' },
      { seg: 'OBR', text: '|1|ORD-7712|ACC-88412|CT_HEAD_WO|||||||||||||F', note: '"F" at the end means FINALIZED & SIGNED (not a draft).' },
      { seg: 'OBX', text: '|1|TX|IMPRESSION||No acute hemorrhage or stroke.', note: 'The exact written impression that pops up for the ER doctor at 8:25 AM!' },
    ],
    quiz: {
      q: 'A radiologist signed Jane’s report 10 minutes ago, but the ER doctor can’t see it in Epic. Which message path do you trace?',
      options: [
        { text: 'Confirm status is Final (not Draft), then check the HL7 ORU^R01 outbound queue', ok: true, why: 'Nailed it! Signed reports travel back to Epic via HL7 ORU^R01 — tracing that queue catches stalled or NAK’d reports fast.' },
        { text: 'Re-run C-ECHO on the CT scanner', ok: false, why: 'Images already arrived and were read; the bottleneck is between Dictation and Epic (HL7 ORU).' },
        { text: 'Ask the CT tech to re-scan Jane', ok: false, why: 'The scan is already complete and read — never repeat radiation for a report delivery delay!' },
      ],
    },
    interviewQ: 'A radiologist signed a report 15 minutes ago, but the ER doctor still can’t see it in the EHR. Where do you look?',
    interviewA:
      'Confirm the report is actually Signed/Final (not Preliminary/Draft) in dictation, check the HL7 Interface Engine outbound ORU^R01 queue for errors or NAKs (such as a mismatched Accession #), and verify receipt in Epic Radiant/Cupid.',
  },
];

// CLICKABLE GLOSSARY
export const GLOSSARY = [
  { term: 'PACS', full: 'Picture Archiving and Communication System', def: 'The core medical imaging system that receives, stores, retrieves, and displays radiology exams (CT, MRI, X-Ray, Ultrasound).' },
  { term: 'RIS', full: 'Radiology Information System', def: 'Manages radiology orders, scheduling, patient check-in, tech tracking, and reporting (e.g., Epic Radiant).' },
  { term: 'CPACS', full: 'Cardiology PACS', def: 'Specialized PACS for Cardiology workflows (Cath Lab angiograms, Echo multi-frame cine loops, ECG/hemodynamics—paired with systems like Epic Cupid).' },
  { term: 'DICOM', full: 'Digital Imaging & Communications in Medicine', def: 'The global standard for medical image file formats and network transfer commands (C-ECHO, C-FIND, C-STORE, C-MOVE).' },
  { term: 'AE Title', full: 'Application Entity Title', def: 'The unique, case-sensitive network name (up to 16 chars) identifying a DICOM device—like CT_ER_01 or PACS_PROD. Must match on both ends along with IP & Port.' },
  { term: 'C-ECHO', full: 'DICOM Verification ("DICOM Ping")', def: 'A quick handshake test verifying two DICOM devices can establish an association over TCP/IP with valid AE Titles and Port.' },
  { term: 'MWL (C-FIND)', full: 'Modality Worklist', def: 'Lets scanners query scheduled patient orders from RIS so technologists select the patient instead of typing MRN/Accession manually.' },
  { term: 'HL7 v2', full: 'Health Level 7 Version 2', def: 'Pipe-delimited (`|`) clinical text messaging protocol moving ADT (demographics), ORM (orders), and ORU (final reports) between EHR/RIS and PACS.' },
  { term: 'VNA', full: 'Vendor Neutral Archive', def: 'Long-term enterprise archive (often cloud-backed, e.g., Philips HealthSuite) storing imaging studies in standard DICOM format across departments.' },
  { term: 'Hanging Protocol', full: 'Automated Display Layout Rule', def: 'Rules that automatically arrange current exam series and prior studies across a radiologist’s monitors based on DICOM tags.' },
];

// 12-CARD SPACED-REPETITION RAPID-FIRE FLASHCARDS (Memory Lab)
export const FLASHCARDS = [
  { id: 'fc1', tag: 'HL7 vs DICOM', front: 'Which protocol moves text orders & reports, and which moves actual medical images?', back: 'HL7 v2 moves text workflows (ADT demographics, ORM orders, ORU reports). DICOM moves actual medical images, scanner worklists (MWL), and image metadata tags.' },
  { id: 'fc2', tag: '3 Pillars', front: 'What 3 exact network settings must match on BOTH a scanner and PACS for C-STORE to work?', back: '1) AE Title (exact & case-sensitive, max 16 chars), 2) Static IP Address, and 3) TCP Port (104 for PACS_PROD, 11112 for CPACS_CORE).' },
  { id: 'fc3', tag: 'DICOM CLI', front: 'A CT scanner stops sending after a vendor patch. What is your #1 first diagnostic command?', back: 'DICOM C-ECHO (echoscu -aet CT_ER_01 -aec PACS_PROD <IP> 104). It tests the DICOM association handshake in seconds without disrupting other scanners.' },
  { id: 'fc4', tag: 'Identifiers', front: 'What is the difference between an MRN and an Accession Number?', back: 'MRN is the patient’s permanent lifetime account ID. Accession # (0008,0050) is the unique tracking number for ONE specific imaging order/exam.' },
  { id: 'fc5', tag: 'MWL Outage', front: 'One patient is missing from MWL vs. ALL patients are missing from MWL — how does your triage differ?', back: '1 patient missing = check if order is marked "Arrived" in Epic Radiant/Cupid. ALL patients missing = check HL7 ORM^O01 outbound queue & restart the MWL Broker thread.' },
  { id: 'fc6', tag: 'Patient Safety', front: 'A portable X-Ray lands in the Exception Queue with a mistyped Accession #. What must you check before merging?', back: 'Verify at least TWO patient identifiers (Patient Name + DOB) against the live RIS order/tech—NEVER repeat radiation or delete the study.' },
  { id: 'fc7', tag: 'CPACS', front: 'How does Cardiology CPACS (Epic Cupid) differ from Radiology PACS (Epic Radiant)?', back: 'CPACS handles high-bandwidth multi-frame video ("cine loops") from Cath Labs & Echo plus DICOM Structured Reports (SR) that auto-populate EF & hemodynamic values into Cupid.' },
  { id: 'fc8', tag: 'Hanging Protocols', front: 'A radiologist’s CT Chest layout breaks after a scanner update. Which DICOM tag do you inspect?', back: '(0008,103E) SeriesDescription (and BodyPartExamined). Switch brittle exact-match rules to wildcards like *CHEST* and verify VNA prior-prefetch rules.' },
  { id: 'fc9', tag: 'HL7 ORU', front: 'A doctor signed a report 15 minutes ago, but the ER physician can’t see it in Epic. Where do you look?', back: 'Confirm the report is Final (not Draft) in dictation, then inspect the HL7 Engine outbound ORU^R01 queue for stalled ACKs or mismatched Accession #s.' },
  { id: 'fc10', tag: 'HIPAA Audit', front: 'Privacy Officer asks: "Who opened this VIP patient’s chart?" What is your workflow?', back: 'Query the PACS HIPAA Access Audit Log by Patient MRN, verify each user’s clinical relationship, lock & escalate unauthorized snooping to the Privacy Officer, and export the CSV audit trail.' },
  { id: 'fc11', tag: 'AD / RBAC', front: 'Why must terminated traveling technologists be disabled immediately in PACS / Active Directory?', back: 'HIPAA Security Rule compliance & least-privilege RBAC—preventing unauthorized PHI access and eliminating shared/stale accounts.' },
  { id: 'fc12', tag: '2 AM Downtime', front: 'Primary PACS goes offline at 2 AM. How do scanners operate, and in what order do you backfill upon recovery?', back: 'Scanners buffer images locally + use Downtime Paper Requisitions & Read-Only VNA viewer for priors. On recovery, backfill STAT ER/Cath FIRST, Routine SECOND, then verify 100% study-count parity.' },
];

// EISENHOWER-FOCUSED INTERVIEW PREP DECK
export const INTERVIEW_QUESTIONS = [
  {
    id: 'q1',
    category: 'Technical · DICOM',
    camera: 'modalities',
    highlightNodes: ['ct', 'pacs'],
    highlightLinks: ['ct-pacs'],
    question: 'A CT scanner suddenly stops sending images to PACS after a vendor maintenance visit. Walk me through your troubleshooting steps.',
    answer:
      '1) Ask the tech if any error code appears in the CT send queue and whether it affects one exam or all exams. 2) Test basic TCP/IP ping and run a DICOM C-ECHO from the CT to PACS. 3) Verify the 3 DICOM pillars on both ends: Calling/Called AE Title (case-sensitive), IP address, and TCP Port (104/11112)—vendor patches frequently overwrite local AE configs. 4) Check if PACS Tier-1 storage or the DICOM router service is full/stopped. 5) Once C-ECHO passes, resend queued studies and confirm arrival with the radiologist.',
  },
  {
    id: 'q2',
    category: 'Technical · HL7 / MWL',
    camera: 'integration',
    highlightNodes: ['ris', 'hl7', 'mri'],
    highlightLinks: ['ris-hl7', 'hl7-mri'],
    question: 'Explain how an imaging order gets from the EHR to a scanner and back as a signed report.',
    answer:
      'The physician places an order in the EHR/RIS (e.g., Epic Radiant/Cupid), generating an Accession Number and sending an HL7 ORM^O01 message through the Interface Engine to the Modality Worklist Broker. The scanner pulls that order via DICOM C-FIND (MWL), acquires the exam, and sends images via DICOM C-STORE to PACS/CPACS. PACS matches the Accession #, prefetches priors from the VNA, and presents the exam on the diagnostic workstation using Hanging Protocols. When the doctor dictates and signs, an HL7 ORU^R01 message sends the final report back to the EHR.',
  },
  {
    id: 'q3',
    category: 'Radiology vs. Cardiology',
    camera: 'core',
    highlightNodes: ['cath', 'pacs'],
    highlightLinks: ['cath-pacs'],
    question: 'How does supporting Cardiology (CPACS) differ from standard Radiology PACS?',
    answer:
      'Cardiology exams (Cath Lab angiograms and Echocardiograms) rely heavily on large multi-frame motion video ("cine loops") rather than static slices, requiring high network throughput and smooth playback. Cardiology also depends on DICOM Structured Reports (SR) and hemodynamic/ECG waveforms feeding directly into Cardiology IS (like Epic Cupid) so ejection fraction and pressure measurements auto-populate physician reports.',
  },
  {
    id: 'q4',
    category: 'Clinical Support · Soft Skills',
    camera: 'reading',
    highlightNodes: ['workstation'],
    highlightLinks: ['pacs-ws'],
    question: 'An ER radiologist is frustrated during a busy shift because a STAT exam is missing priors and their workstation is lagging. How do you handle it?',
    answer:
      'Stay calm, acknowledge the urgency of the STAT patient, and immediately gather the Accession # and workstation ID. Give a quick workaround first if needed (e.g., manual prior pull from VNA or moving to an adjacent calibrated station) so patient care isn’t delayed. Then diagnose root cause—checking workstation cache/GPU, network link, Hanging Protocol matching, and VNA prefetch rules—and follow up once fixed to confirm smooth workflow. My 6 years handling high-pressure escalations and coaching staff translates directly here.',
  },
  {
    id: 'q5',
    category: 'Why You · Career Bridge',
    camera: 'overview',
    highlightNodes: ['pacs', 'workstation'],
    highlightLinks: ['ct-pacs', 'pacs-ws', 'ws-ris'],
    question: 'You don’t have a formal PACS Administrator title yet—why should we hire you for PACS Administrator I?',
    answer:
      'I bring the exact foundation you build a PACS Admin on: a local A.S. in IT from College of the Desert, Linux/SQL/Networking & Cybersecurity training, 6+ years of high-pressure troubleshooting and SOP training, and bilingual English/Spanish communication for the Coachella Valley. More importantly, I didn’t wait for the job to learn PACS—I built this interactive 3D PACS/RIS/CPACS architecture & Windows Admin simulator to master DICOM, HL7, MWL, Hanging Protocols, and CPACS workflows hands-on, and I’m committed to earning my DICOM/Radiant/Cupid certification within Year 1.',
  },
  {
    id: 'q6',
    category: 'On-Call · Escalation',
    camera: 'modalities',
    highlightNodes: ['ct', 'pacs'],
    highlightLinks: ['ct-pacs'],
    question: 'You get paged at 2:00 AM on-call for a STAT ER Trauma CT that isn’t showing up in PACS. What is your exact approach?',
    answer:
      '1) Prioritize patient care first—ask the ER CT tech if a backup route or local review can keep the trauma team unblocked while I troubleshoot. 2) VPN in immediately, run ping and DICOM C-ECHO (echoscu) to check AE Title/Port/IP, inspect the scanner send queue, and verify PACS Tier-1 cache & router services. 3) Once resolved, confirm the teleradiologist sees all slices and document the root cause for morning handoff. If it’s a hardware/vendor failure beyond PACS config, escalate promptly to vendor support or Tier-2 on-call.',
  },
  {
    id: 'q7',
    category: 'HIPAA · Patient Safety',
    camera: 'core',
    highlightNodes: ['pacs', 'xray'],
    highlightLinks: ['xray-pacs', 'hl7-pacs'],
    question: 'You discover an X-Ray was accidentally scanned and merged under the wrong patient’s chart. What do you do?',
    answer:
      'Act immediately with zero cover-up: verify the true patient’s identity using two identifiers (Name + DOB) with the technologist and ordering unit, split/move the misfiled study to the correct Accession # and MRN in PACS, confirm whether any report was dictated on the wrong chart (notify the radiologist/ordering clinician immediately if so), and log the event through the hospital’s HIPAA/safety incident reporting process—then gently coach the tech on using Modality Worklist to prevent recurrence.',
  },
  {
    id: 'q8',
    category: 'Staff Training · Soft Skills',
    camera: 'reading',
    highlightNodes: ['xray', 'workstation'],
    highlightLinks: ['hl7-xray', 'pacs-ws'],
    question: 'Part of PACS Administrator I is training clinical staff on application workflows. How would you coach busy technologists who keep bypassing Modality Worklist?',
    answer:
      'Lead with empathy, not blame—busy ICU/ER techs bypass MWL because they think free-typing is faster. I’d show them a 2-minute side-by-side comparison proving MWL actually saves clicks AND prevents the 15-minute delays caused when typos quarantine studies in the Exception Queue. I’d create a clear 1-page laminated quick-reference guide (and offer bilingual English/Spanish coaching when helpful), leveraging my 6+ years training teams on SOPs.',
  },
];

export const STUDY_TEMPLATES = {
  'ct-stroke': {
    title: 'STAT CT Head / Stroke Protocol',
    modality: 'ct',
    protocol: 'dicom',
    accession: 'ACC-88412',
    mrn: 'MRN-492018',
    slices: '312 slices (CT)',
    steps: [
      { link: 'ris-hl7', tag: 'HL7', msg: 'ORM^O01 New STAT Order [ACC-88412 | CT HEAD WO CONTRAST] -> HL7 Engine' },
      { link: 'hl7-ct', tag: 'DICOM', msg: 'C-FIND MWL Query from CT_ER_01 -> Returned Patient MRN-492018 (STAT)' },
      { link: 'ct-pacs', tag: 'DICOM', msg: 'C-STORE CT_ER_01 -> PACS_PROD:104 (312 slices, 248 MB, 18.4s)' },
      { link: 'pacs-ws', tag: 'DICOM', msg: 'PACS_PROD -> RAD-WS-014: Prefetched 2025 Prior + Applied Stroke Hanging Protocol' },
      { link: 'ws-ris', tag: 'HL7', msg: 'ORU^R01 Finalized Radiologist Report [ACC-88412] -> EHR/RIS (Signed)' },
    ],
  },
  'mri-brain': {
    title: 'MRI Brain w/ & w/o Contrast',
    modality: 'mri',
    protocol: 'dicom',
    accession: 'ACC-88459',
    mrn: 'MRN-310844',
    slices: '11 series / 640 images (MR)',
    steps: [
      { link: 'ris-hl7', tag: 'HL7', msg: 'ORM^O01 Order Arrived [ACC-88459 | MRI BRAIN W/WO] -> HL7 Engine' },
      { link: 'hl7-mri', tag: 'DICOM', msg: 'C-FIND MWL Query from MR_3T_02 -> Populated MRI Worklist' },
      { link: 'mri-pacs', tag: 'DICOM', msg: 'C-STORE MR_3T_02 -> PACS_PROD:104 (T1/T2/FLAIR/DWI, 640 imgs)' },
      { link: 'pacs-ws', tag: 'DICOM', msg: 'PACS_PROD -> RAD-WS-014: Loaded 2x2 Neuro Hanging Protocol' },
      { link: 'ws-ris', tag: 'HL7', msg: 'ORU^R01 Signed Neuro Report [ACC-88459] -> EHR/RIS' },
    ],
  },
  'cardiac-cath': {
    title: 'Cardiac Catheterization & Echo (CPACS)',
    modality: 'cath',
    protocol: 'cpacs',
    accession: 'ACC-91024',
    mrn: 'MRN-775210',
    slices: '28 XA Cine Runs + DICOM SR',
    steps: [
      { link: 'ris-hl7', tag: 'HL7', msg: 'ORM^O01 Cardiology Order [ACC-91024 | LEFT HEART CATH] -> HL7 Engine' },
      { link: 'hl7-cath', tag: 'CPACS', msg: 'C-FIND MWL Query from CARD_CATH_01 -> Cardiology Worklist Synced' },
      { link: 'cath-pacs', tag: 'CPACS', msg: 'C-STORE CARD_CATH_01 -> CPACS_CORE:11112 (28 Multi-Frame XA Cine + SR)' },
      { link: 'pacs-ws', tag: 'CPACS', msg: 'CPACS_CORE -> RAD-WS-014: Loaded Cardiology Cine Viewer & Hemodynamics' },
      { link: 'ws-ris', tag: 'HL7', msg: 'ORU^R01 Cardiology Cath Report [ACC-91024] -> Cardiology IS (Cupid)' },
    ],
  },
  'xray-chest': {
    title: 'Portable Chest X-Ray (1 View)',
    modality: 'xray',
    protocol: 'dicom',
    accession: 'ACC-88501',
    mrn: 'MRN-604912',
    slices: '2 projections (DX)',
    steps: [
      { link: 'ris-hl7', tag: 'HL7', msg: 'ORM^O01 ICU Order [ACC-88501 | XR CHEST PORTABLE] -> HL7 Engine' },
      { link: 'hl7-xray', tag: 'DICOM', msg: 'C-FIND MWL Query from DX_INPT_04 -> Order Matched' },
      { link: 'xray-pacs', tag: 'DICOM', msg: 'C-STORE DX_INPT_04 -> PACS_PROD:104 (2 DX images, 19 MB)' },
      { link: 'pacs-ws', tag: 'DICOM', msg: 'PACS_PROD -> RAD-WS-014: Queued in STAT ICU Exam Filter' },
      { link: 'ws-ris', tag: 'HL7', msg: 'ORU^R01 Finalized CXR Report [ACC-88501] -> EHR/RIS' },
    ],
  },
};

export const SCENARIOS = [
  {
    id: 'normal',
    name: 'Normal Enterprise Operations',
    shortDesc: 'All DICOM, HL7, and CPACS flows operating normally.',
    severity: 'normal',
    severityLabel: 'HEALTHY',
    ticket: null,
    focusCamera: 'overview',
    faultNodes: [],
    warnNodes: [],
    faultLinks: [],
    warnLinks: [],
    kpis: { dicom: '99.9%', hl7: '0 Pending', studies: '42 / hr', exceptions: '0' },
  },
  {
    id: 'ae-mismatch',
    name: 'DICOM C-ECHO / AE Title Failure',
    shortDesc: 'ER CT Scanner cannot push STAT Stroke images to PACS.',
    severity: 'p1',
    severityLabel: 'P1 CRIT',
    ticket: 'INC-4821',
    caller: 'ER CT Technologist · Ext. 4412',
    focusCamera: 'modalities',
    faultNodes: ['ct'],
    warnNodes: ['pacs'],
    faultLinks: ['ct-pacs'],
    warnLinks: [],
    kpis: { dicom: '84.2%', hl7: '0 Pending', studies: '31 / hr', exceptions: '0' },
    description:
      '"Our STAT Stroke Head CT finished 4 minutes ago, but images are stuck in the scanner send queue after last night’s vendor update!"',
    diffTitle: 'DICOM Destination Config Diff (CT_ER_01)',
    interactiveFix: {
      label: 'Edit CT_ER_01 Called AE Title (Case-Sensitive):',
      initial: 'PACS_PRO',
      expected: 'PACS_PROD',
      hint: 'Check the Enterprise PACS Radiology AE Title: PACS_PROD (missing the final "D").',
      errorMsg: 'DICOM C-ECHO Rejected (Reason 7): Called AE Title must match "PACS_PROD" exactly (case-sensitive).',
    },
    diffRows: [
      { field: 'Calling AE Title', bad: 'CT_ER_01', good: 'CT_ER_01', match: true },
      { field: 'Called AE Title', bad: 'PACS_PRO  ❌', good: 'PACS_PROD  ✓', match: false },
      { field: 'Target IP : Port', bad: '10.42.8.100 : 104', good: '10.42.8.100 : 104', match: true },
    ],
    lesson:
      'AE Titles are strictly case-sensitive and exact-match. Vendor updates frequently reset or mistype local destination tables. Always run C-ECHO first to isolate association rejections.',
    interviewTip:
      '"I always start with ping and a DICOM C-ECHO to isolate association errors, verify Calling/Called AE Title, IP, and Port on both ends, and flush the scanner send queue once C-ECHO passes."',
    triageChoices: [
      {
        label: 'Run DICOM C-ECHO from CT_ER_01 & inspect AE Title / Port config',
        correct: true,
        feedback: 'Spot on! C-ECHO isolates DICOM association rejections in seconds without impacting other modalities.',
      },
      {
        label: 'Reboot the Enterprise PACS server immediately',
        correct: false,
        feedback: 'Hospital Risk: Never reboot production PACS for a single-scanner issue—that kicks off every active radiologist across the hospital!',
      },
      {
        label: 'Tell the ER tech to burn the STAT CT onto a CD and walk it over',
        correct: false,
        feedback: 'Too slow for a STAT Stroke! Fix the root connectivity issue first so images stream to PACS and EHR in seconds.',
      },
    ],
    diagnosticSteps: [
      'Run DICOM C-ECHO from CT_ER_01 to PACS_PROD:104',
      'Compare Calling/Called AE Title table on modality vs. PACS',
      'Fix Called AE Title (PACS_PRO -> PACS_PROD) & flush send queue',
    ],
    diagActionLabel: '1. Run C-ECHO & Inspect Config Diff',
    diagLogs: [
      { tag: 'ADMIN', msg: 'Running echoscu -aet CT_ER_01 -aec PACS_PRO 10.42.8.100 104 ...' },
      { tag: 'ALERT', msg: 'Association Rejected: Reason 7 — Called AE Title Not Recognized ("PACS_PRO")' },
      { tag: 'ADMIN', msg: 'Root Cause Identified: Typo in CT_ER_01 destination config ("PACS_PRO" vs "PACS_PROD").' },
    ],
    fixActionLabel: '2. Apply Fix: Sync AE Title & Flush Queue',
    fixLogs: [
      { tag: 'ADMIN', msg: 'Updated CT_ER_01 target Called AE Title -> PACS_PROD (10.42.8.100:104)' },
      { tag: 'DICOM', msg: 'C-ECHO CT_ER_01 -> PACS_PROD:104 [STATUS: 0x0000 SUCCESS · 11ms]' },
      { tag: 'DICOM', msg: 'Flushing 3 queued STAT CT studies -> PACS_PROD (100% transmitted)' },
    ],
  },
  {
    id: 'mwl-backlog',
    name: 'Modality Worklist (MWL) Backlog',
    shortDesc: 'MRI & CT techs report missing patients on scanner worklists.',
    severity: 'p1',
    severityLabel: 'P1 CRIT',
    ticket: 'INC-4834',
    caller: 'MRI Lead Tech · Ext. 3108',
    focusCamera: 'integration',
    faultNodes: ['hl7'],
    warnNodes: ['mri', 'ct'],
    faultLinks: ['hl7-mri', 'hl7-ct'],
    warnLinks: ['ris-hl7'],
    kpis: { dicom: '98.1%', hl7: '47 Queued', studies: '19 / hr', exceptions: '0' },
    description:
      '"None of our newly checked-in MRI or CT patients are showing up on the Modality Worklist! Techs are tempted to hand-type MRNs."',
    diffTitle: 'HL7 Interface Engine Thread Status',
    diffRows: [
      { field: 'Channel', bad: 'RIS_TO_MWL (MLLP:6661)', good: 'RIS_TO_MWL (MLLP:6661)', match: true },
      { field: 'Thread State', bad: 'BLOCKED (No ACK) ❌', good: 'CONNECTED (AA) ✓', match: false },
      { field: 'ORM^O01 Queue', bad: '47 msgs backed up ❌', good: '0 pending ✓', match: false },
    ],
    lesson:
      'Never let techs free-type MRNs if MWL goes down—that creates dozens of Exception Queue mismatches! Always check whether the outage affects one patient (order status) or all patients (HL7 thread/MWL broker).',
    interviewTip:
      '"First I determine if one patient is missing (check Arrived status in Epic Radiant) or all patients (inspect the HL7 ORM outbound queue and restart the stalled MWL Broker thread)."',
    triageChoices: [
      {
        label: 'Inspect HL7 Engine outbound RIS_TO_MWL thread & queue depth',
        correct: true,
        feedback: 'Correct! Multiple modalities losing MWL simultaneously points straight to the HL7 Interface Engine or MWL Broker.',
      },
      {
        label: 'Tell techs to manually free-type patient MRNs on the scanners',
        correct: false,
        feedback: 'Dangerous shortcut: Manual entry causes typos that strand studies in the PACS Exception Queue or attach images to the wrong patient!',
      },
      {
        label: 'Reinstall MRI scanner software on MR_3T_02',
        correct: false,
        feedback: 'Both MRI and CT are missing patients—the issue is upstream at the shared HL7/MWL Broker, not one scanner.',
      },
    ],
    diagnosticSteps: [
      'Check HL7 Interface Engine outbound MWL thread & ACK status',
      'Verify queue depth and clear hung MLLP socket on Port 105',
      'Restart MWL thread and confirm C-FIND refresh on MR_3T_02',
    ],
    diagActionLabel: '1. Inspect HL7 Thread & Queue Depth',
    diagLogs: [
      { tag: 'ADMIN', msg: 'Querying HL7 Engine (10.42.4.25:6661) outbound thread RIS_TO_MWL ...' },
      { tag: 'ALERT', msg: 'Thread RIS_TO_MWL state: BLOCKED (47 ORM^O01 messages queued · ACK timeout)' },
      { tag: 'ADMIN', msg: 'Identified hung MLLP socket on MWL_BROKER_01 port 105.' },
    ],
    fixActionLabel: '2. Restart MWL Thread & Flush 47 Orders',
    fixLogs: [
      { tag: 'ADMIN', msg: 'Restarting HL7 outbound channel RIS_TO_MWL & clearing stale socket ...' },
      { tag: 'HL7', msg: 'Flushed 47 queued ORM^O01 orders -> MWL_BROKER_01 (AA ACK received)' },
      { tag: 'DICOM', msg: 'C-FIND MWL refresh from MR_3T_02 & CT_ER_01 [24 scheduled exams synced]' },
    ],
  },
  {
    id: 'unmatched-study',
    name: 'Unmatched Study / Exception Queue',
    shortDesc: 'Portable X-Ray arrived with mistyped MRN & Accession #.',
    severity: 'p2',
    severityLabel: 'P2 HIGH',
    ticket: 'INC-4849',
    caller: 'ICU Charge Nurse · Ext. 5502',
    focusCamera: 'core',
    faultNodes: ['pacs'],
    warnNodes: ['xray'],
    faultLinks: ['xray-pacs'],
    warnLinks: ['hl7-pacs'],
    kpis: { dicom: '96.5%', hl7: '0 Pending', studies: '40 / hr', exceptions: '3 Unmatched' },
    description:
      '"The ICU portable chest X-ray was done 10 minutes ago, but the intensivist can’t see any images attached to the order in the EHR."',
    diffTitle: 'DICOM Header vs. RIS Order Comparison',
    interactiveFix: {
      label: 'Enter Verified RIS Accession # (0008,0050) to Reconcile:',
      initial: '8850',
      expected: 'ACC-88501',
      hint: 'Match the active ICU order in RIS: ACC-88501.',
      errorMsg: 'Reconciliation Failed: That Accession # does not match the active ICU RIS order (ACC-88501).',
    },
    diffRows: [
      { field: '(0010,0020) MRN', bad: 'MRN-604912', good: 'MRN-604912', match: true },
      { field: '(0008,0050) Acc#', bad: '"8850" (Typo) ❌', good: '"ACC-88501" ✓', match: false },
      { field: 'PACS Status', bad: 'Exception Queue ❌', good: 'Linked & Indexed ✓', match: false },
    ],
    lesson:
      'When Accession # doesn’t match the RIS order, PACS safely quarantines the study in the Exception Queue rather than showing it on the wrong order. Always double-check 2 patient identifiers before merging.',
    interviewTip:
      '"I check the PACS Exception Queue, verify two patient identifiers (Name and DOB) against the live RIS order, reconcile the mistyped DICOM tags, and never ask to repeat radiation."',
    triageChoices: [
      {
        label: 'Audit PACS Exception Queue & compare DICOM tags (MRN / Acc#) to RIS',
        correct: true,
        feedback: 'Exact right move! Checking the Exception Queue immediately catches mistyped Accession #s and protects patient safety.',
      },
      {
        label: 'Ask the ICU tech to repeat the X-Ray on the patient',
        correct: false,
        feedback: 'Patient Safety Violation: Never expose a patient to unnecessary radiation when the images already exist in PACS!',
      },
      {
        label: 'Delete the unmatched study from PACS storage',
        correct: false,
        feedback: 'Never delete clinical images—reconcile the DICOM tags after verifying two patient identifiers with the technologist.',
      },
    ],
    diagnosticSteps: [
      'Open PACS Exception Queue and inspect DICOM tags (0010,0020 & 0008,0050)',
      'Cross-verify patient DOB & active ICU order in RIS (ACC-88501)',
      'Reconcile DICOM metadata to match RIS order and re-index',
    ],
    diagActionLabel: '1. Audit DICOM Tags in Exception Queue',
    diagLogs: [
      { tag: 'ADMIN', msg: 'Inspecting PACS Exception Queue: Study UID 1.2.840.113619.2.55.3.283 ...' },
      { tag: 'ALERT', msg: 'Tag Mismatch: Modality sent Acc# "8850" vs RIS Order "ACC-88501" (MRN-604912)' },
      { tag: 'ADMIN', msg: 'Verified patient DOB & ICU room with technologist. Ready for PACS merge.' },
    ],
    fixActionLabel: '2. Reconcile Metadata & Link to EHR Order',
    fixLogs: [
      { tag: 'ADMIN', msg: 'Updated DICOM Tag (0008,0050) -> ACC-88501 & linked to MRN-604912' },
      { tag: 'DICOM', msg: 'Study cleared from Exception Queue -> Indexed in PACS_PROD & VNA' },
      { tag: 'HL7', msg: 'Updated EHR/RIS order status: EXAM AVAILABLE FOR INTERPRETATION' },
    ],
  },
  {
    id: 'hanging-protocol',
    name: 'Hanging Protocol & Dictation Sync Alert',
    shortDesc: 'Radiologist reports missing priors & dictation sync delay.',
    severity: 'p2',
    severityLabel: 'P2 HIGH',
    ticket: 'INC-4862',
    caller: 'On-Call Radiologist · Reading Room B',
    focusCamera: 'reading',
    faultNodes: ['workstation'],
    warnNodes: ['pacs'],
    faultLinks: ['pacs-ws'],
    warnLinks: ['ws-ris'],
    kpis: { dicom: '95.0%', hl7: '2 Retries', studies: '38 / hr', exceptions: '0' },
    description:
      '"My CT Chest cases are opening in a messy 1x1 view without priors, and my dictation mic isn’t locking to the active Accession #."',
    diffTitle: 'Workstation Profile & Sync Diagnostics (RAD-WS-014)',
    interactiveFix: {
      label: 'Update Hanging Protocol Series Wildcard Match:',
      initial: 'CHEST_EXACT_ONLY',
      expected: '*CHEST*',
      hint: 'Use a wildcard around CHEST (e.g., *CHEST*) so scanner naming variations still match.',
      errorMsg: 'Protocol Test Failed: Rule must use a wildcard containing *CHEST* to match incoming CT Chest series.',
    },
    diffRows: [
      { field: 'HP Series Match', bad: 'Exact "CHEST_STD" ❌', good: 'Wildcard "*CHEST*" ✓', match: false },
      { field: 'VNA Prior Prefetch', bad: 'Disabled ❌', good: '24-Mo Auto-Prefetch ✓', match: false },
      { field: 'Dictation Sync', bad: 'Token Expired ❌', good: 'Accession Locked ✓', match: false },
    ],
    lesson:
      'Radiologist productivity depends on Hanging Protocols, prior prefetching, and dictation context sync. Supporting physicians quickly and calmly is half the job of a great PACS Admin I.',
    interviewTip:
      '"For STAT cases I provide an immediate workaround first, then check DICOM SeriesDescription wildcard rules, VNA prior-prefetch policies, and dictation Accession context sync."',
    triageChoices: [
      {
        label: 'Inspect workstation Hanging Protocol rules, VNA prefetch & dictation sync',
        correct: true,
        feedback: 'Great triage! Checking protocol series-matching, VNA prefetch rules, and the dictation sync bridge targets all three symptoms directly.',
      },
      {
        label: 'Tell the radiologist to manually drag every series & type Accession #s all shift',
        correct: false,
        feedback: 'High error risk: Manual Accession typing in dictation risks dictating a report onto the wrong patient chart!',
      },
      {
        label: 'Replace the calibrated Barco diagnostic monitors',
        correct: false,
        feedback: 'This is a software profile, prefetch rule, and dictation-bridge issue—the display hardware itself is working fine.',
      },
    ],
    diagnosticSteps: [
      'Inspect workstation Hanging Protocol series-matching rule',
      'Check VNA prior-prefetch setting & dictation context-sync bridge',
      'Update protocol wildcard, enable prefetch & rebind dictation sync',
    ],
    diagActionLabel: '1. Diagnose Workstation Profile & Sync Bridge',
    diagLogs: [
      { tag: 'ADMIN', msg: 'Inspecting RAD-WS-014 profile: CT_CHEST_HP_V2 rule mismatch on Series Desc.' },
      { tag: 'ALERT', msg: 'Dictation Context Bridge disconnected (API sync token expired).' },
      { tag: 'ADMIN', msg: 'VNA Prior Prefetch rule disabled for CT Chest body-part code.' },
    ],
    fixActionLabel: '2. Repair Hanging Protocol, Prefetch & Dictation',
    fixLogs: [
      { tag: 'ADMIN', msg: 'Updated Hanging Protocol wildcard (*CHEST*) & enabled 24-month VNA prefetch' },
      { tag: 'DICOM', msg: 'RAD-WS-014 prefetched prior exam & loaded 2x2 MPR Hanging Protocol' },
      { tag: 'HL7', msg: 'Dictation context sync restored — Accession auto-lock verified' },
    ],
  },
  {
    id: 'cpacs-cine',
    name: 'Cardiology CPACS Cine & DICOM SR Failure',
    shortDesc: 'Cath Lab XA cine loops & heart measurements not reaching CPACS.',
    severity: 'p1',
    severityLabel: 'P1 CRIT',
    ticket: 'INC-4875',
    caller: 'Cath Lab RN · Interventional Cardiology',
    focusCamera: 'modalities',
    faultNodes: ['cath'],
    warnNodes: ['pacs'],
    faultLinks: ['cath-pacs'],
    warnLinks: ['hl7-cath'],
    kpis: { dicom: '89.4%', hl7: '3 SR Retries', studies: '34 / hr', exceptions: '0' },
    description:
      '"Our Left Heart Cath cine loops and Ejection Fraction (EF) measurements aren’t appearing in CPACS or Epic Cupid! The cardiologist is waiting to finalize the procedure."',
    diffTitle: 'Cardiology CPACS Destination & SR Config (CARD_CATH_01)',
    interactiveFix: {
      label: 'Set Cardiology CPACS TCP Port (CARD_CATH_01 -> CPACS_CORE):',
      initial: '104',
      expected: '11112',
      hint: 'Radiology PACS listens on 104; Cardiology CPACS_CORE listens on Port 11112.',
      errorMsg: 'C-ECHO Refused: CPACS_CORE is listening on Port 11112 (not Radiology Port 104).',
    },
    diffRows: [
      { field: 'Called AE Title', bad: 'CPACS_CORE', good: 'CPACS_CORE', match: true },
      { field: 'CPACS TCP Port', bad: '104 (Wrong — Rad Port) ❌', good: '11112 (CPACS Port) ✓', match: false },
      { field: 'DICOM SR Export', bad: 'Disabled ❌', good: 'Enabled -> Cupid ✓', match: false },
    ],
    lesson:
      'Cardiology CPACS often runs on a dedicated AE Title & Port (e.g., CPACS_CORE:11112) separate from Radiology PACS (:104) to handle heavy multi-frame XA/Echo cine loops and DICOM Structured Reports (SR) into Epic Cupid.',
    interviewTip:
      '"Cardiology CPACS carries large multi-frame cine video loops and DICOM Structured Reports feeding Epic Cupid—so I verify the dedicated CPACS AE/Port (11112), QoS bandwidth, and SR export settings."',
    triageChoices: [
      {
        label: 'Verify CARD_CATH_01 targets CPACS_CORE on Port 11112 & enable DICOM SR export',
        correct: true,
        feedback: 'Exact right Cardiology CPACS check! Cath Lab was pointing to Radiology Port 104 instead of CPACS Port 11112 with SR disabled.',
      },
      {
        label: 'Tell the cardiologist to type all 28 cine measurements manually into a Word doc',
        correct: false,
        feedback: 'Manual transcription risks clinical measurement errors—fix the DICOM SR & CPACS port so hemodynamics flow cleanly into Epic Cupid.',
      },
      {
        label: 'Shut down all Radiology CT and MRI scanners to free bandwidth',
        correct: false,
        feedback: 'Never take ER Radiology modalities offline! Fix the misconfigured Cardiology port (104 -> 11112) directly.',
      },
    ],
    diagnosticSteps: [
      'Test C-ECHO from CARD_CATH_01 to CPACS_CORE on Port 11112',
      'Inspect Cath Lab destination port & DICOM Structured Report (SR) toggle',
      'Switch port to 11112, enable SR export, and resend 28 XA cine runs',
    ],
    diagActionLabel: '1. Inspect CPACS Port & SR Config',
    diagLogs: [
      { tag: 'ADMIN', msg: 'Checking CARD_CATH_01 destination table -> Currently pointed at 10.42.8.105:104 ...' },
      { tag: 'ALERT', msg: 'CPACS_CORE connection refused on Port 104 (Cardiology listener runs on Port 11112).' },
      { tag: 'ADMIN', msg: 'Detected DICOM SR (Structured Report) export toggle disabled after cart reboot.' },
    ],
    fixActionLabel: '2. Switch to Port 11112, Enable SR & Push Cine',
    fixLogs: [
      { tag: 'ADMIN', msg: 'Updated CARD_CATH_01 target -> CPACS_CORE (10.42.8.105:11112) + DICOM SR ON' },
      { tag: 'CPACS', msg: 'C-ECHO CARD_CATH_01 -> CPACS_CORE:11112 [0x0000 SUCCESS · 9ms]' },
      { tag: 'CPACS', msg: 'Transmitted 28 XA Cine Runs + DICOM SR (LVEF 60%) -> CPACS & Epic Cupid' },
    ],
  },
];
