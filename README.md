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
- **🔌 Real Orthanc DICOM Server Integration (`orthancClient.js` + `docker-compose.yml`):** Connects via real `fetch()` REST API calls (`GET /system`, `GET /studies?expand`, `POST /instances`, `POST /modalities/{id}/echo`) to a live Orthanc DICOM server—with seamless Simulation Mode fallback on GitHub Pages.
- **🔐 User Access (Active Directory / RBAC) & HIPAA VIP Audits:** Provision/deprovision AD-synced clinical roles with least-privilege permissions, disable stale terminated accounts, investigate unauthorized VIP chart access ("Break-the-Glass"), lock offending accounts, and export real CSV HIPAA audit reports.
- **🚨 Full 4-Phase 2:00 AM PACS Downtime & Disaster Recovery (DR) Simulator:** Practice declaring Code Gray, local scanner buffering, Cloud VNA read-only continuity, STAT-first controlled backfill, 100% study-count parity verification, and RTO/RPO architecture.
- **8 Guided Day-1 PACS Admin Shift Missions** with `localStorage` progress persistence.
- **Studies & Worklist + Study Split**, **Exception Queue Reconciliation** (2-identifier safety), **Modalities & AE Registry**, **HL7 v2 & MWL Engine**, **Hanging Protocols + GSDF/Cache QA**, **Windows DCMTK/SQL Shell** (`netstat`, `ipconfig`, `echoscu`, `findscu`, `storescu`, `dcmdump`, `hl7parse`, `sql`), **15-Question Scored Readiness Exam**, and **Plain-English Process Docs & Visuals**.

## Run Locally (With Optional Real Orthanc DICOM Server)

```bash
npm install
npm run dev
```

To connect a **real Orthanc DICOM Server** locally (zero CORS config needed—Vite proxies `/orthanc` → `http://localhost:8042`):
```bash
docker compose up -d
```
Then open `http://localhost:5173/admin.html` and click **`🔌 Orthanc: Simulated`** → **`⚡ Connect & Sync Studies`**.

## Production Build

```bash
npm run build
```
