import * as THREE from 'three';

function createScreenTexture(mode = 'ct') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#030812';
  ctx.fillRect(0, 0, 256, 256);

  if (mode === 'ct') {
    ctx.strokeStyle = 'rgba(34,211,238,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, 244, 244);

    const cx = 128;
    const cy = 128;
    const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 92);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.55, '#334155');
    grad.addColorStop(0.84, '#e2e8f0');
    grad.addColorStop(1, '#030812');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 88, 72, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#09111f';
    ctx.beginPath();
    ctx.ellipse(cx - 32, cy - 4, 24, 38, -0.15, 0, Math.PI * 2);
    ctx.ellipse(cx + 32, cy - 4, 24, 38, 0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx, cy + 32, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('CT AXIAL 1.25mm', 14, 26);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '12px monospace';
    ctx.fillText('WW:400 WL:40', 14, 240);
  } else if (mode === 'mri') {
    ctx.strokeStyle = 'rgba(56,189,248,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, 244, 244);

    const cx = 128;
    const cy = 128;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 84);
    grad.addColorStop(0, '#f1f5f9');
    grad.addColorStop(0.45, '#64748b');
    grad.addColorStop(0.75, '#94a3b8');
    grad.addColorStop(1, '#030812');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 66, 84, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 72);
    ctx.lineTo(cx, cy + 72);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('MR FLAIR + PRIOR', 14, 26);
    ctx.fillStyle = '#34d399';
    ctx.font = '12px monospace';
    ctx.fillText('2x2 HANGING PROT.', 14, 240);
  } else if (mode === 'epic') {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, 256, 40);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('EPIC RADIANT / CUPID', 14, 26);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('OUT: HL7 ORM^O01', 16, 74);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('IN : HL7 ORU^R01', 16, 102);

    ctx.fillStyle = '#1e293b';
    for (let r = 0; r < 4; r++) {
      ctx.fillRect(16, 122 + r * 28, 224, 18);
      ctx.fillStyle = r === 0 ? '#34d399' : '#64748b';
      ctx.fillRect(22, 127 + r * 28, r === 0 ? 150 : 120, 8);
      ctx.fillStyle = '#1e293b';
    }
  } else if (mode === 'ct-console') {
    ctx.fillStyle = '#061322';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, 256, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('MWL · CT_ER_01', 14, 23);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('> DOE, JANE (STAT)', 14, 72);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '12px monospace';
    ctx.fillText('ACC-88412 · HEAD CT', 14, 98);
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(14, 126, 228, 96);
    ctx.fillStyle = '#04121f';
    ctx.beginPath();
    ctx.arc(128, 174, 34, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Dictation / RIS Worklist Monitor
    ctx.fillStyle = '#0b1528';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, 256, 34);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('POWERSCRIBE · ORU', 12, 22);
    ctx.fillStyle = '#334155';
    for (let r = 0; r < 6; r++) {
      ctx.fillRect(14, 50 + r * 26, r % 2 === 0 ? 215 : 170, 12);
    }
    ctx.fillStyle = '#34d399';
    ctx.fillRect(14, 214, 120, 24);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('SIGN ORU^R01', 26, 230);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBadgeTexture(topText, bottomText, accentColor = '#22d3ee') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#061121';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 88);
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(topText, 128, 42);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 17px monospace';
  ctx.fillText(bottomText, 128, 72);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMaterials() {
  return {
    medicalWhite: new THREE.MeshStandardMaterial({
      color: 0xe2ecf8,
      roughness: 0.28,
      metalness: 0.16,
    }),
    slateDark: new THREE.MeshStandardMaterial({
      color: 0x16243d,
      roughness: 0.42,
      metalness: 0.48,
    }),
    chassis: new THREE.MeshStandardMaterial({
      color: 0x0e192e,
      roughness: 0.34,
      metalness: 0.65,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xb0c2d8,
      roughness: 0.18,
      metalness: 0.88,
    }),
    cushion: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.72,
      metalness: 0.08,
    }),
    holoPatient: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.42,
      roughness: 0.2,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    }),
    emeraldGlow: new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    violetGlow: new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0xa78bfa,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    amberGlow: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    }),
  };
}

function createBasePedestal(radius, accentHex) {
  const group = new THREE.Group();

  const plinthGeo = new THREE.CylinderGeometry(radius, radius * 1.07, 0.16, 40);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0b1526,
    roughness: 0.38,
    metalness: 0.65,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = 0.08;
  plinth.receiveShadow = true;
  group.add(plinth);

  const ringGeo = new THREE.RingGeometry(radius * 0.96, radius * 1.13, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78,
  });
  const statusRing = new THREE.Mesh(ringGeo, ringMat);
  statusRing.rotation.x = -Math.PI / 2;
  statusRing.position.y = 0.025;
  group.add(statusRing);

  return { group, statusRing, ringMat };
}

function createGantryShape(outerR, innerR) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function createHoloPatient(mat) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), mat);
  head.position.set(-0.52, 0.15, 0);
  g.add(head);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.52, 6, 12), mat);
  torso.rotation.z = Math.PI / 2;
  torso.position.set(-0.06, 0.15, 0);
  g.add(torso);

  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.44, 6, 10), mat);
  legs.rotation.z = Math.PI / 2;
  legs.position.set(0.46, 0.13, 0);
  g.add(legs);
  return g;
}

export function buildNodeModel(nodeConfig) {
  const m = createMaterials();
  const root = new THREE.Group();
  root.userData = { nodeId: nodeConfig.id };

  const accentHex =
    nodeConfig.protocol === 'hl7'
      ? 0x34d399
      : nodeConfig.protocol === 'cpacs'
      ? 0xa78bfa
      : 0x22d3ee;

  const baseRadius = nodeConfig.type === 'pacs' ? 2.25 : nodeConfig.type === 'workstation' ? 2.05 : 1.55;
  const { group: base, statusRing, ringMat } = createBasePedestal(baseRadius, accentHex);
  root.add(base);

  const animParts = [];
  let labelHeight = 2.65;

  if (nodeConfig.type === 'ct') {
    // Sculpted CT Gantry + Rotating Internal Tube Indicator + Holographic Patient + Tech Console
    const gantryShape = createGantryShape(1.06, 0.56);
    const gantryGeo = new THREE.ExtrudeGeometry(gantryShape, {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 5,
    });
    gantryGeo.center();
    const gantry = new THREE.Mesh(gantryGeo, m.medicalWhite);
    gantry.position.set(-0.28, 1.24, 0);
    gantry.rotation.y = Math.PI / 2;
    gantry.castShadow = true;
    root.add(gantry);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.54, 1.48), m.slateDark);
    stand.position.set(-0.28, 0.43, 0);
    stand.castShadow = true;
    root.add(stand);

    // Rotating internal helical CT emitter ring
    const boreRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.032, 12, 36), m.cyanGlow);
    boreRing.position.set(0.04, 1.24, 0);
    boreRing.rotation.y = Math.PI / 2;
    root.add(boreRing);
    animParts.push({ mesh: boreRing, kind: 'pulse' });

    const rotorDot = new THREE.Group();
    rotorDot.position.set(-0.28, 1.24, 0);
    const tubeDot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), m.cyanGlow);
    tubeDot.position.set(0, 0.52, 0);
    rotorDot.add(tubeDot);
    root.add(rotorDot);
    animParts.push({ mesh: rotorDot, kind: 'spinX', speed: 3.4 });

    // Sweeping holographic CT slice plane
    const scanBeam = new THREE.Mesh(
      new THREE.CircleGeometry(0.54, 28),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    scanBeam.rotation.y = Math.PI / 2;
    scanBeam.position.set(-0.28, 1.24, 0);
    root.add(scanBeam);
    animParts.push({ mesh: scanBeam, kind: 'scanSweep', baseX: -0.28, range: 0.25 });

    // Motorized patient couch + translucent holographic patient silhouette
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.46), m.slateDark);
    tableBase.position.set(0.86, 0.52, 0);
    root.add(tableBase);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.09, 0.54), m.cushion);
    tableTop.position.set(0.56, 0.92, 0);
    tableTop.castShadow = true;
    root.add(tableTop);

    const patient = createHoloPatient(m.holoPatient);
    patient.position.set(0.42, 0.95, 0);
    root.add(patient);

    // Side CT Technologist MWL Console
    const consoleStand = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.92, 0.34), m.chassis);
    consoleStand.position.set(0.32, 0.62, 0.92);
    root.add(consoleStand);
    const consoleScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.36, 0.46),
      [
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
        new THREE.MeshBasicMaterial({ map: createScreenTexture('ct-console') }),
        m.chassis,
      ]
    );
    consoleScreen.position.set(0.32, 1.22, 0.92);
    consoleScreen.rotation.y = 0.2;
    root.add(consoleScreen);

    labelHeight = 2.65;
  } else if (nodeConfig.type === 'mri') {
    // 3T MRI Long Superconducting Magnet + Magnetic Field Flux Rings + Head RF Coil
    const mriShape = createGantryShape(1.08, 0.47);
    const mriGeo = new THREE.ExtrudeGeometry(mriShape, {
      depth: 1.32,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 5,
    });
    mriGeo.center();
    const magnet = new THREE.Mesh(mriGeo, m.medicalWhite);
    magnet.position.set(-0.36, 1.24, 0);
    magnet.rotation.y = Math.PI / 2;
    magnet.castShadow = true;
    root.add(magnet);

    // Dual glowing magnetic field trim rings
    for (const dx of [-0.72, 0.0]) {
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.032, 12, 42), m.cyanGlow);
      stripe.position.set(dx, 1.24, 0);
      stripe.rotation.y = Math.PI / 2;
      root.add(stripe);
    }

    // Sweeping RF slice ring inside bore
    const mriBeam = new THREE.Mesh(
      new THREE.RingGeometry(0.3, 0.45, 28),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    mriBeam.rotation.y = Math.PI / 2;
    mriBeam.position.set(-0.36, 1.24, 0);
    root.add(mriBeam);
    animParts.push({ mesh: mriBeam, kind: 'scanSweep', baseX: -0.36, range: 0.52 });

    // Front 3T badge on side shroud
    const mriBadge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.24),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('3T MRI', 'MR_3T_02', '#38bdf8') })
    );
    mriBadge.position.set(-0.36, 1.85, 1.09);
    root.add(mriBadge);

    const cradle = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.42, 1.34), m.slateDark);
    cradle.position.set(-0.36, 0.37, 0);
    root.add(cradle);

    // Motorized couch + Head RF Coil Arch
    const couchBase = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.72, 0.46), m.slateDark);
    couchBase.position.set(0.95, 0.52, 0);
    root.add(couchBase);
    const couchTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 0.5), m.cushion);
    couchTop.position.set(0.84, 0.92, 0);
    root.add(couchTop);

    const rfCoil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.032, 10, 20, Math.PI), m.chrome);
    rfCoil.position.set(0.45, 0.97, 0);
    rfCoil.rotation.y = Math.PI / 2;
    root.add(rfCoil);

    labelHeight = 2.75;
  } else if (nodeConfig.type === 'xray') {
    // Digital X-Ray Suite with Unmistakable Translucent Collimator X-Ray Light Cone!
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.65, 0.62), m.slateDark);
    tableBase.position.set(0.12, 0.48, 0.12);
    root.add(tableBase);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.08, 0.78), m.medicalWhite);
    tableTop.position.set(0.12, 0.84, 0.12);
    root.add(tableTop);

    // Glowing flat-panel wireless DR detector tray on table
    const drPlate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.56), m.chassis);
    drPlate.position.set(0.12, 0.89, 0.12);
    root.add(drPlate);
    const drRim = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.015, 0.58), m.cyanGlow);
    drRim.position.set(0.12, 0.905, 0.12);
    root.add(drRim);

    // Wall Bucky stand + upright chest detector
    const column = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.25, 0.16), m.chrome);
    column.position.set(-0.88, 1.28, -0.58);
    root.add(column);
    const bucky = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.72), m.slateDark);
    bucky.position.set(-0.74, 1.48, -0.58);
    root.add(bucky);

    // Overhead ceiling rail + telescopic arm + X-Ray tube + collimator light cone
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.08, 0.12), m.chrome);
    rail.position.set(-0.08, 2.38, 0.12);
    root.add(rail);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 12), m.chrome);
    arm.position.set(0.12, 2.02, 0.12);
    root.add(arm);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.48, 16), m.medicalWhite);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0.12, 1.68, 0.12);
    root.add(tube);
    const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.22), m.cyanGlow);
    emitter.position.set(0.12, 1.48, 0.12);
    root.add(emitter);

    // Translucent cyan X-Ray collimator cone projecting onto the DR plate!
    const xrayCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.58, 4, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    xrayCone.position.set(0.12, 1.18, 0.12);
    xrayCone.rotation.y = Math.PI / 4;
    root.add(xrayCone);
    animParts.push({ mesh: xrayCone, kind: 'pulse' });

    labelHeight = 2.8;
  } else if (nodeConfig.type === 'cath') {
    // Unified Swaying Cardiology Cath Lab C-Arm + Pulsing Holographic Heart + Live ECG Boom!
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.9, 20), m.slateDark);
    pedestal.position.set(-0.68, 0.6, 0);
    root.add(pedestal);

    // Unified C-Arm Assembly (Detector top + Arc + Source bottom rotate together cleanly!)
    const cArmPivot = new THREE.Group();
    cArmPivot.position.set(0.08, 1.24, 0);
    const cArmArc = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.085, 14, 36, Math.PI * 1.12), m.medicalWhite);
    cArmArc.rotation.z = Math.PI * 0.44;
    cArmArc.castShadow = true;
    cArmPivot.add(cArmArc);

    const detector = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.44), m.slateDark);
    detector.position.set(0.12, 0.86, 0);
    cArmPivot.add(detector);
    const violetStrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.46), m.violetGlow);
    violetStrip.position.set(0.12, 0.79, 0);
    cArmPivot.add(violetStrip);

    const sourcePod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.28, 16), m.slateDark);
    sourcePod.position.set(0.12, -0.78, 0);
    cArmPivot.add(sourcePod);

    root.add(cArmPivot);
    animParts.push({ mesh: cArmPivot, kind: 'swayZ', baseRot: 0 });

    // Cath Lab Table + Beating Holographic Heart Icon!
    const cTable = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.56), m.cushion);
    cTable.position.set(0.35, 1.0, 0);
    root.add(cTable);
    const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.82, 0.38), m.slateDark);
    cLeg.position.set(0.76, 0.55, 0);
    root.add(cLeg);

    const holoHeart = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.18, 1),
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0xa855f7,
        emissiveIntensity: 1.4,
        wireframe: true,
      })
    );
    holoHeart.position.set(0.18, 1.28, 0);
    root.add(holoHeart);
    animParts.push({ mesh: holoHeart, kind: 'heartbeat' });

    // Live Scrolling ECG / CPACS Monitor Boom angled clearly toward viewer!
    const ecgCanvas = document.createElement('canvas');
    ecgCanvas.width = 256;
    ecgCanvas.height = 192;
    const ecgTex = new THREE.CanvasTexture(ecgCanvas);
    ecgTex.colorSpace = THREE.SRGBColorSpace;
    const mon = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.58, 0.06),
      [
        m.slateDark,
        m.slateDark,
        m.slateDark,
        m.slateDark,
        new THREE.MeshBasicMaterial({ map: ecgTex }),
        m.slateDark,
      ]
    );
    mon.position.set(0.52, 1.88, 0.72);
    mon.rotation.y = 0.25;
    root.add(mon);
    animParts.push({ kind: 'liveEcg', canvas: ecgCanvas, tex: ecgTex });

    labelHeight = 2.75;
  } else if (nodeConfig.type === 'ris') {
    // EHR / RIS (Epic Radiant & Cupid) Cluster with Clear Front Terminal Display
    for (const dx of [-0.5, 0.5]) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.78, 2.15, 0.88), m.chassis);
      rack.position.set(dx, 1.24, -0.1);
      rack.castShadow = true;
      root.add(rack);

      for (let i = 0; i < 6; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.045, 0.04), m.emeraldGlow);
        blade.position.set(dx, 0.55 + i * 0.28, 0.35);
        root.add(blade);
      }
    }
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.14, 0.92), m.slateDark);
    bridgeBar.position.set(0, 2.38, -0.1);
    root.add(bridgeBar);

    // Front Clinical EHR Order Screen facing viewer!
    const epicScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.82, 0.06),
      [
        m.slateDark,
        m.slateDark,
        m.slateDark,
        m.slateDark,
        new THREE.MeshBasicMaterial({ map: createScreenTexture('epic') }),
        m.slateDark,
      ]
    );
    epicScreen.position.set(0, 1.48, 0.54);
    root.add(epicScreen);

    labelHeight = 2.9;
  } else if (nodeConfig.type === 'hl7') {
    // HL7 <-> DICOM MWL Translator Core (Emerald Input Bottom -> Cyan MWL Output Top!)
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.76, 1.82, 8), m.chassis);
    core.position.set(0, 1.07, 0);
    core.castShadow = true;
    root.add(core);

    const hl7Band = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.68, 0.14, 8), m.emeraldGlow);
    hl7Band.position.set(0, 0.85, 0);
    root.add(hl7Band);

    const mwlBand = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.64, 0.14, 8), m.cyanGlow);
    mwlBand.position.set(0, 1.55, 0);
    root.add(mwlBand);

    // Front visual badge: "HL7 <-> MWL"
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.36),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('HL7 ⇄ MWL', 'PORT 6661 / 105', '#34d399') })
    );
    badge.position.set(0, 1.22, 0.72);
    root.add(badge);

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.032, 10, 40), m.emeraldGlow);
    ring1.position.set(0, 1.15, 0);
    ring1.rotation.x = Math.PI / 2.35;
    root.add(ring1);
    animParts.push({ mesh: ring1, kind: 'spinY', speed: 0.75 });

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.026, 10, 36), m.cyanGlow);
    ring2.position.set(0, 1.48, 0);
    ring2.rotation.x = -Math.PI / 2.9;
    root.add(ring2);
    animParts.push({ mesh: ring2, kind: 'spinY', speed: -1.1 });

    labelHeight = 2.75;
  } else if (nodeConfig.type === 'pacs') {
    // 3-Tier Enterprise PACS / CPACS / Exception Queue + Floating Cloud VNA with Fiber Uplinks!
    const towers = [
      { x: -0.82, z: -0.35, h: 2.65, ledMat: m.cyanGlow, top: 'PACS_PROD', sub: 'NVMe :104', col: '#22d3ee' },
      { x: 0.82, z: -0.35, h: 2.65, ledMat: m.violetGlow, top: 'CPACS_CORE', sub: 'CINE :11112', col: '#a78bfa' },
    ];
    towers.forEach((tw) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.9, tw.h, 0.9), m.chassis);
      tower.position.set(tw.x, tw.h / 2 + 0.16, tw.z);
      tower.castShadow = true;
      root.add(tower);

      for (let i = 0; i < 6; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.045, 0.04), tw.ledMat);
        led.position.set(tw.x, 0.48 + i * 0.28, tw.z + 0.455);
        root.add(led);
      }

      const b = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.3),
        new THREE.MeshBasicMaterial({ map: createBadgeTexture(tw.top, tw.sub, tw.col) })
      );
      b.position.set(tw.x, 2.38, tw.z + 0.46);
      root.add(b);

      // Glowing vertical fiber uplink pillar connecting Tower -> Cloud VNA!
      const uplink = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10),
        tw.ledMat
      );
      uplink.position.set(tw.x * 0.55, 3.12, tw.z * 0.5);
      uplink.rotation.z = tw.x > 0 ? 0.34 : -0.34;
      root.add(uplink);
    });

    // Front Exception Queue / Matching Module Pod
    const exPod = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 0.72), m.slateDark);
    exPod.position.set(0, 0.68, 0.76);
    exPod.castShadow = true;
    root.add(exPod);
    const exBadge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.36),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('ORDER MATCH', 'EXCEPTION Q', '#fbbf24') })
    );
    exBadge.position.set(0, 0.85, 1.13);
    root.add(exBadge);

    // Floating Sculpted 3D Cloud VNA Archive Overhead!
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(0, 3.68, -0.15);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.82,
      roughness: 0.22,
    });
    const puffs = [
      [0, 0.1, 0, 0.46],
      [-0.42, -0.02, 0, 0.34],
      [0.42, -0.02, 0, 0.34],
      [0, 0.02, 0.26, 0.3],
      [0, 0.02, -0.26, 0.3],
    ];
    puffs.forEach(([px, py, pz, r]) => {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 16), cloudMat);
      sp.position.set(px, py, pz);
      cloudGroup.add(sp);
    });

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.032, 12, 48), m.cyanGlow);
    halo.rotation.x = Math.PI / 2;
    cloudGroup.add(halo);
    root.add(cloudGroup);
    animParts.push({ mesh: cloudGroup, kind: 'floatSpin', baseY: 3.68 });

    labelHeight = 4.65;
  } else if (nodeConfig.type === 'workstation') {
    // Diagnostic Reading Workstation — Rotated so the 3 Glowing Medical Displays Face Forward Toward Viewer!
    const wsGroup = new THREE.Group();
    wsGroup.rotation.y = -Math.PI * 0.42;

    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 2.45), m.slateDark);
    desk.position.set(0, 0.92, 0);
    desk.castShadow = true;
    wsGroup.add(desk);

    for (const dz of [-1.0, 1.0]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.78, 0.12), m.chassis);
      leg.position.set(0, 0.52, dz);
      wsGroup.add(leg);
    }

    // 3 Calibrated Displays (2 Tall 6MP Barco Diagnostic Monitors + 1 PowerScribe/EHR Display)
    const monConfigs = [
      { z: -0.72, x: -0.18, rotY: 0.24, mode: 'ct', w: 0.7, h: 0.88 },
      { z: 0.02, x: -0.3, rotY: 0.0, mode: 'mri', w: 0.7, h: 0.88 },
      { z: 0.76, x: -0.16, rotY: -0.26, mode: 'ehr', w: 0.64, h: 0.6 },
    ];

    monConfigs.forEach((mc) => {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.36, 10), m.chrome);
      stand.position.set(mc.x, 1.12, mc.z);
      wsGroup.add(stand);

      const screenMat = new THREE.MeshBasicMaterial({ map: createScreenTexture(mc.mode) });
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.06, mc.h, mc.w), [
        screenMat,
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
      ]);
      bezel.position.set(mc.x, 1.5, mc.z);
      bezel.rotation.y = mc.rotY;
      bezel.castShadow = true;
      wsGroup.add(bezel);
    });

    // Keyboard + Glowing PowerScribe Dictation Mic
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.65), m.chassis);
    kb.position.set(0.24, 0.98, 0);
    wsGroup.add(kb);

    const micBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.06, 12), m.emeraldGlow);
    micBase.position.set(0.26, 0.99, 0.58);
    wsGroup.add(micBase);
    const micWand = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.22, 10), m.slateDark);
    micWand.position.set(0.26, 1.12, 0.58);
    micWand.rotation.z = -0.3;
    wsGroup.add(micWand);

    // Ergonomic Reading-Room Swivel Chair silhouette
    const chairBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.06, 16), m.chassis);
    chairBase.position.set(0.88, 0.2, 0);
    wsGroup.add(chairBase);
    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.44, 10), m.chrome);
    chairStem.position.set(0.88, 0.42, 0);
    wsGroup.add(chairStem);
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.48), m.cushion);
    chairSeat.position.set(0.88, 0.64, 0);
    wsGroup.add(chairSeat);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.62, 0.44), m.cushion);
    chairBack.position.set(1.08, 0.96, 0);
    wsGroup.add(chairBack);

    const biasLight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 1.9), m.cyanGlow);
    biasLight.position.set(-0.48, 1.02, 0);
    wsGroup.add(biasLight);

    root.add(wsGroup);
    labelHeight = 2.6;
  }

  // Fault beacon
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0,
  });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), beaconMat);
  beacon.position.set(0, labelHeight - 0.15, 0);
  root.add(beacon);

  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.nodeId = nodeConfig.id;
    }
  });

  return {
    root,
    statusRing,
    ringMat,
    accentHex,
    beacon,
    beaconMat,
    animParts,
    labelHeight,
  };
}
