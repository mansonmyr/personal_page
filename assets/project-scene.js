/* ============================================================
   PROJECT PAGE 3D SCENE — assets/project-scene.js
   Turns a project detail page into a mini 3D scene:
   central project-specific 3D object (orbit/drag), content
   sections as floating holographic panels around it,
   drag-able panel arrangement, action rail buttons.
   Falls back silently (page stays fully readable) without WebGL.
   ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- project-specific centerpiece objects ---- */
const CENTERPIECES = {
  organellescope: buildObservatory,
  minuora: buildOrbitalClock,
  wonda: buildExchangeOrb,
  cytosolic: buildDetectionGrid,
  fiji: buildAnalysisStack,
  pce: buildColocScope,
  qilp: buildProfileBeacon,
};

function detectProject() {
  const h1 = (document.querySelector('h1')?.textContent || '').toLowerCase();
  if (h1.includes('organellescope')) return 'organellescope';
  if (h1.includes('minuora')) return 'minuora';
  if (h1.includes('won')) return 'wonda';
  if (h1.includes('cytosolic') || h1.includes('microtubule detection')) return 'cytosolic';
  if (h1.includes('quantification')) return 'fiji';
  if (h1.includes('colocalization')) return 'pce';
  if (h1.includes('line profiler')) return 'qilp';
  return 'organellescope';
}

function stdMat(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.55, emissive: color, emissiveIntensity: 0.3 });
}

function buildObservatory() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 48), stdMat(0x6ee7a0));
  g.add(base);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2), stdMat(0x141a33));
  dome.position.y = 1.0; g.add(dome);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.2, 16), stdMat(0x6ee7a0));
  tube.position.set(0.3, 1.6, 0); tube.rotation.z = -0.7; g.add(tube);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.05, 10, 60), new THREE.MeshBasicMaterial({ color: 0x6ee7a0, transparent: true, opacity: 0.4 }));
  ring.rotation.x = Math.PI / 2.3; g.add(ring);
  return g;
}
function buildOrbitalClock() {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), stdMat(0xa78bfa));
  g.add(core);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2 + i * 0.45, 0.045, 10, 50), new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.5 }));
    ring.rotation.set(Math.PI / 2 + i * 0.5, i * 0.8, 0);
    g.add(ring);
  }
  return g;
}
function buildExchangeOrb() {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.9, 40, 40), stdMat(0x6ee7ff));
  g.add(core);
  const coin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 40), stdMat(0xffc46e));
  coin1.rotation.x = Math.PI / 2.6; coin1.position.set(1.6, 0.3, 0); g.add(coin1);
  const coin2 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.07, 36), stdMat(0x7c5cff));
  coin2.rotation.x = Math.PI / 1.7; coin2.position.set(-1.5, -0.4, 0.6); g.add(coin2);
  return g;
}
function buildDetectionGrid() {
  const g = new THREE.Group();
  const grid = new THREE.GridHelper(4, 12, 0xa78bfa, 0x2a2a55);
  g.add(grid);
  for (let i = 0; i < 14; i++) {
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.22, 0.22),
      new THREE.MeshBasicMaterial({ color: Math.random() < 0.4 ? 0xff8fb0 : 0x6ee7ff, transparent: true, opacity: 0.85 })
    );
    box.position.set((Math.random() - 0.5) * 3.4, 0.12 + Math.random() * 0.9, (Math.random() - 0.5) * 3.4);
    g.add(box);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 3.6), new THREE.MeshBasicMaterial({ color: 0xff8fb0, wireframe: true, transparent: true, opacity: 0.35 }));
  frame.position.y = 0.45; g.add(frame);
  return g;
}
function buildAnalysisStack() {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const slice = new THREE.Mesh(
      new THREE.BoxGeometry(2.4 - i * 0.18, 0.08, 2.4 - i * 0.18),
      stdMat(i % 2 ? 0x6ee7ff : 0x7c5cff)
    );
    slice.position.y = -0.8 + i * 0.34;
    g.add(slice);
  }
  return g;
}
function buildColocScope() {
  const g = new THREE.Group();
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 1.6, 24), stdMat(0x6ee7a0));
  scope.rotation.z = 0.5; g.add(scope);
  const lens1 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 24), new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.6 }));
  lens1.position.set(-0.8, 0.5, 0); g.add(lens1);
  const lens2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf0a6ff, transparent: true, opacity: 0.6 }));
  lens2.position.set(0.9, -0.35, 0.2); g.add(lens2);
  return g;
}
function buildProfileBeacon() {
  const g = new THREE.Group();
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 2.2, 8), stdMat(0x6ee7ff));
  g.add(mast);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.6, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
  beam.position.y = 1.2; g.add(beam);
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), new THREE.MeshBasicMaterial({ color: 0xf0a6ff }));
  pulse.position.y = 1.3; g.add(pulse);
  g.userData.pulse = pulse;
  return g;
}

/* ---- boot ---- */
const container = document.createElement('div');
container.id = 'project-scene';
container.setAttribute('aria-label', 'Interactive 3D project visualization');

function init() {
  const title = document.querySelector('.detail-hero h1')?.textContent || 'Project';
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    container.remove();
    return; // graceful: page remains a normal styled page
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 100);
  camera.position.set(0, 2.2, 7.5);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableZoom = true;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 1.1;

  scene.add(new THREE.AmbientLight(0x8888ff, 0.9));
  const key = new THREE.PointLight(0xffffff, 2.2, 40); key.position.set(6, 8, 6); scene.add(key);
  const rim = new THREE.PointLight(0x6ee7ff, 1.6, 40); rim.position.set(-6, -3, -6); scene.add(rim);

  // starfield backdrop
  const starGeo = new THREE.BufferGeometry();
  const N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 30 + Math.random() * 30, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xbfd8ff, size: 0.22, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending })));

  // centerpiece
  const centerGroup = new THREE.Group();
  const builder = CENTERPIECES[detectProject()] || buildObservatory;
  const centerpiece = builder();
  centerGroup.add(centerpiece);
  scene.add(centerGroup);

  // content panels: floating holo cards from page sections
  const sections = [...document.querySelectorAll('.project-page > section, .project-page section.detail-grid')].slice(0, 6);
  const panels = [];
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredPanel = null, dragPanel = null, dragPlane = new THREE.Plane(), dragOffset = new THREE.Vector3();

  sections.forEach((sec, i) => {
    const heading = sec.querySelector('h2, h3')?.textContent?.trim() || `Section ${i + 1}`;
    const panelTex = makeSectionTexture(heading, title);
    const mat = new THREE.MeshBasicMaterial({ map: panelTex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.0), mat);
    panel.renderOrder = 5;
    const angle = (i / sections.length) * Math.PI * 2 - Math.PI / 2;
    panel.position.set(Math.cos(angle) * 4.4, 1.4 + (i % 3) * 0.75, Math.sin(angle) * 4.4);
    panel.userData = { angle, baseY: panel.position.y, section: sec, target: panel.position.clone() };
    scene.add(panel);
    panels.push(panel);
  });

  // action rail
  const rail = document.createElement('div');
  rail.className = 'ps-rail';
  rail.innerHTML = `
    <span class="ps-label">3D MODE · ${title.toUpperCase()}</span>
    <button class="holo-btn small" type="button" data-ps="prev">◂ SECTION</button>
    <button class="holo-btn small" type="button" data-ps="focus">◎ READ SECTION</button>
    <button class="holo-btn small" type="button" data-ps="next">SECTION ▸</button>
    <button class="holo-btn small" type="button" data-ps="zoom">⤢ FULL ARTICLE</button>`;
  container.appendChild(rail);

  // highlighted section scroll
  let active = 0;
  function setActive(i) {
    active = (i + panels.length) % panels.length;
    panels.forEach((p, j) => {
      p.userData.targetAngle = j === active ? p.userData.angle : null;
      p.material.opacity += ((j === active ? 1 : 0.45) - p.material.opacity) * 1;
    });
    panels[active].userData.section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    panels.forEach((p, j) => { p.userData.isFocus = j === active; });
  }
  rail.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.ps;
    if (act === 'prev') setActive(active - 1);
    if (act === 'next') setActive(active + 1);
    if (act === 'focus') panels[active]?.userData.section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (act === 'zoom') toggleZoom();
  });

  let zoomed = false;
  function toggleZoom() {
    zoomed = !zoomed;
    document.body.classList.toggle('ps-zoomed', zoomed);
    if (zoomed) container.scrollIntoView({ behavior: 'smooth' });
  }

  // panel dragging in 3D
  canvas.addEventListener('pointerdown', e => {
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(panels, false);
    if (hits.length) {
      dragPanel = panels.find(p => p === hits[0].object);
      controls.enabled = false;
      const camDir = new THREE.Vector3(); camera.getWorldDirection(camDir);
      const n = camDir.clone(); n.y = 0; n.normalize();
      dragPlane.setFromNormalAndCoplanarPoint(n, dragPanel.position);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(dragPlane, hit)) dragOffset.copy(hit).sub(dragPanel.position);
      canvas.style.cursor = 'grabbing';
    }
  });
  canvas.addEventListener('pointermove', e => {
    updatePointer(e);
    if (dragPanel) {
      raycaster.setFromCamera(pointer, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(dragPlane, hit)) {
        const t = hit.sub(dragOffset);
        if (t.length() < 8) { dragPanel.position.copy(t); dragPanel.userData.baseY = t.y; }
      }
      return;
    }
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(panels, false);
    hoveredPanel = hits.length ? panels.find(p => p === hits[0].object) : null;
    canvas.style.cursor = hoveredPanel ? 'pointer' : 'grab';
  });
  const releaseDrag = () => { dragPanel = null; controls.enabled = true; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', releaseDrag);
  canvas.addEventListener('pointerleave', releaseDrag);

  function updatePointer(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  }

  // resize
  function resize() {
    const w = container.clientWidth, h = Math.max(380, Math.min(innerWidth * 0.45, 540));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  // animate
  const clock = new THREE.Clock();
  let raf;
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    if (!reducedMotion) {
      centerGroup.rotation.y = t * 0.25;
      if (centerpiece.userData.pulse) {
        const s = 1 + Math.sin(t * 3) * 0.25;
        centerpiece.userData.pulse.scale.setScalar(s);
      }
      panels.forEach((p, i) => {
        if (p !== dragPanel) {
          p.lookAt(camera.position);
          p.position.y = p.userData.baseY + Math.sin(t * 0.8 + i) * 0.12;
        }
      });
      panels.forEach((p, j) => {
        const target = j === active ? 1 : 0.45;
        p.material.opacity += (target - p.material.opacity) * 0.08;
      });
    }
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
  setActive(0);

  // insert scene after the hero
  const hero = document.querySelector('.detail-hero');
  (hero ? hero.parentNode : document.body).insertBefore(container, hero ? hero.nextSibling : null);
}

function makeSectionTexture(heading, title) {
  const W = 640, H = 246;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = 'rgba(14,18,42,0.92)';
  x.beginPath(); x.moveTo(10, 0); x.lineTo(W - 10, 0); x.quadraticCurveTo(W, 0, W, 10); x.lineTo(W, H - 10);
  x.quadraticCurveTo(W, H, W - 10, H); x.lineTo(10, H); x.quadraticCurveTo(0, H, 0, H - 10); x.lineTo(0, 10);
  x.quadraticCurveTo(0, 0, 10, 0); x.fill();
  x.strokeStyle = 'rgba(110,231,255,0.7)'; x.lineWidth = 2; x.stroke();
  // corner ticks
  x.strokeStyle = '#6ee7ff'; x.lineWidth = 4;
  [[14, 14, 1, 1], [W - 14, 14, -1, 1], [14, H - 14, 1, -1], [W - 14, H - 14, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    x.beginPath(); x.moveTo(cx + dx * 16, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + dy * 16); x.stroke();
  });
  x.fillStyle = '#f0a6ff'; x.font = '600 17px "Space Mono", monospace';
  x.fillText('HOLO SECTION · ' + title.toUpperCase().slice(0, 24), 36, 44);
  x.fillStyle = '#6ee7ff'; x.font = '700 30px "Exo 2", sans-serif';
  let text = heading;
  if (x.measureText(text).width > W - 72) {
    while (text.length > 3 && x.measureText(text + '…').width > W - 72) text = text.slice(0, -1);
    text += '…';
  }
  x.fillText(text, 36, 96);
  x.fillStyle = 'rgba(223,233,255,0.85)'; x.font = '400 18px "Exo 2", sans-serif';
  x.fillText('Drag to orbit · drag panels to arrange · click READ SECTION', 36, 160);
  x.fillStyle = 'rgba(147,163,200,0.7)'; x.font = '400 14px "Space Mono", monospace';
  x.fillText('▸ HOLOGRAPHIC PROJECT VIEW', 36, H - 30);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

init();
