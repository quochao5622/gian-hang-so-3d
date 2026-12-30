// Điều khiển sảnh: đi lại, bấm chọn, màn đèn bật dần và vòng lặp vẽ.
import { $, ui, dialog, catalogue, hint, showBooth, showCatalogue, toggleList, loadFonts, linked } from './chung.js';
import { entered, ready, skipped } from './mo-dau.js';
import { createTour } from './tham-quan.js';
import { buildHall, WALL_X, DEPTH, HALF, FRONT, BACK, ROW } from './sanh.js';

const EYE = 1.65, AISLE = WALL_X - DEPTH - 0.4, SHOW = 6; // SHOW: số giây đèn bật dần

export async function start(T) {
  const canvas = $('scene');
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  // Máy không có card đồ họa thì dùng mức nhẹ. Ép mức bằng ?muc=nhe hoặc ?muc=cao.
  const gl = renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  const level = new URLSearchParams(location.search).get('muc');
  let rich = level ? level !== 'nhe' : !/basic render|swiftshader|llvmpipe|software/i.test(gpu);
  renderer.setPixelRatio(rich ? Math.min(devicePixelRatio, 2) : 1);

  let dirty = true;
  await loadFonts();
  const { scene, solid, floor, dividers, spots, stands, signs, setLevel, simplify } = await buildHall(T, renderer, rich, () => { dirty = true; });
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 120);
  camera.rotation.order = 'YXZ';

  const ring = new T.Mesh(new T.RingGeometry(0.22, 0.27, 48), new T.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.9, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);

  // ---------- Di chuyển ----------
  // Remote Desktop và một số máy tắt chuyển động; thêm ?dong vào địa chỉ để vẫn có đèn bật dần và camera lướt.
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), forced = new URLSearchParams(location.search).has('dong');
  const still = () => calm.matches && !forced;
  const clamp = T.MathUtils.clamp, ease = k => k * k * (3 - 2 * k);
  const START = { z: BACK - 1, y: 4.3, pitch: -0.12 }, END = { z: HALF - 1.5, y: EYE, pitch: 0.06 };
  const pos = new T.Vector2(0, START.z); // x, z
  const keys = new Set();
  let yaw = 0, pitch = START.pitch, eye = START.y, walk = null, drag = null, show = null, inside = false;

  // Lối giữa đi tự do; vào trong gian thì phải nằm giữa hai vách ngăn.
  function allowed(x, z) {
    if (z < FRONT + 1 || z > BACK - 1 || Math.abs(x) > WALL_X - 0.8) return false;
    return Math.abs(x) <= AISLE || dividers.every(d => Math.abs(z - d) > 0.45);
  }
  function walkTo(x, z, look, done, tilt = 0.1, speed = 5) {
    const path = [pos.clone()], out = v => clamp(v, -AISLE, AISLE);
    // Khác gian thì vòng qua lối giữa để không xuyên vách ngăn.
    if (dividers.some(d => (pos.y - d) * (z - d) < 0) || pos.x * x < 0) {
      path.push(new T.Vector2(out(pos.x), pos.y), new T.Vector2(out(x), z));
    }
    path.push(new T.Vector2(x, z));
    const segments = path.slice(1).map((p, i) => p.distanceTo(path[i]));
    const total = segments.reduce((a, b) => a + b, 0);
    const turn = look == null ? 0 : Math.atan2(Math.sin(look - yaw), Math.cos(look - yaw));
    const time = still() ? 0 : clamp(Math.max(total / speed, Math.abs(turn) / 1.4), 0.5, 5);
    walk = { path, segments, total, t: 0, time, yaw, turn, pitch, look, done, tilt };
  }
  function goToBooth(i, done, speed) {
    const { side, z } = spots[i];
    // Màn hình dọc cần đứng xa hơn mới thấy trọn backdrop và cuốn catalogue trên quầy.
    const tan = Math.tan(camera.fov * Math.PI / 360);
    const distance = clamp(Math.max(1.95 / (tan * Math.min(camera.aspect, 1)), 1.75 + 1.47 / (tan * camera.aspect)), 5.8, 7); // đủ xa để thấy cả bảng tên lẫn quầy
    walkTo(side * (WALL_X - distance), z, -side * Math.PI / 2, done, 0.12, speed);
  }
  function goToCatalogue(i) {
    const s = stands.find(s => s.i === i);
    walkTo(s.x + Math.sin(s.ry) * 1.5, s.z, s.ry, () => showCatalogue(i), -0.28);
  }
  const tour = createTour({
    go: (i, done) => goToBooth(i, done, 2.4),
    home: () => walkTo(0, HALF - 1.5, 0, null, END.pitch),
    halt: () => { walk = null; },
  });
  ui.go = i => { tour.stop(); goToBooth(i, () => showBooth(i)); };
  ui.step = i => goToBooth(i);

  // ---------- Đèn bật dần từ cửa vào tới vách danh dự ----------
  function light(t) {
    for (let r = 0; r < ROW; r++) setLevel(r, ease(clamp((t - 0.25 - r * 0.42) / 1.1, 0, 1)));
    setLevel(ROW, 0.3 + 0.7 * ease(clamp((t - 4) / 1.6, 0, 1)));
    const k = ease(clamp(t / SHOW, 0, 1));
    pos.set(0, START.z + (END.z - START.z) * k);
    eye = START.y + (END.y - START.y) * k;
    pitch = START.pitch + (END.pitch - START.pitch) * k;
    dirty = true;
  }
  function endShow() {
    show = null;
    inside = true;
    light(SHOW);
    hint(matchMedia('(pointer: coarse)').matches ? 'helpTouch' : 'helpMouse');
  }
  light(0);
  entered.then(() => {
    if (linked >= 0) { // liên kết tới một gian: đứng sẵn trước gian đang mở
      endShow();
      goToBooth(ui.current);
      walk.time = 0;
      return;
    }
    if (skipped || still()) return endShow();
    show = { t: 0 };
    hint('skip');
  });

  // ---------- Chuột, chạm và bàn phím ----------
  const ray = new T.Raycaster(), pointer = new T.Vector2();
  function pick(e) {
    pointer.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(solid, false)[0];
  }
  // Đang bật đèn mà bấm gì thì bỏ qua đoạn này. Bấm vào nút trên thanh thì nút vẫn chạy như thường.
  addEventListener('pointerdown', () => { if (show) endShow(); }, true);
  canvas.addEventListener('pointerdown', e => {
    if (drag || e.button || !inside) return;
    tour.stop(); // chạm vào sảnh là khách tự cầm lái
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) {
      const hit = inside && !tour.on && pick(e);
      const over = hit?.object?.userData.catalogue;
      for (const s of stands) s.book.scale.setScalar(s.i === over ? 1.08 : 1);
      canvas.classList.toggle('clickable', over != null || hit?.object?.userData.booth != null);
      ring.visible = hit?.object === floor && allowed(hit.point.x, hit.point.z);
      if (ring.visible) ring.position.set(hit.point.x, 0.05, hit.point.z);
      dirty = true;
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    walk = null;
    canvas.classList.add('dragging');
    yaw += dx * 0.004;
    pitch = clamp(pitch + dy * 0.003, -0.7, 0.7);
    drag.x = e.clientX; drag.y = e.clientY;
    dirty = true;
  });
  function endDrag(e) {
    if (drag?.id !== e.pointerId) return;
    const click = !drag.moved && e.type === 'pointerup';
    drag = null;
    canvas.classList.remove('dragging');
    if (!click) return;
    hint();
    toggleList(false);
    const hit = pick(e);
    if (!hit) return;
    const { catalogue: book, booth } = hit.object.userData;
    if (book != null) goToCatalogue(book);
    else if (booth != null) goToBooth(booth, () => showBooth(booth));
    else if (hit.object === floor && allowed(hit.point.x, hit.point.z)) walkTo(hit.point.x, hit.point.z);
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  const MOVE = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr' };
  addEventListener('keydown', e => {
    if (show && !e.repeat) endShow();
    if (!inside || !MOVE[e.code] || dialog.open || catalogue.open || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    tour.stop();
    keys.add(MOVE[e.code]);
    walk = null;
    hint();
  });
  addEventListener('keyup', e => keys.delete(MOVE[e.code]));
  addEventListener('blur', () => keys.clear());

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = camera.aspect < 1 ? 75 : 60;
    camera.updateProjectionMatrix();
    for (const { sign, wide, narrow } of signs) {
      sign.material.map = camera.aspect < 1 ? narrow : wide;
      sign.scale.x = camera.aspect < 1 ? 3 / 5.2 : 1;
    }
    dirty = true;
  }
  addEventListener('resize', resize);
  resize();

  function update(dt) {
    if (show) {
      show.t += dt;
      if (show.t >= SHOW) endShow(); else light(show.t);
    } else if (walk && !tour.paused) {
      const w = walk;
      w.t += dt;
      const k = w.time ? Math.min(w.t / w.time, 1) : 1, s = ease(k);
      let left = s * w.total, i = 0;
      while (i < w.segments.length - 1 && left > w.segments[i]) left -= w.segments[i++];
      pos.lerpVectors(w.path[i], w.path[i + 1], w.segments[i] ? Math.min(left / w.segments[i], 1) : 1);
      if (w.look != null) { yaw = w.yaw + w.turn * s; pitch = w.pitch + (w.tilt - w.pitch) * s; }
      dirty = true;
      if (k === 1) { walk = null; w.done?.(); }
    } else if (keys.size && !(dialog.open || catalogue.open)) {
      const has = k => keys.has(k) ? 1 : 0, d = Math.min(dt, 0.1);
      yaw += (has('tl') - has('tr')) * 1.6 * d;
      const f = (has('f') - has('b')) * 4 * d, r = (has('r') - has('l')) * 4 * d;
      const x = pos.x - Math.sin(yaw) * f + Math.cos(yaw) * r, z = pos.y - Math.cos(yaw) * f - Math.sin(yaw) * r;
      // Thử từng trục để trượt dọc theo vách thay vì đứng khựng.
      if (allowed(x, pos.y)) pos.x = x;
      if (allowed(pos.x, z)) pos.y = z;
      dirty = true;
    }
    tour.update(dt);
  }
  function render() {
    camera.position.set(pos.x, eye, pos.y);
    camera.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
  }
  render(); // biên dịch vật liệu trước khi mời khách vào, để lúc đèn bật không khựng
  let last = performance.now(), frames = 0, spent = 0;
  renderer.setAnimationLoop(now => {
    const dt = (now - last) / 1000;
    last = now;
    update(clamp(dt, 0, 0.25));
    if (!dirty) { frames = spent = 0; return; } // đứng yên thì không vẽ lại, đỡ tốn pin
    dirty = false;
    render();
    // Vẽ liên tục mà dưới khoảng 25 hình mỗi giây thì hạ mức.
    if (rich && !level && dt < 1 && ++frames > 5 && (spent += dt) && frames === 45) {
      if (spent / 40 > 0.04) { rich = false; simplify(); renderer.setPixelRatio(1); resize(); }
      frames = spent = 0;
    }
  });
  ready();
}
