// Real Orthanc DICOM Server REST API Client (fetch-based)
// Works against local Vite proxy (/orthanc -> http://localhost:8042) OR any CORS-enabled Orthanc URL.

export class OrthancClient {
  constructor(baseUrl = '/orthanc') {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.connected = false;
    this.systemInfo = null;
  }

  setBaseUrl(url) {
    this.baseUrl = (url || '/orthanc').trim().replace(/\/+$/, '');
  }

  async request(path, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(`${this.baseUrl}${path}`, {
        ...options,
        signal: controller.signal,
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status}${text ? `: ${text.slice(0, 120)}` : ''}`);
      }
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) return await res.json();
      return await res.text();
    } finally {
      clearTimeout(timer);
    }
  }

  async connect() {
    const info = await this.request('/system');
    this.connected = true;
    this.systemInfo = info;
    return info;
  }

  async getStudiesExpanded() {
    const raw = await this.request('/studies?expand');
    if (!Array.isArray(raw)) return [];
    return raw.map((st) => {
      const main = st.MainDicomTags || {};
      const pat = st.PatientMainDicomTags || {};
      return {
        id: `ORTH-${st.ID}`,
        orthancId: st.ID,
        accession: main.AccessionNumber || 'NO-ACC',
        mrn: pat.PatientID || 'NO-MRN',
        patient: (pat.PatientName || 'ANONYMOUS').replace(/\^/g, ', '),
        dob: pat.PatientBirthDate || 'Unknown',
        sex: pat.PatientSex || 'U',
        modality: (st.RequestedTags?.ModalitiesInStudy || main.ModalitiesInStudy || 'CT').split('\\')[0],
        department: 'Live Orthanc DICOM',
        description: main.StudyDescription || 'ORTHANC LIVE DICOM STUDY',
        seriesDesc: `${(st.Series || []).length} DICOM Series (Live Server)`,
        images: (st.Series || []).length,
        priority: 'ROUTINE',
        status: 'UNREAD',
        aeSource: this.systemInfo?.DicomAet || 'ORTHANC',
        archive: `Live Orthanc v${this.systemInfo?.Version || ''}`,
        priors: 'Queried Live via REST API',
        studyTime: (main.StudyTime || 'LIVE').slice(0, 5),
        isLiveOrthanc: true,
      };
    });
  }

  async getModalities() {
    return await this.request('/modalities?expand');
  }

  async dicomEcho(modalityName) {
    // Triggers a REAL DICOM C-ECHO from Orthanc to the configured remote DICOM modality!
    const t0 = performance.now();
    await this.request(`/modalities/${encodeURIComponent(modalityName)}/echo`, { method: 'POST', body: '{}' });
    return Math.round(performance.now() - t0);
  }

  async uploadDicomFile(file) {
    // Uploads a real binary .dcm Part-10 file directly to Orthanc POST /instances!
    const buf = await file.arrayBuffer();
    return await this.request('/instances', {
      method: 'POST',
      headers: { 'Content-Type': 'application/dicom' },
      body: buf,
    });
  }
}
