import * as THREE from 'three';

function createMedicalScreenTexture(mode = 'ct') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#02060d';
  ctx.fillRect(0, 0, 256, 256);

  if (mode === 'ct') {
    // Stylized axial CT chest/head slice
    ctx.strokeStyle = 'rgba(34,211,238,0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(6, 6, 244, 244);

    const cx = 128;
    const cy = 128;
    const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 92);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.55, '#334155');
    grad.addColorStop(0.82, '#cbd5e1');
    grad.addColorStop(1, '#02060d');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 88, 72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lungs dark cavities
    ctx.fillStyle = '#09111f';
    ctx.beginPath();
    ctx.ellipse(cx - 32, cy - 4, 24, 38, -0.15, 0, Math.PI * 2);
    ctx.ellipse(cx + 32, cy - 4, 24, 38, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Spine bright bone
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.arc(cx, cy + 32, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('AXIAL CT 1.25mm', 14, 24);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('WW:400 WL:40', 14, 240);
  } else if (mode === 'mri') {
    const cx = 128;
    const cy = 128;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 82);
    grad.addColorStop(0, '#e2e8f0');
    grad.addColorStop(0.45, '#64748b');
    grad.addColorStop(0.75, '#94a3b8');
    grad.addColorStop(1, '#02060d');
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
    ctx.font = 'bold 12px monospace';
    ctx.fillText('MR FLAIR COR', 14, 24);
  } else if (mode === 'ecg') {
    ctx.strokeStyle = 'rgba(167,139,250,0.25)';
    for (let i = 0; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x < 256; x += 2) {
      const p = x % 64;
      let y = 140;
      if (p > 20 && p < 26) y = 128;
      else if (p >= 28 && p < 31) y = 154;
      else if (p >= 31 && p < 35) y = 78;
      else if (p >= 35 && p < 39) y = 162;
      else if (p >= 44 && p < 54) y = 120;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#c4b5fd';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('CPACS XA CINE · 72 BPM', 14, 26);
  } else {
    // EHR / Dictation UI screen
    ctx.fillStyle = '#0b1528';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, 256, 28);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('RIS / DICTATION SYNC', 12, 18);
    ctx.fillStyle = '#334155';
    for (let r = 0; r < 7; r++) {
      ctx.fillRect(14, 42 + r * 26, r % 2 === 0 ? 210 : 165, 12);
    }
    ctx.fillStyle = '#34d399';
    ctx.fillRect(14, 224, 96, 18);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMaterials() {
  return {
    medicalWhite: new THREE.MeshStandardMaterial({
      color: 0xdbe6f4,
      roughness: 0.34,
      metalness: 0.18,
    }),
    slateDark: new THREE.MeshStandardMaterial({
      color: 0x162238,
      roughness: 0.45,
      metalness: 0.45,
    }),
    chassis: new THREE.MeshStandardMaterial({
      color: 0x0f1a2e,
      roughness: 0.38,
      metalness: 0.6,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.22,
      metalness: 0.85,
    }),
    cushion: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.72,
      metalness: 0.08,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
    emeraldGlow: new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    }),
    violetGlow: new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0xa78bfa,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    }),
  };
}

function createBasePedestal(radius, accentHex) {
  const group = new THREE.Group();

  const plinthGeo = new THREE.CylinderGeometry(radius, radius * 1.07, 0.16, 32);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0b1526,
    roughness: 0.4,
    metalness: 0.65,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = 0.08;
  plinth.receiveShadow = true;
  group.add(plinth);

  const ringGeo = new THREE.RingGeometry(radius * 0.96, radius * 1.12, 48);
  const ringMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.75,
  });
  const statusRing = new THREE.Mesh(ringGeo, ringMat);
  statusRing.rotation.x = -Math.PI / 2;
  statusRing.position.y = 0.02;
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

  const baseRadius = nodeConfig.type === 'pacs' ? 2.15 : nodeConfig.type === 'workstation' ? 1.95 : 1.5;
  const { group: base, statusRing, ringMat } = createBasePedestal(baseRadius, accentHex);
  root.add(base);

  const animParts = [];
  let labelHeight = 2.6;

  if (nodeConfig.type === 'ct') {
    // CT Scanner Gantry (open bore) + Patient Table
    const gantryShape = createGantryShape(1.02, 0.56);
    const gantryGeo = new THREE.ExtrudeGeometry(gantryShape, {
      depth: 0.52,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    gantryGeo.center();
    const gantry = new THREE.Mesh(gantryGeo, m.medicalWhite);
    gantry.position.set(-0.2, 1.22, 0);
    gantry.rotation.y = Math.PI / 2;
    gantry.castShadow = true;
    root.add(gantry);

    // Gantry stand base
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.52, 1.45), m.slateDark);
    stand.position.set(-0.2, 0.42, 0);
    stand.castShadow = true;
    root.add(stand);

    // Glowing cyan bore ring + sweeping holographic scan beam
    const boreRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.032, 12, 36), m.cyanGlow);
    boreRing.position.set(0.1, 1.22, 0);
    boreRing.rotation.y = Math.PI / 2;
    root.add(boreRing);
    animParts.push({ mesh: boreRing, kind: 'pulse' });

    const scanBeamMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const scanBeam = new THREE.Mesh(new THREE.CircleGeometry(0.54, 28), scanBeamMat);
    scanBeam.rotation.y = Math.PI / 2;
    scanBeam.position.set(-0.2, 1.22, 0);
    root.add(scanBeam);
    animParts.push({ mesh: scanBeam, kind: 'scanSweep', baseX: -0.2, range: 0.22 });

    // Patient table extending right (+X toward center)
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.72, 0.48), m.slateDark);
    tableBase.position.set(0.85, 0.52, 0);
    root.add(tableBase);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 0.54), m.cushion);
    tableTop.position.set(0.6, 0.92, 0);
    tableTop.castShadow = true;
    root.add(tableTop);

    labelHeight = 2.55;
  } else if (nodeConfig.type === 'mri') {
    // MRI 3T Longer Cylindrical Bore Magnet
    const mriShape = createGantryShape(1.06, 0.46);
    const mriGeo = new THREE.ExtrudeGeometry(mriShape, {
      depth: 1.25,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
    });
    mriGeo.center();
    const magnet = new THREE.Mesh(mriGeo, m.medicalWhite);
    magnet.position.set(-0.35, 1.22, 0);
    magnet.rotation.y = Math.PI / 2;
    magnet.castShadow = true;
    root.add(magnet);

    // Accent metallic stripe around magnet + subtle internal RF scan ring
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.035, 12, 40), m.cyanGlow);
    stripe.position.set(-0.35, 1.22, 0);
    stripe.rotation.y = Math.PI / 2;
    root.add(stripe);

    const mriBeam = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.44, 28),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    mriBeam.rotation.y = Math.PI / 2;
    mriBeam.position.set(-0.35, 1.22, 0);
    root.add(mriBeam);
    animParts.push({ mesh: mriBeam, kind: 'scanSweep', baseX: -0.35, range: 0.45 });

    const cradle = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.42, 1.3), m.slateDark);
    cradle.position.set(-0.35, 0.36, 0);
    root.add(cradle);

    // Motorized couch
    const couchBase = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 0.46), m.slateDark);
    couchBase.position.set(0.95, 0.52, 0);
    root.add(couchBase);
    const couchTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.5), m.cushion);
    couchTop.position.set(0.85, 0.92, 0);
    root.add(couchTop);

    labelHeight = 2.65;
  } else if (nodeConfig.type === 'xray') {
    // Digital X-Ray: Exam Table + Wall Bucky + Overhead Tube Arm
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.65, 0.62), m.slateDark);
    tableBase.position.set(0.1, 0.48, 0.15);
    root.add(tableBase);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.78), m.medicalWhite);
    tableTop.position.set(0.1, 0.84, 0.15);
    root.add(tableTop);

    // Wall Bucky column + flat-panel detector
    const column = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), m.chrome);
    column.position.set(-0.85, 1.25, -0.55);
    root.add(column);
    const bucky = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.68, 0.68), m.slateDark);
    bucky.position.set(-0.72, 1.45, -0.55);
    root.add(bucky);

    // Overhead tube suspension + collimator
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.1), m.chrome);
    rail.position.set(-0.1, 2.32, 0.15);
    root.add(rail);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.65, 12), m.chrome);
    arm.position.set(0.1, 1.98, 0.15);
    root.add(arm);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.46, 16), m.medicalWhite);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0.1, 1.65, 0.15);
    root.add(tube);
    const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.2), m.cyanGlow);
    emitter.position.set(0.1, 1.47, 0.15);
    root.add(emitter);

    labelHeight = 2.75;
  } else if (nodeConfig.type === 'cath') {
    // Cardiology Cath Lab C-Arm + Echo Monitor Boom (Violet CPACS Accent)
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.9, 20), m.slateDark);
    pedestal.position.set(-0.65, 0.6, 0);
    root.add(pedestal);

    // Curved C-Arm
    const cArm = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.085, 14, 36, Math.PI * 1.15), m.medicalWhite);
    cArm.position.set(0.05, 1.32, 0);
    cArm.rotation.z = Math.PI * 0.42;
    cArm.castShadow = true;
    root.add(cArm);
    animParts.push({ mesh: cArm, kind: 'swayZ', baseRot: Math.PI * 0.42 });

    // Flat panel detector top + source bottom
    const detector = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.42), m.slateDark);
    detector.position.set(0.15, 2.15, 0);
    root.add(detector);
    const violetStrip = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.44), m.violetGlow);
    violetStrip.position.set(0.15, 2.08, 0);
    root.add(violetStrip);

    // Cath table
    const cTable = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.56), m.cushion);
    cTable.position.set(0.35, 1.0, 0);
    root.add(cTable);
    const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.82, 0.4), m.slateDark);
    cLeg.position.set(0.75, 0.55, 0);
    root.add(cLeg);

    // Live scrolling ECG/CPACS monitor
    const ecgCanvas = document.createElement('canvas');
    ecgCanvas.width = 256;
    ecgCanvas.height = 192;
    const ecgTex = new THREE.CanvasTexture(ecgCanvas);
    ecgTex.colorSpace = THREE.SRGBColorSpace;
    const mon = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.54, 0.74),
      [
        new THREE.MeshBasicMaterial({ map: ecgTex }),
        m.slateDark,
        m.slateDark,
        m.slateDark,
        m.slateDark,
        m.slateDark,
      ]
    );
    mon.position.set(0.65, 1.85, -0.78);
    mon.rotation.y = -0.35;
    root.add(mon);
    animParts.push({ kind: 'liveEcg', canvas: ecgCanvas, tex: ecgTex });

    labelHeight = 2.7;
  } else if (nodeConfig.type === 'ris') {
    // EHR / RIS & Cardiology IS Cluster Rack
    for (const dx of [-0.46, 0.46]) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.78, 2.15, 0.92), m.chassis);
      rack.position.set(dx, 1.24, 0);
      rack.castShadow = true;
      root.add(rack);

      for (let i = 0; i < 6; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.045, 0.04), m.emeraldGlow);
        blade.position.set(dx, 0.55 + i * 0.28, 0.465);
        root.add(blade);
      }
    }
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.14, 0.96), m.slateDark);
    bridgeBar.position.set(0, 2.38, 0);
    root.add(bridgeBar);
    labelHeight = 2.85;
  } else if (nodeConfig.type === 'hl7') {
    // HL7 Interface Engine & MWL Broker Nexus Core
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.72, 1.75, 8), m.chassis);
    core.position.set(0, 1.04, 0);
    core.castShadow = true;
    root.add(core);

    const coreGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.12, 8), m.emeraldGlow);
    coreGlow.position.set(0, 1.45, 0);
    root.add(coreGlow);

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.032, 10, 40), m.emeraldGlow);
    ring1.position.set(0, 1.35, 0);
    ring1.rotation.x = Math.PI / 2.4;
    root.add(ring1);
    animParts.push({ mesh: ring1, kind: 'spinY', speed: 0.75 });

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.025, 10, 36), m.cyanGlow);
    ring2.position.set(0, 1.35, 0);
    ring2.rotation.x = -Math.PI / 3;
    root.add(ring2);
    animParts.push({ mesh: ring2, kind: 'spinY', speed: -1.1 });

    labelHeight = 2.65;
  } else if (nodeConfig.type === 'pacs') {
    // Enterprise PACS / VNA & CPACS Flagship Twin Towers + Cloud Halo
    const towerPositions = [
      [-0.78, -0.35],
      [0.78, -0.35],
      [0, 0.58],
    ];
    towerPositions.forEach(([tx, tz], idx) => {
      const h = idx === 2 ? 2.15 : 2.65;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.86, h, 0.86), m.chassis);
      tower.position.set(tx, h / 2 + 0.16, tz);
      tower.castShadow = true;
      root.add(tower);

      const ledMat = idx === 2 ? m.violetGlow : m.cyanGlow;
      const rows = idx === 2 ? 5 : 7;
      for (let i = 0; i < rows; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.04), ledMat);
        led.position.set(tx, 0.52 + i * 0.31, tz + 0.435);
        root.add(led);
      }
    });

    // Floating Cloud / VNA Halo above PACS Core
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(0, 3.35, 0);
    const vnaCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 1),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.9,
        wireframe: true,
      })
    );
    cloudGroup.add(vnaCore);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 12, 48), m.cyanGlow);
    halo.rotation.x = Math.PI / 2;
    cloudGroup.add(halo);
    root.add(cloudGroup);
    animParts.push({ mesh: cloudGroup, kind: 'floatSpin' });

    labelHeight = 4.25;
  } else if (nodeConfig.type === 'workstation') {
    // Diagnostic Reading Workstation (Curved Desk + 3 Monitors + Dictation Mic)
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 2.35), m.slateDark);
    desk.position.set(0, 0.92, 0);
    desk.castShadow = true;
    root.add(desk);

    for (const dz of [-0.95, 0.95]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.78, 0.12), m.chassis);
      leg.position.set(0, 0.52, dz);
      root.add(leg);
    }

    // 3 Monitors facing +X/-X (angled toward viewer slightly)
    const monConfigs = [
      { z: -0.68, x: -0.18, rotY: 0.25, mode: 'ct', w: 0.66, h: 0.82 },
      { z: 0.0, x: -0.28, rotY: 0.0, mode: 'mri', w: 0.66, h: 0.82 },
      { z: 0.72, x: -0.16, rotY: -0.28, mode: 'ehr', w: 0.62, h: 0.56 },
    ];

    monConfigs.forEach((mc) => {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.36, 10), m.chrome);
      stand.position.set(mc.x, 1.12, mc.z);
      root.add(stand);

      const screenMat = new THREE.MeshBasicMaterial({ map: createMedicalScreenTexture(mc.mode) });
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.06, mc.h, mc.w), [
        screenMat,
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
      ]);
      bezel.position.set(mc.x, 1.48, mc.z);
      bezel.rotation.y = mc.rotY;
      bezel.castShadow = true;
      root.add(bezel);
    });

    // Dictation mic & keyboard
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.62), m.chassis);
    kb.position.set(0.24, 0.98, 0);
    root.add(kb);

    const micBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.05, 12), m.emeraldGlow);
    micBase.position.set(0.25, 0.99, 0.56);
    root.add(micBase);

    // Subtle reading-room bias backlight bar
    const biasLight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 1.8), m.cyanGlow);
    biasLight.position.set(-0.46, 1.02, 0);
    root.add(biasLight);

    labelHeight = 2.45;
  }

  // Fault beacon (hidden unless node is in warn/fault state)
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0,
  });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  beacon.position.set(0, labelHeight - 0.15, 0);
  root.add(beacon);

  // Tag all child meshes for raycasting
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
