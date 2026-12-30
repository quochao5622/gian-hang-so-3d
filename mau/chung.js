// Giao diện dùng chung: thanh trên cùng, danh sách gian, hộp chi tiết, catalogue và tiện ích vẽ chữ.
import { BOOTHS } from './doanh-nghiep.js';
import { t, lang, local, contentLang, program, word, translate, onLang, LANG_BUTTON } from './ngon-ngu.js';
export { BOOTHS };

const root = new URL('..', import.meta.url);
export const link = path => new URL(path, root).href;
// Thay ảnh gian hoặc logo thì tăng số v để máy từng mở bản cũ tải lại ảnh.
export const image = i => link(`trung-bay-3d/gian-${local(BOOTHS[i]).backdrop ?? BOOTHS[i].img}.webp?v=2`);
export const logo = i => link(`trung-bay-3d/logo/${BOOTHS[i].img}.webp?v=2`);
const photo = n => link(`trung-bay-3d/san-pham-${n}.webp`);
export const coverPhoto = i => photo(BOOTHS[i].catalogue.photos[0]);
export const $ = id => document.getElementById(id);
// Gian được chỉ định trên liên kết ?gian=ten-gian, -1 nếu không có hoặc sai tên.
export const linked = BOOTHS.findIndex(b => b.id === new URLSearchParams(location.search).get('gian'));

document.body.insertAdjacentHTML('beforeend', `
  <nav class="bar" data-t-label="controls">
    <p class="brand"><span id="brand"></span><small id="brand-note"></small></p>
    <button id="tour" data-t="tour" hidden></button>
    <button id="toggle" data-t="list" aria-expanded="false" aria-controls="list"></button>
    ${LANG_BUTTON}
    <button id="fullscreen" data-t="fullscreen" hidden></button>
  </nav>
  <ul id="list" hidden></ul>
  <p id="hint" role="status" class="off"></p>
  <dialog id="dialog" aria-labelledby="name">
    <div class="detail">
      <a id="full" target="_blank" rel="noopener" data-t-title="original"><img id="photo" alt=""></a>
      <div class="info">
        <p id="number"></p>
        <img id="logo" alt="">
        <h2 id="name"></h2>
        <p id="product"></p>
        <p id="note" class="notice"></p>
        <button class="primary" id="open-catalogue" data-t="openCatalogue" autofocus></button>
        <div id="contacts">
          <a id="c-call"><span data-t="call"></span><b></b></a>
          <a id="c-email"><span data-t="email"></span><b></b></a>
          <a id="c-web" target="_blank" rel="noopener"><span data-t="website"></span><b></b></a>
        </div>
        <button id="share" data-t="share"></button>
        <div class="row"><button id="prev" data-t="prev"></button><button id="next" data-t="next"></button></div>
        <button id="close" data-t="close"></button>
      </div>
    </div>
  </dialog>
  <dialog id="catalogue" aria-labelledby="k-name">
    <div class="book">
      <section class="leaf">
        <img id="k-logo" alt=""><h2 id="k-name"></h2><p id="k-slogan"></p>
        <p id="k-note" class="notice"></p>
        <div id="k-intro"><h3 data-t="about"></h3><p id="k-about"></p></div>
        <h3 id="k-heading"></h3><ul id="k-points"></ul>
        <div id="k-contact"><h3 data-t="contact"></h3><p id="k-address"></p><p><a id="k-phone"></a></p><p><a id="k-email"></a></p><p><a id="k-web" target="_blank" rel="noopener"></a></p></div>
      </section>
      <section class="leaf"><h3 data-t="photos"></h3><div id="k-photos"></div></section>
    </div>
    <button id="k-close" class="primary" data-t="closeCatalogue" autofocus></button>
  </dialog>
  <dialog id="qr" aria-labelledby="qr-name">
    <h2 id="qr-name"></h2>
    <p data-t="scan"></p>
    <div id="qr-code" role="img"></div>
    <p id="qr-local" class="notice" data-t="onlyHere"></p>
    <div class="row"><button class="primary" id="qr-copy" autofocus></button><button id="qr-close" data-t="close"></button></div>
  </dialog>`);

export const dialog = $('dialog'), catalogue = $('catalogue'), qr = $('qr');
// go: khách chọn một gian trong danh sách. step: khách chuyển gian khi hộp chi tiết đang mở. current: gian đang xem.
export const ui = { go: showBooth, step: () => {}, current: 0 };

let hinted = [];
export function hint(...message) { // hint('khóa', giá trị...) để hiện, hint() để ẩn
  if (message.length) {
    hinted = message;
    $('hint').textContent = t(...message);
  }
  $('hint').classList.toggle('off', !message.length);
}
export function toggleList(open) {
  $('list').hidden = !open;
  $('toggle').setAttribute('aria-expanded', open);
}

// ---------- Liên hệ và chia sẻ ----------
// Lấy số đầu tiên trong dòng điện thoại, đổi sang dạng quốc tế. Tổng đài 1900, 1800 giữ nguyên.
export function dial(phone) {
  const digits = phone.split(',')[0].replace(/\D/g, '');
  return 'tel:' + (digits.startsWith('84') ? `+${digits}` : digits.startsWith('0') ? `+84${digits.slice(1)}` : digits);
}
const contacts = c => ({ call: c?.phone && dial(c.phone), email: c?.email && `mailto:${c.email}`, web: c?.web && `https://${c.web}` });
const site = web => web.split('/')[0];
function fill(a, href, text) {
  a.hidden = !href;
  if (href) a.href = href; else a.removeAttribute('href');
  (a.querySelector('b') ?? a).textContent = text ?? '';
}
export function shareLink(i) {
  const url = new URL(location.pathname, location.href);
  url.searchParams.set('gian', BOOTHS[i].id);
  if (lang === 'en') url.searchParams.set('lang', 'en');
  return url.href;
}
// Mã QR lớn để người xem quét từ màn hình trình chiếu.
const canSend = navigator.share && matchMedia('(pointer: coarse)').matches;
async function showQR() {
  const { qrcode } = await import('../dist/qr/qrcode.js');
  const b = local(BOOTHS[ui.current]), code = qrcode(0, 'M');
  code.addData(shareLink(ui.current));
  code.make();
  $('qr-code').innerHTML = code.createSvgTag({ scalable: true, cellSize: 2, margin: 8 });
  $('qr-code').setAttribute('aria-label', t('qrOf', b.name));
  $('qr-name').textContent = b.name;
  $('qr-name').lang = contentLang(BOOTHS[ui.current]);
  $('qr-local').hidden = !/^(localhost|127\.|\[::1\])/.test(location.hostname);
  word($('qr-copy'), canSend ? 'send' : 'copy');
  if (!qr.open) qr.showModal();
}
async function share() {
  const url = shareLink(ui.current), title = local(BOOTHS[ui.current]).name;
  if (canSend) {
    try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    word($('qr-copy'), 'copied');
    setTimeout(() => word($('qr-copy'), canSend ? 'send' : 'copy'), 2500);
  } catch { prompt(t('copyThis'), url); } // trang không chạy https thì trình duyệt không cho tự sao chép
}

// ---------- Hộp chi tiết và catalogue ----------
// Ghi chú khi đọc tiếng Anh: chưa có bản dịch, hoặc bản dịch chưa được doanh nghiệp duyệt.
function note(element, translated, draft) {
  const key = lang === 'vi' ? '' : !translated ? 'viOnly' : draft ? 'draft' : '';
  element.hidden = !key;
  if (key) word(element, key);
}
export function showBooth(i) {
  ui.current = i;
  const b = local(BOOTHS[i]), c = b.catalogue, to = contacts(c);
  $('photo').src = $('full').href = image(i);
  $('photo').alt = t('backdrop', b.name);
  $('number').textContent = t('booth', i + 1, BOOTHS.length);
  $('name').textContent = b.name;
  $('product').textContent = b.product;
  $('name').lang = $('product').lang = contentLang(BOOTHS[i]);
  $('logo').src = logo(i);
  note($('note'), BOOTHS[i].en, BOOTHS[i].en?.draft);
  $('open-catalogue').hidden = $('share').hidden = !c;
  fill($('c-call'), to.call, c?.phone?.split(',')[0]); // chỉ hiện số sẽ gọi, catalogue mới ghi đủ
  fill($('c-email'), to.email, c?.email);
  fill($('c-web'), to.web, c?.web && site(c.web));
  $('contacts').hidden = !to.call && !to.email && !to.web;
  if (!dialog.open) dialog.showModal();
}
let opened = 0;
export function showCatalogue(i) {
  opened = i;
  const c = local(BOOTHS[i]).catalogue, to = contacts(c);
  const inEnglish = BOOTHS[i].en?.catalogue ?? {};
  for (const key of ['name', 'slogan', 'about', 'heading', 'address']) {
    $(`k-${key}`).textContent = c[key] ?? '';
    $(`k-${key}`).lang = inEnglish[key] ? lang : 'vi';
  }
  $('k-points').lang = inEnglish.points ? lang : 'vi';
  $('k-logo').src = logo(i);
  note($('k-note'), BOOTHS[i].en?.catalogue, BOOTHS[i].en?.draft);
  $('k-slogan').hidden = !c.slogan;
  $('k-intro').hidden = !c.about;
  $('k-points').replaceChildren(...c.points.map(p => Object.assign(document.createElement('li'), { textContent: p })));
  fill($('k-phone'), to.call, c.phone);
  fill($('k-email'), to.email, c.email);
  fill($('k-web'), to.web, c.web && site(c.web));
  $('k-contact').hidden = !c.address && !to.call && !to.email && !to.web;
  $('k-photos').replaceChildren(...c.photos.map(photo).map(src => {
    const a = Object.assign(document.createElement('a'), { href: src, target: '_blank', rel: 'noopener', title: t('larger') });
    a.append(Object.assign(new Image(), { src, alt: t('photoOf', c.name) }));
    return a;
  }));
  if (catalogue.open) return; // đang đổi ngôn ngữ
  catalogue.showModal();
  catalogue.scrollTop = 0;
}
// Máy không chạy được 3D thì vẫn xem được từng gian qua danh sách.
export function no3D(error) {
  console.error(error);
  $('scene').hidden = true;
  ui.go = showBooth;
  ui.step = () => {};
  hint('no3D');
  toggleList(true);
}

function renderList() {
  $('list').replaceChildren(...BOOTHS.map((b, i) => {
    const li = document.createElement('li'), button = document.createElement('button'), n = document.createElement('b');
    const name = Object.assign(document.createElement('span'), { textContent: local(b).name, lang: contentLang(b) });
    n.textContent = i + 1;
    button.append(n, Object.assign(new Image(), { src: logo(i), alt: '', loading: 'lazy' }), name);
    button.onclick = () => { toggleList(false); hint(); ui.go(i); };
    li.append(button);
    return li;
  }));
}
function renderTexts() {
  document.title = program().tab;
  $('brand').textContent = program().brand;
  $('brand-note').textContent = program().note;
  renderList();
  if (hinted.length) $('hint').textContent = t(...hinted);
  if (dialog.open) showBooth(ui.current);
  if (catalogue.open) showCatalogue(opened);
  if (qr.open) showQR();
}
onLang(renderTexts);
document.documentElement.lang = lang;
translate();
renderTexts();
$('toggle').onclick = () => toggleList($('list').hidden);
$('close').onclick = () => dialog.close();
$('share').onclick = showQR;
$('qr-copy').onclick = share;
$('qr-close').onclick = () => qr.close();
qr.onclick = e => { if (e.target === qr) qr.close(); };
$('open-catalogue').onclick = () => showCatalogue(ui.current);
$('k-close').onclick = () => catalogue.close();
catalogue.onclick = e => { if (e.target === catalogue) catalogue.close(); };
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
const step = d => { showBooth((ui.current + d + BOOTHS.length) % BOOTHS.length); ui.step(ui.current); };
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
addEventListener('keydown', e => { if (e.key === 'Escape') toggleList(false); });
if (document.fullscreenEnabled) {
  $('fullscreen').hidden = false;
  $('fullscreen').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  addEventListener('fullscreenchange', () => { word($('fullscreen'), document.fullscreenElement ? 'exitFullscreen' : 'fullscreen'); });
}

// ---------- Tiện ích Three.js ----------
export function asColor(T, texture) {
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
export async function loadBooths(T) {
  const loader = new T.TextureLoader();
  return (await Promise.all(BOOTHS.map((_, i) => loader.loadAsync(image(i))))).map(t => asColor(T, t));
}
export const SERIF = '"Playfair Display", Georgia, serif', SANS = '"Be Vietnam Pro", Arial, sans-serif';
// Chữ vẽ lên canvas không tự chờ phông tải xong, nên phải gọi hàm này trước.
export const loadFonts = () => Promise.all([`700 40px ${SERIF}`, `600 40px ${SANS}`, `400 40px ${SANS}`]
  .map(font => document.fonts.load(font, 'Aa Ưu Đỗ'))).catch(e => console.warn('Không tải được phông chữ', e));
// Viết chữ vào giữa khung w x h, tự giảm cỡ đến khi vừa. Ký tự \n là chỗ bắt buộc xuống dòng.
export function drawText(g, text, x, y, w, h, size, color, font = `600 {} ${SANS}`, balance = true) {
  let lines, s = size;
  const wrap = max => text.split('\n').flatMap(part => {
    const out = [''];
    for (const word of part.split(' ')) {
      const next = `${out.at(-1)} ${word}`.trim();
      if (g.measureText(next).width > max && out.at(-1)) out.push(word);
      else out[out.length - 1] = next;
    }
    return out;
  });
  for (; s > 12; s -= 2) {
    g.font = font.replace('{}', `${s}px`);
    lines = wrap(w);
    if (lines.length * s * 1.35 <= h && lines.every(l => g.measureText(l).width <= w)) break;
  }
  // Chia chữ đều các dòng, tránh rớt một chữ lẻ xuống dòng cuối.
  if (balance) for (let max = w; max > w * 0.3; max -= w * 0.02) {
    const next = wrap(max);
    if (next.length > lines.length) break;
    lines = next;
  }
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * s * 1.35));
}
