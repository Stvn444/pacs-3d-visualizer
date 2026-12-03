# Enterprise PACS / RIS / CPACS 3D Visualizer & Windows Admin Console

An interactive **Three.js 3D enterprise medical imaging architecture visualizer** unified with a **Windows 11 Enterprise PACS Administrator Console simulator**—built by **Steven Alvarado** (A.S. in Information Technology, College of the Desert) to demonstrate hands-on **PACS Administrator I** readiness across **Radiology (RIS/PACS)** and **Cardiology (CPACS)**.

## Two Integrated Modules in One Website

### 1. Interactive 3D Hospital Imaging Architecture (`index.html`)
- **Custom 3D Medical Hardware:** CT Scanner, 3T MRI, Digital X-Ray, Cardiology Cath Lab / Echo (CPACS with live scrolling ECG), EHR / RIS & Cardiology IS (Epic Radiant / Cupid modeled), HL7 Interface Engine & Modality Worklist (MWL) Broker, Enterprise PACS / Cloud VNA Archive, and a 3-Monitor Diagnostic Reading Workstation.
- **Interactive Learning Track:** Plain-English analogies, 6-stage Study Lifecycle with 3D spotlight focus, live `Test Failure in 3D` preview, clickable HL7/DICOM protocol decoder, 10-second stage quizzes, and a searchable 10-term Glossary.
- **Troubleshoot Lab:** Realistic Help Desk tickets with 3-choice clinical triage, visual Config/Header Diffs, and live 3D network remediation.
- **Client-Side DICOM Part-10 Binary Tag Inspector:** Drag-and-drop any anonymized `.dcm` file (zero upload, HIPAA-safe) or browse built-in clinical studies to inspect real `(Group,Element)` DICOM metadata tags.
- **2x2 Diagnostic Reading Workstation & 60s Guided Demo:** Interactive WW/WL contrast/brightness windowing, Invert, 10cm Calibration Ruler, Hanging Protocols, Exam Filters, and HL7 `ORU^R01` report signing.

### 2. Windows Enterprise PACS Admin Console Simulator (`admin.html`)
- **6 Guided Day-1 PACS Admin Shift Missions** with `localStorage` progress persistence.
- **Studies & Worklist + Study Split:** Search Radiology & CPACS exams, trigger VNA prior prefetches, push `C-STORE`, open Diagnostic Viewer, and perform interactive **Study Splits** onto secondary RIS Accession #s.
- **Exception Queue Reconciliation:** Reconcile quarantined exams against live RIS orders with built-in 2-identifier (Name + DOB) patient safety verification.
- **Modalities & AE Title Registry:** Fix misconfigured AE Titles (`PACS_PRO` → `PACS_PROD`), onboard new modalities (`AE Title`, `IP`, `Port 104 / 11112`), and test live `C-ECHO`.
- **HL7 v2 & MWL Engine:** Inspect raw `MSH`/`PID`/`ORC`/`OBR`/`OBX` segments and restart stalled MLLP channels.
- **Reading Room & Hanging Protocols:** Configure wildcard Series Description rules, VNA prior prefetch windows, Dictation Context Sync, Clear Local Cache, and DICOM GSDF calibration checks.
- **Windows PowerShell / DCMTK & SQL Shell:** Run live `ping`, `echoscu`, `findscu -mwl`, `storescu`, `hl7status`, and `sql` queries against the live simulator database.
- **2:00 AM On-Call Pager Drill & 12-Question Scored Readiness Exam** + **Plain-English Process Docs & Visuals**.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` (click **Admin Console** in the top bar to switch to `/admin.html`).

## Production Build

```bash
npm run build
```
