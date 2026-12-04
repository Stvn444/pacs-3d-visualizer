import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CAMERA_PRESETS, LINKS, NODES, ZONES } from '../data/pacsData.js';
import { buildNodeModel } from './models.js';

function createArchitecturalFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#070e1c';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural tile seams + corner crosshairs
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
  for (let x = 0; x <= 512; x += 128) {
    for (let y = 0; y <= 512; y += 128) {
      ctx.fillRect(x - 1, y - 1, 3, 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PROTOCOL_COLORS = {
  dicom: 0x22d3ee,
  hl7: 0x34d399,
  cpacs: 0xa78bfa,
  fault: 0xf43f5e,
  warn: 0xf59e0b,
};

function createConduitFlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  // Base subtle glow + bright directional comet streaks along U
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(0, 0, 256, 16);

  for (let start = 0; start < 256; start += 64) {
    const grad = ctx.createLinearGradient(start, 0, start + 42, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.7, 'rgba(255,255,255,0.92)');
    grad.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(start, 0, 42, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3.5, 1);
  return tex;
}

function drawLiveEcg(canvas, phase) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#040814';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(167,139,250,0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i < w; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
  }

  ctx.strokeStyle = '#a78bfa';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const shift = Math.floor(phase * 55);
  for (let x = 0; x < w; x += 2) {
    const p = (x + shift) % 64;
    let y = 112;
    if (p > 18 && p < 24) y = 102;
    else if (p >= 28 && p < 31) y = 126;
    else if (p >= 31 && p < 35) y = 52;
    else if (p >= 35 && p < 39) y = 132;
    else if (p >= 44 && p < 54) y = 94;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.fillStyle = '#c4b5fd';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('CPACS XA · 72 BPM', 12, 24);
  ctx.fillStyle = '#34d399';
  ctx.fillText('LIVE CINE', 172, 24);
}

function createZoneLabelTexture(text, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 64);

  const hexStr = '#' + accentHex.toString(16).padStart(6, '0');
  ctx.fillStyle = hexStr;
  ctx.globalAlpha = 0.85;
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class PacsScene {
  constructor(canvas, labelsLayer, callbacks = {}) {
    this.canvas = canvas;
    this.labelsLayer = labelsLayer;
    this.callbacks = callbacks;

    this.nodeMap = new Map();
    this.linkMap = new Map();
    this.packets = [];
    this.pulseWaves = [];
    this.selectedNodeId = null;
    this.hoveredNodeId = null;
    this.leftInsetPx = 382;
    this.clock = new THREE.Clock();

    // Camera transition target
    this.camLerp = null;

    this.initRenderer();
    this.initEnvironment();
    this.initZones();
    this.initNodes();
    this.initLinks();
    this.initInteraction();
    this.applyViewportFraming();

    this.animate = this.animate.bind(this);
    this.animate();
  }

  setLeftInset(px) {
    this.leftInsetPx = px;
    this.applyViewportFraming();
  }

  applyViewportFraming() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    // Shift optical center right by half the left panel width so 3D targets center cleanly in open canvas
    const effectiveOffset = w > 960 && this.leftInsetPx > 0 ? -Math.round(this.leftInsetPx * 0.48) : 0;
    if (effectiveOffset !== 0) {
      this.camera.setViewOffset(w, h, effectiveOffset, 0, w, h);
    } else {
      this.camera.clearViewOffset();
    }
    this.camera.updateProjectionMatrix();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040812);
    this.scene.fog = new THREE.FogExp2(0x040812, 0.0155);

    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 150);
    this.camera.position.set(...CAMERA_PRESETS.overview.pos);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    // Studio PBR environment reflections for brushed aluminum, medical clearcoat & glass server racks
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.65;
    pmrem.dispose();

    // Tasteful selective UnrealBloom post-processing (glows emissive lasers & conduits without washing white hardware!)
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.34, 0.48, 0.88);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.maxPolarAngle = Math.PI / 2.08;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 42;
    this.controls.target.set(...CAMERA_PRESETS.overview.target);

    this.controls.addEventListener('start', () => {
      this.camLerp = null;
    });

    window.addEventListener('resize', () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      this.renderer.setSize(nw, nh);
      this.composer.setSize(nw, nh);
      this.bloomPass.setSize(nw, nh);
      this.applyViewportFraming();
    });
  }

  initEnvironment() {
    // Clinical command-center lighting
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.85);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xe0f2fe, 1.5);
    key.position.set(12, 22, 16);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -22;
    key.shadow.camera.right = 22;
    key.shadow.camera.top = 16;
    key.shadow.camera.bottom = -16;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    const rimCyan = new THREE.PointLight(0x22d3ee, 18, 30, 1.5);
    rimCyan.position.set(-10, 7, -8);
    this.scene.add(rimCyan);

    const rimViolet = new THREE.PointLight(0xa78bfa, 14, 28, 1.5);
    rimViolet.position.set(10, 7, 8);
    this.scene.add(rimViolet);

    // Architectural semi-gloss clinical slate floor
    const floorTex = createArchitecturalFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 120),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.3,
        metalness: 0.36,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle floating atmospheric data motes for depth
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = 0.6 + Math.random() * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.085,
      transparent: true,
      opacity: 0.35,
    });
    this.atmosphere = new THREE.Points(ptsGeo, ptsMat);
    this.scene.add(this.atmosphere);
  }

  initZones() {
    ZONES.forEach((z) => {
      const plateGeo = new THREE.PlaneGeometry(z.width, z.depth);
      const plateMat = new THREE.MeshBasicMaterial({
        color: z.color,
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
      });
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.rotation.x = -Math.PI / 2;
      plate.position.set(z.x, 0.005, 0);
      this.scene.add(plate);

      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(z.width, 0.02, z.depth));
      const border = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: z.color,
          transparent: true,
          opacity: 0.34,
        })
      );
      border.position.set(z.x, 0.015, 0);
      this.scene.add(border);

      const labelTex = createZoneLabelTexture(z.label, z.color);
      const labelPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(z.width * 0.94, 0.68),
        new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, depthWrite: false })
      );
      labelPlane.rotation.x = -Math.PI / 2;
      labelPlane.position.set(z.x, 0.025, z.depth / 2 + 0.52);
      this.scene.add(labelPlane);
    });

    // Glowing architectural floor flow chevrons guiding eye from Zone 1 -> 2 -> 3 -> 4
    const chevronXs = [-7.1, 0.65, 8.15];
    const chevMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    chevronXs.forEach((cx) => {
      for (const offset of [-0.28, 0.28]) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.44, 3), chevMat);
        cone.rotation.z = -Math.PI / 2;
        cone.rotation.x = Math.PI / 2;
        cone.position.set(cx + offset, 0.03, 0);
        this.scene.add(cone);
      }
    });
  }

  initNodes() {
    NODES.forEach((cfg) => {
      const built = buildNodeModel(cfg);
      built.root.position.set(...cfg.position);
      this.scene.add(built.root);

      // Create crisp HTML overlay label
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `node-label proto-${cfg.protocol}`;
      const aeKey = Object.keys(cfg.specs)[0];
      const aeVal = cfg.specs[aeKey].split(' ')[0];
      el.innerHTML = `<span class="node-label-dot"></span><span>${cfg.shortName}</span><span class="node-label-ae">${aeVal}</span>`;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectNode(cfg.id);
      });
      this.labelsLayer.appendChild(el);

      this.nodeMap.set(cfg.id, {
        config: cfg,
        ...built,
        labelEl: el,
        status: 'healthy',
      });
    });
  }

  initLinks() {
    this.conduitTextures = [];
    LINKS.forEach((linkCfg) => {
      const fromNode = this.nodeMap.get(linkCfg.from);
      const toNode = this.nodeMap.get(linkCfg.to);
      if (!fromNode || !toNode) return;

      const start = new THREE.Vector3(...fromNode.config.position).add(new THREE.Vector3(0, 0.42, 0));
      const end = new THREE.Vector3(...toNode.config.position).add(new THREE.Vector3(0, 0.42, 0));
      const mid = start.clone().lerp(end, 0.5);
      mid.y += linkCfg.arcY || 0.75;
      mid.z += linkCfg.curveOffset || 0;

      const curve = new THREE.CatmullRomCurve3([start, mid, end]);
      const tubeGeo = new THREE.TubeGeometry(curve, 40, 0.04, 8, false);
      const baseColor = PROTOCOL_COLORS[linkCfg.protocol] || PROTOCOL_COLORS.dicom;
      const flowTex = createConduitFlowTexture();
      const tubeMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        alphaMap: flowTex,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      this.scene.add(mesh);

      // 3D Directional Arrowhead Cone embedded at midpoint showing exact flow direction!
      const midPt = curve.getPointAt(0.5);
      const tangent = curve.getTangentAt(0.5).normalize();
      const arrowMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.78,
      });
      const arrowMesh = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 10), arrowMat);
      arrowMesh.position.copy(midPt);
      arrowMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      this.scene.add(arrowMesh);

      // Floating Protocol Badge shown cleanly whenever this conduit is highlighted or faulted
      const badgeEl = document.createElement('div');
      badgeEl.className = `link-badge proto-${linkCfg.protocol}`;
      badgeEl.textContent = linkCfg.label;
      badgeEl.style.display = 'none';
      this.labelsLayer.appendChild(badgeEl);

      this.linkMap.set(linkCfg.id, {
        config: linkCfg,
        curve,
        midPt,
        mesh,
        mat: tubeMat,
        arrowMesh,
        arrowMat,
        badgeEl,
        showBadge: false,
        flowTex,
        baseColor,
        status: 'healthy',
      });

      // Spawn ambient background packets for continuous living telemetry
      const packetCount = linkCfg.id === 'pacs-ws' || linkCfg.id === 'ris-hl7' ? 2 : 1;
      for (let i = 0; i < packetCount; i++) {
        this.spawnPacket(linkCfg.id, {
          t: Math.random(),
          speed: 0.14 + Math.random() * 0.08,
          loop: true,
          radius: 0.095,
        });
      }
    });
  }

  spawnPacket(linkId, opts = {}) {
    const link = this.linkMap.get(linkId);
    if (!link) return null;

    const color = opts.color ?? link.baseColor;
    const radius = opts.radius ?? 0.14;
    const mat = new THREE.MeshBasicMaterial({ color });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 12), mat);

    // Subtle outer halo sphere
    const haloMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.35,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(radius * 2.1, 10, 10), haloMat);
    mesh.add(halo);

    this.scene.add(mesh);

    const packet = {
      linkId,
      mesh,
      mat,
      haloMat,
      t: opts.t ?? 0,
      speed: opts.speed ?? 0.38,
      loop: opts.loop ?? false,
      onComplete: opts.onComplete || null,
      burst: Boolean(opts.burst),
    };
    this.packets.push(packet);
    return packet;
  }

  spawnPulseWave(nodeId, colorHex) {
    const node = this.nodeMap.get(nodeId);
    if (!node) return;
    const ringGeo = new THREE.RingGeometry(0.9, 1.08, 40);
    const ringMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(node.config.position[0], 0.06, node.config.position[2]);
    this.scene.add(ring);
    this.pulseWaves.push({ mesh: ring, mat: ringMat, age: 0 });
  }

  fireStudyBurst(linkId, protocol = 'dicom', onComplete = null) {
    const link = this.linkMap.get(linkId);
    const color = PROTOCOL_COLORS[protocol] || PROTOCOL_COLORS.dicom;
    if (link) {
      this.spawnPulseWave(link.config.from, color);
    }
    // Lead packet + 2 crisp trailing spheres for unmistakable directional flow
    this.spawnPacket(linkId, {
      t: 0,
      speed: 0.56,
      loop: false,
      radius: 0.2,
      color,
      burst: true,
      onComplete: () => {
        if (link) this.spawnPulseWave(link.config.to, color);
        if (onComplete) onComplete();
      },
    });
    setTimeout(() => {
      this.spawnPacket(linkId, { t: 0, speed: 0.56, loop: false, radius: 0.13, color, burst: true });
    }, 85);
    setTimeout(() => {
      this.spawnPacket(linkId, { t: 0, speed: 0.56, loop: false, radius: 0.08, color, burst: true });
    }, 165);
  }

  initInteraction() {
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    this.canvas.addEventListener('pointerdown', (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    this.canvas.addEventListener('pointerup', (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore orbit drags

      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      const roots = Array.from(this.nodeMap.values()).map((n) => n.root);
      const hits = this.raycaster.intersectObjects(roots, true);
      if (hits.length > 0) {
        const hitNodeId = hits[0].object.userData.nodeId;
        if (hitNodeId) {
          this.selectNode(hitNodeId);
        }
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const roots = Array.from(this.nodeMap.values()).map((n) => n.root);
      const hits = this.raycaster.intersectObjects(roots, true);
      this.canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    });
  }

  selectNode(nodeId) {
    this.selectedNodeId = nodeId;
    this.nodeMap.forEach((n, id) => {
      n.labelEl.classList.toggle('selected', id === nodeId);
    });

    const node = this.nodeMap.get(nodeId);
    if (node) {
      // Visually spotlight this machine's direct inbound & outbound protocol wires!
      const connectedLinks = [];
      const connectedNodes = new Set([nodeId]);
      this.linkMap.forEach((l, lid) => {
        if (l.config.from === nodeId || l.config.to === nodeId) {
          connectedLinks.push(lid);
          connectedNodes.add(l.config.from);
          connectedNodes.add(l.config.to);
        }
      });
      this.setFocusHighlight(Array.from(connectedNodes), connectedLinks);

      const [x, y, z] = node.config.position;
      this.focusPoint([x + 3.2, y + 5.2, z + 7.2], [x, y + 1.2, z]);
      if (this.callbacks.onNodeSelect) {
        this.callbacks.onNodeSelect(node.config);
      }
    }
  }

  clearSelection() {
    this.selectedNodeId = null;
    this.nodeMap.forEach((n) => n.labelEl.classList.remove('selected'));
    this.clearFocusHighlight();
  }

  setCameraPreset(presetName) {
    const preset = CAMERA_PRESETS[presetName];
    if (!preset) return;
    this.focusPoint(preset.pos, preset.target);
  }

  focusPoint(posArr, targetArr) {
    this.camLerp = {
      pos: new THREE.Vector3(...posArr),
      target: new THREE.Vector3(...targetArr),
    };
  }

  applyScenarioVisuals(scenario) {
    this.clearFocusHighlight();
    const faultNodes = new Set(scenario.faultNodes || []);
    const warnNodes = new Set(scenario.warnNodes || []);
    const faultLinks = new Set(scenario.faultLinks || []);
    const warnLinks = new Set(scenario.warnLinks || []);

    this.nodeMap.forEach((n, id) => {
      n.labelEl.classList.remove('status-fault', 'status-warn');
      if (faultNodes.has(id)) {
        n.status = 'fault';
        n.ringMat.color.setHex(PROTOCOL_COLORS.fault);
        n.beaconMat.color.setHex(PROTOCOL_COLORS.fault);
        n.labelEl.classList.add('status-fault');
      } else if (warnNodes.has(id)) {
        n.status = 'warn';
        n.ringMat.color.setHex(PROTOCOL_COLORS.warn);
        n.beaconMat.color.setHex(PROTOCOL_COLORS.warn);
        n.labelEl.classList.add('status-warn');
      } else {
        n.status = 'healthy';
        n.ringMat.color.setHex(n.accentHex);
        n.beaconMat.opacity = 0;
      }
    });

    this.linkMap.forEach((l, id) => {
      l.badgeEl.classList.remove('fault', 'warn');
      if (faultLinks.has(id)) {
        l.status = 'fault';
        l.mat.color.setHex(PROTOCOL_COLORS.fault);
        l.mat.opacity = 0.88;
        l.arrowMat.color.setHex(PROTOCOL_COLORS.fault);
        l.arrowMat.opacity = 0.95;
        l.showBadge = true;
        l.badgeEl.classList.add('fault');
      } else if (warnLinks.has(id)) {
        l.status = 'warn';
        l.mat.color.setHex(PROTOCOL_COLORS.warn);
        l.mat.opacity = 0.65;
        l.arrowMat.color.setHex(PROTOCOL_COLORS.warn);
        l.arrowMat.opacity = 0.85;
        l.showBadge = true;
        l.badgeEl.classList.add('warn');
      } else {
        l.status = 'healthy';
        l.mat.color.setHex(l.baseColor);
        l.mat.opacity = 0.52;
        l.arrowMat.color.setHex(l.baseColor);
        l.arrowMat.opacity = 0.72;
        l.showBadge = false;
      }
    });

    if (scenario.focusCamera) {
      this.setCameraPreset(scenario.focusCamera);
    }
  }

  setFocusHighlight(nodeIds = [], linkIds = []) {
    const activeNodes = new Set(nodeIds);
    const activeLinks = new Set(linkIds);
    const hasFilter = activeNodes.size > 0 || activeLinks.size > 0;

    this.nodeMap.forEach((n, id) => {
      n.labelEl.classList.toggle('highlighted', hasFilter && activeNodes.has(id));
      n.labelEl.classList.toggle('dimmed', hasFilter && !activeNodes.has(id));
      n.focused = hasFilter && activeNodes.has(id);
    });

    this.linkMap.forEach((l, id) => {
      if (l.status === 'fault' || l.status === 'warn') return;
      if (!hasFilter) {
        l.mat.opacity = 0.52;
        l.arrowMat.opacity = 0.72;
        l.showBadge = false;
      } else if (activeLinks.has(id)) {
        l.mat.opacity = 0.96;
        l.arrowMat.opacity = 1.0;
        l.showBadge = true;
      } else {
        l.mat.opacity = 0.12;
        l.arrowMat.opacity = 0.14;
        l.showBadge = false;
      }
    });
  }

  clearFocusHighlight() {
    this.nodeMap.forEach((n) => {
      n.labelEl.classList.remove('highlighted', 'dimmed');
      n.focused = false;
    });
    this.linkMap.forEach((l) => {
      if (l.status === 'healthy') {
        l.mat.opacity = 0.52;
        l.arrowMat.opacity = 0.72;
        l.showBadge = false;
      }
    });
  }

  updateLabels() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const temp = new THREE.Vector3();

    this.nodeMap.forEach((n) => {
      temp.set(n.config.position[0], n.labelHeight, n.config.position[2]);
      temp.project(this.camera);

      if (temp.z > 1) {
        n.labelEl.style.display = 'none';
        return;
      }
      const x = (temp.x * 0.5 + 0.5) * w;
      const y = (-temp.y * 0.5 + 0.5) * h;
      // Hide labels clipped off-screen or tucked behind open left panel
      const behindLeft = w > 960 && this.leftInsetPx > 0 && x < this.leftInsetPx - 10;
      if (behindLeft || y < 74 || y > h - 48 || x > w - 20) {
        n.labelEl.style.display = 'none';
        return;
      }
      n.labelEl.style.display = 'flex';
      n.labelEl.style.left = `${x}px`;
      n.labelEl.style.top = `${y}px`;
    });

    // Project active/faulted link protocol badges cleanly onto screen
    this.linkMap.forEach((l) => {
      if (!l.showBadge) {
        l.badgeEl.style.display = 'none';
        return;
      }
      temp.copy(l.midPt);
      temp.y += 0.35;
      temp.project(this.camera);
      if (temp.z > 1) {
        l.badgeEl.style.display = 'none';
        return;
      }
      const x = (temp.x * 0.5 + 0.5) * w;
      const y = (-temp.y * 0.5 + 0.5) * h;
      const behindLeft = w > 960 && this.leftInsetPx > 0 && x < this.leftInsetPx + 10;
      if (behindLeft || y < 78 || y > h - 65 || x > w - 30) {
        l.badgeEl.style.display = 'none';
        return;
      }
      l.badgeEl.style.display = 'block';
      l.badgeEl.style.left = `${x}px`;
      l.badgeEl.style.top = `${y}px`;
    });
  }

  animate() {
    requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.getElapsedTime();

    if (this.atmosphere) {
      this.atmosphere.rotation.y = elapsed * 0.015;
    }

    // Smooth camera preset transition
    if (this.camLerp) {
      this.camera.position.lerp(this.camLerp.pos, 0.065);
      this.controls.target.lerp(this.camLerp.target, 0.065);
      if (
        this.camera.position.distanceTo(this.camLerp.pos) < 0.08 &&
        this.controls.target.distanceTo(this.camLerp.target) < 0.08
      ) {
        this.camLerp = null;
      }
    }

    this.controls.update();

    // Animate hardware parts & status beacons
    this.nodeMap.forEach((n) => {
      n.animParts.forEach((part) => {
        if (part.kind === 'spinY') {
          part.mesh.rotation.z += dt * part.speed;
        } else if (part.kind === 'spinX') {
          part.mesh.rotation.x += dt * part.speed;
        } else if (part.kind === 'floatSpin') {
          part.mesh.rotation.y += dt * 0.55;
          part.mesh.position.y = (part.baseY || 3.35) + Math.sin(elapsed * 2.1) * 0.1;
        } else if (part.kind === 'heartbeat') {
          const beat = 1 + Math.pow(Math.max(0, Math.sin(elapsed * 3.8)), 6) * 0.24;
          part.mesh.scale.set(beat, beat, beat);
          part.mesh.rotation.y += dt * 0.6;
        } else if (part.kind === 'swayZ') {
          part.mesh.rotation.z = part.baseRot + Math.sin(elapsed * 0.8) * 0.08;
        } else if (part.kind === 'pulse') {
          const s = 1 + Math.sin(elapsed * 3.0) * 0.015;
          part.mesh.scale.set(s, s, s);
        } else if (part.kind === 'scanSweep') {
          part.mesh.position.x = part.baseX + Math.sin(elapsed * 1.9) * part.range;
        } else if (part.kind === 'liveEcg') {
          if (!part.lastDraw || elapsed - part.lastDraw > 0.055) {
            part.lastDraw = elapsed;
            drawLiveEcg(part.canvas, elapsed);
            part.tex.needsUpdate = true;
          }
        }
      });

      if (n.status === 'fault' || n.status === 'warn') {
        const freq = n.status === 'fault' ? 6.5 : 3.5;
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * freq);
        n.beaconMat.opacity = 0.45 + pulse * 0.55;
        n.beacon.rotation.y += dt * 2.4;
        n.beacon.position.y = n.labelHeight - 0.18 + Math.sin(elapsed * 4) * 0.09;
        n.ringMat.opacity = 0.35 + pulse * 0.65;
      } else {
        n.ringMat.opacity =
          this.selectedNodeId === n.config.id || n.focused
            ? 0.95
            : 0.45;
      }
    });

    // Scroll glowing directional flow along conduits (stalls on fault)
    this.linkMap.forEach((l) => {
      if (l.status === 'fault') {
        l.mat.opacity = 0.4 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 7));
      } else if (l.flowTex) {
        const flowSpeed = l.status === 'warn' ? 0.18 : 0.65;
        l.flowTex.offset.x -= dt * flowSpeed;
      }
    });

    // Update packets along spline curves
    for (let i = this.packets.length - 1; i >= 0; i--) {
      const p = this.packets[i];
      const link = this.linkMap.get(p.linkId);
      if (!link) continue;

      if (link.status === 'fault' && !p.burst) {
        // Stalled / bouncing at fault barrier near 42% of conduit
        p.mat.color.setHex(PROTOCOL_COLORS.fault);
        p.haloMat.color.setHex(PROTOCOL_COLORS.fault);
        p.t = 0.18 + Math.abs(Math.sin(elapsed * 2.8 + i)) * 0.24;
      } else {
        if (!p.burst) {
          const targetCol = link.status === 'warn' ? PROTOCOL_COLORS.warn : link.baseColor;
          p.mat.color.setHex(targetCol);
          p.haloMat.color.setHex(targetCol);
        }
        const mult = link.status === 'warn' ? 0.35 : 1.0;
        p.t += dt * p.speed * mult;
      }

      if (p.t >= 1) {
        if (p.loop) {
          p.t = 0;
        } else {
          this.scene.remove(p.mesh);
          p.mesh.geometry.dispose();
          p.mat.dispose();
          p.haloMat.dispose();
          const cb = p.onComplete;
          this.packets.splice(i, 1);
          if (cb) cb();
          continue;
        }
      }

      const pt = link.curve.getPointAt(Math.min(Math.max(p.t, 0), 1));
      p.mesh.position.copy(pt);
    }

    // Animate expanding arrival/departure pulse waves
    for (let i = this.pulseWaves.length - 1; i >= 0; i--) {
      const w = this.pulseWaves[i];
      w.age += dt * 1.45;
      if (w.age >= 1) {
        this.scene.remove(w.mesh);
        w.mesh.geometry.dispose();
        w.mat.dispose();
        this.pulseWaves.splice(i, 1);
      } else {
        const s = 1 + w.age * 2.1;
        w.mesh.scale.set(s, s, 1);
        w.mat.opacity = (1 - w.age) * 0.78;
      }
    }

    this.updateLabels();
    this.composer.render();
  }
}
