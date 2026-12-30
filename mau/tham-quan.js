// Tham quan tự động: đi hết dãy trái rồi vòng về theo dãy phải, bỏ qua gian còn trống.
import { BOOTHS, $, dialog, catalogue, hint, toggleList } from './chung.js';
import { local, contentLang, word, translate, onLang } from './ngon-ngu.js';

const STAY = 5; // số giây dừng ở mỗi gian
// go(i, done): đưa khách tới gian i. home(): về giữa sảnh khi đi hết. halt(): dừng bước.
export function createTour({ go, home, halt }) {
  const half = Math.ceil(BOOTHS.length / 2), all = BOOTHS.map((_, i) => i);
  const order = [...all.slice(0, half), ...all.slice(half).reverse()].filter(i => BOOTHS[i].catalogue);
  document.body.insertAdjacentHTML('beforeend', `<section id="tour-bar" data-t-label="tour" hidden>
    <b id="t-number"></b>
    <div><h2 id="t-name"></h2><p id="t-product"></p></div>
    <div class="actions"><button id="t-pause" data-t="pause"></button><button id="t-next" data-t="nextStop"></button><button id="t-stop" data-t="stop"></button></div>
    <i id="t-progress"></i>
  </section>`);
  translate($('tour-bar').parentNode);
  const tour = { on: false, paused: false, start, stop, update };
  let k = 0, left = 0, staying = false;

  function label() {
    const b = local(BOOTHS[order[k]]);
    $('t-number').textContent = String(order[k] + 1).padStart(2, '0');
    $('t-name').textContent = b.name;
    $('t-product').textContent = b.product;
    $('t-name').lang = $('t-product').lang = contentLang(BOOTHS[order[k]]);
  }
  onLang(() => { if (tour.on) label(); });
  function visit() {
    staying = false;
    left = STAY;
    label();
    $('t-progress').style.transform = 'scaleX(0)';
    go(order[k], () => { staying = true; });
  }
  function pause(value) {
    tour.paused = value;
    word($('t-pause'), value ? 'resume' : 'pause');
  }
  function next() {
    pause(false);
    if (++k < order.length) return visit();
    stop();
    home();
    hint('tourDone', order.length);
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
