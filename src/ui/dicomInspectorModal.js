// Lightweight, 100% Client-Side DICOM Part-10 Header Inspector (HIPAA-safe, zero upload)
// Supports real .dcm binary files (Explicit VR Little Endian) + 3 built-in clinical study headers.

const KNOWN_TAGS = {
  '(0002,0010)': { name: 'TransferSyntaxUID', role: 'Defines compression & byte encoding (e.g., Explicit VR Little Endian / JPEG2000).' },
  '(0008,0018)': { name: 'SOPInstanceUID', role: 'Globally unique ID for this exact image slice or frame.' },
  '(0008,0020)': { name: 'StudyDate', role: 'Date the exam was acquired (YYYYMMDD); used for sorting priors.' },
  '(0008,0030)': { name: 'StudyTime', role: 'Time of acquisition; critical for STAT ER turnaround tracking.' },
  '(0008,0050)': { name: 'AccessionNumber', role: 'PRIMARY KEY linking DICOM images to the RIS/EHR order. Mismatches land in Exception Queue!' },
  '(0008,0060)': { name: 'Modality', role: 'Scanner type (CT, MR, DX, XA, US); drives routing, Exam Filters & CPACS rules.' },
  '(0008,0070)': { name: 'Manufacturer', role: 'Imaging hardware vendor (Philips, GE, Siemens, Canon).' },
  '(0008,0080)': { name: 'InstitutionName', role: 'Hospital or outpatient imaging center name.' },
  '(0008,1030)': { name: 'StudyDescription', role: 'Human-readable exam name (e.g., CT HEAD WO CONTRAST); used for prior matching.' },
  '(0008,103E)': { name: 'SeriesDescription', role: 'Sequence/reconstruction label (e.g., AXIAL 1.25MM / FLAIR); drives Hanging Protocols!' },
  '(0010,0010)': { name: 'PatientName', role: 'Patient name in HL7/DICOM format (LAST^FIRST); populated via MWL.' },
  '(0010,0020)': { name: 'PatientID (MRN)', role: 'Hospital Medical Record Number; must match EHR/RIS to link priors.' },
  '(0010,0030)': { name: 'PatientBirthDate', role: 'Second patient identifier verified before merging Exception Queue studies.' },
  '(0010,0040)': { name: 'PatientSex', role: 'Demographic metadata synced from HL7 ADT/ORM.' },
  '(0018,0015)': { name: 'BodyPartExamined', role: 'Anatomical region (HEAD, CHEST, HEART); key trigger for VNA prior-prefetch rules.' },
  '(0018,0050)': { name: 'SliceThickness', role: 'Slice thickness in mm (e.g., 1.25mm thin slices for MPR reconstruction).' },
  '(0020,000D)': { name: 'StudyInstanceUID', role: 'Unique ID grouping all series of one exam together inside PACS/VNA.' },
  '(0020,000E)': { name: 'SeriesInstanceUID', role: 'Unique ID grouping all slices of one image series.' },
  '(0020,0011)': { name: 'SeriesNumber', role: 'Order in which the series was acquired on the modality.' },
  '(0028,0008)': { name: 'NumberOfFrames', role: 'Multi-frame count for Cardiology XA/Echo cine loops (>1 = video cine).' },
  '(0028,0010)': { name: 'Rows', role: 'Image pixel matrix height (e.g., 512 px for CT).' },
  '(0028,0011)': { name: 'Columns', role: 'Image pixel matrix width (e.g., 512 px for CT).' },
  '(0028,1050)': { name: 'WindowCenter (WL)', role: 'Default brightness level (Window Level) sent by scanner for initial display.' },
  '(0028,1051)': { name: 'WindowWidth (WW)', role: 'Default contrast range (Window Width) sent by scanner.' },
};

const SAMPLE_STUDIES = {
  ct: {
    label: 'Sample: STAT CT Head (CT_ER_01)',
    rows: [
      { tag: '(0008,0050)', vr: 'SH', value: 'ACC-88412' },
      { tag: '(0010,0020)', vr: 'LO', value: 'MRN-492018' },
      { tag: '(0010,0010)', vr: 'PN', value: 'DOE^JANE' },
      { tag: '(0010,0030)', vr: 'DA', value: '19680412' },
      { tag: '(0008,0060)', vr: 'CS', value: 'CT' },
      { tag: '(0008,0080)', vr: 'LO', value: 'EISENHOWER MEDICAL CENTER (SIMULATED)' },
      { tag: '(0008,0070)', vr: 'LO', value: 'Philips Medical Systems' },
      { tag: '(0008,1030)', vr: 'LO', value: 'CT HEAD WO CONTRAST STAT' },
      { tag: '(0008,103E)', vr: 'LO', value: 'AXIAL BRAIN 1.25MM STD' },
      { tag: '(0018,0015)', vr: 'CS', value: 'HEAD' },
      { tag: '(0018,0050)', vr: 'DS', value: '1.25' },
      { tag: '(0020,000D)', vr: 'UI', value: '1.2.840.113619.2.55.3.283116.88412' },
      { tag: '(0028,0010)', vr: 'US', value: '512' },
      { tag: '(0028,0011)', vr: 'US', value: '512' },
      { tag: '(0028,1050)', vr: 'DS', value: '40' },
      { tag: '(0028,1051)', vr: 'DS', value: '80' },
    ],
  },
  mri: {
    label: 'Sample: 3T MRI Brain (MR_3T_02)',
    rows: [
      { tag: '(0008,0050)', vr: 'SH', value: 'ACC-88459' },
      { tag: '(0010,0020)', vr: 'LO', value: 'MRN-310844' },
      { tag: '(0010,0010)', vr: 'PN', value: 'RAMIREZ^CARLOS' },
      { tag: '(0008,0060)', vr: 'CS', value: 'MR' },
      { tag: '(0008,1030)', vr: 'LO', value: 'MRI BRAIN W AND WO CONTRAST' },
      { tag: '(0008,103E)', vr: 'LO', value: 'AX T2 FLAIR FS' },
      { tag: '(0018,0015)', vr: 'CS', value: 'BRAIN' },
      { tag: '(0018,0050)', vr: 'DS', value: '4.0' },
      { tag: '(0020,000D)', vr: 'UI', value: '1.2.840.113619.2.41.9.104882.88459' },
      { tag: '(0028,0010)', vr: 'US', value: '256' },
      { tag: '(0028,0011)', vr: 'US', value: '256' },
    ],
  },
  cpacs: {
    label: 'Sample: Cardiology Cath XA Cine (CARD_CATH_01)',
    rows: [
      { tag: '(0008,0050)', vr: 'SH', value: 'ACC-91024' },
      { tag: '(0010,0020)', vr: 'LO', value: 'MRN-775210' },
      { tag: '(0010,0010)', vr: 'PN', value: 'PATEL^ANITA' },
      { tag: '(0008,0060)', vr: 'CS', value: 'XA' },
      { tag: '(0008,1030)', vr: 'LO', value: 'LEFT HEART CATHETERIZATION' },
      { tag: '(0008,103E)', vr: 'LO', value: 'CORONARY ANGIO LAO 40 CINE 15FPS' },
      { tag: '(0018,0015)', vr: 'CS', value: 'HEART' },
      { tag: '(0028,0008)', vr: 'IS', value: '90' },
      { tag: '(0020,000D)', vr: 'UI', value: '1.2.840.113619.2.88.5.91024.101' },
      { tag: '(0028,0010)', vr: 'US', value: '1024' },
      { tag: '(0028,0011)', vr: 'US', value: '1024' },
    ],
  },
};

const LONG_VRS = new Set(['OB', 'OD', 'OF', 'OL', 'OW', 'SQ', 'UC', 'UN', 'UR', 'UT']);
const TEXT_VRS = new Set(['AE', 'AS', 'CS', 'DA', 'DS', 'DT', 'IS', 'LO', 'LT', 'PN', 'SH', 'ST', 'TM', 'UC', 'UI', 'UR', 'UT']);

function hex4(n) {
  return n.toString(16).toUpperCase().padStart(4, '0');
}

function skipUndefinedLengthSequence(view, startOffset, byteLength) {
  // Scan cleanly for Sequence Delimitation Item (FFFE,E0DD) while tracking nested undefined sequences
  let pos = startOffset;
  let depth = 1;
  while (pos + 8 <= byteLength && depth > 0) {
    const g = view.getUint16(pos, true);
    const e = view.getUint16(pos + 2, true);
    if (g === 0xfffe && e === 0xe0dd) {
      depth--;
      pos += 8;
      continue;
    }
    if (g === 0xfffe && (e === 0xe000 || e === 0xe00d)) {
      const itemLen = view.getUint32(pos + 4, true);
      pos += 8;
      if (e === 0xe000 && itemLen !== 0xffffffff && pos + itemLen <= byteLength) {
        pos += itemLen;
      }
      continue;
    }
    pos += 2;
  }
  return pos;
}

export function parseDicomPart10(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const bytes = new Uint8Array(arrayBuffer);
  if (bytes.length < 132) {
    throw new Error('File is too small to be a valid DICOM Part-10 file.');
  }
  const magic = String.fromCharCode(bytes[128], bytes[129], bytes[130], bytes[131]);
  if (magic !== 'DICM') {
    throw new Error('Missing "DICM" Part-10 preamble magic bytes at offset 128.');
  }

  const decoder = new TextDecoder('utf-8');
  let offset = 132;
  const rows = [];
  let safety = 0;

  while (offset + 8 <= bytes.length && safety < 800) {
    safety++;
    const group = view.getUint16(offset, true);
    const elem = view.getUint16(offset + 2, true);
    const tagStr = `(${hex4(group)},${hex4(elem)})`;

    // Stop before PixelData (7FE0,0010)
    if (group === 0x7fe0 && elem === 0x0010) break;

    // Skip stray item delimiters cleanly
    if (group === 0xfffe) {
      offset += 8;
      continue;
    }

    const vrCandidate = String.fromCharCode(bytes[offset + 4], bytes[offset + 5]);
    const isExplicitVR = /^[A-Z]{2}$/.test(vrCandidate);

    let vr = 'UN';
    let length = 0;
    let valStart = 0;

    if (isExplicitVR) {
      vr = vrCandidate;
      if (LONG_VRS.has(vr)) {
        if (offset + 12 > bytes.length) break;
        length = view.getUint32(offset + 8, true);
        valStart = offset + 12;
      } else {
        length = view.getUint16(offset + 6, true);
        valStart = offset + 8;
      }
    } else {
      // Implicit VR Little Endian fallback
      length = view.getUint32(offset + 4, true);
      valStart = offset + 8;
    }

    // Handle undefined-length sequences (SQ) gracefully instead of stopping early
    if (length === 0xffffffff) {
      if (KNOWN_TAGS[tagStr]) {
        rows.push({ tag: tagStr, vr, value: '[Nested DICOM Sequence]' });
      }
      offset = skipUndefinedLengthSequence(view, valStart, bytes.length);
      continue;
    }

    if (valStart + length > bytes.length) {
      break;
    }

    let value = '';
    if (TEXT_VRS.has(vr) || (!isExplicitVR && KNOWN_TAGS[tagStr])) {
      value = decoder
        .decode(bytes.subarray(valStart, valStart + Math.min(length, 160)))
        .replace(/\0/g, '')
        .trim();
    } else if (vr === 'US' && length >= 2) {
      value = String(view.getUint16(valStart, true));
    } else if (vr === 'SS' && length >= 2) {
      value = String(view.getInt16(valStart, true));
    } else if (vr === 'UL' && length >= 4) {
      value = String(view.getUint32(valStart, true));
    } else if (vr === 'SL' && length >= 4) {
      value = String(view.getInt32(valStart, true));
    } else if (vr === 'FL' && length >= 4) {
      value = view.getFloat32(valStart, true).toFixed(2);
    } else if (vr === 'FD' && length >= 8) {
      value = view.getFloat64(valStart, true).toFixed(2);
    } else {
      value = `[Binary ${vr}, ${length} bytes]`;
    }

    if (KNOWN_TAGS[tagStr] || (value && !value.startsWith('[Binary'))) {
      rows.push({ tag: tagStr, vr, value: value || '(empty)' });
    }

    offset = valStart + length;
  }

  return rows;
}

export function initDicomInspectorModal({ onLog }) {
  const modal = document.getElementById('dicom-modal');
  const openBtn = document.getElementById('btn-open-dicom');
  const closeBtn = document.getElementById('btn-close-dicom');
  const dropZone = document.getElementById('dicom-dropzone');
  const fileInput = document.getElementById('dicom-file-input');
  const searchInput = document.getElementById('dicom-search');
  const tableBody = document.getElementById('dicom-table-body');
  const sourceLabel = document.getElementById('dicom-source-label');

  let currentRows = SAMPLE_STUDIES.ct.rows;

  function renderTable() {
    const q = (searchInput.value || '').toLowerCase().trim();
    const filtered = currentRows.filter((r) => {
      const meta = KNOWN_TAGS[r.tag];
      const hay = `${r.tag} ${meta?.name || ''} ${r.value} ${meta?.role || ''}`.toLowerCase();
      return !q || hay.includes(q);
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4" class="muted-hint" style="padding:14px;">No matching DICOM tags found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered
      .map((r) => {
        const meta = KNOWN_TAGS[r.tag] || { name: 'Standard / Private Tag', role: 'DICOM metadata attribute.' };
        const isKey = r.tag === '(0008,0050)' || r.tag === '(0010,0020)' || r.tag === '(0008,103E)';
        return `
          <tr class="${isKey ? 'key-tag-row' : ''}">
            <td class="mono cyan">${r.tag}</td>
            <td class="mono">${meta.name}</td>
            <td class="mono val-cell">${r.value}</td>
            <td class="role-cell">${meta.role}</td>
          </tr>`;
      })
      .join('');
  }

  function loadSample(key) {
    const sample = SAMPLE_STUDIES[key];
    if (!sample) return;
    currentRows = sample.rows;
    sourceLabel.textContent = sample.label;
    renderTable();
    if (onLog) onLog('DICOM', `Loaded ${sample.label} into DICOM Tag Inspector (${sample.rows.length} key tags).`);
  }

  async function handleFile(file) {
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const parsed = parseDicomPart10(buf);
      if (parsed.length === 0) {
        throw new Error('Parsed 0 readable header tags.');
      }
      currentRows = parsed;
      sourceLabel.textContent = `Parsed Local File: ${file.name} (${parsed.length} tags · 100% Client-Side)`;
      renderTable();
      if (onLog) onLog('DICOM', `Parsed real DICOM Part-10 file "${file.name}" client-side (${parsed.length} metadata tags).`);
    } catch (err) {
      sourceLabel.textContent = `Parse Error: ${err.message}`;
      if (onLog) onLog('ALERT', `DICOM parse error on "${file.name}": ${err.message}`);
    }
  }

  openBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    renderTable();
  });

  closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  searchInput.addEventListener('input', renderTable);

  document.querySelectorAll('.dicom-sample-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dicom-sample-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      loadSample(btn.dataset.sample);
    });
  });

  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });

  return {
    open: () => {
      modal.classList.remove('hidden');
      renderTable();
    },
    close: () => modal.classList.add('hidden'),
  };
}
