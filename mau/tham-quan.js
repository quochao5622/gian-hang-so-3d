// Tham quan tự động: đi hết dãy trái rồi vòng về theo dãy phải, bỏ qua gian còn trống.
import { BOOTHS, $, dialog, catalogue, hint, toggleList } from './chung.js';

const STAY = 5; // số giây dừng ở mỗi gian
// go(i, done): đưa khách tới gian i. home(): về giữa sảnh khi đi hết. halt(): dừng bước.
export function createTour({ go, home, halt }) {
  const half = Math.ceil(BOOTHS.length / 2), all = BOOTHS.map((_, i) => i);
  const order = [...all.slice(0, half), ...all.slice(half).reverse()].filter(i => !BOOTHS[i].empty);
  document.body.insertAdjacentHTML('beforeend', `<section id="tour-bar" aria-label="Tham quan tự động" hidden>
    <b id="t-number"></b>
    <div><h2 id="t-name"></h2><p id="t-product"></p></div>
    <div class="actions"><button id="t-pause">Tạm dừng</button><button id="t-next">Gian kế tiếp</button><button id="t-stop">Kết thúc</button></div>
    <i id="t-progress"></i>
  </section>`);
  const tour = { on: false, paused: false, start, stop, update };
  let k = 0, left = 0, staying = false;

  function visit() {
    const i = order[k], b = BOOTHS[i];
    staying = false;
    left = STAY;
    $('t-number').textContent = String(k + 1).padStart(2, '0');
    $('t-name').textContent = b.name;
    $('t-product').textContent = b.product;
    $('t-progress').style.transform = 'scaleX(0)';
    go(i, () => { staying = true; });
  }
  function pause(value) {
    tour.paused = value;
    $('t-pause').textContent = value ? 'Tiếp tục' : 'Tạm dừng';
  }
  function next() {
    pause(false);
    if (++k < order.length) return visit();
    stop();
    home();
    hint(`Quý khách đã tham quan hết ${order.length} gian hàng.`);
  }
  function start() {
    tour.on = true;
    k = 0;
    pause(false);
    hint();
    toggleList(false);
    $('tour-bar').hidden = false;
    $('tour').hidden = true;
    visit();
    $('t-pause').focus({ preventScroll: true });
  }
  function stop() {
    if (!tour.on) return;
    tour.on = false;
    pause(false);
    halt();
    $('tour-bar').hidden = true;
    $('tour').hidden = false;
  }
  function update(dt) {
    if (!tour.on || tour.paused || !staying || dialog.open || catalogue.open) return;
    left -= dt;
    $('t-progress').style.transform = `scaleX(${Math.min(1 - left / STAY, 1)})`;
    if (left <= 0) next();
  }
  $('tour').hidden = false;
  $('tour').onclick = start;
  $('t-pause').onclick = () => pause(!tour.paused);
  $('t-next').onclick = next;
  $('t-stop').onclick = stop;
  return tour;
}
