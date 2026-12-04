import * as THREE from 'three';

function createScreenTexture(mode = 'ct') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#02060e';
  ctx.fillRect(0, 0, 256, 256);

  if (mode === 'ct') {
    ctx.strokeStyle = 'rgba(34,211,238,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(5, 5, 246, 246);

    const cx = 128;
    const cy = 130;
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 94);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.52, '#334155');
    grad.addColorStop(0.84, '#e2e8f0');
    grad.addColorStop(1, '#02060e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 88, 72, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#070f1d';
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
    ctx.fillText('WW:400  WL:40', 14, 242);
  } else if (mode === 'mri') {
    ctx.strokeStyle = 'rgba(56,189,248,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(5, 5, 246, 246);

    const cx = 128;
    const cy = 130;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 84);
    grad.addColorStop(0, '#f8fafc');
    grad.addColorStop(0.45, '#64748b');
    grad.addColorStop(0.76, '#94a3b8');
    grad.addColorStop(1, '#02060e');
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
    ctx.fillText('BARCO 6MP · GSDF', 14, 242);
  } else if (mode === 'angio') {
    ctx.fillStyle = '#141923';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#030712';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(114, 34);
    ctx.quadraticCurveTo(138, 120, 174, 206);
    ctx.moveTo(132, 96);
    ctx.quadraticCurveTo(84, 142, 72, 202);
    ctx.moveTo(148, 132);
    ctx.lineTo(196, 158);
    ctx.stroke();
    ctx.fillStyle = '#c4b5fd';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('XA CINE · LAO 40', 14, 24);
  } else if (mode === 'epic') {
    ctx.fillStyle = '#071422';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, 256, 42);
    ctx.fillStyle = '#022c22';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('EPIC RADIANT / CUPID', 14, 27);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('OUT: HL7 ORM^O01', 16, 76);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('IN : HL7 ORU^R01', 16, 104);

    for (let r = 0; r < 4; r++) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(16, 124 + r * 28, 224, 18);
      ctx.fillStyle = r === 0 ? '#34d399' : '#64748b';
      ctx.fillRect(22, 129 + r * 28, r === 0 ? 156 : 120, 8);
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
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(14, 126, 228, 102);
    ctx.fillStyle = '#04121f';
    ctx.beginPath();
    ctx.arc(128, 177, 36, 0, Math.PI * 2);
    ctx.fill();
  } else {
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
    ctx.fillRect(14, 214, 124, 24);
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
    medicalWhite: new THREE.MeshPhysicalMaterial({
      color: 0xeaf1fa,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    }),
    medicalTrim: new THREE.MeshStandardMaterial({
      color: 0xc2d3e8,
      roughness: 0.32,
      metalness: 0.35,
    }),
    slateDark: new THREE.MeshStandardMaterial({
      color: 0x16243d,
      roughness: 0.38,
      metalness: 0.52,
    }),
    chassis: new THREE.MeshStandardMaterial({
      color: 0x0d172a,
      roughness: 0.3,
      metalness: 0.72,
    }),
    rackGlass: new THREE.MeshPhysicalMaterial({
      color: 0x1e3a5f,
      roughness: 0.08,
      metalness: 0.15,
      transparent: true,
      opacity: 0.28,
      clearcoat: 1.0,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xc8d6e8,
      roughness: 0.14,
      metalness: 0.92,
    }),
    carbon: new THREE.MeshStandardMaterial({
      color: 0x182234,
      roughness: 0.55,
      metalness: 0.3,
    }),
    boreInterior: new THREE.MeshStandardMaterial({
      color: 0x122036,
      roughness: 0.45,
      metalness: 0.35,
      side: THREE.DoubleSide,
    }),
    holoPatient: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.42,
      roughness: 0.15,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x22d3ee,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    }),
    emeraldGlow: new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 2.1,
      roughness: 0.15,
    }),
    violetGlow: new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0xa855f7,
      emissiveIntensity: 2.1,
      roughness: 0.15,
    }),
  };
}

function createRoundedSquareGantry(halfW, halfH, cornerR, holeR) {
  const s = new THREE.Shape();
  const x = -halfW;
  const y = -halfH;
  const w = halfW * 2;
  const h = halfH * 2;
  s.moveTo(x + cornerR, y);
  s.lineTo(x + w - cornerR, y);
  s.quadraticCurveTo(x + w, y, x + w, y + cornerR);
  s.lineTo(x + w, y + h - cornerR);
  s.quadraticCurveTo(x + w, y + h, x + w - cornerR, y + h);
  s.lineTo(x + cornerR, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - cornerR);
  s.lineTo(x, y + cornerR);
  s.quadraticCurveTo(x, y, x + cornerR, y);

  const hole = new THREE.Path();
  hole.absarc(0, 0.06, holeR, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function createBasePedestal(radius, accentHex) {
  const group = new THREE.Group();

  // Precision chamfered architectural platform (2-tier stepped dais)
  const lower = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.04, radius * 1.12, 0.09, 48),
    new THREE.MeshStandardMaterial({ color: 0x0a1324, roughness: 0.32, metalness: 0.72 })
  );
  lower.position.y = 0.045;
  lower.receiveShadow = true;
  group.add(lower);

  const upper = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 1.0, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: 0x101d34, roughness: 0.36, metalness: 0.58 })
  );
  upper.position.y = 0.13;
  upper.receiveShadow = true;
  group.add(upper);

  // Recessed glowing status perimeter ring
  const ringMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.85,
  });
  const statusRing = new THREE.Mesh(new THREE.RingGeometry(radius * 0.98, radius * 1.09, 56), ringMat);
  statusRing.rotation.x = -Math.PI / 2;
  statusRing.position.y = 0.095;
  group.add(statusRing);

  return { group, statusRing, ringMat };
}

function createHoloPatient(mat) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 16), mat);
  head.position.set(-0.52, 0.16, 0);
  g.add(head);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.5, 8, 16), mat);
  torso.rotation.z = Math.PI / 2;
  torso.position.set(-0.06, 0.15, 0);
  g.add(torso);

  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.44, 6, 12), mat);
  legs.rotation.z = Math.PI / 2;
  legs.position.set(0.46, 0.13, 0);
  g.add(legs);
  return g;
}

function buildServerRack(m, width, height, depth, ledMat, badgeTop, badgeSub, badgeCol) {
  const g = new THREE.Group();

  // Outer brushed aluminum frame
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), m.chassis);
  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Corner chrome pillars for crisp industrial silhouette
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, height + 0.02, 0.05), m.chrome);
      post.position.set(sx * (width / 2 - 0.02), height / 2, sz * (depth / 2 - 0.02));
      g.add(post);
    }
  }

  // Stacked 2U server blades + glowing LED telemetry strips
  const bladeCount = Math.floor((height - 0.55) / 0.24);
  for (let i = 0; i < bladeCount; i++) {
    const y = 0.3 + i * 0.24;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(width * 0.86, 0.17, 0.03), m.slateDark);
    blade.position.set(0, y, depth / 2 + 0.005);
    g.add(blade);

    const led = new THREE.Mesh(new THREE.BoxGeometry(width * 0.62, 0.032, 0.025), ledMat);
    led.position.set(-width * 0.08, y, depth / 2 + 0.02);
    g.add(led);

    const dot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.032, 0.025), m.emeraldGlow);
    dot.position.set(width * 0.32, y, depth / 2 + 0.02);
    g.add(dot);
  }

  // Tinted glass front cabinet door
  const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, height * 0.92, 0.02), m.rackGlass);
  glassDoor.position.set(0, height / 2, depth / 2 + 0.045);
  g.add(glassDoor);

  // Top header badge
  if (badgeTop) {
    const b = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.9, 0.3),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture(badgeTop, badgeSub, badgeCol) })
    );
    b.position.set(0, height - 0.2, depth / 2 + 0.06);
    g.add(b);
  }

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

  const baseRadius = nodeConfig.type === 'pacs' ? 2.35 : nodeConfig.type === 'workstation' ? 2.1 : 1.62;
  const { group: base, statusRing, ringMat } = createBasePedestal(baseRadius, accentHex);
  root.add(base);

  const animParts = [];
  let labelHeight = 2.7;

  if (nodeConfig.type === 'ct') {
    // Philips Incisive / Siemens Somatom Style Sculpted Rounded-Square CT Gantry
    const gantryShape = createRoundedSquareGantry(1.06, 1.04, 0.44, 0.56);
    const gantryGeo = new THREE.ExtrudeGeometry(gantryShape, {
      depth: 0.58,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.07,
      bevelSegments: 6,
    });
    gantryGeo.center();
    const gantry = new THREE.Mesh(gantryGeo, m.medicalWhite);
    gantry.position.set(-0.28, 1.24, 0);
    gantry.rotation.y = Math.PI / 2;
    gantry.castShadow = true;
    root.add(gantry);

    // Inner dark acoustic bore tunnel + ambient cyan mood-lighting rings
    const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.555, 0.555, 0.68, 40, 1, true), m.boreInterior);
    tunnel.rotation.z = Math.PI / 2;
    tunnel.position.set(-0.28, 1.3, 0);
    root.add(tunnel);

    const boreRing = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.028, 14, 48), m.cyanGlow);
    boreRing.position.set(0.06, 1.3, 0);
    boreRing.rotation.y = Math.PI / 2;
    root.add(boreRing);
    animParts.push({ mesh: boreRing, kind: 'pulse' });

    // Front gantry cheek touch-panel
    const cheekPanel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.16), m.slateDark);
    cheekPanel.position.set(0.08, 1.48, 0.8);
    root.add(cheekPanel);
    const cheekLed = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.18, 0.1), m.cyanGlow);
    cheekLed.position.set(0.085, 1.48, 0.8);
    root.add(cheekLed);

    // Spinning helical X-Ray tube indicator inside bore
    const rotorDot = new THREE.Group();
    rotorDot.position.set(-0.28, 1.3, 0);
    const tubeDot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), m.cyanGlow);
    tubeDot.position.set(0, 0.5, 0);
    rotorDot.add(tubeDot);
    root.add(rotorDot);
    animParts.push({ mesh: rotorDot, kind: 'spinX', speed: 3.6 });

    // Sweeping translucent CT laser slice plane
    const scanBeam = new THREE.Mesh(
      new THREE.CircleGeometry(0.53, 32),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    scanBeam.rotation.y = Math.PI / 2;
    scanBeam.position.set(-0.28, 1.3, 0);
    root.add(scanBeam);
    animParts.push({ mesh: scanBeam, kind: 'scanSweep', baseX: -0.28, range: 0.26 });

    // Sculpted cantilevered CT motorized table + chrome rails + holographic patient
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.72, 0.44), m.medicalTrim);
    ped.position.set(0.92, 0.52, 0);
    ped.castShadow = true;
    root.add(ped);
    const tableRail = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.42), m.chrome);
    tableRail.position.set(0.58, 0.9, 0);
    root.add(tableRail);
    const tableCushion = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.08, 0.54), m.carbon);
    tableCushion.position.set(0.54, 0.96, 0);
    tableCushion.castShadow = true;
    root.add(tableCushion);

    const patient = createHoloPatient(m.holoPatient);
    patient.position.set(0.4, 0.98, 0);
    root.add(patient);

    // Side CT Technologist Console
    const consoleDesk = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.9, 0.42), m.chassis);
    consoleDesk.position.set(0.36, 0.62, 0.96);
    root.add(consoleDesk);
    const consoleScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.38, 0.48),
      [m.chassis, m.chassis, m.chassis, m.chassis, new THREE.MeshBasicMaterial({ map: createScreenTexture('ct-console') }), m.chassis]
    );
    consoleScreen.position.set(0.36, 1.24, 0.96);
    consoleScreen.rotation.y = 0.24;
    root.add(consoleScreen);

    labelHeight = 2.75;
  } else if (nodeConfig.type === 'mri') {
    // 3T Superconducting MRI — Flared Bell-Mouth Bore (LatheGeometry) + Cryogen Quench Vent Pipe!
    const mriShape = createRoundedSquareGantry(1.08, 1.08, 0.58, 0.48);
    const mriGeo = new THREE.ExtrudeGeometry(mriShape, {
      depth: 1.24,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.08,
      bevelSegments: 6,
    });
    mriGeo.center();
    const magnet = new THREE.Mesh(mriGeo, m.medicalWhite);
    magnet.position.set(-0.36, 1.26, 0);
    magnet.rotation.y = Math.PI / 2;
    magnet.castShadow = true;
    root.add(magnet);

    // Flared bell-mouth entrance ring (LatheGeometry)
    const flarePts = [
      new THREE.Vector2(0.47, 0.0),
      new THREE.Vector2(0.51, 0.08),
      new THREE.Vector2(0.62, 0.16),
      new THREE.Vector2(0.7, 0.18),
    ];
    const flare = new THREE.Mesh(new THREE.LatheGeometry(flarePts, 40), m.medicalTrim);
    flare.rotation.z = -Math.PI / 2;
    flare.position.set(0.24, 1.32, 0);
    root.add(flare);

    // Overhead Stainless Cryogen Quench Vent Pipe (iconic real MRI detail!)
    const ventBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.18, 20), m.slateDark);
    ventBase.position.set(-0.36, 2.38, 0);
    root.add(ventBase);
    const ventPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.52, 20), m.chrome);
    ventPipe.position.set(-0.36, 2.72, 0);
    root.add(ventPipe);

    // Dual glowing magnetic field trim rings + internal sweeping RF slice
    for (const dx of [-0.74, 0.02]) {
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.11, 0.028, 12, 48), m.cyanGlow);
      stripe.position.set(dx, 1.26, 0);
      stripe.rotation.y = Math.PI / 2;
      root.add(stripe);
    }

    const mriBeam = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.45, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })
    );
    mriBeam.rotation.y = Math.PI / 2;
    mriBeam.position.set(-0.36, 1.32, 0);
    root.add(mriBeam);
    animParts.push({ mesh: mriBeam, kind: 'scanSweep', baseX: -0.36, range: 0.5 });

    const mriBadge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.25),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('3T MRI', 'MR_3T_02', '#38bdf8') })
    );
    mriBadge.position.set(-0.36, 1.88, 1.13);
    root.add(mriBadge);

    // Motorized couch + Multi-ring Birdcage Head RF Coil
    const couchBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.46), m.medicalTrim);
    couchBase.position.set(0.98, 0.52, 0);
    root.add(couchBase);
    const couchTop = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.09, 0.5), m.carbon);
    couchTop.position.set(0.86, 0.94, 0);
    root.add(couchTop);

    for (const rx of [0.36, 0.5, 0.64]) {
      const rfArc = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.024, 10, 22, Math.PI), m.chrome);
      rfArc.position.set(rx, 0.99, 0);
      rfArc.rotation.y = Math.PI / 2;
      root.add(rfArc);
    }

    labelHeight = 3.1;
  } else if (nodeConfig.type === 'xray') {
    // Philips DigitalDiagnost Suite — Dual Overhead Track Rails + Detailed X-Ray Tube + Collimator Cone
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.62, 0.56), m.medicalTrim);
    tableBase.position.set(0.14, 0.47, 0.14);
    tableBase.castShadow = true;
    root.add(tableBase);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.82), m.medicalWhite);
    tableTop.position.set(0.14, 0.84, 0.14);
    tableTop.castShadow = true;
    root.add(tableTop);

    // Wireless flat-panel DR cassette detector
    const drPlate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.035, 0.58), m.chassis);
    drPlate.position.set(0.14, 0.895, 0.14);
    root.add(drPlate);
    const drRim = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.015, 0.6), m.cyanGlow);
    drRim.position.set(0.14, 0.915, 0.14);
    root.add(drRim);

    // Floor-mounted Wall Bucky Stand + Counterweight Detector
    const column = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.32, 0.18), m.chrome);
    column.position.set(-0.9, 1.32, -0.58);
    root.add(column);
    const bucky = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.74), m.slateDark);
    bucky.position.set(-0.75, 1.5, -0.58);
    root.add(bucky);

    // Dual Ceiling Bridge Rails + Telescoping Column + X-Ray Tube Housing w/ Operator Grips
    for (const rz of [-0.12, 0.4]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.06), m.chrome);
      rail.position.set(-0.04, 2.46, rz);
      root.add(rail);
    }
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.62), m.slateDark);
    carriage.position.set(0.14, 2.42, 0.14);
    root.add(carriage);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.68, 16), m.chrome);
    arm.position.set(0.14, 2.04, 0.14);
    root.add(arm);

    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.54, 20), m.medicalWhite);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0.14, 1.68, 0.14);
    tube.castShadow = true;
    root.add(tube);

    // Operator handlebars on tube head
    for (const hz of [-0.2, 0.2]) {
      const grip = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 8, 16, Math.PI), m.chrome);
      grip.position.set(0.14, 1.58, 0.14 + hz);
      root.add(grip);
    }

    const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.24), m.cyanGlow);
    emitter.position.set(0.14, 1.47, 0.14);
    root.add(emitter);

    // Volumetric cyan X-Ray collimator light field
    const xrayCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.56, 4, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    );
    xrayCone.position.set(0.14, 1.18, 0.14);
    xrayCone.rotation.y = Math.PI / 4;
    root.add(xrayCone);
    animParts.push({ mesh: xrayCone, kind: 'pulse' });

    labelHeight = 2.85;
  } else if (nodeConfig.type === 'cath') {
    // Philips Azurion Interventional Cardiology Cath Lab + Dual Monitor Boom (ECG + XA Angio)
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.94, 24), m.medicalTrim);
    pedestal.position.set(-0.7, 0.62, 0);
    pedestal.castShadow = true;
    root.add(pedestal);

    const cArmPivot = new THREE.Group();
    cArmPivot.position.set(0.08, 1.24, 0);
    const cArmArc = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.09, 16, 42, Math.PI * 1.12), m.medicalWhite);
    cArmArc.rotation.z = Math.PI * 0.44;
    cArmArc.castShadow = true;
    cArmPivot.add(cArmArc);

    const detector = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.48), m.slateDark);
    detector.position.set(0.12, 0.88, 0);
    cArmPivot.add(detector);
    const violetStrip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.5), m.violetGlow);
    violetStrip.position.set(0.12, 0.8, 0);
    cArmPivot.add(violetStrip);

    const sourcePod = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.3, 18), m.slateDark);
    sourcePod.position.set(0.12, -0.78, 0);
    cArmPivot.add(sourcePod);

    root.add(cArmPivot);
    animParts.push({ mesh: cArmPivot, kind: 'swayZ', baseRot: 0 });

    // Cantilevered radiolucent carbon-fiber cath table
    const cTable = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.08, 0.56), m.carbon);
    cTable.position.set(0.36, 1.0, 0);
    cTable.castShadow = true;
    root.add(cTable);
    const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.82, 0.38), m.medicalTrim);
    cLeg.position.set(0.8, 0.55, 0);
    root.add(cLeg);

    // Beating holographic 3D heart telemetry
    const holoHeart = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.19, 1),
      new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.8, wireframe: true })
    );
    holoHeart.position.set(0.18, 1.3, 0);
    root.add(holoHeart);
    animParts.push({ mesh: holoHeart, kind: 'heartbeat' });

    // Articulated Dual-Monitor Overhead Boom (Live Scrolling ECG + XA Angiogram side-by-side!)
    const boomArm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 12), m.chrome);
    boomArm.position.set(0.5, 2.38, 0.78);
    root.add(boomArm);

    const ecgCanvas = document.createElement('canvas');
    ecgCanvas.width = 256;
    ecgCanvas.height = 192;
    const ecgTex = new THREE.CanvasTexture(ecgCanvas);
    ecgTex.colorSpace = THREE.SRGBColorSpace;

    const ecgMon = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.54, 0.05),
      [m.chassis, m.chassis, m.chassis, m.chassis, new THREE.MeshBasicMaterial({ map: ecgTex }), m.chassis]
    );
    ecgMon.position.set(0.14, 1.92, 0.78);
    ecgMon.rotation.y = 0.16;
    root.add(ecgMon);
    animParts.push({ kind: 'liveEcg', canvas: ecgCanvas, tex: ecgTex });

    const angioMon = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.54, 0.05),
      [m.chassis, m.chassis, m.chassis, m.chassis, new THREE.MeshBasicMaterial({ map: createScreenTexture('angio') }), m.chassis]
    );
    angioMon.position.set(0.86, 1.92, 0.76);
    angioMon.rotation.y = -0.14;
    root.add(angioMon);

    labelHeight = 2.9;
  } else if (nodeConfig.type === 'ris') {
    // Glass-Door 42U Epic Radiant & Cupid Enterprise Cluster + Front Order Kiosk
    const leftRack = buildServerRack(m, 0.84, 2.25, 0.9, m.emeraldGlow, 'RADIANT', 'RADIOLOGY', '#34d399');
    leftRack.position.set(-0.52, 0.16, -0.14);
    root.add(leftRack);

    const rightRack = buildServerRack(m, 0.84, 2.25, 0.9, m.emeraldGlow, 'CUPID', 'CARDIOLOGY', '#34d399');
    rightRack.position.set(0.52, 0.16, -0.14);
    root.add(rightRack);

    // Front Clinical EHR Order Display Kiosk
    const kioskStand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.0, 12), m.chrome);
    kioskStand.position.set(0, 0.65, 0.62);
    root.add(kioskStand);
    const epicScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.84, 0.06),
      [m.chassis, m.chassis, m.chassis, m.chassis, new THREE.MeshBasicMaterial({ map: createScreenTexture('epic') }), m.chassis]
    );
    epicScreen.position.set(0, 1.38, 0.68);
    epicScreen.rotation.x = -0.12;
    root.add(epicScreen);

    labelHeight = 2.95;
  } else if (nodeConfig.type === 'hl7') {
    // Architectural Glass-and-Obsidian HL7 <-> MWL Routing Nexus
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.78, 1.88, 8), m.chassis);
    core.position.set(0, 1.1, 0);
    core.castShadow = true;
    root.add(core);

    const glassShell = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.84, 1.72, 8), m.rackGlass);
    glassShell.position.set(0, 1.1, 0);
    root.add(glassShell);

    const hl7Band = new THREE.Mesh(new THREE.CylinderGeometry(0.67, 0.69, 0.14, 8), m.emeraldGlow);
    hl7Band.position.set(0, 0.82, 0);
    root.add(hl7Band);

    const mwlBand = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.65, 0.14, 8), m.cyanGlow);
    mwlBand.position.set(0, 1.56, 0);
    root.add(mwlBand);

    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 0.38),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('HL7 ⇄ MWL', 'PORT 6661 / 105', '#34d399') })
    );
    badge.position.set(0, 1.2, 0.79);
    root.add(badge);

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.03, 12, 48), m.emeraldGlow);
    ring1.position.set(0, 1.12, 0);
    ring1.rotation.x = Math.PI / 2.35;
    root.add(ring1);
    animParts.push({ mesh: ring1, kind: 'spinY', speed: 0.75 });

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.026, 12, 42), m.cyanGlow);
    ring2.position.set(0, 1.52, 0);
    ring2.rotation.x = -Math.PI / 2.9;
    root.add(ring2);
    animParts.push({ mesh: ring2, kind: 'spinY', speed: -1.1 });

    labelHeight = 2.8;
  } else if (nodeConfig.type === 'pacs') {
    // Flagship 3-Tier Data Center Core: Glass-Door 42U PACS_PROD + CPACS_CORE + Exception Pod + Sculpted Cloud VNA!
    const pacsRack = buildServerRack(m, 0.96, 2.75, 0.96, m.cyanGlow, 'PACS_PROD', 'NVMe :104', '#22d3ee');
    pacsRack.position.set(-0.86, 0.16, -0.34);
    root.add(pacsRack);

    const cpacsRack = buildServerRack(m, 0.96, 2.75, 0.96, m.violetGlow, 'CPACS_CORE', 'CINE :11112', '#a78bfa');
    cpacsRack.position.set(0.86, 0.16, -0.34);
    root.add(cpacsRack);

    // Glowing fiber-optic patch trunks arching into Cloud VNA
    [
      { x: -0.86, mat: m.cyanGlow },
      { x: 0.86, mat: m.violetGlow },
    ].forEach(({ x, mat }) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 2.9, -0.34),
        new THREE.Vector3(x * 0.55, 3.4, -0.22),
        new THREE.Vector3(x * 0.16, 3.72, -0.15),
      ]);
      const fiber = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.036, 8, false), mat);
      root.add(fiber);
    });

    // Front Order-Match / Exception Queue Pod
    const exPod = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.08, 0.74), m.slateDark);
    exPod.position.set(0, 0.7, 0.8);
    exPod.castShadow = true;
    root.add(exPod);
    const exBadge = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 0.38),
      new THREE.MeshBasicMaterial({ map: createBadgeTexture('ORDER MATCH', 'EXCEPTION Q', '#fbbf24') })
    );
    exBadge.position.set(0, 0.86, 1.18);
    root.add(exBadge);

    // Sculpted Translucent 3D Cloud VNA Vault Overhead + Inner Matrix Core!
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(0, 3.85, -0.15);
    const cloudMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.72,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const puffs = [
      [0, 0.12, 0, 0.5],
      [-0.46, -0.02, 0, 0.36],
      [0.46, -0.02, 0, 0.36],
      [0, 0.02, 0.28, 0.32],
      [0, 0.02, -0.28, 0.32],
    ];
    puffs.forEach(([px, py, pz, r]) => {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 18), cloudMat);
      sp.position.set(px, py, pz);
      cloudGroup.add(sp);
    });

    const vnaInner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true })
    );
    cloudGroup.add(vnaInner);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.032, 14, 56), m.cyanGlow);
    halo.rotation.x = Math.PI / 2;
    cloudGroup.add(halo);
    root.add(cloudGroup);
    animParts.push({ mesh: cloudGroup, kind: 'floatSpin', baseY: 3.85 });

    labelHeight = 4.85;
  } else if (nodeConfig.type === 'workstation') {
    // Calibrated Barco 6MP Reading Room — Motorized Sit-Stand Desk, VESA Arms, Rear Bias Light & 5-Star Chair!
    const wsGroup = new THREE.Group();
    wsGroup.rotation.y = -Math.PI * 0.42;

    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 2.55), m.carbon);
    desk.position.set(0, 0.94, 0);
    desk.castShadow = true;
    wsGroup.add(desk);

    // Motorized sit-stand T-legs
    for (const dz of [-1.04, 1.04]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.14), m.chassis);
      foot.position.set(0, 0.19, dz);
      wsGroup.add(foot);
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.12), m.chrome);
      col.position.set(-0.08, 0.56, dz);
      wsGroup.add(col);
    }

    // 3 Ultra-Thin Bezel Displays on Articulated VESA Monitor Arms
    const monConfigs = [
      { z: -0.76, x: -0.18, rotY: 0.26, mode: 'ct', w: 0.72, h: 0.92 },
      { z: 0.02, x: -0.32, rotY: 0.0, mode: 'mri', w: 0.72, h: 0.92 },
      { z: 0.8, x: -0.16, rotY: -0.28, mode: 'ehr', w: 0.68, h: 0.62 },
    ];

    monConfigs.forEach((mc) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.44, 12), m.chrome);
      pole.position.set(mc.x - 0.08, 1.18, mc.z);
      wsGroup.add(pole);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.05, mc.h, mc.w), [
        new THREE.MeshBasicMaterial({ map: createScreenTexture(mc.mode) }),
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
        m.chassis,
      ]);
      bezel.position.set(mc.x, 1.54, mc.z);
      bezel.rotation.y = mc.rotY;
      bezel.castShadow = true;
      wsGroup.add(bezel);
    });

    // Keyboard, Mouse & Cradled Handheld PowerScribe Dictation Mic
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.66), m.chassis);
    kb.position.set(0.24, 0.99, -0.05);
    wsGroup.add(kb);
    const mouse = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.06, 6, 10), m.slateDark);
    mouse.rotation.z = Math.PI / 2;
    mouse.position.set(0.24, 1.0, 0.44);
    wsGroup.add(mouse);

    const micDock = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.06, 16), m.emeraldGlow);
    micDock.position.set(0.24, 1.0, 0.68);
    wsGroup.add(micDock);
    const micWand = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.18, 6, 10), m.slateDark);
    micWand.position.set(0.24, 1.14, 0.68);
    micWand.rotation.z = -0.32;
    wsGroup.add(micWand);

    // Detailed 5-Star Caster Ergonomic High-Back Reading Chair
    const chairX = 0.92;
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.05), m.chrome);
      spoke.position.set(chairX + Math.cos(ang) * 0.18, 0.2, Math.sin(ang) * 0.18);
      spoke.rotation.y = -ang;
      wsGroup.add(spoke);
    }
    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.42, 12), m.chrome);
    chairStem.position.set(chairX, 0.42, 0);
    wsGroup.add(chairStem);
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.5), m.carbon);
    chairSeat.position.set(chairX, 0.64, 0);
    wsGroup.add(chairSeat);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.46), m.carbon);
    chairBack.position.set(chairX + 0.22, 1.02, 0);
    chairBack.rotation.z = -0.1;
    wsGroup.add(chairBack);

    // Ambient clinical rear bias-lighting bar
    const biasLight = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.06, 2.0), m.cyanGlow);
    biasLight.position.set(-0.5, 1.04, 0);
    wsGroup.add(biasLight);

    root.add(wsGroup);
    labelHeight = 2.68;
  }

  // Fault beacon
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0 });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), beaconMat);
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
