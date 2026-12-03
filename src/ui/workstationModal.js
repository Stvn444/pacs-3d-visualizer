const PROTOCOLS = {
  'ct-chest': {
    labels: [
      { tl: 'AXIAL CT · 1.25mm', tr: 'ACC-88412 · STAT', br: 'IMG 142/312' },
      { tl: 'CORONAL MPR', tr: 'CURRENT EXAM', br: 'SLICE 64/180' },
      { tl: 'SAGITTAL MPR', tr: 'CURRENT EXAM', br: 'SLICE 71/180' },
      { tl: 'PRIOR COMPARISON (VNA PREFETCH)', tr: '2025-11-14 · PRIOR', br: 'LINKED SCROLL' },
    ],
    dictation: `EXAM: CT CHEST WITH CONTRAST (STAT)
TECHNIQUE: Helical axial acquisition with coronal/sagittal MPR; compared to prior study auto-prefetched from Enterprise VNA.
FINDINGS: Lungs are clear without acute consolidation or pneumothorax. No central pulmonary embolism identified. Heart size within normal limits.
IMPRESSION: No acute cardiopulmonary abnormality.`,
    reportTag: 'ORU^R01 [ACC-88412 | CT CHEST W/ CONTRAST] Signed -> EHR/RIS (Radiant)',
  },
  'mri-brain': {
    labels: [
      { tl: 'AXIAL T1 +C', tr: 'ACC-88459 · NEURO', br: 'SE 4 · IMG 18/32' },
      { tl: 'AXIAL T2 FLAIR', tr: 'CURRENT EXAM', br: 'SE 6 · IMG 18/32' },
      { tl: 'AXIAL DWI b1000', tr: 'CURRENT EXAM', br: 'SE 8 · IMG 18/32' },
      { tl: 'CORONAL T1 PRIOR (VNA)', tr: '2025-08-02 · PRIOR', br: 'LINKED SCROLL' },
    ],
    dictation: `EXAM: MRI BRAIN WITH AND WITHOUT CONTRAST
TECHNIQUE: Multiplanar T1, T2, FLAIR, and DWI sequences obtained on 3T suite (MR_3T_02); compared to 2025-08-02 prior.
FINDINGS: No acute restricted diffusion on DWI. Ventricles and sulci normal in caliber. No abnormal parenchymal or leptomeningeal enhancement.
IMPRESSION: Normal MRI of the brain; no acute infarct or mass.`,
    reportTag: 'ORU^R01 [ACC-88459 | MRI BRAIN W/WO] Signed -> EHR/RIS (Radiant)',
  },
  'cardiac-cath': {
    labels: [
      { tl: 'XA CORONARY ANGIO · LAO 40', tr: 'ACC-91024 · CPACS', br: 'CINE 15 FPS' },
      { tl: 'XA CORONARY ANGIO · RAO 30', tr: 'CARDIOLOGY CINE', br: 'FRAME 44/90' },
      { tl: 'ECHO PLAX · 2D DOPPLER', tr: 'CARD_ECHO_02', br: 'EF 60% (SR)' },
      { tl: 'HEMODYNAMIC WAVEFORM · ECG', tr: 'DICOM SR LINKED', br: 'HR 72 · BP 118/74' },
    ],
    dictation: `EXAM: LEFT HEART CATHETERIZATION & CORONARY ANGIOGRAPHY (CPACS)
TECHNIQUE: Multi-frame XA cine loops and DICOM Structured Report hemodynamics imported from CARD_CATH_01.
FINDINGS: Left main normal. LAD, LCx, and RCA patent without hemodynamically significant stenosis. LVEF 60% by echo/ventriculography.
IMPRESSION: Normal coronary angiography and preserved left ventricular systolic function.`,
    reportTag: 'ORU^R01 [ACC-91024 | LEFT HEART CATH] Signed -> Cardiology IS (Cupid)',
  },
};

export function initWorkstationModal({ onSignReport, onFilterChange }) {
  const modal = document.getElementById('workstation-modal');
  const openBtn = document.getElementById('btn-open-workstation');
  const closeBtn = document.getElementById('btn-close-workstation');
  const protocolSelect = document.getElementById('ws-protocol-select');
  const filterSelect = document.getElementById('ws-filter-select');
  const sliderWW = document.getElementById('slider-ww');
  const sliderWL = document.getElementById('slider-wl');
  const sliderSlice = document.getElementById('slider-slice');
  const valWW = document.getElementById('val-ww');
  const valWL = document.getElementById('val-wl');
  const valSlice = document.getElementById('val-slice');
  const dictationEl = document.getElementById('ws-dictation-text');
  const signBtn = document.getElementById('btn-sign-report');
  const signStatus = document.getElementById('ws-sign-status');
  const invertBtn = document.getElementById('btn-ws-invert');
  const rulerBtn = document.getElementById('btn-ws-ruler');
  const resetBtn = document.getElementById('btn-ws-reset');

  const canvases = [0, 1, 2, 3].map((i) => document.getElementById(`vp-canvas-${i}`));

  const state = {
    protocol: 'ct-chest',
    ww: 400,
    wl: 40,
    slice: 50,
    cinePhase: 0,
    invert: false,
    showRuler: true,
    open: false,
  };

  function open(protocolOverride = null) {
    if (protocolOverride && PROTOCOLS[protocolOverride]) {
      state.protocol = protocolOverride;
      protocolSelect.value = protocolOverride;
    }
    state.open = true;
    modal.classList.remove('hidden');
    applyProtocolText();
    renderAll();
  }

  function close() {
    state.open = false;
    modal.classList.add('hidden');
  }

  function applyProtocolText() {
    const cfg = PROTOCOLS[state.protocol];
    dictationEl.textContent = cfg.dictation;
    cfg.labels.forEach((lbl, idx) => {
      document.getElementById(`vp${idx}-tl`).textContent = lbl.tl;
      document.getElementById(`vp${idx}-tr`).textContent = lbl.tr;
      document.getElementById(`vp${idx}-br`).textContent = lbl.br;
    });
    signStatus.textContent = 'Ready to finalize report and transmit HL7 ORU^R01 to EHR.';
    signStatus.style.color = '';
  }

  function mapTone(baseVal) {
    // Window Width & Level contrast/brightness mapping + optional clinical grayscale invert
    const contrast = 420 / Math.max(state.ww, 60);
    const shift = (40 - state.wl) * 0.16;
    let v = Math.round(Math.max(0, Math.min(255, (baseVal - 128) * contrast + 128 + shift)));
    if (state.invert) v = 255 - v;
    return `rgb(${v},${v},${v})`;
  }

  function drawViewport(canvas, index) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const s = (state.slice - 50) / 50; // -1 to 1

    ctx.fillStyle = state.invert ? '#e2e8f0' : '#020409';
    ctx.fillRect(0, 0, w, h);

    // Optional crosshair & right-edge 10cm mm calibration ruler
    if (state.showRuler) {
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, h - 12);
      ctx.moveTo(12, cy);
      ctx.lineTo(w - 12, cy);
      ctx.stroke();

      // Right-edge calibration scale ticks (10 cm)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      const rx = w - 12;
      ctx.beginPath();
      ctx.moveTo(rx, cy - 50);
      ctx.lineTo(rx, cy + 50);
      for (let t = -50; t <= 50; t += 10) {
        const tickLen = t % 50 === 0 ? 7 : 4;
        ctx.moveTo(rx - tickLen, cy + t);
        ctx.lineTo(rx, cy + t);
      }
      ctx.stroke();
    }

    if (state.protocol === 'ct-chest') {
      const rx = (index === 0 || index === 3 ? 92 : 76) - Math.abs(s) * 10;
      const ry = (index === 0 || index === 3 ? 72 : 84) - Math.abs(s) * 8;
      // Thorax outer body contour
      ctx.fillStyle = mapTone(125);
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ribcage bright ring
      ctx.strokeStyle = mapTone(225);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, rx - 10, ry - 10, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Lungs (dark air-filled cavities)
      ctx.fillStyle = mapTone(22);
      const lungScale = 1 - Math.abs(s) * 0.22;
      if (index === 0 || index === 3) {
        ctx.beginPath();
        ctx.ellipse(cx - 32, cy - 2, 26 * lungScale, 42 * lungScale, -0.14, 0, Math.PI * 2);
        ctx.ellipse(cx + 32, cy - 2, 26 * lungScale, 42 * lungScale, 0.14, 0, Math.PI * 2);
        ctx.fill();
        // Heart mediastinum
        ctx.fillStyle = mapTone(150);
        ctx.beginPath();
        ctx.ellipse(cx + 8, cy - 12 + s * 6, 20, 24, 0.2, 0, Math.PI * 2);
        ctx.fill();
        // Spine
        ctx.fillStyle = mapTone(242);
        ctx.beginPath();
        ctx.arc(cx, cy + 36, 11, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Coronal / Sagittal lungs
        ctx.beginPath();
        ctx.ellipse(cx - 24, cy - 8, 22 * lungScale, 52 * lungScale, 0.05, 0, Math.PI * 2);
        ctx.ellipse(cx + 24, cy - 8, 22 * lungScale, 52 * lungScale, -0.05, 0, Math.PI * 2);
        ctx.fill();
        // Trachea
        ctx.fillStyle = mapTone(18);
        ctx.fillRect(cx - 5, cy - 66, 10, 44);
        // Diaphragm dome
        ctx.fillStyle = mapTone(135);
        ctx.beginPath();
        ctx.ellipse(cx, cy + 52, 62, 22, 0, Math.PI, Math.PI * 2);
        ctx.fill();
      }
    } else if (state.protocol === 'mri-brain') {
      const scale = 1 - Math.abs(s) * 0.18;
      // Skull
      ctx.strokeStyle = mapTone(index === 1 ? 190 : 215);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 68 * scale, 84 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Brain parenchyma
      ctx.fillStyle = mapTone(index === 2 ? 95 : 148);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 61 * scale, 76 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      // White/grey matter internal folds
      ctx.strokeStyle = mapTone(index === 1 ? 215 : 85);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(cx - 22 * scale, cy, 24 * scale, 48 * scale, -0.08, 0, Math.PI * 2);
      ctx.ellipse(cx + 22 * scale, cy, 24 * scale, 48 * scale, 0.08, 0, Math.PI * 2);
      ctx.stroke();

      // Ventricles butterfly
      ctx.fillStyle = mapTone(index === 1 ? 30 : 220);
      ctx.beginPath();
      ctx.ellipse(cx - 10 * scale, cy - 4 + s * 8, 6 * scale, 18 * scale, 0.25, 0, Math.PI * 2);
      ctx.ellipse(cx + 10 * scale, cy - 4 + s * 8, 6 * scale, 18 * scale, -0.25, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Cardiology Cath / Echo / Hemodynamics
      const pulse = Math.sin(state.cinePhase * 3.5);
      if (index < 2) {
        // Coronary Angiogram vessel tree
        ctx.fillStyle = mapTone(165);
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath();
        ctx.arc(cx, cy, 108, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = mapTone(22);
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 12, 34);
        ctx.quadraticCurveTo(cx + 10 + pulse * 6, cy - 10, cx + 44 + pulse * 4, cy + 72);
        ctx.moveTo(cx + 4 + pulse * 4, cy - 16);
        ctx.quadraticCurveTo(cx - 42, cy + 16, cx - 54 + pulse * 3, cy + 68);
        ctx.moveTo(cx + 18 + pulse * 4, cy + 12);
        ctx.lineTo(cx + 68, cy + 30 + pulse * 4);
        ctx.stroke();
      } else if (index === 2) {
        // Echocardiogram ultrasound sector cone
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx, 26);
        ctx.arc(cx, 26, 185, Math.PI * 0.28, Math.PI * 0.72);
        ctx.closePath();
        ctx.fillStyle = mapTone(68);
        ctx.fill();
        ctx.clip();

        // Pulsing left ventricle chamber
        ctx.fillStyle = '#040811';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 18, 34 + pulse * 8, 24 + pulse * 6, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = mapTone(205);
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
      } else {
        // Hemodynamic ECG + Aortic Pressure Waveform
        ctx.strokeStyle = 'rgba(167,139,250,0.18)';
        for (let gx = 0; gx < w; gx += 24) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 0; x < w; x += 2) {
          const p = (x + Math.floor(state.cinePhase * 45)) % 80;
          let y = 92;
          if (p > 22 && p < 28) y = 84;
          else if (p >= 32 && p < 36) y = 104;
          else if (p >= 36 && p < 40) y = 44;
          else if (p >= 40 && p < 44) y = 108;
          else if (p >= 52 && p < 62) y = 76;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Arterial pressure trace
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 0; x < w; x += 2) {
          const p = ((x + Math.floor(state.cinePhase * 45)) % 80) / 80;
          const y = 178 - Math.sin(p * Math.PI) * 38 - Math.sin(p * Math.PI * 2) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    const blEl = document.getElementById(`vp${index}-bl`);
    if (blEl && index < 3) {
      blEl.textContent = `WW: ${state.ww} · WL: ${state.wl}`;
    }
  }

  function renderAll() {
    canvases.forEach((c, idx) => drawViewport(c, idx));
  }

  // Smooth animation loop when modal is open (for cardiology cine & smooth updates)
  function tick() {
    requestAnimationFrame(tick);
    if (state.open && state.protocol === 'cardiac-cath') {
      state.cinePhase += 0.03;
      renderAll();
    }
  }
  tick();

  // Event wiring
  openBtn.addEventListener('click', () => open());
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  protocolSelect.addEventListener('change', () => {
    state.protocol = protocolSelect.value;
    applyProtocolText();
    renderAll();
  });

  filterSelect.addEventListener('change', () => {
    const val = filterSelect.value;
    if (val === 'cardiology') {
      state.protocol = 'cardiac-cath';
      protocolSelect.value = 'cardiac-cath';
    } else if (val === 'all-rad') {
      state.protocol = 'mri-brain';
      protocolSelect.value = 'mri-brain';
    } else {
      state.protocol = 'ct-chest';
      protocolSelect.value = 'ct-chest';
    }
    applyProtocolText();
    renderAll();
    if (onFilterChange) {
      onFilterChange(filterSelect.options[filterSelect.selectedIndex].text);
    }
  });

  sliderWW.addEventListener('input', () => {
    state.ww = Number(sliderWW.value);
    valWW.textContent = state.ww;
    renderAll();
  });

  sliderWL.addEventListener('input', () => {
    state.wl = Number(sliderWL.value);
    valWL.textContent = state.wl;
    renderAll();
  });

  sliderSlice.addEventListener('input', () => {
    state.slice = Number(sliderSlice.value);
    valSlice.textContent = `${state.slice}%`;
    renderAll();
  });

  document.querySelectorAll('.ws-preset-row .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ww = Number(btn.dataset.ww);
      state.wl = Number(btn.dataset.wl);
      sliderWW.value = state.ww;
      sliderWL.value = state.wl;
      valWW.textContent = state.ww;
      valWL.textContent = state.wl;
      renderAll();
    });
  });

  if (invertBtn) {
    invertBtn.addEventListener('click', () => {
      state.invert = !state.invert;
      invertBtn.classList.toggle('active', state.invert);
      renderAll();
    });
  }

  if (rulerBtn) {
    rulerBtn.addEventListener('click', () => {
      state.showRuler = !state.showRuler;
      rulerBtn.classList.toggle('active', state.showRuler);
      renderAll();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.ww = 400;
      state.wl = 40;
      state.slice = 50;
      state.invert = false;
      state.showRuler = true;
      sliderWW.value = 400;
      sliderWL.value = 40;
      sliderSlice.value = 50;
      valWW.textContent = '400';
      valWL.textContent = '40';
      valSlice.textContent = '50%';
      invertBtn?.classList.remove('active');
      rulerBtn?.classList.add('active');
      renderAll();
    });
  }

  signBtn.addEventListener('click', () => {
    const cfg = PROTOCOLS[state.protocol];
    signStatus.textContent = '✓ Finalized! HL7 ORU^R01 packet transmitted to EHR/RIS in 3D scene.';
    signStatus.style.color = '#34d399';
    if (onSignReport) {
      onSignReport(cfg.reportTag);
    }
  });

  return { open, close };
}
