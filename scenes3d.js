import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const C = {
  bg: 0xeef5ff,
  blue: 0x2563eb,
  sky: 0x0ea5e9,
  purple: 0x7c3aed,
  emerald: 0x10b981,
  amber: 0xf59e0b,
  gold: 0xfbbf24,
  coral: 0xf97316,
  red: 0xdc2626,
  pcb: 0x0f766e,
  chip: 0x1e293b,
  cardboard: 0xd9a066,
  cardboardDark: 0xb57d45,
  stickyYellow: 0xfef08a,
  stickyPink: 0xfbcfe8,
  metal: 0x94a3b8,
  off: 0xcbd5e1,
  white: 0xffffff,
};

const at = (obj, x, y, z = 0) => { obj.position.set(x, y, z); return obj; };

const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.42,
    metalness: opts.metalness ?? 0.08,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    transparent: (opts.opacity ?? 1) < 1,
    opacity: opts.opacity ?? 1,
  });

const wire = (geo, color = 0x64748b, opacity = 0.35) =>
  new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));

function makeCanvasTex(w, h, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  drawFn(canvas.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLabel(text, textColor = '#0f172a', borderColor = '#2563eb', scaleX = 1.8, scaleY = 0.46) {
  const tex = makeCanvasTex(320, 84, (ctx) => {
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(8, 10, 304, 64, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 160, 43, 276);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  s.scale.set(scaleX, scaleY, 1);
  return s;
}

function makeCardboardBox(w = 1.3, h = 1.0, d = 1.0, color = C.cardboard, faceText = '') {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, { roughness: 0.75 }));
  body.add(wire(body.geometry, C.cardboardDark, 0.45));
  g.add(body);
  g.add(new THREE.Mesh(new THREE.BoxGeometry(w * 0.22, h * 0.99, d + 0.025), mat(0xfde68a, { roughness: 0.5 })));
  const flapGeo = new THREE.BoxGeometry(w * 0.52, 0.055, d * 0.94);
  const lFlap = new THREE.Mesh(flapGeo, mat(C.cardboardDark, { roughness: 0.8 }));
  lFlap.position.set(-w * 0.36, h * 0.56, 0); lFlap.rotation.z = 0.55;
  const rFlap = new THREE.Mesh(flapGeo, mat(C.cardboardDark, { roughness: 0.8 }));
  rFlap.position.set(w * 0.36, h * 0.56, 0); rFlap.rotation.z = -0.55;
  g.add(lFlap, rFlap);
  if (faceText) {
    const tex = makeCanvasTex(256, 160, (ctx, cw, ch) => {
      ctx.fillStyle = '#fffdf7'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.roundRect(12, 16, cw - 24, ch - 32, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 54px Menlo, Monaco, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(faceText, cw / 2, ch / 2 + 2, cw - 44);
    });
    const stamp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.78, h * 0.52), new THREE.MeshBasicMaterial({ map: tex }));
    stamp.position.set(0, -0.02, d / 2 + 0.025);
    g.add(stamp);
  }
  return g;
}

function makeStickyNote(text, color = C.stickyYellow) {
  const g = new THREE.Group();
  const note = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.92, 0.08), mat(color, { roughness: 0.7 }));
  note.add(wire(note.geometry, 0x94a3b8, 0.3));
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.11), mat(0xffffff, { opacity: 0.78 }));
  tape.position.set(0, 0.44, 0.02);
  const tex = makeCanvasTex(256, 192, (ctx, cw, ch) => {
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 64px -apple-system, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cw / 2, ch / 2 + 4, cw - 28);
  });
  const txt = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  txt.position.set(0, -0.02, 0.055);
  g.add(note, tape, txt);
  return g;
}

function makePadlock(scale = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.65, 0.32), mat(C.gold, { metalness: 0.55, roughness: 0.28 }));
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 10, 24, Math.PI), mat(C.metal, { metalness: 0.75, roughness: 0.25 }));
  shackle.position.y = 0.3;
  const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.36, 12), mat(C.chip));
  keyhole.rotation.x = Math.PI / 2;
  g.add(body, shackle, keyhole);
  g.scale.setScalar(scale);
  return g;
}

function makeGpsPin(color = C.red, scale = 1) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 22), mat(color, { roughness: 0.3 }));
  head.position.y = 0.55;
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), mat(C.white));
  dot.position.set(0, 0.55, 0.31);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.78, 22), mat(color, { roughness: 0.3 }));
  tip.rotation.z = Math.PI; tip.position.y = 0.05;
  g.add(head, dot, tip);
  g.scale.setScalar(scale);
  return g;
}

function makeSwitchUnit(x, bitIndex) {
  const g = new THREE.Group();
  g.position.set(x, 0, 0);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.4, 0.18), mat(C.white, { roughness: 0.35 }));
  plate.add(wire(plate.geometry, 0x94a3b8, 0.45));
  const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.22), mat(C.off, { roughness: 0.4 }));
  paddle.position.set(0, 0, 0.14); paddle.userData = { bitIndex };
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.26, 16), mat(C.metal, { metalness: 0.7, roughness: 0.25 }));
  base.position.set(0, 1.15, 0);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 20), mat(0xe2e8f0, { roughness: 0.2 }));
  bulb.position.set(0, 1.56, 0); bulb.userData = { bitIndex };
  const valLbl = at(makeLabel(`+${1 << (7 - bitIndex)}`, '#334155', '#94a3b8', 0.85, 0.32), 0, -1.08, 0.25);
  const stateLbl = at(makeLabel('0', '#475569', '#94a3b8', 0.48, 0.3), 0, 2.25, 0.2);
  g.add(plate, paddle, base, bulb, valLbl, stateLbl);
  return { group: g, paddle, bulb, stateLbl };
}

function updateStateSprite(sprite, isOn) {
  const tex = makeCanvasTex(160, 84, (ctx) => {
    ctx.fillStyle = isOn ? '#fef3c7' : '#ffffff';
    ctx.strokeStyle = isOn ? '#d97706' : '#94a3b8';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(10, 10, 140, 64, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isOn ? '#92400e' : '#64748b';
    ctx.font = 'bold 46px Menlo, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isOn ? '1' : '0', 80, 44);
  });
  sprite.material.map.dispose();
  sprite.material.map = tex;
  sprite.material.needsUpdate = true;
}

function makeApple() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), mat(0xef4444, { roughness: 0.35 }));
  body.scale.set(1, 0.92, 1);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.24, 8), mat(0x78350f));
  stem.position.set(0, 0.46, 0); stem.rotation.z = -0.15;
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat(0x16a34a));
  leaf.scale.set(1.5, 0.35, 0.8); leaf.position.set(0.14, 0.48, 0); leaf.rotation.z = 0.4;
  g.add(body, stem, leaf);
  return g;
}

function makeMango() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 20), mat(0xf59e0b, { roughness: 0.38 }));
  body.scale.set(1.25, 0.82, 0.88); body.rotation.z = -0.3;
  const blush = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), mat(0xf97316, { opacity: 0.55 }));
  blush.position.set(0.15, 0.08, 0.14);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.18, 8), mat(0x78350f));
  stem.position.set(-0.42, 0.16, 0); stem.rotation.z = 1.2;
  g.add(body, blush, stem);
  return g;
}

function makeBanana() {
  const g = new THREE.Group();
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 12, 24, Math.PI * 0.88), mat(0xfde047, { roughness: 0.42 }));
  arc.rotation.z = Math.PI * 0.65;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), mat(0x713f12));
  tip.position.set(-0.34, 0.25, 0);
  g.add(arc, tip);
  return g;
}

function makeOrange() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.39, 20, 20), mat(0xf97316, { roughness: 0.62 }));
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), mat(0x16a34a));
  leaf.scale.set(1.4, 0.32, 0.8); leaf.position.set(0.08, 0.41, 0); leaf.rotation.z = 0.3;
  g.add(body, leaf);
  return g;
}

export class Scene3D {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.onBitToggle = callbacks.onBitToggle || null;
    this.onModeCaption = callbacks.onModeCaption || null;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(C.bg, 0.015);
    this.camera = new THREE.PerspectiveCamera(44, 16 / 10, 0.1, 140);
    this.camera.position.set(0, 1.0, 10.6);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    // Dribbble-grade procedural studio reflections (gold, glass, RAM pins, cart metal!)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;
    pmrem.dispose();

    // Soft three-point studio lighting + real cast shadows
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xc7d2fe, 0.72));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.35);
    sun.position.set(7, 13, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 36;
    const d = 8.5;
    sun.shadow.camera.left = -d; sun.shadow.camera.right = d;
    sun.shadow.camera.top = d; sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0006;
    sun.shadow.radius = 4;
    const rim = new THREE.DirectionalLight(0x93c5fd, 0.65);
    rim.position.set(-9, 6, -8);
    this.scene.add(sun, rim);

    // Subtle soft shadow floor + refined faint studio grid
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ color: 0x152e2d, opacity: 0.12 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -3.15;
    shadowFloor.receiveShadow = true;
    this.scene.add(shadowFloor);

    const grid = new THREE.GridHelper(64, 42, 0xc7d8ec, 0xe2ecf7);
    grid.position.y = -3.16;
    this.scene.add(grid);

    this.groups = {};
    this.switchUnits = [];
    this.lastSwitchStates = Array(8).fill(-1);
    this.hitTargets = [];
    this.extraOranges = [];
    this.decoderPulses = [];
    this.lockerPos = [];
    this.lockShake = 0;
    this.targetLockerIdx = 3;
    this.activeMode = 'hero';
    this.bitState = [0, 1, 0, 0, 0, 0, 0, 1];
    this.mouse = { x: 0, y: 0 };
    this.orbit = { yaw: 0, pitch: 0, dragging: false, lastX: 0, lastY: 0 };
    this.targetCam = { x: 0, y: 1.0, z: 10.6, lookX: 0, lookY: 0 };
    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2();

    this.zoomOffset = 0;
    this.paused = false;
    this.autoTour = false;
    this._buildAllGroups();
    // Enable soft shadows on every solid mesh across all 18 scenes
    Object.values(this.groups).forEach((g) => {
      g.traverse((obj) => {
        if (obj.isMesh && !obj.material.transparent) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    });
    this.setMode('hero');
    this._bindEvents();

    this.timer = new THREE.Timer();
    this._animate();
  }

  _bindEvents() {
    window.addEventListener('mousemove', (e) => {
      const r = this.canvas.getBoundingClientRect();
      this.mouse.x = ((e.clientX - r.left) / (r.width || 1)) * 2 - 1;
      this.mouse.y = -((e.clientY - r.top) / (r.height || 1)) * 2 + 1;
      if (this.orbit.dragging) {
        this.orbit.yaw = Math.max(-1.1, Math.min(1.1, this.orbit.yaw + (e.clientX - this.orbit.lastX) * 0.006));
        this.orbit.pitch = Math.max(-0.5, Math.min(0.6, this.orbit.pitch + (e.clientY - this.orbit.lastY) * 0.005));
        this.orbit.lastX = e.clientX;
        this.orbit.lastY = e.clientY;
      } else if (this.activeMode === 'bits') {
        this.pointerNDC.set(this.mouse.x, this.mouse.y);
        this.raycaster.setFromCamera(this.pointerNDC, this.camera);
        this.canvas.style.cursor = this.raycaster.intersectObjects(this.hitTargets, false).length > 0 ? 'pointer' : 'grab';
      } else {
        this.canvas.style.cursor = 'grab';
      }
    });
    window.addEventListener('mouseup', () => { this.orbit.dragging = false; });
    this.canvas.addEventListener('mousedown', (e) => {
      this.orbit.dragging = true;
      this.orbit.lastX = e.clientX;
      this.orbit.lastY = e.clientY;
    });
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoomBy(e.deltaY * 0.004);
    }, { passive: false });
    this.canvas.addEventListener('click', (e) => {
      if (this.activeMode !== 'bits' || !this.onBitToggle) return;
      const r = this.canvas.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - r.left) / (r.width || 1)) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - r.top) / (r.height || 1)) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.hitTargets, false);
      if (hits.length > 0 && hits[0].object.userData.bitIndex !== undefined) {
        this.onBitToggle(hits[0].object.userData.bitIndex);
      }
    });
  }

  _buildAllGroups() {
    this.groups.hero = this._buildHeroLaptop();
    this.groups.data_forms = this._buildDataForms();
    this.groups.switches = this._buildSingleSwitch();
    this.groups.bits = this._buildSwitchWall();
    this.groups.bytes = this._buildByteScale();
    this.groups.binary5 = this._buildBinaryFive();
    this.groups.ram = this._buildRAMStick();
    this.groups.types_shelf = this._buildTypesShelf();
    this.groups.decoder_box = this._buildDecoderSplitter();
    this.groups.object_card = this._buildObjectCube();
    this.groups.variables = this._buildVariableRebind();
    this.groups.pointers = this._buildAliasXY();
    this.groups.list = this._buildFruitCart();
    this.groups.tuple = this._buildLockedCoords();
    this.groups.dict = this._buildStudentLockers();
    this.groups.mut_vs_imm = this._buildMutableVsImmutable();
    this.groups.student_hub = this._buildStudentFolder();
    this.groups.summary = this._buildTrophyDesk();
    Object.values(this.groups).forEach((g) => { g.visible = false; this.scene.add(g); });
  }

  _buildHeroLaptop() {
    const g = new THREE.Group();
    const base = at(new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 3.4), mat(0xe2e8f0, { metalness: 0.35, roughness: 0.3 })), 0, -1.1, 0);
    base.add(wire(base.geometry, 0x94a3b8, 0.4));
    const keys = at(new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 1.8), mat(0x334155)), 0, -0.96, -0.35);
    const trackpad = at(new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.8), mat(0xcbd5e1)), 0, -0.97, 1.0);
    const lid = new THREE.Group();
    lid.position.set(0, -1.0, -1.65); lid.rotation.x = -0.22;
    const frame = at(new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.3, 0.18), mat(0x1e293b)), 0, 1.65, 0);
    const stex = makeCanvasTex(512, 320, (ctx) => {
      const gr = ctx.createLinearGradient(0, 0, 512, 320);
      gr.addColorStop(0, '#152e2d'); gr.addColorStop(1, '#1d5752');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, 512, 320);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 34px Menlo, monospace'; ctx.textAlign = 'center';
      ctx.fillText('01000001  =  65 / "A"', 256, 98);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 26px Menlo, monospace';
      ctx.fillText('student = "Aman", age = 20', 256, 166);
      ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 24px Menlo, monospace';
      ctx.fillText('[marks] · (gps) · {student}', 256, 232);
    });
    const screen = at(new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.85), new THREE.MeshBasicMaterial({ map: stex })), 0, 1.65, 0.11);
    lid.add(frame, screen);
    const box = at(makeCardboardBox(0.95, 0.72, 0.72, C.cardboard, '20'), 3.25, 0.35, 0.25);
    box.userData = { float: true, baseY: 0.35, phase: 0.2 };
    const lock = at(makePadlock(0.75), -3.15, 0.45, 0.45);
    lock.userData = { float: true, baseY: 0.45, phase: 1.8 };
    g.add(base, keys, trackpad, lid, box, lock);
    g.rotation.y = -0.26;
    return g;
  }

  _buildDataForms() {
    const g = new THREE.Group();
    const bookTex = makeCanvasTex(256, 320, (ctx, w, h) => {
      ctx.fillStyle = '#2563eb'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, 32, h);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 80px Georgia, serif';
      ctx.textAlign = 'center'; ctx.fillText('ABC', w / 2 + 10, 150);
      ctx.font = 'bold 28px sans-serif'; ctx.fillText('TEXT DATA', w / 2 + 10, 220);
    });
    const book = at(new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.48, 0.34), mat(0x2563eb)), -2.7, 0.6, 0);
    book.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.44), new THREE.MeshBasicMaterial({ map: bookTex })), 0, 0, 0.18));
    book.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.38, 0.28), mat(0xfefce8)), 0.56, 0, 0));

    const picTex = makeCanvasTex(256, 200, (ctx, w, h) => {
      ctx.fillStyle = '#bae6fd'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(195, 52, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(75, 78); ctx.lineTo(165, h); ctx.fill();
      ctx.fillStyle = '#166534'; ctx.beginPath(); ctx.moveTo(95, h); ctx.lineTo(185, 92); ctx.lineTo(w, h); ctx.fill();
    });
    const frame = at(new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.15, 0.16), mat(C.coral)), -0.9, 0.6, 0);
    frame.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.92), new THREE.MeshBasicMaterial({ map: picTex })), 0, 0, 0.095));

    const wave = at(new THREE.Group(), 0.9, 0.6, 0);
    const spk = at(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.42, 18), mat(C.chip)), -0.55, 0, 0);
    spk.rotation.z = -Math.PI / 2; wave.add(spk);
    [0.45, 0.95, 1.4, 0.85, 0.55].forEach((h, i) => {
      const bar = at(new THREE.Mesh(new THREE.BoxGeometry(0.14, h, 0.2), mat(C.emerald)), -0.1 + i * 0.22, 0, 0);
      bar.userData = { waveBar: true, phase: i * 0.75 };
      wave.add(bar);
    });

    const dieTex = (count) => makeCanvasTex(200, 200, (ctx) => {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 200, 200);
      ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 190, 190);
      ctx.fillStyle = '#0f172a';
      const pts = { 5: [[50, 50], [150, 50], [100, 100], [50, 150], [150, 150]], 3: [[50, 50], [100, 100], [150, 150]], 1: [[100, 100]] }[count] || [[100, 100]];
      pts.forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 19, 0, Math.PI * 2); ctx.fill(); });
    });
    const die = at(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), [
      new THREE.MeshBasicMaterial({ map: dieTex(3) }), new THREE.MeshBasicMaterial({ map: dieTex(3) }),
      new THREE.MeshBasicMaterial({ map: dieTex(1) }), new THREE.MeshBasicMaterial({ map: dieTex(1) }),
      new THREE.MeshBasicMaterial({ map: dieTex(5) }), new THREE.MeshBasicMaterial({ map: dieTex(5) }),
    ]), 2.75, 0.6, 0);
    die.rotation.set(0.25, -0.35, 0);

    g.add(book, frame, wave, die);
    [[-2.7, 'Text'], [-0.9, 'Image'], [0.95, 'Sound'], [2.75, 'Number']].forEach(([x, t]) => {
      g.add(at(makeLabel(t, '#0f172a', '#1d5752', 1.15, 0.34), x, -0.5, 0.35));
    });
    const binTex = makeCanvasTex(640, 80, (ctx) => {
      ctx.fillStyle = '#152e2d'; ctx.beginPath(); ctx.roundRect(6, 6, 628, 68, 18); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 34px Menlo, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('01000001   01101101   00000101   11010110', 320, 42, 588);
    });
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(6.8, 0.8), new THREE.MeshBasicMaterial({ map: binTex, transparent: true })), 0, -1.55, 0.25));
    g.rotation.y = -0.1;
    return g;
  }

  _buildSingleSwitch() {
    const g = new THREE.Group();
    this.heroSwitch = makeSwitchUnit(0, 0);
    this.heroSwitch.group.scale.setScalar(1.45);
    this.heroSwitch.group.position.set(0, -0.1, 0);
    this.heroSwitch.stateLbl.visible = false;
    g.add(this.heroSwitch.group);
    this.voltLabel = at(makeLabel('OFF · 0 V · bit = 0', '#475569', '#94a3b8', 2.9, 0.48), 0, -2.55, 0.35);
    g.add(this.voltLabel);
    g.rotation.y = -0.18;
    return g;
  }

  _buildSwitchWall() {
    const g = new THREE.Group();
    const backboard = at(new THREE.Mesh(new THREE.BoxGeometry(10.6, 4.1, 0.22), mat(0xe2e8f0, { roughness: 0.6 })), 0, 0.35, -0.32);
    backboard.add(wire(backboard.geometry, 0x94a3b8, 0.4)); g.add(backboard);
    this.switchUnits = []; this.hitTargets = [];
    for (let i = 0; i < 8; i++) {
      const u = makeSwitchUnit((i - 3.5) * 1.24, i);
      g.add(u.group); this.switchUnits.push(u); this.hitTargets.push(u.paddle, u.bulb);
    }
    g.add(at(makeLabel('CLICK ANY SWITCH OR BULB!', '#b45309', '#f59e0b', 3.9, 0.46), 0, 2.95, 0.2));
    g.position.set(0, -0.2, 0); g.rotation.y = -0.12;
    return g;
  }

  _buildByteScale() {
    const g = new THREE.Group();
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), mat(C.amber)), -2.6, 1.55, 0));
    g.add(at(makeLabel('1 Bit = 0 or 1', '#92400e', '#f59e0b', 2.0, 0.36), -0.7, 1.55, 0.2));
    for (let i = 0; i < 4; i++) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), mat(C.sky)), -2.6 + i * 0.56, 0.72, 0));
    g.add(at(makeLabel('1 Nibble = 4 bits', '#0369a1', '#0ea5e9', 2.2, 0.36), 1.15, 0.72, 0.2));
    for (let i = 0; i < 8; i++) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), mat(C.emerald)), -2.6 + i * 0.56, -0.12, 0));
    g.add(at(makeLabel('1 Byte = 8 bits', '#065f46', '#10b981', 2.1, 0.36), 2.9, -0.12, 0.2));
    [
      { x: -2.1, h: 0.65, c: C.blue, t: 'KiB (1,024 B)' },
      { x: 0, h: 1.05, c: C.purple, t: 'MiB (1,024 KiB)' },
      { x: 2.1, h: 1.5, c: C.coral, t: 'GiB (1,024 MiB)' },
    ].forEach((u) => {
      g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.5, u.h, 0.9), mat(u.c)), u.x, u.h / 2 - 2.35, 0));
      g.add(at(makeLabel(u.t, '#0f172a', '#64748b', 1.85, 0.34), u.x, u.h - 2.02, 0.4));
    });
    g.rotation.y = -0.1;
    return g;
  }

  _buildBinaryFive() {
    const g = new THREE.Group();
    const vals = [128, 64, 32, 16, 8, 4, 2, 1];
    const bits = [0, 0, 0, 0, 0, 1, 0, 1];
    vals.forEach((v, i) => {
      const x = (i - 3.5) * 1.1;
      const on = bits[i] === 1;
      const h = on ? (v === 4 ? 2.5 : 1.75) : 0.48;
      const col = at(new THREE.Mesh(new THREE.BoxGeometry(0.84, h, 0.86), mat(on ? C.amber : C.off)), x, h / 2 - 1.35, 0);
      col.add(wire(col.geometry, on ? 0xb45309 : 0x94a3b8, 0.45)); g.add(col);
      g.add(at(makeLabel(String(bits[i]), on ? '#92400e' : '#64748b', on ? '#f59e0b' : '#cbd5e1', 0.65, 0.32), x, h - 1.0, 0.45));
      g.add(at(makeLabel(String(v), '#334155', '#94a3b8', 0.78, 0.3), x, -1.78, 0.35));
    });
    g.add(at(makeLabel('4 + 1 = 5   (00000101₂)', '#1d4ed8', '#2563eb', 3.4, 0.48), 0, 2.0, 0.2));
    g.rotation.y = -0.1;
    return g;
  }

  _buildRAMStick() {
    const g = new THREE.Group();
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.2, 0.22), mat(C.pcb, { roughness: 0.45 }));
    pcb.add(wire(pcb.geometry, 0x064e3b, 0.45)); g.add(pcb);
    for (let i = 0; i < 20; i++) {
      if (i === 9) continue;
      g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, 0.25), mat(C.gold, { metalness: 0.75, roughness: 0.25 })), (i - 9.5) * 0.32, -1.12, 0));
    }
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 1.06;
      g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.18, 0.2), mat(C.chip)), x, 0.15, 0.18));
      g.add(at(makeLabel('0x' + (0x1000 + i * 4).toString(16).toUpperCase(), '#0f172a', '#0f766e', 1.0, 0.33), x, 0.15, 0.46));
    }
    this.ramLaser = at(new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.45, 0.7), mat(C.amber, { emissive: C.amber, emissiveIntensity: 0.55, opacity: 0.85 })), 0, 0, 0.28);
    g.add(this.ramLaser, at(makeLabel('BYTE-ADDRESSABLE RAM STICK', '#0f766e', '#0f766e', 3.4, 0.44), 0, 1.78, 0.2));
    g.rotation.y = -0.18;
    return g;
  }

  _buildTypesShelf() {
    const g = new THREE.Group();
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.24, 1.8), mat(0xe2e8f0)), 0, -1.15, 0));
    const intTex = makeCanvasTex(220, 220, (ctx) => {
      ctx.fillStyle = '#2563eb'; ctx.fillRect(0, 0, 220, 220);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 92px Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('65', 110, 100);
      ctx.font = 'bold 26px sans-serif'; ctx.fillStyle = '#bfdbfe'; ctx.fillText('INTEGER', 110, 175);
    });
    const fltTex = makeCanvasTex(280, 160, (ctx) => {
      ctx.fillStyle = '#0ea5e9'; ctx.fillRect(0, 0, 280, 160);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
      for (let i = 0; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(20 + i * 24, 160); ctx.lineTo(20 + i * 24, i % 5 === 0 ? 115 : 132); ctx.stroke(); }
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 64px Menlo, monospace'; ctx.textAlign = 'center'; ctx.fillText('3.14', 140, 74);
    });
    const tileTex = makeCanvasTex(220, 240, (ctx) => {
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, 220, 240);
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 210, 230);
      ctx.fillStyle = '#78350f'; ctx.font = 'bold 124px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('A', 110, 148);
      ctx.font = 'bold 26px Menlo, monospace'; ctx.fillText('U+0041', 110, 205);
    });
    const boolTex = makeCanvasTex(240, 130, (ctx) => {
      ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.roundRect(4, 4, 232, 122, 60); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(174, 65, 44, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('TRUE', 82, 76);
    });
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.32, 1.0), [mat(C.blue), mat(C.blue), mat(C.blue), mat(C.blue), new THREE.MeshBasicMaterial({ map: intTex }), mat(C.blue)]), -2.7, -0.35, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.92, 0.72), [mat(C.sky), mat(C.sky), mat(C.sky), mat(C.sky), new THREE.MeshBasicMaterial({ map: fltTex }), mat(C.sky)]), -0.9, -0.55, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.34, 0.3), [mat(0xfde68a), mat(0xfde68a), mat(0xfde68a), mat(0xfde68a), new THREE.MeshBasicMaterial({ map: tileTex }), mat(0xfde68a)]), 0.95, -0.35, 0));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.82), new THREE.MeshBasicMaterial({ map: boolTex, transparent: true })), 2.75, -0.35, 0.15));
    [[-2.7, 'int'], [-0.9, 'float (IEEE 754)'], [0.95, 'str (Unicode)'], [2.75, 'bool']].forEach(([x, t]) => {
      g.add(at(makeLabel(t, '#0f172a', '#1d5752', 1.5, 0.34), x, 0.92, 0.3));
    });
    g.rotation.y = -0.1;
    return g;
  }

  _buildDecoderSplitter() {
    const g = new THREE.Group();
    const byteTex = makeCanvasTex(280, 110, (ctx) => {
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(0, 0, 280, 110);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 44px Menlo, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('01000001', 140, 56);
    });
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.86, 0.82), [mat(C.blue), mat(C.blue), mat(C.blue), mat(C.blue), new THREE.MeshBasicMaterial({ map: byteTex }), mat(C.blue)]), -2.5, 0, 0));
    const prism = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.35, 3), mat(C.purple, { opacity: 0.85 }));
    prism.rotation.z = Math.PI / 2;
    g.add(prism, at(makeLabel('TYPE DECODER', '#6d28d9', '#7c3aed', 1.95, 0.38), 0, -1.35, 0.3));
    g.add(at(makeCardboardBox(1.25, 0.88, 0.82, 0xa7f3d0, '65'), 2.45, 1.0, 0));
    g.add(at(makeCardboardBox(1.25, 0.88, 0.82, 0xfed7aa, "'A'"), 2.45, -1.0, 0));
    const c1 = new THREE.LineCurve3(new THREE.Vector3(-1.45, 0, 0), new THREE.Vector3(-0.6, 0, 0));
    const c2 = new THREE.LineCurve3(new THREE.Vector3(0.6, 0.2, 0), new THREE.Vector3(1.8, 1.0, 0));
    const c3 = new THREE.LineCurve3(new THREE.Vector3(0.6, -0.2, 0), new THREE.Vector3(1.8, -1.0, 0));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c1, 4, 0.08, 8, false), mat(C.blue)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c2, 4, 0.07, 8, false), mat(C.emerald)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c3, 4, 0.07, 8, false), mat(C.coral)));
    g.add(at(makeLabel('Integer → 65', '#065f46', '#10b981', 1.75, 0.38), 2.45, 1.95, 0.3));
    g.add(at(makeLabel("ASCII → 'A'", '#9a3412', '#f97316', 1.75, 0.38), 2.45, -0.05, 0.3));
    const p1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat(C.gold, { emissive: C.amber, emissiveIntensity: 0.7 })); p1.userData = { curve: c1, off: 0 };
    const p2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat(C.emerald, { emissive: C.emerald, emissiveIntensity: 0.7 })); p2.userData = { curve: c2, off: 0.4 };
    const p3 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat(C.coral, { emissive: C.coral, emissiveIntensity: 0.7 })); p3.userData = { curve: c3, off: 0.7 };
    this.decoderPulses = [p1, p2, p3];
    g.add(p1, p2, p3);
    g.rotation.y = -0.14;
    return g;
  }

  _buildObjectCube() {
    const g = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.1, 2.2), mat(C.sky, { opacity: 0.14 }));
    shell.add(wire(shell.geometry, C.blue, 0.75));
    g.add(shell);
    g.add(at(makeCardboardBox(1.55, 1.05, 1.0, 0xa7f3d0, '20'), 0, -0.62, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 0.16), mat(C.amber)), 0, 1.05, 0.95));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.48, 0.16), mat(C.purple)), 0, 0.4, 0.95));
    g.add(at(makeLabel('Identity: id(age)', '#92400e', '#f59e0b', 2.45, 0.38), 0, 1.05, 1.32));
    g.add(at(makeLabel('Type: <class int>', '#6d28d9', '#7c3aed', 2.35, 0.36), 0, 0.4, 1.32));
    g.add(at(makeLabel('Value: 20', '#065f46', '#10b981', 1.7, 0.36), 0, -1.65, 0.65));
    g.rotation.y = -0.2;
    return g;
  }

  _buildVariableRebind() {
    const g = new THREE.Group();
    g.add(at(makeCardboardBox(1.3, 0.95, 0.95, 0x93c5fd, '10'), -2.45, -0.8, 0));
    g.add(at(makeCardboardBox(1.3, 0.95, 0.95, 0xfde68a, '"Hello"'), 0, -0.8, 0));
    g.add(at(makeCardboardBox(1.3, 0.95, 0.95, 0xa7f3d0, '3.14'), 2.45, -0.8, 0));
    [[-2.45, 'int'], [0, 'str'], [2.45, 'float']].forEach(([x, t]) => {
      g.add(at(makeLabel(t, '#0f172a', '#64748b', 0.95, 0.32), x, -1.78, 0.4));
    });
    this.movingNote = at(makeStickyNote('x', C.stickyYellow), -2.45, 1.15, 0.25);
    this.movingString = at(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 8), mat(C.amber)), -2.45, 0.25, 0.12);
    g.add(this.movingNote, this.movingString);
    g.rotation.y = -0.1;
    return g;
  }

  _buildAliasXY() {
    const g = new THREE.Group();
    g.add(at(makeCardboardBox(1.45, 1.05, 1.0, 0x93c5fd, '10'), 1.85, 0.9, 0));
    g.add(at(makeCardboardBox(1.45, 1.05, 1.0, 0xa7f3d0, '20'), 1.85, -1.15, 0));
    g.add(at(makeStickyNote('x', C.stickyYellow), -2.05, 1.1, 0));
    g.add(at(makeStickyNote('y', C.stickyPink), -2.05, -0.85, 0));
    const yCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.5, -0.85, 0), new THREE.Vector3(0, 0.15, 0), new THREE.Vector3(1.12, 0.72, 0));
    const xTo10 = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.5, 1.1, 0), new THREE.Vector3(-0.1, 1.45, 0), new THREE.Vector3(1.12, 1.05, 0));
    const xTo20 = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.5, 1.1, 0), new THREE.Vector3(0.05, -0.1, 0.25), new THREE.Vector3(1.12, -1.1, 0));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(yCurve, 22, 0.06, 8, false), mat(0xdb2777)));
    this.arrowX10 = new THREE.Mesh(new THREE.TubeGeometry(xTo10, 22, 0.065, 8, false), mat(C.amber));
    this.arrowX20 = new THREE.Mesh(new THREE.TubeGeometry(xTo20, 22, 0.065, 8, false), mat(C.emerald));
    this.arrowX20.visible = false;
    g.add(this.arrowX10, this.arrowX20, at(makeLabel('x = 10; y = x  →  x = 20', '#1d4ed8', '#2563eb', 3.4, 0.42), 0, 2.2, 0.2));
    g.rotation.y = -0.14;
    return g;
  }

  _buildFruitCart() {
    const g = new THREE.Group();
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.16, 2.0), mat(C.metal, { metalness: 0.7, roughness: 0.25 })), 0, -1.2, 0));
    [[-2.0, 0.8], [2.0, 0.8], [-2.0, -0.8], [2.0, -0.8]].forEach(([wx, wz]) => {
      const wheel = at(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 20), mat(C.chip)), wx, -1.55, wz);
      wheel.rotation.x = Math.PI / 2; g.add(wheel);
    });
    const basket = at(new THREE.Mesh(new THREE.BoxGeometry(5.1, 1.5, 1.95), mat(0x93c5fd, { opacity: 0.12 })), 0, -0.35, 0);
    basket.add(wire(basket.geometry, C.blue, 0.85)); g.add(basket);
    const handle = at(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.1, 14), mat(C.coral)), -2.9, 0.72, 0);
    handle.rotation.x = Math.PI / 2;
    const barL = at(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 10), mat(C.metal, { metalness: 0.7 })), -2.68, 0.2, 0.9);
    barL.rotation.z = 0.32;
    const barR = barL.clone(); barR.position.z = -0.9;
    g.add(handle, barL, barR);
    g.add(at(makeApple(), -1.75, -0.62, 0), at(makeMango(), -0.6, -0.62, 0), at(makeBanana(), 0.55, -0.6, 0));
    g.add(at(makeLabel('[0] Apple', '#991b1b', '#ef4444', 1.15, 0.34), -1.75, 0.72, 0.5));
    g.add(at(makeLabel('[1] Mango', '#92400e', '#f59e0b', 1.15, 0.34), -0.6, 0.72, 0.5));
    g.add(at(makeLabel('[2] Banana', '#854d0e', '#eab308', 1.2, 0.34), 0.55, 0.72, 0.5));
    this.extraOranges = [];
    for (let i = 0; i < 3; i++) {
      const org = at(makeOrange(), 1.7, -0.62 + i * 0.65, 0); org.visible = false;
      g.add(org); this.extraOranges.push(org);
    }
    this.orangeLbl = at(makeLabel('[3] Orange', '#9a3412', '#f97316', 1.15, 0.34), 1.7, 0.72, 0.5);
    this.orangeLbl.visible = false;
    g.add(this.orangeLbl, at(makeLabel('fruits = ["Apple", "Mango", "Banana"]', '#1d4ed8', '#2563eb', 4.1, 0.44), 0, 1.8, 0.2));
    g.rotation.y = -0.2;
    return g;
  }

  _buildLockedCoords() {
    const g = new THREE.Group();
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 3.6, 28), mat(C.purple, { opacity: 0.2, roughness: 0.14 }));
    tube.rotation.z = Math.PI / 2;
    const capL = at(new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.34, 28), mat(C.purple, { metalness: 0.3 })), -1.85, 0, 0);
    capL.rotation.z = Math.PI / 2;
    const capR = capL.clone(); capR.position.x = 1.85;
    g.add(tube, capL, capR);
    g.add(at(makeCardboardBox(1.1, 0.85, 0.85, 0xbae6fd, '10'), -0.85, 0, 0));
    g.add(at(makeCardboardBox(1.1, 0.85, 0.85, 0xa7f3d0, '20'), 0.85, 0, 0));
    g.add(at(makeLabel('[0] = 10', '#0369a1', '#0ea5e9', 1.1, 0.34), -0.85, 1.45, 0.3));
    g.add(at(makeLabel('[1] = 20', '#065f46', '#10b981', 1.1, 0.34), 0.85, 1.45, 0.3));
    this.tuplePadlock = at(makePadlock(1.3), 0, -1.05, 1.18);
    g.add(this.tuplePadlock, at(makeGpsPin(C.red, 0.78), 0, 1.22, 0));
    g.add(at(makeLabel('coordinates = (10, 20) · LOCKED', '#6d28d9', '#7c3aed', 4.1, 0.44), 0, 2.55, 0.2));
    g.rotation.y = -0.18;
    return g;
  }

  _buildStudentLockers() {
    const g = new THREE.Group();
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.6, 1.35), mat(0xe2e8f0));
    cabinet.add(wire(cabinet.geometry, 0x64748b, 0.5)); g.add(cabinet);
    const entries = { 1: 'name: Aman', 3: 'age: 20', 6: 'branch: IT' };
    this.lockerPos = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        const x = (c - 1.5) * 1.34;
        const y = r === 0 ? 0.86 : -0.86;
        this.lockerPos.push(new THREE.Vector3(x, y, 1.45));
        const has = entries[idx] !== undefined;
        const door = at(new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.56, 0.14), mat(has ? C.emerald : 0xcbd5e1)), x, y, 0.72);
        door.add(wire(door.geometry, has ? 0x059669 : 0x64748b, 0.5));
        door.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.12), mat(C.chip)), 0.42, 0, 0.1));
        g.add(door);
        g.add(at(makeLabel(has ? entries[idx] : `#${idx}`, has ? '#065f46' : '#475569', has ? '#10b981' : '#94a3b8', has ? 1.24 : 0.72, 0.34), x, y + 0.15, 0.98));
      }
    }
    this.lookupKey = new THREE.Group();
    this.lookupKey.add(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 10, 20), mat(C.gold, { metalness: 0.7 })));
    this.lookupKey.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.11, 0.08), mat(C.gold, { metalness: 0.7 })), 0.55, 0, 0));
    this.lookupKey.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.22, 0.08), mat(C.gold, { metalness: 0.7 })), 0.78, -0.13, 0));
    this.lookupKey.position.copy(this.lockerPos[3]);
    g.add(this.lookupKey, at(makeLabel('student = {name, age, branch}', '#047857', '#10b981', 3.7, 0.44), 0, 2.35, 0.3));
    g.rotation.y = -0.16;
    return g;
  }

  _buildMutableVsImmutable() {
    const g = new THREE.Group();
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 1.3), mat(C.coral)), -2.0, -0.95, 0));
    g.add(at(makeCardboardBox(0.78, 0.78, 0.78, 0xfed7aa, '10'), -2.85, -0.45, 0));
    g.add(at(makeCardboardBox(0.78, 0.78, 0.78, 0xfed7aa, '20'), -2.0, -0.45, 0));
    this.mutBlock30 = at(makeCardboardBox(0.78, 0.78, 0.78, C.coral, '30'), -1.15, -0.45, 0);
    g.add(this.mutBlock30, at(makeLabel('MUTABLE: a.append(30)', '#9a3412', '#f97316', 2.65, 0.42), -2.0, 1.35, 0.3));
    const sealed = at(new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.4, 1.35), mat(C.purple, { opacity: 0.22 })), 2.0, -0.35, 0);
    sealed.add(wire(sealed.geometry, C.purple, 0.85)); g.add(sealed);
    g.add(at(makeCardboardBox(0.78, 0.78, 0.78, 0xddd6fe, '10'), 1.52, -0.38, 0));
    g.add(at(makeCardboardBox(0.78, 0.78, 0.78, 0xddd6fe, '20'), 2.48, -0.38, 0));
    g.add(at(makePadlock(0.82), 2.0, -0.95, 0.88));
    g.add(at(makeLabel('IMMUTABLE: (10, 20)', '#6d28d9', '#7c3aed', 2.55, 0.42), 2.0, 1.35, 0.3));
    g.rotation.y = -0.12;
    return g;
  }

  _buildStudentFolder() {
    const g = new THREE.Group();
    const idTex = makeCanvasTex(280, 320, (ctx) => {
      ctx.fillStyle = '#059669'; ctx.fillRect(0, 0, 280, 88);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 88, 280, 232);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('STUDENT ID', 140, 54);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 46px Georgia, serif'; ctx.fillText('Aman', 140, 175);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 26px Menlo, monospace'; ctx.fillText('dict: student', 140, 250);
    });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.3, 0.34), [mat(C.emerald), mat(C.emerald), mat(C.emerald), mat(C.emerald), new THREE.MeshBasicMaterial({ map: idTex }), mat(C.emerald)]));
    g.add(at(makeCardboardBox(1.15, 0.85, 0.85, 0x93c5fd, '20'), -2.9, 1.0, 0));
    const marksBar = at(new THREE.Group(), -2.9, -1.05, 0);
    [0.85, 0.98, 0.72].forEach((h, i) => marksBar.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.38, h * 1.1, 0.55), mat(C.coral)), (i - 1) * 0.48, h * 0.55 - 0.5, 0)));
    g.add(marksBar, at(makeGpsPin(C.red, 1.15), 2.9, -0.35, 0));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-1.0, 0.55, 0), new THREE.Vector3(-2.3, 1.0, 0)), 4, 0.055, 8, false), mat(C.blue)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-1.0, -0.55, 0), new THREE.Vector3(-2.2, -1.0, 0)), 4, 0.055, 8, false), mat(C.coral)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(1.0, 0, 0), new THREE.Vector3(2.45, 0.1, 0)), 4, 0.055, 8, false), mat(C.purple)));
    g.add(at(makeLabel('age: 20 (int)', '#1d4ed8', '#2563eb', 1.6, 0.34), -2.9, 1.9, 0.3));
    g.add(at(makeLabel('marks: [85,90,78]', '#9a3412', '#f97316', 2.05, 0.34), -2.9, -0.02, 0.3));
    g.add(at(makeLabel('location: (30.9, 75.8)', '#991b1b', '#dc2626', 2.35, 0.36), 2.9, 1.25, 0.3));
    g.rotation.y = -0.12;
    return g;
  }

  _buildTrophyDesk() {
    const g = new THREE.Group();
    const desk = at(new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.24, 2.4), mat(0xe2e8f0)), 0, -1.2, 0);
    desk.add(wire(desk.geometry, 0x94a3b8, 0.4)); g.add(desk);
    const sw = makeSwitchUnit(-2.5, 0); sw.group.scale.setScalar(0.62); sw.group.position.set(-2.5, -0.35, 0); sw.stateLbl.visible = false;
    g.add(sw.group, at(makeApple(), -0.85, -0.62, 0), at(makePadlock(0.95), 0.85, -0.6, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.28, 0.55), mat(C.emerald)), 2.55, -0.45, 0));
    [[-2.5, 'Bits = Switch'], [-0.85, 'List = Cart'], [0.85, 'Tuple = Lock'], [2.55, 'Dict = Locker']].forEach(([x, t]) => {
      g.add(at(makeLabel(t, '#0f172a', '#1d5752', 1.55, 0.36), x, 0.98, 0.3));
    });
    g.rotation.y = -0.12;
    return g;
  }

  setMode(mode) {
    this.activeMode = this.groups[mode] ? mode : 'hero';
    Object.entries(this.groups).forEach(([name, group]) => { group.visible = name === this.activeMode; });
    const captions = {
      hero: '3D Laptop · Live preview of the data journey',
      data_forms: 'Book, Photo, Sound & Die → Binary 0s and 1s',
      switches: 'Single Switch & Bulb · OFF (0 V) ↔ ON (High V)',
      bits: 'Interactive 8-Switch Wall · Click switches or bulbs!',
      bytes: 'Exact Scale: 1 Bit → Nibble → Byte → KiB/MiB/GiB',
      binary5: 'Binary Place Values · 4 + 1 = 5 (00000101₂)',
      ram: 'Green DIMM RAM Stick · Laser scans hex addresses',
      types_shelf: 'Literal int (65), float (3.14), str ("A"), bool (TRUE)',
      decoder_box: 'Decoder Prism · Same 01000001 → 65 OR "A"',
      object_card: 'Python Object X-Ray · Identity + Type + Value',
      variables: 'Sticky Note x moving from 10 → "Hello" → 3.14',
      pointers: 'Assignment: x = 10; y = x  →  x = 20 (y stays 10!)',
      list: 'Shopping Cart · Real Apple, Mango, Banana (+ Orange!)',
      tuple: 'Sealed Time Capsule + Padlock + GPS Pin: (10, 20)',
      dict: 'Student Lockers: name→Aman, age→20, branch→IT',
      mut_vs_imm: 'Open Mutable List [10,20,30] vs Sealed Tuple (10,20)',
      student_hub: 'Student ID ("Aman") linked to age, marks & GPS pin',
      summary: 'Your 4 Memorable Objects: Switch, Cart, Lock, Locker',
    };
    if (this.onModeCaption) this.onModeCaption(captions[this.activeMode] || '');
    const wide = ['bits', 'binary5', 'bytes', 'types_shelf', 'data_forms', 'student_hub', 'summary'];
    this.targetCam = { x: 0, y: 0.9, z: wide.includes(this.activeMode) ? 12.2 : 10.2, lookX: 0, lookY: 0 };
    this.orbit.yaw = 0; this.orbit.pitch = 0; this.zoomOffset = 0;
  }

  zoomBy(delta) {
    this.zoomOffset = Math.max(-4.0, Math.min(5.5, this.zoomOffset + delta));
  }
  setPaused(p) { this.paused = Boolean(p); }
  setAutoTour(on) { this.autoTour = Boolean(on); }

  setBits(bits) { this.bitState = bits.slice(0, 8); }
  setFruitCount(n) {
    const oranges = Math.max(0, Math.min(3, n - 3));
    this.extraOranges.forEach((o, i) => { o.visible = i < oranges; });
    if (this.orangeLbl) this.orangeLbl.visible = oranges > 0;
  }
  setAliasState(step) {
    if (this.arrowX10 && this.arrowX20) {
      this.arrowX10.visible = step < 2;
      this.arrowX20.visible = step >= 2;
    }
  }
  shakeLock() { this.lockShake = 1.0; }
  pointLocker(idx) { this.targetLockerIdx = Math.max(0, Math.min(7, idx)); }

  _animate() {
    requestAnimationFrame(() => this._animate());
    if (this.paused || document.hidden) return; // 0% GPU while modal open or tab hidden!
    this.timer.update();
    const t = this.timer.getElapsed();
    if (this.autoTour && !this.orbit.dragging) this.orbit.yaw = Math.sin(t * 0.55) * 0.72;

    const tx = this.targetCam.x + this.mouse.x * 0.48 + Math.sin(this.orbit.yaw) * 4.2;
    const ty = this.targetCam.y + this.mouse.y * 0.3 + this.orbit.pitch * 3.2;
    const tz = this.targetCam.z + this.zoomOffset - (1 - Math.cos(this.orbit.yaw)) * 1.4;
    this.camera.position.x += (tx - this.camera.position.x) * 0.06;
    this.camera.position.y += (ty - this.camera.position.y) * 0.06;
    this.camera.position.z += (tz - this.camera.position.z) * 0.06;
    this.camera.lookAt(this.targetCam.lookX, this.targetCam.lookY, 0);

    const active = this.groups[this.activeMode];
    if (!active) { this.renderer.render(this.scene, this.camera); return; }

    if (this.activeMode === 'hero') {
      active.rotation.y = -0.26 + Math.sin(t * 0.4) * 0.1;
      active.children.forEach((c) => { if (c.userData.float) c.position.y = c.userData.baseY + Math.sin(t * 1.6 + c.userData.phase) * 0.14; });
    } else if (this.activeMode === 'data_forms') {
      active.children.forEach((c) => c.children?.forEach?.((sub) => {
        if (sub.userData.waveBar) sub.scale.y = 0.65 + Math.abs(Math.sin(t * 3.2 + sub.userData.phase)) * 0.65;
      }));
    } else if (this.activeMode === 'switches' && this.heroSwitch) {
      const isOn = Math.sin(t * 1.35) > 0;
      this.heroSwitch.paddle.rotation.x += ((isOn ? -0.32 : 0.32) - this.heroSwitch.paddle.rotation.x) * 0.15;
      this.heroSwitch.paddle.material.color.lerp(new THREE.Color(isOn ? C.amber : C.off), 0.15);
      this.heroSwitch.bulb.material.color.lerp(new THREE.Color(isOn ? 0xfde047 : 0xe2e8f0), 0.15);
      this.heroSwitch.bulb.material.emissive.lerp(new THREE.Color(isOn ? 0xf59e0b : 0x000000), 0.15);
      this.heroSwitch.bulb.material.emissiveIntensity += ((isOn ? 0.95 : 0) - this.heroSwitch.bulb.material.emissiveIntensity) * 0.15;
      if (this.voltOn !== isOn) {
        this.voltOn = isOn;
        const tex = makeCanvasTex(320, 84, (ctx) => {
          ctx.fillStyle = isOn ? '#fffbeb' : '#ffffff'; ctx.strokeStyle = isOn ? '#d97706' : '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.roundRect(8, 10, 304, 64, 18); ctx.fill(); ctx.stroke();
          ctx.fillStyle = isOn ? '#b45309' : '#475569'; ctx.font = 'bold 26px -apple-system, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(isOn ? 'ON · High V · bit = 1' : 'OFF · 0 V · bit = 0', 160, 43);
        });
        this.voltLabel.material.map.dispose(); this.voltLabel.material.map = tex; this.voltLabel.material.needsUpdate = true;
      }
    } else if (this.activeMode === 'bits') {
      this.switchUnits.forEach((u, i) => {
        const isOn = this.bitState[i] === 1;
        u.paddle.rotation.x += ((isOn ? -0.32 : 0.32) - u.paddle.rotation.x) * 0.16;
        u.paddle.material.color.lerp(new THREE.Color(isOn ? C.amber : C.off), 0.15);
        u.bulb.material.color.lerp(new THREE.Color(isOn ? 0xfde047 : 0xe2e8f0), 0.15);
        u.bulb.material.emissive.lerp(new THREE.Color(isOn ? 0xf59e0b : 0x000000), 0.15);
        u.bulb.material.emissiveIntensity += ((isOn ? 0.9 : 0) - u.bulb.material.emissiveIntensity) * 0.15;
        if (this.lastSwitchStates[i] !== this.bitState[i]) {
          this.lastSwitchStates[i] = this.bitState[i];
          updateStateSprite(u.stateLbl, isOn);
        }
      });
    } else if (this.activeMode === 'ram' && this.ramLaser) {
      this.ramLaser.position.x = Math.sin(t * 0.95) * 2.8;
    } else if (this.activeMode === 'decoder_box' && this.decoderPulses) {
      this.decoderPulses.forEach((p) => { p.position.copy(p.userData.curve.getPointAt((t * 0.55 + p.userData.off) % 1)); });
    } else if (this.activeMode === 'variables' && this.movingNote && this.movingString) {
      const targetX = [-2.45, 0, 2.45][Math.floor((t * 0.52) % 3)];
      this.movingNote.position.x += (targetX - this.movingNote.position.x) * 0.09;
      this.movingString.position.x = this.movingNote.position.x;
      this.movingNote.position.y = 1.15 + Math.sin(t * 2.0) * 0.06;
    } else if (this.activeMode === 'tuple' && this.tuplePadlock) {
      if (this.lockShake > 0.01) { this.lockShake *= 0.9; this.tuplePadlock.rotation.z = Math.sin(t * 45) * 0.25 * this.lockShake; }
      else this.tuplePadlock.rotation.z = 0;
    } else if (this.activeMode === 'dict' && this.lookupKey && this.lockerPos[this.targetLockerIdx]) {
      this.lookupKey.position.lerp(this.lockerPos[this.targetLockerIdx], 0.08);
      this.lookupKey.rotation.z = Math.sin(t * 2.0) * 0.1;
    } else if (this.activeMode === 'mut_vs_imm' && this.mutBlock30) {
      this.mutBlock30.position.y = -0.45 + Math.max(0, Math.sin(t * 1.4)) * 0.5;
    } else {
      active.rotation.y = -0.14 + Math.sin(t * 0.35) * 0.07;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
