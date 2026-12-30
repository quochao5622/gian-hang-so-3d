// Dựng sảnh trưng bày: phòng, gian hàng, vách danh dự và ánh sáng.
// Ánh sáng được vẽ sẵn bằng các mảng sáng trong suốt, chia theo từng hàng gian để bật dần được.
import { BOOTHS, SERIF, SANS, link, logo, image, asColor, loadBooths, coverPhoto, drawText } from './chung.js';
import { t, lang, local, program, onLang } from './ngon-ngu.js';

export const WALL_X = 8, DEPTH = 2.2, BAY = 5.6, HEIGHT = 7, WING = 1.2;
export const ROW = Math.ceil(BOOTHS.length / 2), HALF = BAY * ROW / 2, FRONT = -HALF - 5, BACK = HALF + 4; // mỗi bên ROW gian
const GOLD = '#e3bd6b', IVORY = '#f4efe4', WARM = '#ffd9a0', NIGHT = '#070d1c';

// rich: máy đủ khỏe cho vật liệu phản chiếu. redraw: gọi khi có ảnh tải xong sau.
export async function buildHall(T, renderer, rich, redraw) {
  const scene = new T.Scene();
  scene.background = new T.Color(NIGHT);
  scene.fog = new T.Fog(NIGHT, 28, 95);
  scene.add(new T.HemisphereLight('#dfe8ff', '#4a3b28', rich ? 1.5 : 2.4));
  const key = new T.DirectionalLight('#ffe2b8', rich ? 0.9 : 1.2);
  key.position.set(2, 8, 5);
  scene.add(key);

  const loader = new T.TextureLoader();
  const [textures, seals, logos] = await Promise.all([
    loadBooths(T),
    Promise.all(['tphcm', 'sct', 'cisid'].map(n => loader.loadAsync(link(`trung-bay-3d/logo/${n}.webp`)))),
    Promise.all(BOOTHS.map((_, i) => loader.loadAsync(logo(i)).then(t => t.image))),
  ]);

  // ---------- Độ sáng theo hàng: 0..ROW-1 là các hàng gian, ROW là vách danh dự ----------
  const rows = Array.from({ length: ROW + 1 }, () => []);
  function lit(row, material, least = 0) {
    rows[row].push({ material, least, base: material.color.clone() });
    return material;
  }
  function setLevel(row, v) {
    for (const { material, least, base } of rows[row]) material.color.copy(base).multiplyScalar(least + (1 - least) * v);
  }

  // ---------- Vật liệu ----------
  if (rich) {
    // Vài thanh sáng trong phòng tối, để đồng và đá có thứ mà phản chiếu.
    const studio = new T.Scene();
    studio.background = new T.Color('#0b1430');
    for (const [x, y, z, w, h, d, c, k] of [[0, 5, 0, 1, 0.1, 12, WARM, 9], [-5, 5, 0, 0.6, 0.1, 12, '#fff2dc', 6], [5, 5, 0, 0.6, 0.1, 12, '#fff2dc', 6], [-7, 1, 0, 0.1, 3, 10, '#5878b8', 1.5], [7, 1, 0, 0.1, 3, 10, '#5878b8', 1.5], [0, 1, 8, 8, 3, 0.1, WARM, 1.2], [0, 1, -8, 8, 3, 0.1, WARM, 1.2]]) {
      const strip = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) }));
      strip.position.set(x, y, z);
      studio.add(strip);
    }
    const pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(studio, 0.03).texture;
    pmrem.dispose();
  }
  const surface = (color, roughness, metalness, extra) => rich
    ? new T.MeshStandardMaterial({ color, roughness, metalness, ...extra })
    : new T.MeshLambertMaterial({ color, ...extra });
  function canvasTexture(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    return asColor(T, new T.CanvasTexture(c));
  }
  // Bảng có chữ: đổi ngôn ngữ thì vẽ lại, nhưng chỉ khi chữ thật sự khác. text() trả về chữ đang cần hiện.
  function textBoard(w, h, text, draw) {
    let shown = text();
    const paint = (g, w, h) => { g.save(); g.clearRect(0, 0, w, h); draw(g, w, h, shown); g.restore(); };
    const texture = canvasTexture(w, h, paint);
    const repaint = () => { paint(texture.image.getContext('2d'), w, h); texture.needsUpdate = true; redraw(); };
    onLang(() => { if (text() !== shown) { shown = text(); repaint(); } });
    return { texture, repaint };
  }
  const flutes = canvasTexture(256, 8, (g, w, h) => { // vách lam sóng dọc
    for (let k = 0; k < 4; k++) {
      const f = g.createLinearGradient(k * 64, 0, k * 64 + 64, 0);
      f.addColorStop(0, '#3c3c3c'); f.addColorStop(0.18, '#ffffff'); f.addColorStop(0.75, '#a8a8a8'); f.addColorStop(1, '#3c3c3c');
      g.fillStyle = f; g.fillRect(k * 64, 0, 64, h);
    }
  });
  flutes.wrapS = flutes.wrapT = T.RepeatWrapping;
  const RECIPE = {
    wall: ['#1a3474', 0.8, 0], panel: ['#10275f', 0.7, 0], stone: ['#171c2a', 0.22, 0.25], brass: ['#d2a765', 0.28, 1],
    ceiling: ['#0b1328', 0.9, 0], carpet: ['#232c44', 0.95, 0], cloth: ['#b39c7d', 0.9, 0], white: ['#f3eee4', 0.6, 0],
  };
  const made = {};
  const M = (name, row) => made[name + row] ??= lit(row, surface(...RECIPE[name]), 0.1);
  const led = row => made['led' + row] ??= lit(row, new T.MeshBasicMaterial({ color: '#ffe3b5' }), 0.03);

  const solid = []; // các vật nhận hoặc chắn cú bấm
  function put(geometry, material, x, y, z, ry = 0, blocks = false) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    scene.add(mesh);
    if (blocks) solid.push(mesh);
    return mesh;
  }
  const box = (w, h, d, x, y, z, material, blocks) => put(new T.BoxGeometry(w, h, d), material, x, y, z, 0, blocks);
  const cylinder = (r, h, x, y, z, material) => put(new T.CylinderGeometry(r, r, h, 32), material, x, y, z);
  const picture = (w, h, map, x, y, z, ry, row, extra) =>
    put(new T.PlaneGeometry(w, h), lit(row, new T.MeshBasicMaterial({ map, ...extra }), 0.04), x, y, z, ry, true);

  // ---------- Mảng sáng ----------
  const fade = (stops, draw) => canvasTexture(128, 128, (g, w, h) => {
    const f = draw === 'round' ? g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2) : g.createLinearGradient(0, h, 0, 0);
    stops.forEach((v, k) => f.addColorStop(k / (stops.length - 1), `rgb(${v},${v},${v})`));
    g.fillStyle = f; g.fillRect(0, 0, w, h);
  });
  const ROUND = fade([255, 190, 105, 40, 0], 'round'), RISE = fade([255, 165, 95, 45, 12, 0]);
  function glow(w, h, map, color, strength, row, x, y, z, ry, flat) {
    const name = `glow${map.id}${color}${strength}${row}`;
    const material = made[name] ??= lit(row, new T.MeshBasicMaterial({
      map, color: new T.Color(color).multiplyScalar(strength), blending: T.AdditiveBlending, transparent: true, depthWrite: false, fog: false,
    }));
    const mesh = put(new T.PlaneGeometry(w, h), material, x, y, z, ry);
    if (flat) mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = -1; // vẽ trước chữ trong suốt đặt phía trên
    return mesh;
  }
  const shade = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: canvasTexture(128, 128, (g, w) => {
    const f = g.createRadialGradient(64, 64, 20, 64, 64, 64);
    f.addColorStop(0, '#000000cc'); f.addColorStop(1, '#00000000');
    g.fillStyle = f; g.fillRect(0, 0, w, w);
  }) });
  const shadow = (w, d, x, z) => { put(new T.PlaneGeometry(w, d), shade, x, 0.036, z).rotation.x = -Math.PI / 2; };

  // ---------- Bảng vẽ ----------
  function drawLogo(g, i, x, y, w, h) { // logo nằm giữa khung, giữ đúng tỉ lệ
    const img = logos[i], s = Math.min(w / img.width, h / img.height);
    g.drawImage(img, x + (w - img.width * s) / 2, y + (h - img.height * s) / 2, img.width * s, img.height * s);
  }
  function chip(g, i, x, y, w, h) { // logo đặt trên ô trắng để giữ đúng màu thương hiệu
    g.fillStyle = '#ffffff';
    g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill();
    drawLogo(g, i, x + 16, y + 12, w - 32, h - 24);
  }
  function navy(g, w, h) {
    const f = g.createLinearGradient(0, 0, 0, h);
    f.addColorStop(0, '#1a3165'); f.addColorStop(1, '#0c1a3b');
    g.fillStyle = f; g.fillRect(0, 0, w, h);
  }
  const signTexture = (i, w, h, logoW, size) => textBoard(w, h, () => local(BOOTHS[i]).name, (g, w, h, name) => {
    navy(g, w, h);
    chip(g, i, 26, 22, logoW, h - 44);
    drawText(g, name.toUpperCase(), logoW + 50, 14, w - logoW - 76, h - 28, size, IVORY);
    g.fillStyle = GOLD; g.fillRect(0, h - 5, w, 5);
  }).texture;
  const counterTexture = i => textBoard(840, 480, () => local(BOOTHS[i]).name, (g, w, h, name) => {
    navy(g, w, h);
    g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(22, 22, w - 44, h - 44);
    chip(g, i, 200, 62, 440, 176);
    drawText(g, name.toUpperCase(), 60, 262, w - 120, 160, 42, IVORY);
  }).texture;
  const goldText = (text, w, h, size) => textBoard(w, h, text, (g, w, h, words) => {
    const f = g.createLinearGradient(0, 0, 0, h);
    f.addColorStop(0, '#fff0cb'); f.addColorStop(1, '#ecc77f');
    g.shadowColor = '#00000080'; g.shadowBlur = 6; g.shadowOffsetY = 4;
    drawText(g, words, w * 0.02, 0, w * 0.96, h, size, f, `700 {} ${SERIF}`);
  }).texture;

  // ---------- Phòng ----------
  const length = BACK - FRONT, midZ = (BACK + FRONT) / 2;
  const marble = canvasTexture(1024, 1024, (g, w, h) => {
    g.fillStyle = '#0c1120'; g.fillRect(0, 0, w, h);
    let seed = 7;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 90; k++) {
      const x = random() * w, y = random() * h, r = 60 + random() * 170, f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, random() > 0.5 ? '#1b264322' : '#05081222'); f.addColorStop(1, '#00000000');
      g.fillStyle = f; g.fillRect(0, 0, w, h);
    }
    for (let k = 0; k < 26; k++) { // vân đá
      let x = random() * w, y = random() * h, a = random() * 6.3;
      g.strokeStyle = random() > 0.7 ? '#c9a06326' : '#8fa3cc1c'; g.lineWidth = 0.6 + random() * 1.8;
      g.beginPath(); g.moveTo(x, y);
      for (let n = 0; n < 26; n++) { a += (random() - 0.5) * 0.9; x += Math.cos(a) * 16; y += Math.sin(a) * 16; g.lineTo(x, y); }
      g.stroke();
    }
    g.strokeStyle = '#03060d'; g.lineWidth = 3;
    for (const p of [0, 512]) { g.strokeRect(p, -5, 512, h + 10); g.strokeRect(-5, p, w + 10, 512); }
  });
  marble.wrapS = marble.wrapT = T.RepeatWrapping;
  const flatMarble = marble.clone();
  flatMarble.repeat.set(WALL_X * 2 / 2.8, length / 2.8);
  flatMarble.needsUpdate = true;
  const floor = put(new T.PlaneGeometry(WALL_X * 2, length), new T.MeshLambertMaterial({ map: flatMarble, color: '#ffffff' }), 0, 0, midZ, 0, true);
  floor.rotation.x = -Math.PI / 2;

  let mirror = null;
  if (rich) {
    const { Reflector } = await import('../dist/three/Reflector.js');
    mirror = new Reflector(new T.PlaneGeometry(WALL_X * 2, length), {
      textureWidth: 1024, textureHeight: 1024, multisample: 0, shader: {
        name: 'SanDa',
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, map: { value: null }, night: { value: null } },
        vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWorld;
          void main() { vUv = textureMatrix * vec4(position, 1.0); vWorld = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        // Ảnh phản chiếu nhòe nhẹ theo chiều dọc như đá mài bóng, nhìn càng xiên càng rõ.
        fragmentShader: `uniform sampler2D tDiffuse, map; uniform vec3 night; varying vec4 vUv; varying vec3 vWorld;
          void main() {
            vec2 uv = vUv.xy / vUv.w; vec3 toEye = cameraPosition - vWorld; float d = length(toEye);
            vec3 seen = vec3(0.0); float sum = 0.0;
            float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
            for (int i = -8; i <= 8; i++) {
              float n = float(i) + grain, k = exp(-n * n * 0.03);
              seen += texture2D(tDiffuse, uv + vec2(mod(float(i), 3.0) * 0.0012 - 0.0012, n * 0.0015)).rgb * k; sum += k;
            }
            float slant = pow(1.0 - clamp(toEye.y / d, 0.0, 1.0), 2.5);
            vec3 c = texture2D(map, vWorld.xz / 2.8).rgb * 1.5 + min(seen / sum, 1.0) * mix(0.16, 0.6, slant);
            gl_FragColor = vec4(mix(c, night, smoothstep(28.0, 95.0, d)), 1.0);
            #include <colorspace_fragment>
          }`,
      },
    });
    mirror.material.uniforms.map.value = marble;
    mirror.material.uniforms.night.value = new T.Color(NIGHT);
    mirror.rotation.x = -Math.PI / 2;
    mirror.position.set(0, 0, midZ);
    scene.add(mirror);
    floor.visible = false; // vẫn nhận cú bấm
  }

  // Trần, tường, gờ sáng cho từng hàng gian. Khoảng trống hai đầu sảnh gộp vào hàng gần nhất.
  const span = r => [r === ROW - 1 ? FRONT : HALF - BAY * (r + 1), r === 0 ? BACK : HALF - BAY * r];
  for (let r = 0; r < ROW; r++) {
    const [z0, z1] = span(r), len = z1 - z0, mid = (z0 + z1) / 2;
    box(WALL_X * 2, 0.1, len, 0, HEIGHT + 0.05, mid, M('ceiling', r), true);
    for (const side of [-1, 1]) {
      box(0.2, HEIGHT, len, side * (WALL_X + 0.1), HEIGHT / 2, mid, M('wall', r), true);
      glow(len, 2.4, RISE, '#ffb866', 0.62, r, side * (WALL_X - 0.02), 5.85, mid, -side * Math.PI / 2); // đèn hắt trên bảng tên
      box(0.07, 0.04, len - 0.5, side * 2.6, HEIGHT - 0.05, mid, led(r)); // hai vệt đèn dẫn dọc lối đi
      box(0.035, 0.008, len, side * 4.7, 0.006, mid, M('brass', r)); // chỉ đồng trên sàn
    }
    glow(9, len * 1.15, ROUND, '#ffcf94', 0.13, r, 0, 0.012, mid, 0, true);
  }
  const dividers = Array.from({ length: ROW + 1 }, (_, i) => HALF - BAY * i);
  dividers.forEach((z, k) => {
    const r = Math.min(k, ROW - 1);
    box(WALL_X * 2, 0.4, 0.28, 0, HEIGHT - 0.2, z, M('panel', r));
    box(WALL_X * 2 - 2.6, 0.025, 0.05, 0, HEIGHT - 0.41, z, led(r));
    for (const side of [-1, 1]) {
      box(WING, 4.75, 0.24, side * (WALL_X - WING / 2), 2.375, z, M('panel', r), true);
      box(0.05, 4.75, 0.28, side * (WALL_X - WING - 0.02), 2.375, z, M('brass', r));
    }
  });
  const fluted = (w, h, row, x, y, z, ry) => {
    const map = flutes.clone();
    map.repeat.set(w / 0.64, 1);
    map.needsUpdate = true;
    return put(new T.PlaneGeometry(w, h), lit(row, surface('#2a4684', 0.7, 0, { map }), 0.1), x, y, z, ry, true);
  };

  // ---------- Vách danh dự cuối sảnh và vách cửa vào ----------
  const sealMaps = seals.map(t => asColor(T, t));
  function threeSeals(x, y, z, r, gap, row) {
    sealMaps.forEach((map, k) => {
      const px = x + (k - 1) * gap;
      glow(r * 4.2, r * 4.2, ROUND, WARM, 0.5, row, px, y, z + 0.02, 0);
      cylinder(r * 1.09, 0.08, px, y, z + 0.06, M('brass', row)).rotation.x = Math.PI / 2;
      put(new T.CircleGeometry(r, 64), lit(row, new T.MeshBasicMaterial({ map, fog: false }), 0.08), px, y, z + 0.105);
    });
  }
  fluted(WALL_X * 2, HEIGHT, ROW, 0, HEIGHT / 2, FRONT + 0.01, 0);
  glow(17, 8, ROUND, '#3f6cc4', 0.42, ROW, 0, 3.4, FRONT + 0.03, 0);
  glow(WALL_X * 2, 3.2, RISE, '#ffb866', 0.38, ROW, 0, 1.75, FRONT + 0.035, 0);
  threeSeals(0, 5.55, FRONT, 0.68, 2.2, ROW);
  picture(11.6, 2.42, goldText(() => program().title, 2320, 484, 100), 0, 3.55, FRONT + 0.12, 0, ROW, { transparent: true, depthWrite: false, fog: false });
  picture(15.4, 2.2, canvasTexture(2800, 400, drawSkyline), 0, 1.3, FRONT + 0.09, 0, ROW, { transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false });
  box(WALL_X * 2, 0.05, 0.06, 0, 0.16, FRONT + 0.05, led(ROW));

  fluted(WALL_X * 2, HEIGHT, 0, 0, HEIGHT / 2, BACK - 0.01, Math.PI);
  glow(13, 6, ROUND, '#ffb866', 0.35, 0, 0, 3, BACK - 0.03, Math.PI);
  picture(9, 1.5, goldText(() => t('thanks'), 1800, 300, 104), 0, 3, BACK - 0.06, Math.PI, 0, { transparent: true, depthWrite: false });

  // ---------- Bảng treo ở cửa vào ----------
  const hangZ = HALF - 13, hangRow = 2;
  box(11.6, 1.6, 0.14, 0, 5.55, hangZ, M('brass', hangRow));
  box(11.52, 1.52, 0.16, 0, 5.55, hangZ, M('panel', hangRow));
  threeSeals(-3.75, 5.55, hangZ + 0.08, 0.5, 1.22, hangRow);
  picture(7.3, 1.36, goldText(() => program().title, 1825, 340, 74), 1.9, 5.55, hangZ + 0.12, 0, hangRow, { transparent: true, depthWrite: false });
  for (const x of [-4.8, 4.8]) cylinder(0.02, 0.7, x, 6.65, hangZ, M('brass', hangRow));

  // ---------- Gian hàng: nửa đầu bên trái, nửa sau bên phải, tính từ cửa vào ----------
  const spots = BOOTHS.map((_, i) => ({ side: i < ROW ? -1 : 1, z: HALF - BAY * (i % ROW + 0.5) }));
  const stands = [], signs = [];
  // Catalogue dựng nghiêng trên quầy, luôn ở phía gần tâm gian để đứng chính diện vẫn thấy, cạnh một chồng cuốn đặt nằm.
  function bookStand(i, x, z, ry, side, row) {
    const photo = new Image();
    let loaded = false;
    const { texture, repaint } = textBoard(512, 704, () => `${local(BOOTHS[i]).catalogue.name}\n${t('coverOpen')}`, (g, cw, ch, words) => {
      const [name, open] = words.split('\n');
      navy(g, 512, 704);
      g.fillStyle = '#ffffff'; g.fillRect(0, 190, 512, 380);
      drawLogo(g, i, 106, 202, 300, 84);
      if (loaded) {
        const s = Math.max(512 / photo.width, 270 / photo.height), w = 512 / s, h = 270 / s;
        g.drawImage(photo, (photo.width - w) / 2, (photo.height - h) * (BOOTHS[i].catalogue.coverY ?? 0.5), w, h, 0, 300, 512, 270);
      }
      drawText(g, 'CATALOGUE', 26, 24, 460, 80, 58, GOLD, `700 {} ${SERIF}`);
      drawText(g, name, 26, 102, 460, 82, 28, IVORY);
      drawText(g, open, 26, 590, 460, 90, 34, IVORY, `400 {} ${SANS}`);
    });
    // Ảnh bìa tải sau, không bắt khách chờ mới vào được sảnh.
    photo.onload = () => { loaded = true; repaint(); };
    photo.src = coverPhoto(i);
    const cover = lit(row, new T.MeshBasicMaterial({ map: texture }), 0.04), white = M('white', row);
    const group = new T.Group(), sides = [white, white, white, white, cover, M('panel', row)];
    const add = (geometry, material, px, py, pz) => {
      const mesh = new T.Mesh(geometry, material);
      mesh.position.set(px, py, pz);
      mesh.userData.catalogue = i;
      group.add(mesh);
      solid.push(mesh);
      return mesh;
    };
    const book = add(new T.BoxGeometry(0.44, 0.605, 0.035), sides, side * -0.24, 0.31, 0.04);
    book.rotation.x = -0.22;
    add(new T.BoxGeometry(0.3, 0.03, 0.2), M('brass', row), side * -0.24, 0.015, 0.02);
    for (let k = 0; k < 4; k++) {
      add(new T.BoxGeometry(0.32, 0.44, 0.022), sides, side * 0.32, 0.012 + k * 0.023, 0.03).rotation.set(-Math.PI / 2, 0, (k % 2 ? 1 : -1) * 0.05);
    }
    group.position.set(x, 0.91, z);
    group.rotation.y = ry;
    scene.add(group);
    return { i, book, x, z, ry };
  }
  spots.forEach(({ side, z }, i) => {
    const row = i % ROW, ry = -side * Math.PI / 2, at = d => side * (WALL_X - d); // at(d): cách tường d mét
    const { width, height } = textures[i].image, h = 3.35, w = h * width / height;
    box(DEPTH, 0.03, BAY - 0.24, at(DEPTH / 2), 0.015, z, M('carpet', row));
    box(0.04, 0.045, BAY - 0.24, at(DEPTH), 0.02, z, M('brass', row));
    fluted(BAY - 0.24, 4.7, row, at(0.01), 2.35, z, ry);
    glow(w * 1.75, h * 1.5, ROUND, '#ffbf73', 2.6, row, at(0.03), 2.1, z, ry); // quầng sáng sau backdrop
    box(0.08, h + 0.09, w + 0.09, at(0.05), 2.1, z, M('brass', row));
    const backdrop = picture(w, h, textures[i], at(0.1), 2.1, z, ry, row);
    backdrop.userData.booth = i;
    if (BOOTHS[i].en?.backdrop) { // backdrop có bản riêng cho từng ngôn ngữ
      const maps = { [lang]: textures[i] };
      onLang(async () => {
        const now = lang;
        maps[now] ??= asColor(T, await loader.loadAsync(image(i)));
        if (now === lang) { backdrop.material.map = maps[now]; redraw(); }
      });
    }
    glow(DEPTH * 1.5, BAY * 0.95, ROUND, WARM, 0.34, row, at(DEPTH * 0.5), 0.034, z, 0, true);
    glow(2.6, BAY * 0.9, ROUND, WARM, 0.2, row, at(DEPTH + 0.6), 0.014, z, 0, true);

    const x = at(WING - 0.1);
    box(0.16, 0.8, BAY - 0.24, x, 4.35, z, M('panel', row), true);
    box(0.05, 0.03, BAY - 0.4, x, 3.935, z, led(row));
    box(0.05, 0.03, BAY - 0.4, x, 4.765, z, led(row));
    // Màn hình dọc không thấy hết bề ngang gian, nên có thêm bản chữ gom hẹp vào giữa.
    const wide = signTexture(i, 1400, 190, 300, 62), narrow = signTexture(i, 808, 190, 200, 46);
    const sign = picture(5.2, 0.706, wide, x - side * 0.09, 4.35, z, ry, row);
    sign.userData.booth = i;
    signs.push({ sign, wide, narrow });

    // Quầy đá viền đồng, bàn tròn và hai ghế đôn, đặt lệch hai bên để không che backdrop.
    const cx = at(DEPTH - 0.45), cz = z + 1.44;
    shadow(1.3, 2.3, cx, cz);
    box(0.56, 0.06, 1.46, cx, 0.03, cz, M('brass', row));
    box(0.6, 0.82, 1.5, cx, 0.47, cz, M('stone', row), true);
    box(0.64, 0.03, 1.54, cx, 0.895, cz, M('brass', row));
    picture(1.36, 0.777, counterTexture(i), cx - side * 0.305, 0.47, cz, ry, row).userData.booth = i;
    if (BOOTHS[i].catalogue) stands.push(bookStand(i, cx, cz, ry, side, row));
    const tx = at(0.95), tz = z - 1.75;
    shadow(1.5, 2.4, tx, tz);
    cylinder(0.36, 0.03, tx, 0.74, tz, M('stone', row));
    cylinder(0.365, 0.012, tx, 0.72, tz, M('brass', row));
    cylinder(0.03, 0.7, tx, 0.37, tz, M('brass', row));
    cylinder(0.2, 0.02, tx, 0.04, tz, M('brass', row));
    for (const s of [-1, 1]) {
      cylinder(0.22, 0.34, tx, 0.26, tz + s * 0.66, M('cloth', row));
      cylinder(0.225, 0.03, tx, 0.075, tz + s * 0.66, M('brass', row));
    }
  });

  for (let r = 0; r <= ROW; r++) setLevel(r, 0);
  // Nạp sẵn mọi ảnh lên card đồ họa, để lúc đi tới gian mới không bị khựng.
  const maps = new Set(signs.flatMap(s => [s.wide, s.narrow]));
  scene.traverse(o => { for (const m of [o.material ?? []].flat()) if (m.map) maps.add(m.map); });
  for (const map of maps) renderer.initTexture(map);
  // Máy đuối thì bỏ phản chiếu, giữ nguyên phần còn lại.
  function simplify() {
    if (mirror) { scene.remove(mirror); mirror.dispose(); mirror = null; }
    floor.visible = true;
  }
  return { scene, solid, floor, dividers, spots, stands, signs, setLevel, simplify };
}

// Đường chân trời TP.HCM bằng nét mảnh: cần cẩu, Nhà thờ Đức Bà, chợ Bến Thành, Bitexco, Landmark 81, cầu Ba Son.
function drawSkyline(g, w, h) {
  const base = h - 40;
  g.lineJoin = g.lineCap = 'round';
  const line = (points, width = 3, close) => {
    g.beginPath();
    points.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, base - y));
    if (close) g.closePath();
    g.lineWidth = width;
    g.stroke();
  };
  const tower = (x, tw, th, floors) => {
    line([[x, 0], [x, th], [x + tw, th], [x + tw, 0]]);
    for (let k = 1; k < floors; k++) line([[x + 8, th * k / floors], [x + tw - 8, th * k / floors]], 1);
  };
  g.shadowColor = '#ffb45c'; g.shadowBlur = 14; g.strokeStyle = '#ffdca6';
  line([[0, 0], [w, 0]], 3);
  // Cần cẩu cảng
  for (const x of [90, 250]) {
    line([[x, 0], [x + 14, 120], [x + 56, 120], [x + 70, 0]]);
    line([[x - 60, 120], [x + 130, 120]]); line([[x + 35, 120], [x + 35, 185], [x - 60, 120]], 2); line([[x + 35, 185], [x + 130, 120]], 2);
    line([[x - 40, 120], [x - 40, 50]], 1.5);
  }
  tower(420, 60, 130, 7); tower(490, 46, 175, 9);
  // Nhà thờ Đức Bà
  for (const x of [600, 710]) {
    line([[x, 0], [x, 150], [x + 50, 150], [x + 50, 0]]); line([[x, 150], [x + 25, 225], [x + 50, 150]]); line([[x + 25, 225], [x + 25, 250]], 2); line([[x + 17, 241], [x + 33, 241]], 2);
    g.beginPath(); g.arc(x + 25, base - 108, 13, 0, 7); g.lineWidth = 2; g.stroke();
  }
  line([[650, 100], [680, 128], [710, 100]]);
  g.beginPath(); g.arc(680, base - 72, 17, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(664, base); g.lineTo(664, base - 30); g.arc(680, base - 30, 16, Math.PI, 0); g.lineTo(696, base); g.stroke();
  tower(800, 56, 150, 8); tower(866, 70, 105, 5);
  // Chợ Bến Thành
  line([[970, 0], [970, 50], [1010, 82], [1102, 82]]); line([[1158, 82], [1250, 82], [1290, 50], [1290, 0]]); line([[970, 50], [1290, 50]], 2);
  line([[1102, 0], [1102, 138], [1158, 138], [1158, 0]]); line([[1092, 138], [1130, 172], [1168, 138]], 3, true);
  g.beginPath(); g.arc(1130, base - 106, 17, 0, 7); g.stroke(); line([[1130, 106], [1130, 117]], 2); line([[1130, 106], [1138, 102]], 2);
  tower(1330, 52, 140, 7);
  // Bitexco
  g.lineWidth = 3; g.beginPath(); g.moveTo(1420, base); g.quadraticCurveTo(1412, base - 190, 1470, base - 292); g.quadraticCurveTo(1512, base - 170, 1504, base); g.stroke();
  line([[1470, 292], [1470, 330]], 2); g.beginPath(); g.ellipse(1518, base - 196, 32, 7, 0, 0, 7); g.stroke();
  for (let k = 1; k < 8; k++) line([[1428, k * 27], [1496, k * 27]], 1);
  tower(1560, 60, 165, 8); tower(1630, 44, 120, 6);
  // Landmark 81
  [[0, 150, 200], [22, 106, 262], [42, 66, 306], [60, 30, 334]].forEach(([dx, tw, th], k, all) => {
    const from = k ? all[k - 1][2] : 0;
    line([[1720 + dx, from], [1720 + dx, th], [1720 + dx + tw, th], [1720 + dx + tw, from]]);
  });
  for (const x of [1752, 1778, 1812, 1838]) line([[x, 0], [x, 196]], 1);
  line([[1795, 334], [1795, 356]], 2);
  tower(1900, 62, 145, 7); tower(1975, 48, 95, 5);
  // Cầu Ba Son
  line([[2060, 34], [2760, 34]], 4); line([[2060, 24], [2760, 24]], 1.5);
  line([[2330, 0], [2352, 60], [2292, 290]], 6);
  for (let k = 0; k < 12; k++) { line([[2296 + k * 3.4, 280 - k * 13], [2390 + k * 31, 34]], 1.2); if (k < 7) line([[2296 + k * 3.4, 280 - k * 13], [2270 - k * 28, 34]], 1.2); }
  g.strokeStyle = '#7fb0ff'; g.shadowColor = '#4f8cff'; // sóng sông Sài Gòn
  for (let r = 0; r < 2; r++) {
    g.beginPath();
    for (let x = 0; x <= w; x += 10) g.lineTo(x, base + 14 + r * 12 + Math.sin(x / 46 + r * 2) * 3);
    g.lineWidth = 1.5; g.stroke();
  }
}
