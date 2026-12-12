/* Side quest medals: a small 3D medal built with three.js (loaded only when a medal is opened).
   makeMedal(opts) draws the faces and builds the coin; view(el, opts) shows it with drag-to-spin; thumb(opts) renders a still picture.
   opts: { title, days, cat, progress (0..1, 1 = earned gold), date (text for the back) } */
import * as THREE from './vendor/three.module.min.js';

const GOLD = ['#fff3bf', '#ecc650', '#b98a1d', '#6f4d0c'];
const STEEL = ['#f4f6f9', '#bcc3ce', '#828d9c', '#464f5d'];
const ENAMEL = { body: ['#ff7a4d', '#c2391a'], mind: ['#7d8bff', '#3b46c9'], home: ['#3fc9ad', '#13806b'], money: ['#a779ee', '#5b2fb0'], social: ['#ff7fa9', '#c22a63'], own: ['#f0b54a', '#a8650c'] };

function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mix(a, b, t) { const x = hex(a), y = hex(b); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',') + ')'; }
function metal(t) { return GOLD.map((g, i) => mix(STEEL[i], g, t)); }

function glyph(ctx, cat, r, color) {
  ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = r * 0.12; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  if (cat === 'body') { ctx.moveTo(r * 0.15, -r); ctx.lineTo(-r * 0.55, r * 0.15); ctx.lineTo(-r * 0.02, r * 0.15); ctx.lineTo(-r * 0.2, r); ctx.lineTo(r * 0.55, -r * 0.2); ctx.lineTo(r * 0.02, -r * 0.2); ctx.closePath(); ctx.fill(); }
  else if (cat === 'mind') { ctx.arc(0, 0, r * 0.88, 0, 7); ctx.clip(); ctx.beginPath(); ctx.rect(-r * 2, -r * 2, r * 4, r * 4); ctx.arc(r * 0.38, -r * 0.14, r * 0.74, 0, 7); ctx.fill('evenodd'); }
  else if (cat === 'home') { ctx.moveTo(-r * 0.9, 0); ctx.lineTo(0, -r * 0.9); ctx.lineTo(r * 0.9, 0); ctx.lineTo(r * 0.62, 0); ctx.lineTo(r * 0.62, r * 0.85); ctx.lineTo(-r * 0.62, r * 0.85); ctx.lineTo(-r * 0.62, 0); ctx.closePath(); ctx.fill(); }
  else if (cat === 'money') { ctx.arc(0, 0, r * 0.82, 0, 7); ctx.stroke(); ctx.font = '800 ' + Math.round(r * 1.2) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, r * 0.06); }
  else if (cat === 'social') { ctx.moveTo(0, r * 0.85); ctx.bezierCurveTo(-r * 1.4, -r * 0.1, -r * 0.7, -r * 0.95, 0, -r * 0.3); ctx.bezierCurveTo(r * 0.7, -r * 0.95, r * 1.4, -r * 0.1, 0, r * 0.85); ctx.fill(); }
  else { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, b = a + Math.PI / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(b) * r * 0.45, Math.sin(b) * r * 0.45); } ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function arcText(ctx, text, r, mid, size, color, spacing, bottom) {
  ctx.save(); ctx.fillStyle = color; ctx.font = '800 ' + size + 'px system-ui,-apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const chars = text.split(''), w = chars.map(c => ctx.measureText(c).width + spacing), tot = w.reduce((a, b) => a + b, 0) - spacing;
  if (bottom) { let a = mid + tot / r / 2; chars.forEach((c, i) => { const ang = a - w[i] / r / 2 + spacing / r / 2; ctx.save(); ctx.rotate(ang - Math.PI / 2); ctx.translate(0, r); ctx.fillText(c, 0, 0); ctx.restore(); a -= w[i] / r; }); }
  else { let a = mid - tot / r / 2; chars.forEach((c, i) => { const ang = a + w[i] / r / 2 - spacing / r / 2; ctx.save(); ctx.rotate(ang + Math.PI / 2); ctx.translate(0, -r); ctx.fillText(c, 0, 0); ctx.restore(); a += w[i] / r; }); }
  ctx.restore();
}
/* mode 'c' = colour picture, 'b' = height picture (white is raised) */
function drawFace(o, mode, back) {
  const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S; const ctx = cv.getContext('2d'), C = S / 2, c = mode === 'c';
  const m = metal(o.progress == null ? 1 : o.progress), en = ENAMEL[o.cat] || ENAMEL.own;
  ctx.translate(C, C);
  if (!c) { ctx.fillStyle = '#707070'; ctx.fillRect(-C, -C, S, S); }
  // disc with brushed sheen
  let g = ctx.createLinearGradient(-C, -C, C, C); m.forEach((col, i) => g.addColorStop(i / 3, col));
  ctx.beginPath(); ctx.arc(0, 0, C - 6, 0, 7); ctx.fillStyle = c ? g : '#909090'; ctx.fill();
  if (c && ctx.createConicGradient) { const cg = ctx.createConicGradient(0.6, 0, 0); for (let i = 0; i <= 8; i++) cg.addColorStop(i / 8, i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.16)'); ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, C - 8, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  // raised outer band edge and inner step
  ctx.lineWidth = 16; ctx.strokeStyle = c ? m[3] : '#fff'; ctx.beginPath(); ctx.arc(0, 0, C - 22, 0, 7); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = c ? m[0] : '#fff'; ctx.beginPath(); ctx.arc(0, 0, C - 44, 0, 7); ctx.stroke();
  ctx.lineWidth = 8; ctx.strokeStyle = c ? m[3] : '#fff'; ctx.beginPath(); ctx.arc(0, 0, C * 0.62, 0, 7); ctx.stroke();
  const title = String(o.title || 'Side quest').toUpperCase().slice(0, 26);
  if (back) {
    ctx.fillStyle = c ? m[3] : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 66px system-ui,sans-serif'; ctx.fillText('SIDE QUEST', 0, -150);
    ctx.font = '700 50px system-ui,sans-serif'; ctx.fillText(title.length > 20 ? title.slice(0, 19) + '…' : title, 0, -50);
    ctx.font = '600 44px system-ui,sans-serif'; ctx.fillText((o.days || 0) + ' days', 0, 40); if (o.date) ctx.fillText(o.date, 0, 110);
    ctx.font = '800 40px system-ui,sans-serif'; ctx.fillText('★ ★ ★', 0, 200);
    return cv;
  }
  // text on the band
  arcText(ctx, title, C - 92, -Math.PI / 2, 58, c ? m[3] : '#fff', 12);
  arcText(ctx, '★ ' + (o.days || 0) + ' DAYS ★', C - 72, Math.PI / 2, 54, c ? m[3] : '#fff', 10, true);
  // enamel centre
  const rr = C * 0.58; g = ctx.createRadialGradient(-rr * 0.35, -rr * 0.4, rr * 0.1, 0, 0, rr);
  g.addColorStop(0, en[0]); g.addColorStop(1, en[1]);
  ctx.beginPath(); ctx.arc(0, 0, rr, 0, 7); ctx.fillStyle = c ? g : '#585858'; ctx.fill();
  if (c) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, rr - 14, 0.9 * Math.PI, 1.55 * Math.PI); ctx.stroke(); }
  ctx.save(); ctx.translate(0, -rr * 0.18); glyph(ctx, o.cat, rr * 0.5, c ? 'rgba(255,255,255,.95)' : '#fff'); ctx.restore();
  ctx.fillStyle = c ? '#fff' : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 ' + Math.round(rr * 0.52) + 'px system-ui,-apple-system,sans-serif'; ctx.fillText(String(o.days || 0), 0, rr * 0.5);
  return cv;
}

function envFrom(renderer) {
  const pm = new THREE.PMREMGenerator(renderer), sc = new THREE.Scene();
  sc.background = new THREE.Color(0x20232a);
  const box = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i * 0.96), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
  box(8, 5, -5, 6, 6, 9); box(10, 2.5, 0, -7, 4, 3.5); box(3, 9, 8, 1, 2, 5); box(6, 6, 0, 3, -8, 2.2); box(4, 3, -8, -1, -3, 1.6);
  const t = pm.fromScene(sc, 0.03).texture; pm.dispose(); return t;
}

export function makeMedal(o) {
  const front = new THREE.CanvasTexture(drawFace(o, 'c', false)), fbump = new THREE.CanvasTexture(drawFace(o, 'b', false));
  const back = new THREE.CanvasTexture(drawFace(o, 'c', true)), bbump = new THREE.CanvasTexture(drawFace(o, 'b', true));
  [front, back, fbump, bbump].forEach(t => { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; });
  [front, back].forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
  const m = metal(o.progress == null ? 1 : o.progress), rimCol = new THREE.Color(m[1]);
  const side = new THREE.MeshStandardMaterial({ color: rimCol, metalness: 1, roughness: 0.22 });
  const faceM = (map, bump) => new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2.2, metalness: 0.78, roughness: 0.34 });
  const g = new THREE.CylinderGeometry(1, 1, 0.13, 128, 1, false); g.rotateX(Math.PI / 2);
  const coin = new THREE.Mesh(g, [side, faceM(front, fbump), faceM(back, bbump)]);
  const grp = new THREE.Group(); grp.add(coin);
  const rimM = new THREE.MeshStandardMaterial({ color: rimCol, metalness: 1, roughness: 0.18 });
  [0.075, -0.075].forEach(z => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.985, 0.045, 24, 160), rimM); t.position.z = z; grp.add(t); });
  grp.userData.dispose = () => { grp.traverse(n => { n.geometry && n.geometry.dispose(); }); [front, fbump, back, bbump].forEach(t => t.dispose()); };
  return grp;
}

function setup(canvas, w, h, keep) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!keep, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5)); renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.environment = envFrom(renderer);
  const cam = new THREE.PerspectiveCamera(32, w / h, 0.1, 50); cam.position.set(0, 0, 5.6);
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-2.5, 3, 4); scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));
  return { renderer, scene, cam };
}

/* Interactive viewer: drag to spin, a flick keeps it turning, it settles into a slow turn when left alone. Returns { close(), spinIn() }. */
export function view(host, o) {
  const canvas = document.createElement('canvas'); canvas.className = 'sq3-canvas'; host.appendChild(canvas);
  const r = host.getBoundingClientRect(), w = Math.max(200, r.width), h = Math.max(200, r.height);
  const { renderer, scene, cam } = setup(canvas, w, h, false);
  const medal = makeMedal(o); scene.add(medal);
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.18, 0.55, 0)); medal.quaternion.copy(q);
  let vx = 0, vy = 0, down = false, lx = 0, ly = 0, idle = 0, raf = 0, last = performance.now(), t0 = last, intro = o.reveal ? 1 : 0, alive = true;
  const ax = new THREE.Vector3(1, 0, 0), ay = new THREE.Vector3(0, 1, 0), dq = new THREE.Quaternion();
  function turn(dx, dy) { dq.setFromAxisAngle(ay, dx); medal.quaternion.premultiply(dq); dq.setFromAxisAngle(ax, dy); medal.quaternion.premultiply(dq); }
  function pd(e) { down = true; lx = e.clientX; ly = e.clientY; vx = vy = 0; idle = 0; canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); host.classList.add('grab'); }
  function pm(e) { if (!down) return; const dx = (e.clientX - lx) * 0.012, dy = (e.clientY - ly) * 0.012; lx = e.clientX; ly = e.clientY; turn(dx, dy); vx = dx * 0.6 + vx * 0.4; vy = dy * 0.6 + vy * 0.4; }
  function pu() { down = false; idle = 0; host.classList.remove('grab'); }
  canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointermove', pm); canvas.addEventListener('pointerup', pu); canvas.addEventListener('pointercancel', pu);
  canvas.addEventListener('dblclick', () => { vx = vy = 0; medal.userData.home = 1; });
  const home = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.18, 0.55, 0));
  function frame(now) {
    if (!alive) return; raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (intro > 0) { // reveal: grows from small while turning twice, then lands facing front
      const p = Math.min(1, (now - t0) / 1900), e = 1 - Math.pow(1 - p, 3); medal.scale.setScalar(0.15 + 0.85 * e);
      dq.setFromAxisAngle(ay, (1 - e) * Math.PI * 4); medal.quaternion.copy(dq).multiply(home); if (p >= 1) { intro = 0; medal.quaternion.copy(home); } }
    else if (!down) {
      if (medal.userData.home) { medal.quaternion.slerp(home, 0.08); if (medal.quaternion.angleTo(home) < 0.01) medal.userData.home = 0; }
      else { turn(vx, vy); vx *= 0.94; vy *= 0.94; idle += dt;
        if (!reduce && Math.abs(vx) + Math.abs(vy) < 0.004 && idle > 1.2) { turn(dt * 0.45, 0); } }
    }
    renderer.render(scene, cam);
  }
  raf = requestAnimationFrame(frame);
  const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf); } else if (alive) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', onVis);
  function resize() { const b = host.getBoundingClientRect(); if (!b.width) return; renderer.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); }
  window.addEventListener('resize', resize);
  return { close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', resize); medal.userData.dispose(); scene.environment && scene.environment.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} canvas.remove(); } };
}

/* Still pictures for the shelf: one shared renderer, one PNG per medal, at a three-quarter angle. */
let shared = null;
export function thumb(o, size) {
  size = size || 220;
  if (!shared) { const cv = document.createElement('canvas'); shared = setup(cv, size, size, true); shared.size = size; shared.cv = cv; }
  const s = shared; if (s.size !== size) { s.renderer.setSize(size, size, false); s.cam.aspect = 1; s.cam.updateProjectionMatrix(); s.size = size; }
  const medal = makeMedal(o); medal.rotation.set(-0.16, -0.42, 0.05); s.scene.add(medal); s.renderer.render(s.scene, s.cam);
  const url = s.cv.toDataURL('image/png'); s.scene.remove(medal); medal.userData.dispose(); return url;
}
export function endThumbs() { if (shared) { shared.scene.environment && shared.scene.environment.dispose(); shared.renderer.dispose(); try { shared.renderer.forceContextLoss(); } catch (e) {} shared = null; } }

/* Flat picture of the front face: used when 3D is not available on the device. */
export function flat(o, size) { const cv = drawFace(o, 'c', false), out = document.createElement('canvas'); out.width = out.height = size || 220; out.getContext('2d').drawImage(cv, 0, 0, out.width, out.height); return out.toDataURL('image/png'); }
