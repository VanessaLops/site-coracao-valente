/* ==========================================================
   CENA 3D DO TOPO (Three.js)
   - Escudo da escolinha com espessura (camadas empilhadas)
   - Bola de futebol 3D nas cores do clube, quicando em órbita
   - Se o navegador não suportar WebGL, fica o escudo em CSS 3D
   ========================================================== */
import logoUrl from '../assets/images/logo-coracao-valente.png';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* Logo ampliado (bordas mais suaves) + silhueta branca para a espessura */
function buildLogoCanvases(img) {
  const scale = Math.min(4, 1024 / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);

  const face = makeCanvas(w, h);
  const fctx = face.getContext('2d');
  fctx.imageSmoothingEnabled = true;
  fctx.imageSmoothingQuality = 'high';
  fctx.drawImage(img, 0, 0, w, h);

  const edge = makeCanvas(w, h);
  const ectx = edge.getContext('2d');
  ectx.drawImage(face, 0, 0);
  ectx.globalCompositeOperation = 'source-in';
  ectx.fillStyle = '#ffffff';
  ectx.fillRect(0, 0, w, h);

  return { face, edge, aspect: img.naturalWidth / img.naturalHeight };
}

/* Textura da bola: gomos de icosaedro truncado (12 pentágonos + 20 hexágonos) */
function buildBallCanvases(size = 1024) {
  const W = size;
  const H = size / 2;
  const phi = (1 + Math.sqrt(5)) / 2;

  const ico = [];
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      ico.push([0, a, b * phi], [a, b * phi, 0], [b * phi, 0, a]);
    }
  }
  const dist2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
  const normalize = (v) => {
    const l = Math.hypot(v[0], v[1], v[2]);
    return [v[0] / l, v[1] / l, v[2] / l];
  };

  // Centros dos hexágonos = centros das faces do icosaedro
  const hex = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++)
      for (let k = j + 1; k < 12; k++) {
        const [A, B, C] = [ico[i], ico[j], ico[k]];
        if (Math.abs(dist2(A, B) - 4) < 1e-6 && Math.abs(dist2(B, C) - 4) < 1e-6 && Math.abs(dist2(A, C) - 4) < 1e-6) {
          hex.push(normalize([A[0] + B[0] + C[0], A[1] + B[1] + C[1], A[2] + B[2] + C[2]]));
        }
      }

  // Distância de cada tipo de face ao centro → projeção exata do poliedro na esfera
  const dP = (1 + 3 * phi * phi) / Math.sqrt(1 + phi * phi);
  const dH = Math.hypot(phi, 2 * phi + 1);
  const wP = dH / dP;

  const centers = [];
  ico.forEach((v) => {
    const n = normalize(v);
    centers.push({ x: n[0] * wP, y: n[1] * wP, z: n[2] * wP, pent: true });
  });
  hex.forEach((n) => centers.push({ x: n[0], y: n[1], z: n[2], pent: false }));

  const color = makeCanvas(W, H);
  const bump = makeCanvas(W, H);
  const cctx = color.getContext('2d');
  const bctx = bump.getContext('2d');
  const cImg = cctx.createImageData(W, H);
  const bImg = bctx.createImageData(W, H);

  const white = [244, 247, 245];
  const green = [10, 74, 45]; // verde do escudo
  const seam = [28, 38, 33];
  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  for (let y = 0; y < H; y++) {
    const theta = ((y + 0.5) / H) * Math.PI;
    const st = Math.sin(theta);
    const ct = Math.cos(theta);
    for (let x = 0; x < W; x++) {
      const ph = ((x + 0.5) / W) * Math.PI * 2;
      const dx = -Math.cos(ph) * st;
      const dy = ct;
      const dz = Math.sin(ph) * st;

      let best = -2;
      let second = -2;
      let pent = false;
      for (let i = 0; i < centers.length; i++) {
        const c = centers[i];
        const s = dx * c.x + dy * c.y + dz * c.z;
        if (s > best) {
          second = best;
          best = s;
          pent = c.pent;
        } else if (s > second) {
          second = s;
        }
      }

      const gap = best - second;
      const inside = smooth(0.0025, 0.009, gap); // 0 na costura, 1 no gomo
      const puff = 0.88 + 0.12 * smooth(0.0, 0.09, gap); // gomo "estufado"
      const base = pent ? green : white;
      const idx = (y * W + x) * 4;
      for (let ch = 0; ch < 3; ch++) {
        cImg.data[idx + ch] = (seam[ch] + (base[ch] * puff - seam[ch]) * inside) | 0;
      }
      cImg.data[idx + 3] = 255;

      const b = (255 * (0.15 + 0.85 * inside * (0.7 + 0.3 * smooth(0, 0.09, gap)))) | 0;
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = b;
      bImg.data[idx + 3] = 255;
    }
  }
  cctx.putImageData(cImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);
  return { color, bump };
}

function buildSoftDot(size, inner, outer) {
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

/* Inclinação do escudo em CSS 3D (usado enquanto a cena carrega ou sem WebGL) */
function initFallbackTilt(stage, hero) {
  const inner = stage.querySelector('.badge3d__inner');
  if (!inner || reduceMotion) return;
  hero.addEventListener('pointermove', (e) => {
    if (stage.classList.contains('is-ready')) return;
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    inner.style.setProperty('--ry', `${nx * 40}deg`);
    inner.style.setProperty('--rx', `${-ny * 24}deg`);
  });
}

export async function initHero3D() {
  const stage = document.getElementById('hero-stage');
  const hero = document.getElementById('hero');
  if (!stage || !hero) return;

  initFallbackTilt(stage, hero);
  if (!hasWebGL()) return;

  try {
    const [THREE, img] = await Promise.all([import('three'), loadImage(logoUrl)]);
    startScene(THREE, stage, hero, img);
  } catch (err) {
    console.warn('Cena 3D indisponível, usando escudo em CSS 3D.', err);
  }
}

function startScene(THREE, stage, hero, img) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'hero__canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Luzes
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a6a48, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x7dffb5, 2.2);
  rim.position.set(-5, 3, -4);
  scene.add(rim);
  const warm = new THREE.DirectionalLight(0xfff1c9, 0.7);
  warm.position.set(-4, -2, 5);
  scene.add(warm);

  /* ---- Escudo ---- */
  const { face, edge, aspect } = buildLogoCanvases(img);
  const faceTex = new THREE.CanvasTexture(face);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.anisotropy = maxAniso;
  const edgeTex = new THREE.CanvasTexture(edge);

  const BADGE_H = 3.0;
  const BADGE_W = BADGE_H * aspect;
  const DEPTH = 0.34;
  const LAYERS = 28;
  const plane = new THREE.PlaneGeometry(BADGE_W, BADGE_H);

  const badge = new THREE.Group();
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, alphaTest: 0.5, roughness: 0.4, metalness: 0.05 });
  const front = new THREE.Mesh(plane, faceMat);
  front.position.z = DEPTH / 2;
  const back = new THREE.Mesh(plane, faceMat);
  back.rotation.y = Math.PI;
  back.position.z = -DEPTH / 2;
  badge.add(front, back);

  const rimLight = new THREE.Color('#e9f2ec');
  const rimDark = new THREE.Color('#3f6b55');
  for (let i = 1; i < LAYERS - 1; i++) {
    const t = i / (LAYERS - 1);
    const shade = Math.pow(Math.abs(t - 0.5) * 2, 0.6); // claro nas bordas, escuro no meio
    const mat = new THREE.MeshBasicMaterial({
      map: edgeTex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      color: rimDark.clone().lerp(rimLight, shade * (0.55 + 0.45 * t)),
    });
    const layer = new THREE.Mesh(plane, mat);
    layer.position.z = -DEPTH / 2 + t * DEPTH;
    badge.add(layer);
  }
  scene.add(badge);

  /* ---- Bola (rig = posição/escala, ball = giro) ---- */
  const BALL_R = 0.5;
  const { color: ballColor, bump: ballBump } = buildBallCanvases(1024);
  const ballTex = new THREE.CanvasTexture(ballColor);
  ballTex.colorSpace = THREE.SRGBColorSpace;
  ballTex.anisotropy = maxAniso;
  const ballBumpTex = new THREE.CanvasTexture(ballBump);
  const ballMat = new THREE.MeshStandardMaterial({
    map: ballTex,
    bumpMap: ballBumpTex,
    bumpScale: 1.5,
    roughness: 0.35,
    metalness: 0,
    emissive: new THREE.Color(0x3dbd7d),
    emissiveIntensity: 0,
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 64, 48), ballMat);
  const ballRig = new THREE.Group();
  ballRig.add(ball);
  // área de clique maior que a bola (fica invisível), bom para o dedo no celular
  const ballHit = new THREE.Mesh(new THREE.SphereGeometry(BALL_R * 1.7, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  ballRig.add(ballHit);
  scene.add(ballRig);

  /* ---- Sombras suaves no "gramado" ---- */
  const FLOOR_Y = -2.0;
  const shadowTex = new THREE.CanvasTexture(buildSoftDot(128, 'rgba(0,0,0,0.55)', 'rgba(0,0,0,0)'));
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  const badgeShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), shadowMat);
  badgeShadow.rotation.x = -Math.PI / 2;
  badgeShadow.position.y = FLOOR_Y;
  const ballShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), shadowMat.clone());
  ballShadow.rotation.x = -Math.PI / 2;
  ballShadow.position.y = FLOOR_Y + 0.001;
  scene.add(badgeShadow, ballShadow);

  /* ---- Partículas de luz ---- */
  const COUNT = 140;
  const positions = new Float32Array(COUNT * 3);
  const speeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    speeds[i] = 0.1 + Math.random() * 0.25;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.07,
      map: new THREE.CanvasTexture(buildSoftDot(64, 'rgba(200,255,225,1)', 'rgba(200,255,225,0)')),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(particles);

  /* ---- Rastro da bola (só durante o chute) ---- */
  const TRAIL = 16;
  const trailGeo = new THREE.SphereGeometry(BALL_R, 16, 12);
  const trail = Array.from({ length: TRAIL }, (_, i) => {
    const m = new THREE.Mesh(
      trailGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0x7fdcab : 0xffffff, transparent: true, opacity: 0, depthWrite: false })
    );
    m.visible = false;
    scene.add(m);
    return m;
  });
  const trailPoints = [];

  /* ---- Confete (verde, branco e dourado) ---- */
  const CONFETTI = 280;
  const confetti = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.11, 0.06),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false }),
    CONFETTI
  );
  confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  confetti.frustumCulled = false;
  confetti.visible = false;
  const confettiColors = ['#ffffff', '#3dbd7d', '#f4c542', '#1f9a5f', '#dff3e7', '#09482d'].map((c) => new THREE.Color(c));
  const pieces = Array.from({ length: CONFETTI }, (_, i) => {
    confetti.setColorAt(i, confettiColors[i % confettiColors.length]);
    return { p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3() };
  });
  confetti.instanceColor.needsUpdate = true;
  scene.add(confetti);
  const dummy = new THREE.Object3D();
  let confettiStart = -1;

  function burstConfetti(origin, t) {
    pieces.forEach((c) => {
      c.p.copy(origin);
      const a = Math.random() * Math.PI * 2;
      const up = Math.random();
      const speed = 3 + Math.random() * 5;
      c.v.set(Math.cos(a) * (1 - up * 0.5), 0.5 + up * 1.1, Math.sin(a) * 0.45).multiplyScalar(speed);
      c.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      c.w.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16);
    });
    confetti.visible = true;
    confetti.material.opacity = 1;
    confettiStart = t;
  }

  /* ---- "GOOOL!" em 3D (HTML por cima do canvas) ---- */
  const goal = document.createElement('div');
  goal.className = 'goal-burst';
  goal.setAttribute('aria-hidden', 'true');
  goal.innerHTML = '<span class="goal-burst__ring"></span><span class="goal-burst__text">GOOOL!</span><small class="goal-burst__sub">Coração Valente</small>';
  stage.appendChild(goal);
  const showGoal = () => {
    goal.classList.remove('is-on');
    void goal.offsetWidth; // reinicia a animação
    goal.classList.add('is-on');
    renderer.domElement.classList.remove('is-shaking');
    void renderer.domElement.offsetWidth;
    renderer.domElement.classList.add('is-shaking');
  };

  /* ---- Tamanho / câmera ---- */
  const resize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const needHalfW = 2.85;
    const needHalfH = 2.75;
    const dist = Math.max(needHalfH / Math.tan(halfFov), needHalfW / (Math.tan(halfFov) * camera.aspect));
    camera.position.set(0, 0.5, dist);
    camera.lookAt(0, -0.25, 0);
    camera.updateProjectionMatrix();
    if (!running) renderFrame(lastT);
  };

  /* ---- Interação ---- */
  const clock = new THREE.Clock();
  const raycaster = new THREE.Raycaster();
  const pointer = { x: 0, y: 0 }; // posição no topo inteiro (inclinação do escudo)
  const stagePointer = new THREE.Vector2(); // posição no palco (clique / hover na bola)
  let pointerInStage = false;
  let hover = 0;
  const tilt = { x: 0, y: 0 };
  let spinStart = -1;
  let jumpStart = -1;
  const SPIN_TIME = 1.5;

  const toStageNdc = (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    stagePointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const hits = (obj) => {
    raycaster.setFromCamera(stagePointer, camera);
    return raycaster.intersectObject(obj, true).length > 0;
  };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width - 0.5;
    pointer.y = (e.clientY - r.top) / r.height - 0.5;
  });
  hero.addEventListener('pointerleave', () => {
    pointer.x = 0;
    pointer.y = 0;
  });
  stage.addEventListener('pointermove', (e) => {
    pointerInStage = e.pointerType === 'mouse';
    toStageNdc(e);
  });
  stage.addEventListener('pointerleave', () => {
    pointerInStage = false;
  });
  stage.addEventListener('click', (e) => {
    toStageNdc(e);
    if (hits(ballHit)) {
      startKick();
    } else if (spinStart < 0) {
      spinStart = clock.getElapsedTime();
      wake();
    }
  });

  /* ---- Chute a gol ---- */
  const kick = { start: -1, from: new THREE.Vector3(), ctrl: new THREE.Vector3(), to: new THREE.Vector3(0, 0.75, 3.4), impact: false };
  const K_WINDUP = 0.2;
  const K_FLY = 0.7;
  const K_HOLD = 0.15;
  const K_RETURN = 1.4;
  const K_TOTAL = K_WINDUP + K_FLY + K_HOLD + K_RETURN;

  function startKick() {
    if (kick.start >= 0) return;
    kick.start = clock.getElapsedTime();
    kick.from.copy(ballRig.position);
    const side = ballRig.position.x >= 0 ? 1 : -1;
    kick.ctrl.set(-side * 1.6, 3.2, Math.max(ballRig.position.z, 0) + 1.2); // curva "de efeito"
    kick.impact = false;
    trailPoints.length = 0;
    if (navigator.vibrate) navigator.vibrate(40);
    wake();
  }

  function onImpact(t) {
    burstConfetti(kick.to, t);
    showGoal();
    if (spinStart < 0) spinStart = t;
    jumpStart = t;
    if (navigator.vibrate) navigator.vibrate([60, 40, 90]);
  }

  /* ---- Animação ---- */
  const ORBIT_RX = 2.15;
  const ORBIT_RZ = 1.7;
  let running = false;
  let lastT = 0;
  let prevT = 0;
  let visible = true;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const orbitPos = new THREE.Vector3();
  const ballPos = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const busy = () => spinStart >= 0 || kick.start >= 0 || confettiStart >= 0 || jumpStart >= 0;

  function bezier(out, a, b, c, p) {
    const q = 1 - p;
    return out.set(
      q * q * a.x + 2 * q * p * b.x + p * p * c.x,
      q * q * a.y + 2 * q * p * b.y + p * p * c.y,
      q * q * a.z + 2 * q * p * b.z + p * p * c.z
    );
  }

  function renderFrame(t) {
    const dt = Math.min(0.05, Math.max(0, t - prevT));
    prevT = t;
    const motion = reduceMotion ? 0 : 1;

    // Escudo: flutua, balança, segue o mouse; gira e pula no gol
    tilt.x += (pointer.y * 0.35 - tilt.x) * 0.06;
    tilt.y += (pointer.x * 0.7 - tilt.y) * 0.06;
    let spin = 0;
    if (spinStart >= 0) {
      const p = Math.min(1, (t - spinStart) / SPIN_TIME);
      spin = easeOut(p) * Math.PI * 2;
      if (p >= 1) spinStart = -1;
    }
    let jump = 0;
    if (jumpStart >= 0) {
      const p = Math.min(1, (t - jumpStart) / 0.9);
      jump = Math.sin(p * Math.PI) * 0.55;
      if (p >= 1) jumpStart = -1;
    }
    const bob = Math.sin(t * 1.3) * 0.1 * motion;
    badge.position.y = 0.15 + bob + jump;
    badge.rotation.x = tilt.x + Math.sin(t * 0.7) * 0.04 * motion;
    badge.rotation.y = tilt.y + Math.sin(t * 0.5) * 0.18 * motion + spin;
    badgeShadow.scale.setScalar(1 - (bob + jump) * 0.6);
    badgeShadow.material.opacity = 0.9 - bob - jump;

    // Bola na órbita: volta em torno do escudo, quicando no gramado
    const a = reduceMotion ? 2.4 : t * 0.6 + 1.2;
    const bounce = Math.abs(Math.sin(t * 2.6)) * motion;
    orbitPos.set(
      Math.cos(a) * ORBIT_RX,
      FLOOR_Y + BALL_R + 0.05 + bounce * 1.15 + (reduceMotion ? 0.6 : 0),
      Math.sin(a) * ORBIT_RZ
    );
    ballPos.copy(orbitPos);

    let squash = 0;
    let spinBoost = 1;
    let trailOn = false;
    if (kick.start >= 0) {
      const k = t - kick.start;
      if (k < K_WINDUP) {
        // impacto do chute: a bola amassa
        ballPos.copy(kick.from);
        squash = Math.sin((k / K_WINDUP) * Math.PI) * 0.3;
      } else if (k < K_WINDUP + K_FLY) {
        // voa em curva até a "rede", na frente da tela
        const p = easeOut((k - K_WINDUP) / K_FLY);
        bezier(ballPos, kick.from, kick.ctrl, kick.to, p);
        spinBoost = 9;
        trailOn = true;
      } else if (k < K_WINDUP + K_FLY + K_HOLD) {
        ballPos.copy(kick.to);
        if (!kick.impact) {
          kick.impact = true;
          onImpact(t);
        }
        squash = Math.sin(((k - K_WINDUP - K_FLY) / K_HOLD) * Math.PI) * -0.25; // estica na rede
      } else if (k < K_TOTAL) {
        // volta para a órbita
        const p = easeInOut((k - K_WINDUP - K_FLY - K_HOLD) / K_RETURN);
        ballPos.lerpVectors(kick.to, orbitPos, p);
        ballPos.y += Math.sin(p * Math.PI) * 0.9;
        spinBoost = 3;
        trailOn = p < 0.6;
      } else {
        kick.start = -1;
      }
    }

    // passar o mouse em cima: a bola brilha e cresce (mostra que é clicável)
    let over = false;
    if (pointerInStage && kick.start < 0) {
      over = hits(ballHit);
      stage.style.cursor = over ? 'pointer' : '';
    }
    hover += ((over ? 1 : 0) - hover) * 0.15;
    ballMat.emissiveIntensity = hover * 0.35;

    const s = 1 + hover * 0.14;
    ballRig.position.copy(ballPos);
    ballRig.scale.set(s * (1 + squash * 0.6), s * (1 - squash), s * (1 + squash * 0.6));
    ball.rotation.y += dt * 1.4 * Math.max(motion, spinBoost > 1 ? 1 : 0) * spinBoost;
    ball.rotation.z -= dt * 3.2 * Math.max(motion, spinBoost > 1 ? 1 : 0) * spinBoost;

    ballShadow.position.set(ballPos.x, FLOOR_Y + 0.002, ballPos.z);
    const height = ballPos.y - (FLOOR_Y + BALL_R);
    ballShadow.scale.setScalar(1 + height * 0.35);
    ballShadow.material.opacity = Math.max(0.08, 0.85 - height * 0.4);

    // rastro
    if (trailOn) {
      trailPoints.unshift(tmp.copy(ballPos).clone());
      if (trailPoints.length > TRAIL) trailPoints.length = TRAIL;
    } else if (trailPoints.length) {
      trailPoints.pop();
    }
    trail.forEach((m, i) => {
      const pt = trailPoints[i + 1];
      m.visible = !!pt;
      if (!pt) return;
      const f = 1 - i / TRAIL;
      m.position.copy(pt);
      m.scale.setScalar(f * 0.85);
      m.material.opacity = f * 0.35;
    });

    // confete
    if (confettiStart >= 0) {
      const age = t - confettiStart;
      if (age > 3.4) {
        confetti.visible = false;
        confettiStart = -1;
      } else {
        const drag = 1 - 1.6 * dt;
        pieces.forEach((c, i) => {
          c.v.y -= 7 * dt;
          c.v.multiplyScalar(drag);
          c.p.addScaledVector(c.v, dt);
          c.r.x += c.w.x * dt;
          c.r.y += c.w.y * dt;
          c.r.z += c.w.z * dt;
          dummy.position.copy(c.p);
          dummy.rotation.copy(c.r);
          dummy.updateMatrix();
          confetti.setMatrixAt(i, dummy.matrix);
        });
        confetti.instanceMatrix.needsUpdate = true;
        confetti.material.opacity = age < 2.4 ? 1 : Math.max(0, 1 - (age - 2.4));
      }
    }

    // partículas sobem devagar
    if (motion) {
      const pos = pGeo.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        let y = pos.getY(i) + speeds[i] * dt;
        if (y > 3) y = -3;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  function loop() {
    running = true;
    const tick = () => {
      if (!visible && !busy()) {
        running = false;
        return;
      }
      lastT = clock.getElapsedTime();
      renderFrame(lastT);
      // Sem animação contínua (acessibilidade): para quando o efeito termina
      if (reduceMotion && !busy()) {
        running = false;
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function wake() {
    if (!running) loop();
  }

  new ResizeObserver(resize).observe(stage);
  resize();

  // Pausa quando o topo sai da tela ou a aba fica oculta
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && !document.hidden;
    if (visible && !reduceMotion) wake();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible && !reduceMotion) wake();
  });

  // Só no modo de desenvolvimento: posição da bola na tela, para testes automáticos
  if (import.meta.env.DEV) {
    stage.__ballScreen = () => {
      const v = ballRig.position.clone().project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    };
  }

  renderFrame(0);
  if (!reduceMotion) loop();
  stage.classList.add('is-ready');
}
